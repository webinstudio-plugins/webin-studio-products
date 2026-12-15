// Webin Studio — Zero-Signup Instant GitHub Repo Security & Supply-Chain Auditor
// Fetches public repo manifests directly from raw.githubusercontent.com (CORS-friendly),
// auto-mints a free 25-call trial key in memory (or uses visitor X-Webin-Api-Key / live preview fallback),
// scans dependencies via #10 CVE/KEV Edge Gateway + #13 OSS Supply Chain Edge Gateway,
// and generates a shareable A-F Security Grade Card, Live README SVG Badge, and 4-Line GitHub Action YAML.

export const CVE_API_ORIGIN = 'https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev';
export const OSS_API_ORIGIN = 'https://webinstudio-oss-supplychain-api.thenthenthen.workers.dev';
export const CLOUD_STATUS_ORIGIN = 'https://webinstudio-cloud-status-api.thenthenthen.workers.dev';
export const PORTAL_BASE_URL = 'https://webinstudio-plugins.github.io/webin-studio-products';
export const REPO_AUDIT_PAGE_URL = `${PORTAL_BASE_URL}/repo-audit.html`;
export const POLAR_PRO_URL = 'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K';
export const SBOM_ACTION_REPO_URL = 'https://github.com/webinstudio-plugins/cve-kev-sbom-gate-action';
export const CLOUD_ACTION_REPO_URL = 'https://github.com/webinstudio-plugins/ai-stack-health-gate-action';

export const REPO_PRESETS = [
  { repo: 'vercel/next.js', label: 'vercel/next.js', ecosystem: 'npm', tag: 'Web Framework' },
  { repo: 'langchain-ai/langchain', label: 'langchain-ai/langchain', ecosystem: 'PyPI', tag: 'AI Agent SDK' },
  { repo: 'modelcontextprotocol/servers', label: 'modelcontextprotocol/servers', ecosystem: 'npm', tag: 'MCP Servers' },
  { repo: 'openai/openai-python', label: 'openai/openai-python', ecosystem: 'PyPI', tag: 'OpenAI SDK' },
  { repo: 'anthropics/anthropic-sdk-python', label: 'anthropics/anthropic-sdk-python', ecosystem: 'PyPI', tag: 'Anthropic SDK' },
  { repo: 'expressjs/express', label: 'expressjs/express', ecosystem: 'npm', tag: 'Node.js HTTP' },
];

// Monorepo & preferred manifest hints for fast 1-hop raw.githubusercontent.com discovery
const KNOWN_MANIFEST_HINTS = {
  'vercel/next.js': [
    { branch: 'canary', path: 'packages/next/package.json' },
    { branch: 'main', path: 'packages/next/package.json' },
  ],
  'langchain-ai/langchain': [
    { branch: 'master', path: 'libs/core/pyproject.toml' },
    { branch: 'master', path: 'libs/langchain/pyproject.toml' },
  ],
  'modelcontextprotocol/servers': [
    { branch: 'main', path: 'src/filesystem/package.json' },
    { branch: 'main', path: 'package.json' },
  ],
  'openai/openai-python': [
    { branch: 'main', path: 'pyproject.toml' },
  ],
  'anthropics/anthropic-sdk-python': [
    { branch: 'main', path: 'pyproject.toml' },
  ],
  'expressjs/express': [
    { branch: 'master', path: 'package.json' },
  ],
};

const ROOT_MANIFEST_CANDIDATES = [
  'package.json',
  'requirements.txt',
  'pyproject.toml',
  'go.mod',
  'Cargo.lock',
  'Cargo.toml',
];

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Parses any GitHub repo input (`owner/repo`, `https://github.com/owner/repo`,
 * `github.com/owner/repo/tree/main`, `.git`) into `{ owner, repo, slug, branchHint, pathHint }`.
 */
export function parseGitHubRepoInput(raw) {
  const input = String(raw ?? '').trim();
  if (!input) return null;

  let cleaned = input
    .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
    .replace(/^github\.com\//i, '')
    .replace(/^git@github\.com:/i, '')
    .replace(/\.git(?:\/)?$/i, '')
    .replace(/^\/+|\/+$/g, '');

  const parts = cleaned.split('/').filter(Boolean);
  if (parts.length < 2) return null;

  const owner = parts[0];
  const repo = parts[1].replace(/\.git$/i, '');
  if (!/^[A-Za-z0-9_.-]{1,64}$/.test(owner) || !/^[A-Za-z0-9_.-]{1,100}$/.test(repo)) {
    return null;
  }

  let branchHint = null;
  let pathHint = null;
  if ((parts[2] === 'tree' || parts[2] === 'blob') && parts[3]) {
    branchHint = parts[3];
    if (parts.length > 4) {
      pathHint = parts.slice(4).join('/');
    }
  }

  return {
    owner,
    repo,
    slug: `${owner}/${repo}`,
    branchHint,
    pathHint,
  };
}

/**
 * Extracts a clean concrete semver/version string from a dependency specifier
 * (e.g. `^4.17.20` -> `4.17.20`, `>=2.12.0, <3` -> `2.12.0`, `~1.2.3` -> `1.2.3`).
 */
export function extractCleanVersion(rawSpec) {
  const spec = String(rawSpec ?? '').trim();
  if (!spec) return null;
  if (/^(workspace:|catalog:|file:|link:|portal:|patch:|git\+|https?:|github:|npm:|\*|latest|next|canary)/i.test(spec)) {
    return null;
  }
  const m = spec.match(/(\d+\.\d+(?:\.\d+)?(?:-[A-Za-z0-9.-]+)?)/);
  if (!m) return null;
  const ver = m[1];
  // Pad 2-segment versions like `4.14` -> `4.14.0` when needed? Keep exact extracted string if valid semver-like
  return ver;
}

export function parsePackageJsonManifest(text) {
  let obj;
  try {
    obj = JSON.parse(text);
  } catch {
    return [];
  }
  if (!obj || typeof obj !== 'object') return [];

  const seen = new Set();
  const pkgs = [];
  const sections = [
    ['dependencies', false],
    ['optionalDependencies', false],
    ['peerDependencies', false],
    ['devDependencies', true],
  ];

  for (const [sec, isDev] of sections) {
    const map = obj[sec];
    if (!map || typeof map !== 'object') continue;
    // Include devDependencies only if we still have fewer than 12 runtime deps
    if (isDev && pkgs.length >= 12) continue;
    for (const [name, rawSpec] of Object.entries(map)) {
      if (!name || typeof rawSpec !== 'string') continue;
      if (/^(workspace:|catalog:|file:|link:|git\+|https?:)/i.test(rawSpec.trim())) continue;
      const version = extractCleanVersion(rawSpec);
      if (!version) continue;
      const key = `npm:${name.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      pkgs.push({ ecosystem: 'npm', name, version, rawSpec: rawSpec.trim(), isDev });
    }
  }
  return pkgs;
}

export function parseRequirementsTxtManifest(text) {
  const seen = new Set();
  const pkgs = [];
  for (const rawLine of String(text ?? '').split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line || line.startsWith('-') || line.startsWith('git+') || line.startsWith('http')) continue;
    const m = line.match(/^([A-Za-z0-9_.-]+)(?:\[[^\]]+\])?\s*(?:===|==|>=|~=|<=|>|<)?\s*([^\s;,]+)?/);
    if (!m) continue;
    const name = m[1];
    const version = extractCleanVersion(m[2] || '');
    if (!version) continue;
    const key = `PyPI:${name.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    pkgs.push({ ecosystem: 'PyPI', name, version, rawSpec: line });
  }
  return pkgs;
}

export function parsePyprojectTomlManifest(text) {
  const seen = new Set();
  const pkgs = [];
  const src = String(text ?? '');

  const addPyPkg = (name, specStr) => {
    if (!name || name.toLowerCase() === 'python') return;
    const version = extractCleanVersion(specStr);
    if (!version) return;
    const key = `PyPI:${name.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    pkgs.push({ ecosystem: 'PyPI', name, version, rawSpec: specStr });
  };

  // 1. PEP 621 dependencies = [ "..." ]
  const depBlockMatches = [...src.matchAll(/\bdependencies\s*=\s*\[([\s\S]*?)\]/g)];
  for (const block of depBlockMatches) {
    for (const item of block[1].matchAll(/["']([^"']+)["']/g)) {
      const spec = item[1].trim();
      const m = spec.match(/^([A-Za-z0-9_.-]+)(?:\[[^\]]+\])?\s*([^;]*)/);
      if (m) addPyPkg(m[1], m[2] || '');
    }
  }

  // 2. Poetry [tool.poetry.dependencies]
  const poetrySection = src.match(/\[tool\.poetry\.dependencies\]([\s\S]*?)(?:\n\[|$)/);
  if (poetrySection) {
    for (const line of poetrySection[1].split(/\r?\n/)) {
      const clean = line.replace(/#.*$/, '').trim();
      if (!clean) continue;
      const simple = clean.match(/^([A-Za-z0-9_.-]+)\s*=\s*["']([^"']+)["']/);
      if (simple) {
        addPyPkg(simple[1], simple[2]);
        continue;
      }
      const tbl = clean.match(/^([A-Za-z0-9_.-]+)\s*=\s*\{[^}]*version\s*=\s*["']([^"']+)["']/);
      if (tbl) addPyPkg(tbl[1], tbl[2]);
    }
  }

  return pkgs;
}

export function parseGoModManifest(text) {
  const seen = new Set();
  const pkgs = [];
  let inRequireBlock = false;
  for (const rawLine of String(text ?? '').split(/\r?\n/)) {
    const line = rawLine.replace(/\/\/.*$/, '').trim();
    if (!line) continue;
    if (/^require\s*\($/.test(line)) {
      inRequireBlock = true;
      continue;
    }
    if (inRequireBlock && line === ')') {
      inRequireBlock = false;
      continue;
    }
    const target = inRequireBlock ? line : line.startsWith('require ') ? line.slice(8).trim() : null;
    if (!target) continue;
    const m = target.match(/^([A-Za-z0-9._/-]+)\s+(v\d+\.\d+\.\d+[^\s]*)/);
    if (!m) continue;
    const name = m[1];
    const version = m[2].replace(/^v/, '');
    const key = `Go:${name.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    pkgs.push({ ecosystem: 'Go', name, version, rawSpec: m[2] });
  }
  return pkgs;
}

export function parseCargoManifest(text, filename = 'Cargo.lock') {
  const seen = new Set();
  const pkgs = [];
  const src = String(text ?? '');

  if (filename.toLowerCase().endsWith('.lock')) {
    const blocks = src.split(/\[\[package\]\]/);
    for (const block of blocks.slice(1)) {
      const nameM = block.match(/^\s*name\s*=\s*"([^"]+)"/m);
      const verM = block.match(/^\s*version\s*=\s*"([^"]+)"/m);
      if (!nameM || !verM) continue;
      const key = `crates.io:${nameM[1].toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      pkgs.push({ ecosystem: 'crates.io', name: nameM[1], version: verM[1], rawSpec: verM[1] });
    }
    return pkgs;
  }

  // Cargo.toml [dependencies]
  const depSec = src.match(/\[dependencies\]([\s\S]*?)(?:\n\[|$)/);
  if (depSec) {
    for (const rawLine of depSec[1].split(/\r?\n/)) {
      const line = rawLine.replace(/#.*$/, '').trim();
      if (!line) continue;
      const simple = line.match(/^([A-Za-z0-9_-]+)\s*=\s*"([^"]+)"/);
      if (simple) {
        const ver = extractCleanVersion(simple[2]);
        if (ver && !seen.has(`crates.io:${simple[1]}`)) {
          seen.add(`crates.io:${simple[1]}`);
          pkgs.push({ ecosystem: 'crates.io', name: simple[1], version: ver, rawSpec: simple[2] });
        }
        continue;
      }
      const tbl = line.match(/^([A-Za-z0-9_-]+)\s*=\s*\{[^}]*version\s*=\s*"([^"]+)"/);
      if (tbl) {
        const ver = extractCleanVersion(tbl[2]);
        if (ver && !seen.has(`crates.io:${tbl[1]}`)) {
          seen.add(`crates.io:${tbl[1]}`);
          pkgs.push({ ecosystem: 'crates.io', name: tbl[1], version: ver, rawSpec: tbl[2] });
        }
      }
    }
  }
  return pkgs;
}

export function parseManifestByFilename(filename, text) {
  const lower = String(filename || '').toLowerCase();
  if (lower.endsWith('package.json')) return parsePackageJsonManifest(text);
  if (lower.endsWith('requirements.txt')) return parseRequirementsTxtManifest(text);
  if (lower.endsWith('pyproject.toml')) return parsePyprojectTomlManifest(text);
  if (lower.endsWith('go.mod')) return parseGoModManifest(text);
  if (lower.endsWith('cargo.lock') || lower.endsWith('cargo.toml')) return parseCargoManifest(text, lower);
  return [];
}

/**
 * Fetches manifest directly from raw.githubusercontent.com (zero GitHub API auth needed).
 */
export async function fetchPublicRepoManifest(repoInput, fetchImpl = fetch) {
  const parsed = typeof repoInput === 'string' ? parseGitHubRepoInput(repoInput) : repoInput;
  if (!parsed) {
    throw new Error('Enter a valid public GitHub repository like "expressjs/express" or "https://github.com/vercel/next.js".');
  }

  const keyLower = parsed.slug.toLowerCase();
  const candidates = [];
  const pushUnique = (branch, filePath) => {
    if (!branch || !filePath) return;
    if (!candidates.some((c) => c.branch === branch && c.path === filePath)) {
      candidates.push({ branch, path: filePath });
    }
  };

  if (parsed.branchHint && parsed.pathHint) {
    pushUnique(parsed.branchHint, parsed.pathHint);
  }
  for (const hint of KNOWN_MANIFEST_HINTS[keyLower] || []) {
    pushUnique(hint.branch, hint.path);
  }

  const branches = parsed.branchHint
    ? [parsed.branchHint, 'main', 'master']
    : ['main', 'master'];
  for (const br of branches) {
    for (const file of ROOT_MANIFEST_CANDIDATES) {
      pushUnique(br, file);
    }
  }

  // Probe known monorepo/preset hints FIRST (exact 1-2 file wave = zero wasted 404 probes!)
  const hintList = [];
  if (parsed.branchHint && parsed.pathHint) {
    hintList.push({ branch: parsed.branchHint, path: parsed.pathHint });
  }
  for (const hint of KNOWN_MANIFEST_HINTS[keyLower] || []) {
    if (!hintList.some((h) => h.branch === hint.branch && h.path === hint.path)) {
      hintList.push(hint);
    }
  }

  const probeWave = async (wave) => {
    const settled = await Promise.allSettled(
      wave.map(async (c) => {
        const rawUrl = `https://raw.githubusercontent.com/${parsed.owner}/${parsed.repo}/${c.branch}/${c.path}`;
        const resp = await fetchImpl(rawUrl);
        if (!resp.ok) return null;
        const text = await resp.text();
        const packages = parseManifestByFilename(c.path, text);
        return {
          branch: c.branch,
          path: c.path,
          rawUrl,
          packages,
        };
      })
    );
    return settled
      .filter((s) => s.status === 'fulfilled' && s.value)
      .map((s) => s.value);
  };

  let bestFallback = null;
  if (hintList.length > 0) {
    const hintHits = await probeWave(hintList);
    const withPackages = hintHits.filter((h) => h.packages.length > 0);
    if (withPackages.length > 0) {
      withPackages.sort((a, b) => b.packages.length - a.packages.length);
      return { repo: parsed, ...withPackages[0] };
    }
    if (hintHits.length > 0) bestFallback = { repo: parsed, ...hintHits[0] };
  }

  const remaining = candidates.filter(
    (c) => !hintList.some((h) => h.branch === c.branch && h.path === c.path)
  );
  const waveSize = 6;
  for (let i = 0; i < remaining.length; i += waveSize) {
    const hits = await probeWave(remaining.slice(i, i + waveSize));

    // Pick richest manifest with actual versioned packages
    const withPackages = hits.filter((h) => h.packages.length > 0);
    if (withPackages.length > 0) {
      withPackages.sort((a, b) => b.packages.length - a.packages.length);
      return {
        repo: parsed,
        ...withPackages[0],
      };
    }
    if (!bestFallback && hits.length > 0) {
      bestFallback = { repo: parsed, ...hits[0] };
    }
  }

  if (bestFallback) {
    throw new Error(
      `Found ${bestFallback.path} on ${parsed.slug} (${bestFallback.branch}), but it had zero pinned registry dependencies to audit.`
    );
  }

  throw new Error(
    `Could not locate package.json, requirements.txt, pyproject.toml, go.mod, or Cargo.lock on public repo "${parsed.slug}". Private repos require the GitHub Action + $19/mo Pro key.`
  );
}

/**
 * Computes institutional A-F Security Grade (0-100) from SBOM scan + OSS supply-chain enrichment.
 */
export function computeRepoSecurityGrade({ sbomSummary = {}, supplyChain = [], scorecard = null } = {}) {
  const kevHits = Number(sbomSummary.totalKevHits || 0);
  const immediateCount = Number(sbomSummary.upgradeImmediatelyCount || 0);
  const patchSoonCount = Number(sbomSummary.patchSoonCount || 0);
  const monitorCount = Number(sbomSummary.monitorCount || 0);
  const highestEpss = Number(sbomSummary.highestEpss || 0);
  const totalVulns = Number(sbomSummary.totalUniqueVulnerabilities || 0);

  let score = 100;
  score -= kevHits * 45;
  score -= immediateCount * 18;
  score -= patchSoonCount * 8;
  score -= monitorCount * 3;
  if (highestEpss >= 0.5) score -= 14;
  else if (highestEpss >= 0.1) score -= 6;

  for (const pkg of Array.isArray(supplyChain) ? supplyChain : []) {
    if (pkg?.isDeprecated) score -= 10;
    else if (typeof pkg?.healthScore === 'number' && pkg.healthScore < 60) score -= 6;
  }

  if (typeof scorecard?.score === 'number' && Number.isFinite(scorecard.score)) {
    if (scorecard.score < 4) score -= 6;
    else if (scorecard.score >= 8 && kevHits === 0 && immediateCount === 0) score = Math.min(100, score + 2);
  }

  if (kevHits > 0) {
    score = Math.min(score, 35);
  }
  score = Math.max(0, Math.min(100, Math.round(score)));

  let grade;
  let gateStatus;
  let verdictLabel;
  if (kevHits > 0 || score < 50) {
    grade = 'F';
    gateStatus = 'blocked';
    verdictLabel = kevHits > 0 ? `BLOCKED · ${kevHits} ACTIVE CISA KEV` : 'CRITICAL RISK · IMMEDIATE UPGRADE';
  } else if (score >= 90 && immediateCount === 0) {
    grade = 'A';
    gateStatus = 'pass';
    verdictLabel = totalVulns === 0 ? 'PASS · ZERO KNOWN CVES' : 'PASS · ZERO CISA KEV';
  } else if (score >= 80 && immediateCount === 0) {
    grade = 'B';
    gateStatus = 'pass';
    verdictLabel = 'PASS · LOW RESIDUAL RISK';
  } else if (score >= 68) {
    grade = 'C';
    gateStatus = 'warn';
    verdictLabel = 'ADVISORY · PATCH RECOMMENDED';
  } else {
    grade = 'D';
    gateStatus = 'warn';
    verdictLabel = 'ELEVATED RISK · UPGRADE SOON';
  }

  return {
    grade,
    score,
    gateStatus,
    verdictLabel,
  };
}

export function buildShareableAuditUrl(repoSlug) {
  return `${REPO_AUDIT_PAGE_URL}?repo=${encodeURIComponent(String(repoSlug || '').trim())}`;
}

export function buildGateBadgeUrl({ status = 'pass', grade = null, kev = 0, pkgs = 0 } = {}) {
  const qs = new URLSearchParams();
  qs.set('status', status);
  if (grade) qs.set('grade', grade);
  qs.set('kev', String(Math.max(0, Number(kev) || 0)));
  qs.set('pkgs', String(Math.max(0, Number(pkgs) || 0)));
  return `${CVE_API_ORIGIN}/badge/gate.svg?${qs.toString()}`;
}

export function buildReadmeBadgeMarkdown({ repoSlug, status = 'pass', grade = 'A', kev = 0, pkgs = 0 } = {}) {
  const badgeUrl = buildGateBadgeUrl({ status, grade, kev, pkgs });
  const auditUrl = buildShareableAuditUrl(repoSlug || 'expressjs/express');
  return `[![CISA KEV Security Gate](${badgeUrl})](${auditUrl})`;
}

export function buildGitHubActionYaml(mode = 'short') {
  if (mode === 'full') {
    return [
      'name: CISA KEV & EPSS Security Gate',
      'on: [pull_request, push]',
      'permissions:',
      '  contents: read',
      '  pull-requests: write',
      '  security-events: write',
      'jobs:',
      '  security-gate:',
      '    runs-on: ubuntu-latest',
      '    steps:',
      '      - uses: actions/checkout@v4',
      '      - uses: webinstudio-plugins/cve-kev-sbom-gate-action@v1',
      '        with:',
      "          fail-on-kev: 'true'",
      "          epss-threshold: '0.5'",
      '          # Optional: add WEBIN_API_KEY ($19/mo Pro) for unlimited private repo runs',
      '          webin-api-key: ${{ secrets.WEBIN_API_KEY }}',
    ].join('\n');
  }
  return [
    '- name: CISA KEV & EPSS Security Gate',
    '  uses: webinstudio-plugins/cve-kev-sbom-gate-action@v1',
    '  with:',
    "    fail-on-kev: 'true'",
    "    epss-threshold: '0.5'",
  ].join('\n');
}

export function formatEpssPct(score) {
  if (score === null || score === undefined || !Number.isFinite(Number(score))) return '0.0%';
  return `${(Number(score) * 100).toFixed(1)}%`;
}

export function formatCompactNumber(num) {
  const n = Number(num);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(Math.round(n));
}

export function normalizeOssEcosystem(eco) {
  const low = String(eco || '').toLowerCase();
  if (low === 'pypi') return 'pypi';
  if (low === 'crates.io' || low === 'cargo') return 'cargo';
  if (low === 'go') return 'go';
  return 'npm';
}

export function renderPackagesTableRows(packages = [], filter = 'all') {
  const rows = (Array.isArray(packages) ? packages : []).filter((p) => {
    if (filter === 'vuln') return (p.vulnerabilitiesCount || 0) > 0;
    if (filter === 'clean') return (p.vulnerabilitiesCount || 0) === 0;
    return true;
  });

  if (rows.length === 0) {
    const emptyMsg =
      filter === 'vuln'
        ? 'Zero vulnerable packages detected across this scan.'
        : 'No packages match this filter.';
    return `<tr><td colspan="6" class="ra-empty-cell">${escapeHtml(emptyMsg)}</td></tr>`;
  }

  return rows
    .map((p) => {
      const verdict = String(p.actionVerdict || 'CLEAN').toUpperCase();
      const verdictClass =
        verdict === 'UPGRADE_IMMEDIATELY'
          ? 'pill-red'
          : verdict === 'PATCH_SOON'
            ? 'pill-amber'
            : verdict === 'MONITOR'
              ? 'pill-sky'
              : 'pill-green';
      const verdictText = verdict.replace(/_/g, ' ');
      const vulnCount = Number(p.vulnerabilitiesCount || 0);
      const kevCount = Number(p.kevCount || 0);
      const cveCell =
        kevCount > 0
          ? `<span class="pill pill-red">${vulnCount} CVE · ${kevCount} KEV</span>`
          : vulnCount > 0
            ? `<span class="pill pill-amber">${vulnCount} CVE</span>`
            : `<span class="pill pill-green">0 CVE</span>`;
      const fixVer = p.recommendedUpgradeVersion
        ? `<code>${escapeHtml(p.recommendedUpgradeVersion)}</code>`
        : vulnCount > 0
          ? `<span class="muted">Check advisory</span>`
          : `<span class="muted">Up to date</span>`;

      return [
        '<tr>',
        `<td><span class="eco-tag">${escapeHtml(p.ecosystem || 'npm')}</span></td>`,
        `<td><strong>${escapeHtml(p.name)}</strong> <code class="ver-tag">@${escapeHtml(p.version || 'latest')}</code></td>`,
        `<td><span class="pill ${verdictClass}">${escapeHtml(verdictText)}</span></td>`,
        `<td>${cveCell}</td>`,
        `<td class="td-num">${escapeHtml(formatEpssPct(p.maxEpss || 0))}</td>`,
        `<td>${fixVer}</td>`,
        '</tr>',
      ].join('');
    })
    .join('');
}

export function renderVulnerabilityCards(packages = []) {
  const findings = [];
  for (const pkg of Array.isArray(packages) ? packages : []) {
    for (const v of Array.isArray(pkg.topVulnerabilities) ? pkg.topVulnerabilities : []) {
      findings.push({
        pkgName: `${pkg.ecosystem}:${pkg.name}@${pkg.version}`,
        id: v.id || 'ADVISORY',
        severity: String(v.severity || 'UNKNOWN').toUpperCase(),
        cvssScore: v.cvssScore,
        epssScore: v.epssScore,
        inCisaKev: Boolean(v.inCisaKev),
        fixedVersions: Array.isArray(v.fixedVersions) ? v.fixedVersions : [],
        summary: v.summary || 'Vulnerability reported in OSV database.',
      });
    }
  }

  findings.sort((a, b) => {
    if (a.inCisaKev !== b.inCisaKev) return a.inCisaKev ? -1 : 1;
    return (Number(b.epssScore) || 0) - (Number(a.epssScore) || 0);
  });

  if (findings.length === 0) {
    return [
      '<div class="ra-clean-callout">',
      '<strong>Zero Active CVEs &amp; Zero CISA KEV Exploits</strong>',
      '<p>Every scanned dependency passed Google OSV.dev, CISA KEV active exploit catalog, and FIRST.org EPSS screening. Embed the verified badge below in your README or enforce it automatically on every PR.</p>',
      '</div>',
    ].join('');
  }

  return findings
    .slice(0, 12)
    .map((f) => {
      const link = /^CVE-\d{4}-\d{4,}$/i.test(f.id)
        ? `https://nvd.nist.gov/vuln/detail/${encodeURIComponent(f.id)}`
        : `https://osv.dev/vulnerability/${encodeURIComponent(f.id)}`;
      const sevClass =
        f.inCisaKev || f.severity === 'CRITICAL'
          ? 'pill-red'
          : f.severity === 'HIGH'
            ? 'pill-amber'
            : 'pill-sky';
      const fixStr = f.fixedVersions.length > 0 ? f.fixedVersions[f.fixedVersions.length - 1] : 'See advisory';
      return [
        '<article class="ra-vuln-card">',
        '<div class="ra-vuln-head">',
        `<a class="ra-vuln-id mono" href="${link}" target="_blank" rel="noopener">${escapeHtml(f.id)} ↗</a>`,
        `<div class="ra-vuln-badges">`,
        f.inCisaKev ? '<span class="pill pill-red">CISA KEV EXPLOITED</span>' : '',
        `<span class="pill ${sevClass}">${escapeHtml(f.severity)}${typeof f.cvssScore === 'number' ? ` · ${f.cvssScore.toFixed(1)}` : ''}</span>`,
        `<span class="pill pill-neutral">EPSS ${escapeHtml(formatEpssPct(f.epssScore || 0))}</span>`,
        '</div>',
        '</div>',
        `<div class="ra-vuln-pkg">Package: <code>${escapeHtml(f.pkgName)}</code> · Fix: <code>${escapeHtml(fixStr)}</code></div>`,
        `<p class="ra-vuln-summary">${escapeHtml(f.summary)}</p>`,
        '</article>',
      ].join('');
    })
    .join('');
}

export function renderSupplyChainRows(supplyItems = []) {
  if (!Array.isArray(supplyItems) || supplyItems.length === 0) {
    return '<tr><td colspan="6" class="ra-empty-cell">Supply-chain health enrichment appears here after running a repo scan.</td></tr>';
  }
  return supplyItems
    .map((item) => {
      const score = Number.isFinite(Number(item.healthScore)) ? Math.round(Number(item.healthScore)) : 0;
      const verdict = String(item.verdict || 'UNKNOWN').replace(/_/g, ' ');
      const pillClass =
        score >= 80 ? 'pill-green' : score >= 60 ? 'pill-amber' : 'pill-red';
      const licenses = Array.isArray(item.licenses) && item.licenses.length > 0
        ? item.licenses.join(', ')
        : 'Unknown';
      const licClass = String(item.licenseClassification || 'UNKNOWN');
      const dl =
        Number.isFinite(Number(item.monthlyDownloads)) && Number(item.monthlyDownloads) > 0
          ? `${formatCompactNumber(item.monthlyDownloads)}/mo`
          : Number.isFinite(Number(item.daysSincePublish))
            ? `${Math.round(Number(item.daysSincePublish))}d ago${item.totalVersions ? ` · ${item.totalVersions}v` : ''}`
            : item.hasProvenanceAttestation
              ? 'Provenance ✓'
              : 'Indexed';
      return [
        '<tr>',
        `<td><strong>${escapeHtml(item.name)}</strong> <span class="eco-tag">${escapeHtml(item.ecosystem || 'npm')}</span></td>`,
        `<td class="mono">${escapeHtml(item.resolvedVersion || '—')} <span class="muted">/ latest ${escapeHtml(item.latestVersion || '—')}</span></td>`,
        `<td>${escapeHtml(licenses)} <span class="pill pill-neutral">${escapeHtml(licClass)}</span></td>`,
        `<td class="td-num">${escapeHtml(dl)}</td>`,
        `<td class="td-num"><strong>${score}/100</strong></td>`,
        `<td><span class="pill ${pillClass}">${escapeHtml(verdict)}</span></td>`,
        '</tr>',
      ].join('');
    })
    .join('');
}

export const INITIAL_SNAPSHOT_REPORT = {
  isSnapshot: true,
  repoSlug: 'expressjs/express',
  branch: 'master',
  manifestPath: 'package.json',
  totalDiscovered: 31,
  scannedCount: 25,
  authMode: 'snapshot',
  latencyMs: 1420,
  epssDate: '2026-12-14',
  gradeInfo: {
    grade: 'A',
    score: 100,
    gateStatus: 'pass',
    verdictLabel: 'PASS · ZERO KNOWN CVES',
  },
  sbomSummary: {
    totalPackages: 25,
    vulnerablePackagesCount: 0,
    cleanPackagesCount: 25,
    upgradeImmediatelyCount: 0,
    patchSoonCount: 0,
    monitorCount: 0,
    totalUniqueVulnerabilities: 0,
    totalKevHits: 0,
    highestEpss: 0,
    highestCvss: 0,
    overallRiskVerdict: 'CLEAN',
  },
  packages: [
    { ecosystem: 'npm', name: 'accepts', version: '2.0.0', vulnerabilitiesCount: 0, kevCount: 0, maxEpss: 0, maxCvss: 0, recommendedUpgradeVersion: null, actionVerdict: 'CLEAN', topVulnerabilities: [] },
    { ecosystem: 'npm', name: 'body-parser', version: '2.2.1', vulnerabilitiesCount: 0, kevCount: 0, maxEpss: 0, maxCvss: 0, recommendedUpgradeVersion: null, actionVerdict: 'CLEAN', topVulnerabilities: [] },
    { ecosystem: 'npm', name: 'cookie', version: '0.7.2', vulnerabilitiesCount: 0, kevCount: 0, maxEpss: 0, maxCvss: 0, recommendedUpgradeVersion: null, actionVerdict: 'CLEAN', topVulnerabilities: [] },
    { ecosystem: 'npm', name: 'debug', version: '4.4.0', vulnerabilitiesCount: 0, kevCount: 0, maxEpss: 0, maxCvss: 0, recommendedUpgradeVersion: null, actionVerdict: 'CLEAN', topVulnerabilities: [] },
    { ecosystem: 'npm', name: 'finalhandler', version: '2.1.0', vulnerabilitiesCount: 0, kevCount: 0, maxEpss: 0, maxCvss: 0, recommendedUpgradeVersion: null, actionVerdict: 'CLEAN', topVulnerabilities: [] },
    { ecosystem: 'npm', name: 'qs', version: '6.14.0', vulnerabilitiesCount: 0, kevCount: 0, maxEpss: 0, maxCvss: 0, recommendedUpgradeVersion: null, actionVerdict: 'CLEAN', topVulnerabilities: [] },
  ],
  supplyChain: [
    { ecosystem: 'npm', name: 'express', resolvedVersion: '5.3.0', latestVersion: '5.3.0', licenses: ['MIT'], licenseClassification: 'PERMISSIVE', monthlyDownloads: 158000000, healthScore: 100, verdict: 'INSTALL_SAFE' },
    { ecosystem: 'npm', name: 'body-parser', resolvedVersion: '2.2.1', latestVersion: '2.2.1', licenses: ['MIT'], licenseClassification: 'PERMISSIVE', monthlyDownloads: 142000000, healthScore: 98, verdict: 'INSTALL_SAFE' },
    { ecosystem: 'npm', name: 'qs', resolvedVersion: '6.14.0', latestVersion: '6.14.0', licenses: ['BSD-3-Clause'], licenseClassification: 'PERMISSIVE', monthlyDownloads: 210000000, healthScore: 98, verdict: 'INSTALL_SAFE' },
  ],
  scorecard: {
    score: 8.9,
    postureGrade: 'A',
    scorecardVersion: 'v5.6.0',
    strengths: ['Branch-Protection (9/10)', 'Dependency-Update-Tool (10/10)', 'Security-Policy (10/10)'],
    criticalWeaknesses: [],
  },
};

/**
 * Full live audit pipeline:
 * 1) Fetches manifest directly from raw.githubusercontent.com
 * 2) Mints free in-memory trial key (or uses provided apiKey; falls back to /v1/preview/vuln/sbom-batch if 429)
 * 3) Runs CVE/KEV/EPSS SBOM batch scan + #13 OSS Supply Chain package-health & OpenSSF Scorecard in parallel
 */
export async function executeLiveRepoAudit(
  repoInput,
  { apiKey = null, trialKeyState = { key: null, exhausted: false }, fetchImpl = fetch, onProgress = () => {} } = {}
) {
  const startedAt = Date.now();
  const parsed =
    repoInput && typeof repoInput === 'object' && repoInput.owner && repoInput.repo
      ? repoInput
      : parseGitHubRepoInput(repoInput);
  if (!parsed) {
    throw new Error('Enter a valid public GitHub repo (e.g. "expressjs/express" or "https://github.com/vercel/next.js").');
  }

  onProgress(`Fetching public manifest for ${parsed.slug} from raw.githubusercontent.com...`);
  const manifest = await fetchPublicRepoManifest(parsed, fetchImpl);
  const allPackages = manifest.packages;
  const batchPackages = allPackages.slice(0, 25);

  let activeKey = (apiKey || '').trim() || trialKeyState.key || null;
  let authMode = apiKey ? 'pro-key' : activeKey ? 'free-trial' : 'preview-fallback';
  let trialRemaining = null;

  if (!activeKey && !trialKeyState.exhausted) {
    let capRemembered = false;
    try {
      capRemembered = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('webin_ra_trial_cap') === '1';
    } catch {
      capRemembered = false;
    }
    if (capRemembered) {
      trialKeyState.exhausted = true;
    }
  }

  if (!activeKey && !trialKeyState.exhausted) {
    onProgress(`Provisioning zero-signup 25-call edge key & scanning ${batchPackages.length} packages...`);
    try {
      const tkResp = await fetchImpl(`${CVE_API_ORIGIN}/v1/trial-key`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
      });
      if (tkResp.ok) {
        const tkData = await tkResp.json();
        if (tkData?.ok && tkData?.apiKey) {
          activeKey = tkData.apiKey;
          trialKeyState.key = activeKey;
          authMode = 'free-trial';
        }
      } else if (tkResp.status === 429) {
        trialKeyState.exhausted = true;
        try {
          if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('webin_ra_trial_cap', '1');
        } catch {
          // ignore storage errors
        }
      }
    } catch {
      // Fall through cleanly to preview fallback
    }
  } else {
    onProgress(`Scanning ${batchPackages.length} dependencies against CISA KEV + FIRST EPSS + OSV.dev...`);
  }

  // Run SBOM batch scan + OSS Supply Chain package health + OpenSSF Scorecard in parallel!
  const sbomPromise = (async () => {
    if (activeKey) {
      const paidResp = await fetchImpl(`${CVE_API_ORIGIN}/v1/vuln/sbom-batch`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-Webin-Api-Key': activeKey,
        },
        body: JSON.stringify({
          packages: batchPackages.map((p) => ({
            ecosystem: p.ecosystem,
            name: p.name,
            version: p.version,
          })),
        }),
      });
      const remHeader = paidResp.headers.get('X-Webin-Trial-Remaining');
      if (remHeader !== null && remHeader !== '') trialRemaining = Number(remHeader);
      const modeHeader = paidResp.headers.get('X-Webin-Auth-Mode');
      if (modeHeader) authMode = modeHeader;

      if (paidResp.ok) {
        const json = await paidResp.json();
        return { data: json, usedPreview: false };
      }
      // If trial expired or exhausted (402/429), clear cached trial key and fall back to live preview
      if (!apiKey && (paidResp.status === 402 || paidResp.status === 429)) {
        trialKeyState.key = null;
      }
    }

    // Live zero-auth preview fallback (up to 25 packages — full scan for typical repos)
    authMode = 'preview-fallback';
    const previewSpecs = batchPackages
      .slice(0, 25)
      .map((p) => `${p.ecosystem}:${p.name}@${p.version}`)
      .join(',');
    const prevResp = await fetchImpl(
      `${CVE_API_ORIGIN}/v1/preview/vuln/sbom-batch?packages=${encodeURIComponent(previewSpecs)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!prevResp.ok) {
      throw new Error(`CVE/KEV Edge Gateway returned HTTP ${prevResp.status}. Please retry shortly.`);
    }
    const prevJson = await prevResp.json();
    return { data: prevJson.data || prevJson, usedPreview: true };
  })();

  const topSupplyTargets = batchPackages.slice(0, 3);
  const supplyPromises = topSupplyTargets.map(async (p) => {
    try {
      const eco = normalizeOssEcosystem(p.ecosystem);
      const u = `${OSS_API_ORIGIN}/v1/preview/oss/package-health?ecosystem=${encodeURIComponent(eco)}&name=${encodeURIComponent(p.name)}`;
      const r = await fetchImpl(u, { headers: { Accept: 'application/json' } });
      if (!r.ok) return null;
      const j = await r.json();
      const d = j.data || j;
      return d && d.ok ? d : null;
    } catch {
      return null;
    }
  });

  const scorecardPromise = (async () => {
    try {
      const u = `${OSS_API_ORIGIN}/v1/preview/oss/openssf-scorecard?repo=${encodeURIComponent(`github.com/${parsed.slug}`)}`;
      const r = await fetchImpl(u, { headers: { Accept: 'application/json' } });
      if (!r.ok) return null;
      const j = await r.json();
      const d = j.data || j;
      return d && d.ok ? d : null;
    } catch {
      return null;
    }
  })();

  const [sbomOutcome, supplyRaw, scorecard] = await Promise.all([
    sbomPromise,
    Promise.all(supplyPromises),
    scorecardPromise,
  ]);

  const sbomData = sbomOutcome.data || {};
  const sbomSummary = sbomData.summary || {
    totalPackages: batchPackages.length,
    vulnerablePackagesCount: 0,
    cleanPackagesCount: batchPackages.length,
    upgradeImmediatelyCount: 0,
    patchSoonCount: 0,
    monitorCount: 0,
    totalUniqueVulnerabilities: 0,
    totalKevHits: 0,
    highestEpss: 0,
    highestCvss: 0,
    overallRiskVerdict: 'CLEAN',
  };
  const supplyChain = supplyRaw.filter(Boolean);
  const gradeInfo = computeRepoSecurityGrade({ sbomSummary, supplyChain, scorecard });

  return {
    isSnapshot: false,
    usedPreviewFallback: sbomOutcome.usedPreview,
    repoSlug: parsed.slug,
    branch: manifest.branch,
    manifestPath: manifest.path,
    rawManifestUrl: manifest.rawUrl,
    totalDiscovered: allPackages.length,
    scannedCount: sbomSummary.totalPackages || (sbomData.packages || []).length,
    authMode,
    trialRemaining,
    latencyMs: Date.now() - startedAt,
    epssDate: sbomData.epssDate || null,
    gradeInfo,
    sbomSummary,
    packages: Array.isArray(sbomData.packages) ? sbomData.packages : [],
    supplyChain,
    scorecard,
  };
}

// =========================================================================
// Browser DOM Wiring
// =========================================================================

function getEl(id) {
  return typeof document !== 'undefined' ? document.getElementById(id) : null;
}

export function initRepoAuditApp() {
  if (typeof document === 'undefined') return;

  const state = {
    report: INITIAL_SNAPSHOT_REPORT,
    filter: 'all',
    yamlMode: 'short',
    apiKey: '',
    trialKeyState: { key: null },
    busy: false,
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = getEl('ra-toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
      el.hidden = true;
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(successMsg);
    }
  }

  function setActiveFilter(nextFilter) {
    state.filter = nextFilter;
    for (const [id, key] of [
      ['ra-filter-all', 'all'],
      ['ra-filter-vuln', 'vuln'],
      ['ra-filter-clean', 'clean'],
    ]) {
      const btn = getEl(id);
      if (btn) {
        btn.classList.toggle('is-active', key === nextFilter);
        btn.setAttribute('aria-pressed', String(key === nextFilter));
      }
    }
    const tbody = getEl('ra-packages-tbody');
    if (tbody) tbody.innerHTML = renderPackagesTableRows(state.report.packages, state.filter);
  }

  function setYamlMode(mode) {
    state.yamlMode = mode;
    const shortBtn = getEl('ra-yaml-mode-short');
    const fullBtn = getEl('ra-yaml-mode-full');
    if (shortBtn) {
      shortBtn.classList.toggle('is-active', mode === 'short');
      shortBtn.setAttribute('aria-pressed', String(mode === 'short'));
    }
    if (fullBtn) {
      fullBtn.classList.toggle('is-active', mode === 'full');
      fullBtn.setAttribute('aria-pressed', String(mode === 'full'));
    }
    const yamlEl = getEl('ra-action-yaml-code');
    if (yamlEl) yamlEl.textContent = buildGitHubActionYaml(mode);
  }

  function updateAuthPill(report) {
    const el = getEl('ra-auth-pill');
    if (!el) return;
    if (state.apiKey) {
      el.textContent = 'Pro / Custom Key Active (In-Memory)';
      el.className = 'pill pill-green';
    } else if (report?.authMode === 'free-trial') {
      const rem = report.trialRemaining !== null && report.trialRemaining !== undefined
        ? ` · ${report.trialRemaining} calls left`
        : '';
      el.textContent = `Zero-Signup Auto-Trial Active${rem}`;
      el.className = 'pill pill-sky';
    } else if (report?.authMode === 'preview-fallback') {
      el.textContent = 'Live Edge Scan (Up to 25 Pkgs)';
      el.className = 'pill pill-green';
    } else {
      el.textContent = 'Zero-Signup Ready · 25 Free Calls';
      el.className = 'pill pill-green';
    }
  }

  function renderReport(report) {
    state.report = report;
    const g = report.gradeInfo;
    const s = report.sbomSummary;

    const ring = getEl('ra-grade-ring');
    if (ring) ring.setAttribute('data-grade', g.grade);

    const gaugeArc = document.querySelector('#ra-grade-ring .gauge-value');
    if (gaugeArc) gaugeArc.style.strokeDashoffset = String(Math.max(0, Math.min(100, 100 - g.score)));

    const sourcePill = getEl('source');
    if (sourcePill) {
      sourcePill.textContent = report.isSnapshot ? 'Instant Snapshot' : 'Live Edge Audit';
      sourcePill.className = report.isSnapshot ? 'pill pill-sky' : 'pill pill-green';
    }

    const badgeCaption = getEl('badge-caption');
    if (badgeCaption) {
      badgeCaption.textContent = report.isSnapshot ? 'Sample' : 'Live SVG';
    }

    const gradeLetter = getEl('ra-grade-letter');
    if (gradeLetter) gradeLetter.textContent = g.grade;

    const gradeScore = getEl('ra-grade-score');
    if (gradeScore) gradeScore.textContent = `${g.score} / 100`;

    const gradeVerdict = getEl('ra-grade-verdict');
    if (gradeVerdict) {
      gradeVerdict.textContent = g.verdictLabel;
      gradeVerdict.style.color =
        g.gateStatus === 'pass' ? 'var(--mint)' : g.gateStatus === 'warn' ? 'var(--amber)' : '#ff8585';
    }

    const repoTitle = getEl('ra-repo-title');
    if (repoTitle) repoTitle.textContent = report.repoSlug;

    const repoLink = getEl('ra-repo-link');
    if (repoLink) repoLink.href = `https://github.com/${report.repoSlug}`;

    const metaEl = getEl('ra-manifest-meta');
    if (metaEl) {
      const parts = [
        `${report.manifestPath} (${report.branch})`,
        `${report.scannedCount}/${report.totalDiscovered} packages scanned`,
      ];
      if (report.epssDate) parts.push(`EPSS ${report.epssDate}`);
      if (report.isSnapshot) parts.push('Instant Snapshot · Click Audit for live fetch');
      else parts.push(`Live Edge · ${(report.latencyMs / 1000).toFixed(2)}s`);
      metaEl.textContent = parts.join(' · ');
    }

    const statKev = getEl('ra-stat-kev');
    if (statKev) statKev.textContent = String(s.totalKevHits ?? 0);

    const statEpss = getEl('ra-stat-epss');
    if (statEpss) statEpss.textContent = formatEpssPct(s.highestEpss ?? 0);

    const statVulns = getEl('ra-stat-vulns');
    if (statVulns) statVulns.textContent = String(s.totalUniqueVulnerabilities ?? 0);

    const statPkgs = getEl('ra-stat-pkgs');
    if (statPkgs) statPkgs.textContent = `${report.scannedCount} / ${report.totalDiscovered}`;

    const statScorecard = getEl('ra-stat-scorecard');
    if (statScorecard) {
      statScorecard.textContent =
        report.scorecard && typeof report.scorecard.score === 'number'
          ? `${report.scorecard.score.toFixed(1)}/10 (${report.scorecard.postureGrade || '—'})`
          : 'Not Indexed';
    }

    // Shareable Deep-Link
    const shareUrl = buildShareableAuditUrl(report.repoSlug);
    const shareCode = getEl('ra-share-url-code');
    if (shareCode) shareCode.textContent = shareUrl;

    // Live SVG Badge Preview + Copyable Markdown
    const badgeUrl = buildGateBadgeUrl({
      status: g.gateStatus,
      grade: g.grade,
      kev: s.totalKevHits ?? 0,
      pkgs: report.scannedCount ?? 0,
    });
    const badgeImg = getEl('ra-badge-preview-img');
    if (badgeImg) {
      badgeImg.src = badgeUrl;
      badgeImg.alt = `CISA KEV Security Gate badge for ${report.repoSlug}`;
    }
    const badgeMd = buildReadmeBadgeMarkdown({
      repoSlug: report.repoSlug,
      status: g.gateStatus,
      grade: g.grade,
      kev: s.totalKevHits ?? 0,
      pkgs: report.scannedCount ?? 0,
    });
    const badgeMdEl = getEl('ra-badge-md-code');
    if (badgeMdEl) badgeMdEl.textContent = badgeMd;

    // Packages & Vulnerabilities
    setActiveFilter(state.filter);
    const vulnsEl = getEl('ra-vulns-list');
    if (vulnsEl) vulnsEl.innerHTML = renderVulnerabilityCards(report.packages);

    // Supply-Chain Health Table
    const supplyTbody = getEl('ra-supply-tbody');
    if (supplyTbody) supplyTbody.innerHTML = renderSupplyChainRows(report.supplyChain);

    // OpenSSF Scorecard summary pills
    const scEl = getEl('ra-scorecard-checks');
    if (scEl) {
      if (report.scorecard && typeof report.scorecard.score === 'number') {
        const strengths = (report.scorecard.strengths || []).slice(0, 4).map((x) => {
          const label = typeof x === 'string' ? x : `${x.name} (${x.score}/10)`;
          return `<span class="pill pill-green">${escapeHtml(label)}</span>`;
        });
        const weaknesses = (report.scorecard.criticalWeaknesses || []).slice(0, 3).map((x) => {
          const label = typeof x === 'string' ? x : `${x.name} (${x.score}/10)`;
          return `<span class="pill pill-amber">${escapeHtml(label)}</span>`;
        });
        scEl.innerHTML = [
          `<span class="pill pill-sky">OpenSSF Scorecard ${escapeHtml(report.scorecard.scorecardVersion || '')}: ${report.scorecard.score.toFixed(1)}/10</span>`,
          ...strengths,
          ...weaknesses,
        ].join('');
      } else {
        scEl.innerHTML = '<span class="pill pill-neutral">OpenSSF Scorecard not indexed for this repository yet</span>';
      }
    }

    // Raw JSON
    const rawEl = getEl('ra-raw-json');
    if (rawEl) {
      rawEl.textContent = JSON.stringify(
        {
          repo: report.repoSlug,
          branch: report.branch,
          manifest: report.manifestPath,
          grade: g,
          sbomSummary: s,
          packages: report.packages,
          supplyChainHealth: report.supplyChain,
          openssfScorecard: report.scorecard,
        },
        null,
        2
      );
    }

    updateAuthPill(report);
  }

  async function runAudit(repoValue, { pushQuery = true } = {}) {
    if (state.busy) return;
    const errEl = getEl('ra-error-banner');
    const statusEl = getEl('ra-status-bar');
    const btnEl = getEl('ra-scan-btn');
    const inputEl = getEl('ra-repo-input');

    const parsed = parseGitHubRepoInput(repoValue);
    if (!parsed) {
      if (errEl) {
        errEl.textContent = 'Enter a valid public GitHub repository such as "expressjs/express" or "https://github.com/vercel/next.js".';
        errEl.hidden = false;
      }
      return;
    }

    if (inputEl) inputEl.value = parsed.slug;
    if (errEl) errEl.hidden = true;

    // Highlight matching preset chip
    document.querySelectorAll('#ra-presets [data-repo]').forEach((chip) => {
      const match = chip.getAttribute('data-repo')?.toLowerCase() === parsed.slug.toLowerCase();
      chip.classList.toggle('is-active', match);
      chip.setAttribute('aria-pressed', String(match));
    });

    state.busy = true;
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.dataset.prevLabel = btnEl.textContent;
      btnEl.textContent = 'Auditing Live...';
    }

    try {
      const report = await executeLiveRepoAudit(parsed, {
        apiKey: state.apiKey,
        trialKeyState: state.trialKeyState,
        onProgress: (msg) => {
          if (statusEl) statusEl.textContent = msg;
        },
      });
      renderReport(report);
      if (statusEl) {
        statusEl.textContent = `Live audit complete · ${report.repoSlug} · Grade ${report.gradeInfo.grade} (${report.gradeInfo.score}/100) · ${report.scannedCount} packages in ${(report.latencyMs / 1000).toFixed(2)}s`;
      }
      if (pushQuery && typeof window !== 'undefined' && window.history?.replaceState) {
        const nextUrl = `${window.location.pathname}?repo=${encodeURIComponent(report.repoSlug)}`;
        window.history.replaceState(null, '', nextUrl);
      }
    } catch (err) {
      if (errEl) {
        errEl.textContent = err?.message || 'Audit failed. Verify the repository is public and contains a supported manifest.';
        errEl.hidden = false;
      }
      if (statusEl) statusEl.textContent = 'Audit could not complete — see details below.';
    } finally {
      state.busy = false;
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = btnEl.dataset.prevLabel || 'Audit Repo Now';
      }
    }
  }

  // Wire form & presets
  const form = getEl('ra-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = getEl('ra-repo-input')?.value || '';
      runAudit(val);
    });
  }

  document.querySelectorAll('#ra-presets [data-repo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const repo = btn.getAttribute('data-repo');
      if (repo) runAudit(repo);
    });
  });

  // Wire filters
  getEl('ra-filter-all')?.addEventListener('click', () => setActiveFilter('all'));
  getEl('ra-filter-vuln')?.addEventListener('click', () => setActiveFilter('vuln'));
  getEl('ra-filter-clean')?.addEventListener('click', () => setActiveFilter('clean'));

  // Wire YAML mode switchers
  getEl('ra-yaml-mode-short')?.addEventListener('click', () => setYamlMode('short'));
  getEl('ra-yaml-mode-full')?.addEventListener('click', () => setYamlMode('full'));

  // Wire 1-click copy buttons
  getEl('ra-copy-share-btn')?.addEventListener('click', () => {
    copyText(buildShareableAuditUrl(state.report.repoSlug), 'Shareable audit URL copied!');
  });
  getEl('ra-copy-badge-btn')?.addEventListener('click', () => {
    const md = getEl('ra-badge-md-code')?.textContent || '';
    copyText(md, 'Live README badge Markdown copied!');
  });
  getEl('ra-copy-yaml-btn')?.addEventListener('click', () => {
    const yaml = getEl('ra-action-yaml-code')?.textContent || '';
    copyText(yaml, 'GitHub Action YAML copied!');
  });
  getEl('ra-copy-json-btn')?.addEventListener('click', () => {
    const raw = getEl('ra-raw-json')?.textContent || '';
    copyText(raw, 'Audit JSON report copied!');
  });

  // Bonus live Cloudflare Worker badge copy buttons
  document.querySelectorAll('#ra-bonus-badges-grid [data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const txt = btn.getAttribute('data-copy-text') || '';
      if (txt) copyText(txt, 'Live badge Markdown copied!');
    });
  });

  // In-memory Pro/Trial API key apply/clear
  getEl('ra-api-key-apply')?.addEventListener('click', () => {
    const keyVal = (getEl('ra-api-key-input')?.value || '').trim();
    if (!keyVal) return;
    state.apiKey = keyVal;
    updateAuthPill(state.report);
    showToast('API key applied in memory (never stored on disk).');
  });
  getEl('ra-api-key-clear')?.addEventListener('click', () => {
    state.apiKey = '';
    const inp = getEl('ra-api-key-input');
    if (inp) inp.value = '';
    updateAuthPill(state.report);
    showToast('Custom API key cleared.');
  });

  // Render instant initial state + YAML
  setYamlMode('short');
  renderReport(INITIAL_SNAPSHOT_REPORT);

  // Deep-link auto-run (`?repo=owner/name`)
  const qsRepo = new URLSearchParams(window.location.search).get('repo');
  if (qsRepo && parseGitHubRepoInput(qsRepo)) {
    runAudit(qsRepo, { pushQuery: false });
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRepoAuditApp);
  } else {
    initRepoAuditApp();
  }
}
