// Webin Studio — Zero-Signup Instant GitHub Repo Security & Supply-Chain Auditor
// Fetches public repo manifests directly from raw.githubusercontent.com (CORS-friendly),
// reuses a shared WEBIN_TRIAL_... key via localStorage (never persisting paid WEBIN_API_... keys),
// samples polyglot ecosystems proportionally, separates declared floor ranges (>=/^/~) from exact pins,
// and grades strictly on CISA KEV + FIRST EPSS (>= 50%) with honest partial-scan disclosure.

import {
  clearStoredTrialKey,
  isTrialApiKey,
  loadStoredTrialKey,
  saveStoredTrialKey,
  updateStoredTrialRemaining,
} from './trial-key-widget.js';

export const CVE_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const OSS_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const CLOUD_STATUS_ORIGIN = 'https://api.webinstudio.co.kr';
export const PORTAL_BASE_URL = 'https://webinstudio-plugins.github.io/webin-studio-products';
export const REPO_AUDIT_PAGE_URL = `${PORTAL_BASE_URL}/repo-audit.html`;
export const POLAR_PRO_URL = 'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K';
export const SBOM_ACTION_REPO_URL = 'https://github.com/webinstudio-plugins/cve-kev-sbom-gate-action';
export const CLOUD_ACTION_REPO_URL = 'https://github.com/webinstudio-plugins/ai-stack-health-gate-action';

export const REPO_PRESETS = [
  { repo: 'vitejs/vite', label: 'Vite', ecosystem: 'npm', tag: 'Build Tool' },
  { repo: 'langchain-ai/langchain', label: 'LangChain', ecosystem: 'PyPI', tag: 'AI Agent SDK' },
  { repo: 'vercel/next.js', label: 'Next.js', ecosystem: 'npm', tag: 'Web Framework' },
  { repo: 'modelcontextprotocol/servers', label: 'MCP Servers', ecosystem: 'npm', tag: 'MCP Spec' },
  { repo: 'openai/openai-python', label: 'OpenAI SDK', ecosystem: 'PyPI', tag: 'LLM SDK' },
  { repo: 'expressjs/express', label: 'Express', ecosystem: 'npm', tag: 'Node HTTP' },
];

// Monorepo & preferred manifest hints for fast 1-hop raw.githubusercontent.com discovery
const KNOWN_MANIFEST_HINTS = {
  'vitejs/vite': [{ branch: 'main', path: 'packages/vite/package.json' }],
  'vercel/next.js': [
    { branch: 'canary', path: 'packages/next/package.json' },
  ],
  'langchain-ai/langchain': [
    { branch: 'master', path: 'libs/core/pyproject.toml' },
    { branch: 'master', path: 'libs/langchain/pyproject.toml' },
  ],
  'open-webui/open-webui': [
    { branch: 'main', path: 'package.json' },
    { branch: 'main', path: 'pyproject.toml' },
    { branch: 'main', path: 'backend/requirements.txt' },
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
  'pyproject.toml',
  'requirements.txt',
  'backend/requirements.txt',
  'backend/pyproject.toml',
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

/**
 * Classifies a dependency specifier as either an exact pin (`==` / exact semver / lockfile)
 * or a declared lower-bound floor range (`>=`, `^`, `~`, `~=`, `>`, comma ranges).
 */
export function classifyVersionSpec(rawSpec, filename = '') {
  const lowerFile = String(filename || '').toLowerCase();
  if (
    lowerFile.endsWith('cargo.lock') ||
    lowerFile.endsWith('package-lock.json') ||
    lowerFile.endsWith('go.mod')
  ) {
    return 'exact';
  }
  const spec = String(rawSpec ?? '').trim();
  if (!spec) return 'range-floor';
  if (/^(?:===|==)\s*\d/.test(spec)) return 'exact';
  if (/(?:>=|~=|<=|\^|~|>|<|\*|,|\|\||\s-\s)/.test(spec)) return 'range-floor';
  if (/^v?\d+\.\d+(?:\.\d+)?(?:-[A-Za-z0-9.-]+)?$/.test(spec)) return 'exact';
  return 'range-floor';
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
      const cleanSpec = rawSpec.trim();
      pkgs.push({
        ecosystem: 'npm',
        name,
        version,
        rawSpec: cleanSpec,
        specKind: classifyVersionSpec(cleanSpec, 'package.json'),
        isDev,
      });
    }
  }
  return pkgs;
}

export function parseRequirementsTxtManifest(text) {
  const seen = new Set();
  const pkgs = [];
  for (const rawLine of String(text ?? '').split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line || line.startsWith('-') || line.startsWith('git+') || /^https?:/i.test(line)) continue;
    const m = line.match(/^([A-Za-z0-9_.-]+)(?:\[[^\]]+\])?\s*((?:===|==|>=|~=|<=|>|<)[^;]+)?/);
    if (!m) continue;
    const name = m[1];
    const specPart = (m[2] || '').trim();
    const version = extractCleanVersion(specPart);
    if (!version) continue;
    const key = `PyPI:${name.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    pkgs.push({
      ecosystem: 'PyPI',
      name,
      version,
      rawSpec: specPart || line,
      specKind: classifyVersionSpec(specPart, 'requirements.txt'),
    });
  }
  return pkgs;
}

export function parsePyprojectTomlManifest(text) {
  const seen = new Set();
  const pkgs = [];
  const src = String(text ?? '');

  const addPyPkg = (name, specStr) => {
    if (!name || name.toLowerCase() === 'python') return;
    const cleanSpec = String(specStr ?? '').trim();
    const version = extractCleanVersion(cleanSpec);
    if (!version) return;
    const key = `PyPI:${name.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    pkgs.push({
      ecosystem: 'PyPI',
      name,
      version,
      rawSpec: cleanSpec,
      specKind: classifyVersionSpec(cleanSpec, 'pyproject.toml'),
    });
  };

  // 1. PEP 621 dependencies = [ "..." ]
  const depBlockMatches = [...src.matchAll(/\bdependencies\s*=\s*\[((?:"[^"]*"|'[^']*'|[^\]"'])*)\]/g)];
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
    pkgs.push({ ecosystem: 'Go', name, version, rawSpec: m[2], specKind: 'exact' });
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
      const key = `crates.io:${nameM[1].toLowerCase()}@${verM[1]}`;
      if (seen.has(key)) continue;
      seen.add(key);
      pkgs.push({ ecosystem: 'crates.io', name: nameM[1], version: verM[1], rawSpec: verM[1], specKind: 'exact' });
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
          pkgs.push({
            ecosystem: 'crates.io',
            name: simple[1],
            version: ver,
            rawSpec: simple[2],
            specKind: classifyVersionSpec(simple[2], 'Cargo.toml'),
          });
        }
        continue;
      }
      const tbl = line.match(/^([A-Za-z0-9_-]+)\s*=\s*\{[^}]*version\s*=\s*"([^"]+)"/);
      if (tbl) {
        const ver = extractCleanVersion(tbl[2]);
        if (ver && !seen.has(`crates.io:${tbl[1]}`)) {
          seen.add(`crates.io:${tbl[1]}`);
          pkgs.push({
            ecosystem: 'crates.io',
            name: tbl[1],
            version: ver,
            rawSpec: tbl[2],
            specKind: classifyVersionSpec(tbl[2], 'Cargo.toml'),
          });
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

function mergeManifestHits(hits) {
  const pkgMap = new Map();
  const manifestPaths = [];
  const ecosystemTotals = {};

  for (const hit of hits) {
    if (!hit || !Array.isArray(hit.packages) || hit.packages.length === 0) continue;
    if (!manifestPaths.includes(hit.path)) manifestPaths.push(hit.path);
    for (const pkg of hit.packages) {
      const key = `${pkg.ecosystem}:${String(pkg.name || '').toLowerCase()}`;
      const existing = pkgMap.get(key);
      // Prefer exact pins over range-floor specs when the same dependency appears in both pyproject.toml & requirements.txt
      if (!existing || (existing.specKind === 'range-floor' && pkg.specKind === 'exact')) {
        pkgMap.set(key, pkg);
      }
    }
  }

  const packages = [...pkgMap.values()];
  for (const pkg of packages) {
    ecosystemTotals[pkg.ecosystem] = (ecosystemTotals[pkg.ecosystem] || 0) + 1;
  }

  return {
    branch: hits[0]?.branch || 'main',
    path: manifestPaths.join(' + '),
    manifestPaths,
    rawUrl: hits[0]?.rawUrl || '',
    packages,
    ecosystemTotals,
  };
}

function pickEvenlyAcrossList(items, count) {
  if (count <= 0 || !Array.isArray(items) || items.length === 0) return [];
  if (items.length <= count) return items.slice();
  const out = [];
  const step = items.length / count;
  for (let i = 0; i < count; i += 1) {
    const idx = Math.min(items.length - 1, Math.floor(i * step));
    out.push(items[idx]);
  }
  return out;
}

/**
 * Samples up to `cap` packages proportionally across ALL detected ecosystems
 * (preventing polyglot repos like open-webui from scanning 0% Python / 100% @-scoped npm!).
 * Within each ecosystem, balances unscoped core packages and @-scoped packages evenly across A-Z.
 */
export function sampleBalancedPackages(allPackages = [], cap = 25) {
  const list = Array.isArray(allPackages) ? allPackages : [];
  if (list.length <= cap) return list.slice();

  const byEco = new Map();
  for (const pkg of list) {
    const eco = pkg.ecosystem || 'npm';
    if (!byEco.has(eco)) byEco.set(eco, []);
    byEco.get(eco).push(pkg);
  }

  const ecosystems = [...byEco.entries()];
  const total = list.length;

  // Allocate proportional quotas using largest-remainder method, guaranteeing >=1 slot per ecosystem
  const quotas = ecosystems.map(([eco, pkgs]) => {
    const exact = (pkgs.length / total) * cap;
    const base = Math.min(pkgs.length, Math.max(1, Math.floor(exact)));
    return { eco, pkgs, exact, quota: base, remainder: exact - Math.floor(exact) };
  });

  let allocated = quotas.reduce((sum, q) => sum + q.quota, 0);
  // Trim if many ecosystems caused base sum > cap
  while (allocated > cap) {
    const shrinkable = quotas.filter((q) => q.quota > 1).sort((a, b) => a.remainder - b.remainder);
    if (shrinkable.length === 0) break;
    shrinkable[0].quota -= 1;
    allocated -= 1;
  }
  // Distribute leftover slots to largest remainders
  while (allocated < cap) {
    const growable = quotas
      .filter((q) => q.quota < q.pkgs.length)
      .sort((a, b) => b.remainder - a.remainder || b.pkgs.length - a.pkgs.length);
    if (growable.length === 0) break;
    growable[0].quota += 1;
    growable[0].remainder -= 1;
    allocated += 1;
  }

  const sampled = [];
  for (const { pkgs, quota } of quotas) {
    if (pkgs.length <= quota) {
      sampled.push(...pkgs);
      continue;
    }
    // Split unscoped vs @-scoped packages so core runtime deps aren't drowned out by @types/@tiptap prefixes
    const unscoped = pkgs.filter((p) => !String(p.name || '').startsWith('@'));
    const scoped = pkgs.filter((p) => String(p.name || '').startsWith('@'));
    if (unscoped.length > 0 && scoped.length > 0) {
      const unscopedTarget = Math.min(
        unscoped.length,
        Math.max(1, Math.round((unscoped.length / pkgs.length) * quota))
      );
      const scopedTarget = Math.min(scoped.length, quota - unscopedTarget);
      const extraUnscoped = quota - unscopedTarget - scopedTarget;
      sampled.push(...pickEvenlyAcrossList(unscoped, unscopedTarget + extraUnscoped));
      sampled.push(...pickEvenlyAcrossList(scoped, scopedTarget));
    } else {
      sampled.push(...pickEvenlyAcrossList(pkgs, quota));
    }
  }

  return sampled.slice(0, cap);
}

/**
 * Fetches manifests directly from raw.githubusercontent.com (zero GitHub API auth needed).
 * Detects polyglot repos (e.g., package.json + pyproject.toml + backend/requirements.txt) in one branch wave.
 */
export async function fetchPublicRepoManifest(repoInput, fetchImpl = fetch) {
  const parsed = typeof repoInput === 'string' ? parseGitHubRepoInput(repoInput) : repoInput;
  if (!parsed) {
    throw new Error('Enter a valid public GitHub repository like "expressjs/express" or "https://github.com/vercel/next.js".');
  }

  const keyLower = parsed.slug.toLowerCase();

  const probeWave = async (wave) => {
    const settled = await Promise.allSettled(
      wave.map(async (c) => {
        const rawUrl = `https://raw.githubusercontent.com/${parsed.owner}/${parsed.repo}/${c.branch}/${c.path}`;
        const opts = typeof AbortSignal !== 'undefined' && AbortSignal.timeout
          ? { signal: AbortSignal.timeout(8000) }
          : {};
        const resp = await fetchImpl(rawUrl, opts);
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

  // 1. Probe explicit path hint or known monorepo/polyglot hints FIRST
  const hintList = [];
  if (parsed.branchHint && parsed.pathHint) {
    hintList.push({ branch: parsed.branchHint, path: parsed.pathHint });
  }
  for (const hint of KNOWN_MANIFEST_HINTS[keyLower] || []) {
    if (!hintList.some((h) => h.branch === hint.branch && h.path === hint.path)) {
      hintList.push(hint);
    }
  }

  if (hintList.length > 0) {
    const hintHits = await probeWave(hintList);
    const withPackages = hintHits.filter((h) => h.packages.length > 0);
    if (withPackages.length > 0) {
      // Group by branch, pick the branch with the richest combined polyglot coverage
      const firstBranch = withPackages[0].branch;
      const sameBranchHits = withPackages.filter((h) => h.branch === firstBranch);
      return { repo: parsed, ...mergeManifestHits(sameBranchHits) };
    }
    if (hintHits.length > 0) bestFallback = { repo: parsed, ...hintHits[0] };
  }

  // 2. Probe one branch at a time across ALL root + backend polyglot manifests (stops immediately on first hit branch!)
  const branches = [...new Set([parsed.branchHint, 'main', 'master'].filter(Boolean))];
  for (const br of branches) {
    const wave = ROOT_MANIFEST_CANDIDATES
      .filter((file) => !hintList.some((h) => h.branch === br && h.path === file))
      .map((file) => ({ branch: br, path: file }));
    if (wave.length === 0) continue;

    const hits = await probeWave(wave);
    const withPackages = hits.filter((h) => h.packages.length > 0);
    if (withPackages.length > 0) {
      return { repo: parsed, ...mergeManifestHits(withPackages) };
    }
    if (!bestFallback && hits.length > 0) {
      bestFallback = { repo: parsed, ...hits[0] };
    }
  }

  if (bestFallback) {
    throw new Error(
      `Found ${bestFallback.path} on ${parsed.slug} (${bestFallback.branch}), but it had zero versioned registry dependencies to audit.`
    );
  }

  const error = new Error(
    `Could not locate package.json, requirements.txt, pyproject.toml, go.mod, or Cargo.lock on public repo "${parsed.slug}". For private repos or full lockfile scans, run our zero-dependency MIT GitHub Action.`
  );
  error.code = 'PUBLIC_MANIFEST_UNAVAILABLE';
  throw error;
}

/**
 * Aligns a gateway-scanned package report strictly with Webin Studio's KEV + EPSS (>=50%) thesis
 * and tags declared lower-bound floor ranges (>=, ^, ~) separately from exact pins (== / lockfile).
 */
export function alignPackageWithThesis(pkg = {}, parsedMeta = null) {
  const specKind = parsedMeta?.specKind || pkg.specKind || 'exact';
  const rawSpec = parsedMeta?.rawSpec || pkg.rawSpec || `@${pkg.version || 'latest'}`;
  const vulnCount = Number(pkg.vulnerabilitiesCount || 0);
  const kevCount = Number(pkg.kevCount || 0);
  const maxEpss = Number(pkg.maxEpss || 0);

  let thesisVerdict;
  let thesisVerdictLabel;
  let thesisPillClass;

  if (pkg.found === false && !vulnCount && !kevCount) {
    thesisVerdict = 'UNKNOWN';
    thesisVerdictLabel = 'NOT VERIFIED';
    thesisPillClass = 'pill-neutral';
  } else if (kevCount > 0) {
    thesisVerdict = 'BLOCK_CISA_KEV';
    thesisVerdictLabel = 'CISA KEV · UPGRADE';
    thesisPillClass = 'pill-red';
  } else if (maxEpss >= 0.5) {
    thesisVerdict = 'HIGH_EPSS';
    thesisVerdictLabel = 'EPSS >= 50% · UPGRADE';
    thesisPillClass = 'pill-red';
  } else if (vulnCount > 0 && specKind === 'range-floor') {
    thesisVerdict = 'FLOOR_ADVISORY';
    thesisVerdictLabel = 'FLOOR RANGE ADVISORY';
    thesisPillClass = 'pill-sky';
  } else if (vulnCount > 0) {
    thesisVerdict = 'LOW_EPSS_ADVISORY';
    thesisVerdictLabel = 'LOW-EPSS ADVISORY';
    thesisPillClass = 'pill-amber';
  } else {
    thesisVerdict = 'CLEAN';
    thesisVerdictLabel = 'NO KNOWN CVE';
    thesisPillClass = 'pill-green';
  }

  return {
    ...pkg,
    specKind,
    rawSpec,
    thesisVerdict,
    thesisVerdictLabel,
    thesisPillClass,
  };
}

/**
 * Computes institutional A-F Security Grade (0-100) aligned strictly with the CISA KEV + EPSS (>=50%) thesis.
 * Separates declared lower-bound floor ranges (>=/^/~) from exact pins so non-KEV, low-EPSS minimum floor CVEs
 * (e.g. PyYAML>=5.3.0 at 6.2% EPSS) never falsely tank a repo to Grade C.
 * Flags partial scans honestly whenever totalDiscovered > scannedCount.
 */
export function computeRepoSecurityGrade({
  sbomSummary = {},
  packages = null,
  supplyChain = [],
  scorecard = null,
  totalDiscovered = null,
  scannedCount = null,
} = {}) {
  const hasPackages = Array.isArray(packages);
  const discNum = Number(totalDiscovered);
  const scanNum = Number(scannedCount);
  const isPartialScan =
    Number.isFinite(discNum) && Number.isFinite(scanNum) && discNum > 0 && scanNum > 0 && discNum > scanNum;

  const kevHits = hasPackages
    ? Math.max(Number(sbomSummary.totalKevHits || 0), packages.reduce((acc, p) => acc + Number(p.kevCount || 0), 0))
    : Number(sbomSummary.totalKevHits || 0);
  const highestEpss = hasPackages
    ? packages.reduce((mx, p) => Math.max(mx, Number(p.maxEpss || 0)), Number(sbomSummary.highestEpss || 0))
    : Number(sbomSummary.highestEpss || 0);
  const totalVulns = Number(sbomSummary.totalUniqueVulnerabilities || 0);

  let highEpssCount = 0;
  let exactLowEpssCount = 0;
  let floorAdvisoryCount = 0;
  let score = 100;

  if (hasPackages) {
    for (const p of packages) {
      const k = Number(p.kevCount || 0);
      const epss = Number(p.maxEpss || 0);
      const v = Number(p.vulnerabilitiesCount || 0);
      if (k > 0) continue;
      if (epss >= 0.5) {
        highEpssCount += 1;
      } else if (v > 0) {
        if (p.specKind === 'range-floor') floorAdvisoryCount += 1;
        else exactLowEpssCount += 1;
      }
    }
    if (!kevHits && highestEpss >= 0.5) highEpssCount = Math.max(1, highEpssCount);
    score -= kevHits * 45;
    score -= highEpssCount * 20;
    if (highestEpss >= 0.5) score -= 14;
    else if (highestEpss >= 0.25) score -= 5;
    score -= Math.min(9, exactLowEpssCount * 3);
    score -= Math.min(4, floorAdvisoryCount * 2);
  } else {
    const immediateCount = Number(sbomSummary.upgradeImmediatelyCount || 0);
    const patchSoonCount = Number(sbomSummary.patchSoonCount || 0);
    const monitorCount = Number(sbomSummary.monitorCount || 0);
    if (kevHits === 0 && highestEpss >= 0.5) highEpssCount = Math.max(1, immediateCount);
    score -= kevHits * 45;
    score -= immediateCount * 18;
    score -= patchSoonCount * 8;
    score -= monitorCount * 3;
    if (highestEpss >= 0.5) score -= 14;
    else if (highestEpss >= 0.1) score -= 6;
  }

  for (const pkg of Array.isArray(supplyChain) ? supplyChain : []) {
    if (pkg?.isDeprecated) score -= 8;
    else if (typeof pkg?.healthScore === 'number' && pkg.healthScore < 55) score -= 5;
  }

  if (typeof scorecard?.score === 'number' && Number.isFinite(scorecard.score)) {
    if (scorecard.score < 4) score -= 5;
    else if (scorecard.score >= 8 && kevHits === 0 && highEpssCount === 0) score = Math.min(100, score + 2);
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
  } else if (highEpssCount > 0) {
    grade = score >= 68 ? 'C' : 'D';
    gateStatus = 'warn';
    verdictLabel = `HIGH EPSS (>=50%) · ${highEpssCount} PKG(S) TO UPGRADE`;
  } else if (score >= 90) {
    grade = 'A';
    gateStatus = isPartialScan ? 'partial' : 'pass';
    verdictLabel = isPartialScan
      ? `PARTIAL SAMPLE · 0 KEV (${scanNum}/${discNum} DEPS)`
      : floorAdvisoryCount > 0 && exactLowEpssCount === 0
        ? `PASS · 0 KEV (${floorAdvisoryCount} FLOOR ADVISORY)`
        : totalVulns === 0
          ? 'PASS · ZERO KNOWN CVES'
          : 'PASS · ZERO CISA KEV';
  } else if (score >= 80) {
    grade = 'B';
    gateStatus = isPartialScan ? 'partial' : 'pass';
    verdictLabel = isPartialScan
      ? `PARTIAL SAMPLE · 0 KEV (${scanNum}/${discNum} DEPS)`
      : 'PASS · LOW RESIDUAL RISK';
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
    isPartialScan,
    scannedCount: Number.isFinite(scanNum) ? scanNum : null,
    totalDiscovered: Number.isFinite(discNum) ? discNum : null,
    floorAdvisoryCount,
    highEpssCount,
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

export function buildRepoBadgeUrl(repoSlug) {
  const parsed = parseGitHubRepoInput(repoSlug);
  if (!parsed) return `${CVE_API_ORIGIN}/badge/repo/expressjs/express.svg`;
  return `${CVE_API_ORIGIN}/badge/repo/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}.svg`;
}

export function buildReadmeBadgeMarkdown({ repoSlug, status = 'pass', grade = 'A', kev = 0, pkgs = 0 } = {}) {
  const targetSlug = parseGitHubRepoInput(repoSlug)?.slug || 'expressjs/express';
  const badgeUrl = buildRepoBadgeUrl(targetSlug);
  const auditUrl = buildShareableAuditUrl(targetSlug);
  return `[![Security Grade](${badgeUrl})](${auditUrl})`;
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
    '- uses: webinstudio-plugins/cve-kev-sbom-gate-action@v1',
    '  with:',
    "    fail-on-kev: 'true'",
    "    epss-threshold: '0.5'",
  ].join('\n');
}

export function buildPrivateRepoActionYaml() {
  return [buildGitHubActionYaml('short'), '    webin-api-key: ${{ secrets.WEBIN_API_KEY }}'].join('\n');
}

function epssPercentage(score) {
  return Number.isFinite(Number(score)) ? (Number(score) * 100).toFixed(1) : '0.0';
}

export function formatEpssPct(score) {
  return `${epssPercentage(score)}%`;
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

function recommendedFix(pkg) {
  if (pkg.recommendedUpgradeVersion) return pkg.recommendedUpgradeVersion;
  if (pkg.found === false) return 'Verify package';
  if (!Number(pkg.vulnerabilitiesCount)) return 'No known CVE';
  return pkg.specKind === 'range-floor' ? 'Verify lockfile' : 'Check advisory';
}

export function renderPackagesTableRows(packages = [], filter = 'all', { isReadyState = false } = {}) {
  if (isReadyState) {
    return '<tr><td colspan="6" class="ra-empty-cell">Enter any public GitHub repo above to run a live scan.</td></tr>';
  }

  const rows = (Array.isArray(packages) ? packages : []).filter((p) => {
    if (filter === 'vuln') return (p.vulnerabilitiesCount || 0) > 0;
    if (filter === 'clean') return p.found !== false && (p.vulnerabilitiesCount || 0) === 0;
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
      const aligned = p.thesisVerdict ? p : alignPackageWithThesis(p);
      const verdictClass = aligned.thesisPillClass || 'pill-green';
      const verdictText = aligned.thesisVerdictLabel || 'NO KNOWN CVE';
      const vulnCount = Number(aligned.vulnerabilitiesCount || 0);
      const kevCount = Number(aligned.kevCount || 0);
      const maxEpss = Number(aligned.maxEpss || 0);
      const isFloor = aligned.specKind === 'range-floor';
      const cveCell =
        kevCount > 0
          ? `<span class="pill pill-red">${vulnCount} CVE · ${kevCount} KEV</span>`
          : vulnCount > 0 && maxEpss >= 0.5
            ? `<span class="pill pill-red">${vulnCount} CVE · High EPSS</span>`
            : vulnCount > 0 && isFloor
              ? `<span class="pill pill-sky">${vulnCount} CVE (Floor)</span>`
              : vulnCount > 0
                ? `<span class="pill pill-amber">${vulnCount} CVE</span>`
                : `<span class="pill pill-green">0 CVE</span>`;
      const fixVer = aligned.recommendedUpgradeVersion
        ? `<code>${escapeHtml(aligned.recommendedUpgradeVersion)}</code>`
        : `<span class="muted">${recommendedFix(aligned)}</span>`;
      const verLabel = isFloor && aligned.rawSpec && !aligned.rawSpec.startsWith('@')
        ? aligned.rawSpec
        : `@${aligned.version || 'latest'}`;
      const specBadge = isFloor
        ? '<span class="spec-tag spec-floor" title="Declared minimum lower bound in manifest">floor range</span>'
        : '<span class="spec-tag spec-exact" title="Exact pinned version">pinned</span>';

      return [
        '<tr>',
        `<td><span class="eco-tag">${escapeHtml(aligned.ecosystem || 'npm')}</span></td>`,
        `<td><strong>${escapeHtml(aligned.name)}</strong> <code class="ver-tag">${escapeHtml(verLabel)}</code> ${specBadge}</td>`,
        `<td><span class="pill ${escapeHtml(verdictClass)}">${escapeHtml(verdictText)}</span></td>`,
        `<td>${cveCell}</td>`,
        `<td class="td-num">${escapeHtml(formatEpssPct(maxEpss))}</td>`,
        `<td>${fixVer}</td>`,
        '</tr>',
      ].join('');
    })
    .join('');
}

function prioritizedFindings(packages) {
  const findings = [];
  for (const pkg of Array.isArray(packages) ? packages : []) {
    for (const v of Array.isArray(pkg.topVulnerabilities) ? pkg.topVulnerabilities : []) {
      findings.push({
        pkgName: `${pkg.ecosystem}:${pkg.name}@${pkg.version}`,
        rawSpec: pkg.rawSpec || `@${pkg.version}`,
        specKind: pkg.specKind || 'exact',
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

  return findings.sort((a, b) => {
    if (a.inCisaKev !== b.inCisaKev) return a.inCisaKev ? -1 : 1;
    return (Number(b.epssScore) || 0) - (Number(a.epssScore) || 0);
  });
}

function markdownRow(...cells) {
  const values = cells.map((cell) => String(cell ?? '—')
    .replace(/[\r\n]+/g, ' ')
    .replace(/([\\|`*[\]~])/g, '\\$1')
    .replace(/</g, '&lt;'));
  return `| ${values.join(' | ')} |`;
}

export function formatAuditMarkdownReport(report) {
  const { repoSlug, gradeInfo: grade, sbomSummary: summary, scorecard, packages = [] } = report;
  const findings = prioritizedFindings(packages);
  const lines = [
    `# Webin Studio Security Audit — ${repoSlug}`, '',
    '| Metric | Result |',
    '| --- | --- |',
    markdownRow('Security Grade', `${grade.grade} (${grade.score}/100)`),
    markdownRow('Verdict', grade.verdictLabel),
    markdownRow('Branch & Manifest', `${report.branch} · ${report.manifestPath}`),
    markdownRow('Coverage', `${report.scannedCount}/${report.totalDiscovered} deps`),
    markdownRow('CISA KEV Exploited', summary.totalKevHits),
    markdownRow('Highest 30d EPSS', formatEpssPct(summary.highestEpss)),
    markdownRow('Unique CVEs', summary.totalUniqueVulnerabilities),
    markdownRow('OpenSSF Scorecard', Number.isFinite(scorecard?.score) ? `${scorecard.score.toFixed(1)}/10` : report.isManifest ? 'N/A' : 'Not Indexed'),
    markdownRow('Scan Timestamp', report.scannedAt),
  ];
  if (report.scannedCount < report.totalDiscovered) {
    lines.push('', 'Partial scan. Findings apply only to the sampled dependencies.');
  }
  lines.push('', '## Prioritized CVE & KEV Findings', '');
  if (findings.length) {
    lines.push('| Advisory | Dependency | CISA KEV | 30d EPSS | Severity | Fixed versions | Summary |',
      '| --- | --- | --- | --- | --- | --- | --- |');
    for (const f of findings) {
      lines.push(markdownRow(f.id, f.pkgName, f.inCisaKev ? 'Yes' : 'No', formatEpssPct(f.epssScore),
        f.severity, f.fixedVersions.join(', ') || 'See advisory', f.summary));
    }
  } else {
    lines.push(summary.totalUniqueVulnerabilities || packages.some(p => p.vulnerabilitiesCount > 0)
      ? 'Individual advisory details were unavailable for this scan.'
      : 'No known CVEs were reported for the scanned dependencies.');
  }

  lines.push('', '## Scanned Dependencies', '',
    '| Ecosystem | Package | Version / Spec | Action Verdict | CVEs / KEV | Max EPSS | Recommended Fix |',
    '| --- | --- | --- | --- | --- | --- | --- |');
  for (const pkg of packages) {
    const p = pkg.thesisVerdictLabel ? pkg : alignPackageWithThesis(pkg);
    const spec = p.rawSpec && p.rawSpec !== p.version ? `${p.version} / ${p.rawSpec}` : p.version;
    lines.push(markdownRow(p.ecosystem, p.name, spec, p.thesisVerdictLabel,
      `${p.vulnerabilitiesCount ?? 0} / ${p.kevCount ?? 0}`, formatEpssPct(p.maxEpss), recommendedFix(p)));
  }

  if (scorecard?.strengths?.length || scorecard?.criticalWeaknesses?.length) {
    lines.push('', '## OpenSSF Scorecard Checks', '', '| Category | Check | Score |', '| --- | --- | --- |');
    for (const [category, checks] of [['Strengths', scorecard.strengths], ['Critical weaknesses', scorecard.criticalWeaknesses]]) {
      for (const check of checks || []) {
        lines.push(markdownRow(category, check.name ?? check, check.score == null ? '—' : `${check.score}/10`));
      }
    }
  }
  if (!report.isManifest) lines.push('', '---', '', `[Run a live audit](${buildShareableAuditUrl(repoSlug)})`, '',
    buildReadmeBadgeMarkdown({ repoSlug }), '');
  return lines.join('\n');
}

function csvCell(value) {
  const text = String(value ?? '');
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function formatAuditCsvReport(report) {
  const { repoSlug, branch, manifestPath, gradeInfo, scorecard, packages = [], sbomSummary } = report;
  const metadata = [repoSlug, branch, manifestPath, gradeInfo.grade, gradeInfo.score, scorecard?.score];
  const lines = ['repo,branch,manifest,grade,score,openssf_score,ecosystem,package,version,raw_spec,spec_kind,action_verdict,cves,cisa_kev,max_epss_pct,recommended_fix'];
  const addRow = (...cells) => lines.push([...metadata, ...cells].map(csvCell).join(','));
  if (!packages.length) {
    addRow('', '', '', '', '', gradeInfo.verdictLabel, sbomSummary.totalUniqueVulnerabilities,
      sbomSummary.totalKevHits, epssPercentage(sbomSummary.highestEpss), '');
  }
  for (const pkg of packages) {
    const p = pkg.thesisVerdictLabel ? pkg : alignPackageWithThesis(pkg);
    addRow(p.ecosystem, p.name, p.version, p.rawSpec, p.specKind, p.thesisVerdictLabel,
      p.vulnerabilitiesCount ?? 0, p.kevCount ?? 0, epssPercentage(p.maxEpss), recommendedFix(p));
  }
  return lines.join('\r\n') + '\r\n';
}

export function renderVulnerabilityCards(packages = [], { isReadyState = false } = {}) {
  if (isReadyState) {
    return [
      '<div class="ra-ready-callout">',
      '<strong>Ready for a Live CISA KEV + FIRST EPSS Audit</strong>',
      '<p>Enter any public GitHub repository above or click a popular preset to fetch manifests live, sample polyglot ecosystems proportionally, and separate active KEV / High-EPSS blockers from low-risk declared floor ranges.</p>',
      '</div>',
    ].join('');
  }

  const findings = prioritizedFindings(packages);
  if (!findings.length && packages.some(p => p.vulnerabilitiesCount || p.found === false)) {
    return '<div class="ra-ready-callout">Advisory details are incomplete. Check the dependency table for coverage.</div>';
  }
  if (findings.length === 0) {
    return [
      '<div class="ra-clean-callout">',
      '<strong>Zero Active CVEs &amp; Zero CISA KEV Exploits in Sample</strong>',
      '<p>Every scanned dependency passed Google OSV.dev, CISA KEV active exploit catalog, and FIRST.org EPSS screening. Run the MIT GitHub Action on pull requests for full lockfile coverage.</p>',
      '</div>',
    ].join('');
  }

  return findings
    .slice(0, 12)
    .map((f) => {
      const link = /^CVE-\d{4}-\d{4,}$/i.test(f.id)
        ? `https://nvd.nist.gov/vuln/detail/${encodeURIComponent(f.id)}`
        : `https://osv.dev/vulnerability/${encodeURIComponent(f.id)}`;
      const isBlocking = f.inCisaKev || (Number(f.epssScore) || 0) >= 0.5;
      const isFloor = f.specKind === 'range-floor';
      const sevClass =
        f.inCisaKev || (Number(f.epssScore) || 0) >= 0.5
          ? 'pill-red'
          : isFloor
            ? 'pill-sky'
            : f.severity === 'CRITICAL' || f.severity === 'HIGH'
              ? 'pill-amber'
              : 'pill-sky';
      const cleanFixes = f.fixedVersions.filter((v) => !/^[a-f0-9]{40}$/i.test(String(v || '')));
      const fixStr = cleanFixes.length > 0
        ? cleanFixes[cleanFixes.length - 1]
        : f.fixedVersions.length > 0
          ? String(f.fixedVersions[f.fixedVersions.length - 1]).slice(0, 10)
          : 'See advisory';
      const floorNote = isFloor && !isBlocking
        ? ' Declared minimum floor range in manifest (non-KEV, EPSS < 50%) — verify your resolved lockfile with the MIT GitHub Action.'
        : '';
      const summary = floorNote ? f.summary.trim().replace(/([^.?!])$/, '$1.') : f.summary;
      return [
        '<article class="ra-vuln-card">',
        '<div class="ra-vuln-head">',
        `<a class="ra-vuln-id mono" href="${link}" target="_blank" rel="noopener">${escapeHtml(f.id)} ↗</a>`,
        `<div class="ra-vuln-badges">`,
        f.inCisaKev ? '<span class="pill pill-red">CISA KEV EXPLOITED</span>' : '',
        !f.inCisaKev && (Number(f.epssScore) || 0) >= 0.5 ? '<span class="pill pill-red">EPSS >= 50%</span>' : '',
        isFloor ? `<span class="pill pill-sky">Declared Floor (${escapeHtml(f.rawSpec)})</span>` : '<span class="pill pill-neutral">Pinned</span>',
        `<span class="pill ${sevClass}">${escapeHtml(f.severity)}${typeof f.cvssScore === 'number' ? ` · ${f.cvssScore.toFixed(1)}` : ''}</span>`,
        `<span class="pill pill-neutral">EPSS ${escapeHtml(formatEpssPct(f.epssScore || 0))}</span>`,
        '</div>',
        '</div>',
        `<div class="ra-vuln-pkg">Package: <code>${escapeHtml(f.pkgName)}</code> · Fix: <code>${escapeHtml(fixStr)}</code></div>`,
        `<p class="ra-vuln-summary">${escapeHtml(summary)}${escapeHtml(floorNote)}</p>`,
        '</article>',
      ].join('');
    })
    .join('');
}

export function renderSupplyChainRows(supplyItems = [], { isReadyState = false } = {}) {
  if (!isReadyState && !supplyItems?.length) {
    return '<tr><td colspan="6" class="ra-empty-cell">Package health data unavailable for this scan.</td></tr>';
  }
  if (isReadyState || !Array.isArray(supplyItems) || supplyItems.length === 0) {
    return '<tr><td colspan="6" class="ra-empty-cell">Enter any public GitHub repo above to load live supply-chain health and OpenSSF Scorecard checks.</td></tr>';
  }
  return supplyItems
    .map((item) => {
      const score = Number.isFinite(Number(item.healthScore)) ? Math.round(Number(item.healthScore)) : 0;
      const verdict = String(item.verdict || 'UNKNOWN').replace(/_/g, ' ');
      const pillClass =
        score >= 80 ? 'pill-green' : score >= 60 ? 'pill-amber' : 'pill-red';
      const licenses = Array.isArray(item.licenses) && item.licenses.length > 0
        ? item.licenses.join(', ')
        : 'Not reported';
      const licClass = String(item.licenseClassification || 'UNKNOWN').toUpperCase();
      const licPill = licClass === 'UNKNOWN' ? '' : ` <span class="pill pill-neutral">${escapeHtml(licClass)}</span>`;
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
        `<td>${escapeHtml(licenses)}${licPill}</td>`,
        `<td class="td-num">${escapeHtml(dl)}</td>`,
        `<td class="td-num"><strong>${score}/100</strong></td>`,
        `<td><span class="pill ${pillClass}">${escapeHtml(verdict)}</span></td>`,
        '</tr>',
      ].join('');
    })
    .join('');
}

export const INITIAL_READY_STATE = {
  isReadyState: true,
  isSnapshot: true,
  repoSlug: '',
  branch: '',
  manifestPath: '',
  ecosystemTotals: {},
  sampledEcosystems: {},
  totalDiscovered: 0,
  scannedCount: 0,
  authMode: 'ready',
  latencyMs: 0,
  epssDate: null,
  gradeInfo: {
    grade: '—',
    score: null,
    gateStatus: 'ready',
    verdictLabel: 'READY · ENTER PUBLIC GITHUB REPO ABOVE',
    isPartialScan: false,
  },
  sbomSummary: {
    totalPackages: 0,
    vulnerablePackagesCount: 0,
    cleanPackagesCount: 0,
    upgradeImmediatelyCount: 0,
    patchSoonCount: 0,
    monitorCount: 0,
    totalUniqueVulnerabilities: 0,
    totalKevHits: 0,
    highestEpss: 0,
    highestCvss: 0,
    overallRiskVerdict: 'READY',
  },
  packages: [],
  supplyChain: [],
  scorecard: null,
};

export const INITIAL_SNAPSHOT_REPORT = INITIAL_READY_STATE;

/**
 * Full live audit pipeline:
 * 1) Fetches public manifests across detected ecosystems from raw.githubusercontent.com
 * 2) Samples up to 25 packages proportionally across ALL detected ecosystems
 * 3) Reuses shared WEBIN_TRIAL_... key (persisted only for trial keys, never paid WEBIN_API_... keys)
 * 4) Runs CVE/KEV/EPSS SBOM batch scan + OSS Supply Chain package-health & OpenSSF Scorecard in parallel
 */
export async function executeLiveRepoAudit(
  repoInput,
  { apiKey = null, trialKeyState = { key: null, exhausted: false }, fetchImpl = fetch, onProgress = () => {} } = {}
) {
  const startedAt = Date.now();
  const isManifest = typeof repoInput?.manifestText === 'string';
  const parsed = isManifest ? null :
    repoInput && typeof repoInput === 'object' && repoInput.owner && repoInput.repo
      ? repoInput
      : parseGitHubRepoInput(repoInput);
  let manifest;
  if (isManifest) {
    const path = repoInput.filename;
    onProgress('Parsing ' + path + ' in this browser…');
    const packages = parseManifestByFilename(path, repoInput.manifestText);
    if (!packages.length) {
      throw new Error('No versioned dependencies found. Check the file format and include a version for each package.');
    }
    manifest = {
      path, branch: 'Local', rawUrl: '', packages,
      ecosystemTotals: { [packages[0].ecosystem]: packages.length },
    };
  } else {
    if (!parsed) throw new Error('Enter a valid public GitHub repo, such as vitejs/vite.');
    onProgress('Reading public manifests for ' + parsed.slug + '…');
    manifest = await fetchPublicRepoManifest(parsed, fetchImpl);
  }

  // Bound slow gateway requests so optional telemetry cannot stall the report.
  const request = (url, options) => fetchImpl(url, {
    ...options, signal: globalThis.AbortSignal?.timeout?.(15000),
  });
  const allPackages = manifest.packages;
  const batchPackages = sampleBalancedPackages(allPackages, 25);

  // Build metadata lookup for specKind / rawSpec joining after gateway scan
  const parsedMetaByKey = new Map();
  const sampledEcosystems = {};
  for (const pkg of batchPackages) {
    parsedMetaByKey.set(`${String(pkg.ecosystem || '').toLowerCase()}:${String(pkg.name || '').toLowerCase()}`, pkg);
    sampledEcosystems[pkg.ecosystem] = (sampledEcosystems[pkg.ecosystem] || 0) + 1;
  }

  const storedTrial = !apiKey ? loadStoredTrialKey() : null;
  let activeKey = (apiKey || '').trim() || trialKeyState.key || storedTrial?.apiKey || null;
  if (storedTrial?.apiKey && !trialKeyState.key) {
    trialKeyState.key = storedTrial.apiKey;
  }
  let authMode = isTrialApiKey(activeKey) ? 'free-trial' : activeKey ? 'pro-key' : 'preview-fallback';
  let trialRemaining = storedTrial?.remaining ?? null;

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
    onProgress(`Requesting trial access for ${batchPackages.length} dependencies…`);
    try {
      const tkResp = await request(`${CVE_API_ORIGIN}/v1/trial-key`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
      });
      if (tkResp.ok) {
        const tkData = await tkResp.json();
        if (tkData?.ok && isTrialApiKey(tkData.apiKey)) {
          activeKey = tkData.apiKey;
          trialKeyState.key = activeKey;
          authMode = 'free-trial';
          trialRemaining = tkData.remaining ?? tkData.callsIncluded ?? 25;
          saveStoredTrialKey({
            apiKey: activeKey,
            expiresAt: tkData.expiresAt || null,
            remaining: trialRemaining,
            callsIncluded: tkData.callsIncluded || 25,
          });
          if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') {
            window.dispatchEvent(
              new CustomEvent('webin:trial-key-applied', {
                detail: {
                  apiKey: activeKey,
                  callsIncluded: tkData.callsIncluded || 25,
                  remaining: trialRemaining,
                  expiresAt: tkData.expiresAt || null,
                },
              })
            );
          }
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
  }
  onProgress(`Checking ${batchPackages.length} dependencies against OSV, CISA KEV and EPSS…`);

  // Run SBOM batch scan + OSS Supply Chain package health + OpenSSF Scorecard in parallel!
  const sbomPromise = (async () => {
    if (activeKey) {
      const paidResp = await request(`${CVE_API_ORIGIN}/v1/vuln/sbom-batch`, {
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
      }).catch(() => null);
      const remHeader = paidResp?.headers?.get('X-Webin-Trial-Remaining');
      if (remHeader !== null && remHeader !== '' && /^\d+$/.test(remHeader)) {
        trialRemaining = Number(remHeader);
        if (isTrialApiKey(activeKey)) {
          updateStoredTrialRemaining(trialRemaining);
          if (!trialRemaining) {
            trialKeyState.key = null;
            trialKeyState.exhausted = true;
          }
          if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') {
            window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: trialRemaining } }));
          }
        }
      }
      const modeHeader = paidResp?.headers?.get('X-Webin-Auth-Mode');
      if (modeHeader) authMode = modeHeader;

      if (paidResp?.ok) {
        const json = await paidResp.json().catch(() => null);
        const data = json?.data || json;
        if (data?.ok !== false && data?.packages?.length) return { data, usedPreview: false };
      }
      // If trial expired or exhausted (402/429), clear cached trial key and fall back to live preview
      if (!apiKey && ([401, 402, 429].includes(paidResp?.status) || trialRemaining === 0)) {
        trialKeyState.key = null;
        trialKeyState.exhausted = true;
        clearStoredTrialKey();
      }
    }

    // Live zero-auth preview fallback
    authMode = 'preview-fallback';
    const previewSpecs = batchPackages
      .slice(0, 25)
      .map((p) => `${p.ecosystem}:${p.name}@${p.version}`)
      .join(',');
    const prevResp = await request(
      `${CVE_API_ORIGIN}/v1/preview/vuln/sbom-batch?packages=${encodeURIComponent(previewSpecs)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!prevResp.ok) {
      throw new Error(`CVE/KEV Edge Gateway returned HTTP ${prevResp.status}. Please retry shortly.`);
    }
    const prevJson = await prevResp.json();
    return { data: prevJson.data || prevJson, usedPreview: true };
  })();

  // Pick up to 3 supply-chain targets spanning all detected ecosystems
  const topSupplyTargets = [];
  const ecoPicked = new Set();
  for (const p of batchPackages) {
    if (!ecoPicked.has(p.ecosystem) && topSupplyTargets.length < 3) {
      ecoPicked.add(p.ecosystem);
      topSupplyTargets.push(p);
    }
  }
  for (const p of batchPackages) {
    if (topSupplyTargets.length >= 3) break;
    if (!topSupplyTargets.includes(p)) topSupplyTargets.push(p);
  }

  const supplyPromises = topSupplyTargets.map(async (p) => {
    try {
      const eco = normalizeOssEcosystem(p.ecosystem);
      const u = `${OSS_API_ORIGIN}/v1/preview/oss/package-health?ecosystem=${encodeURIComponent(eco)}&name=${encodeURIComponent(p.name)}`;
      const r = await request(u, { headers: { Accept: 'application/json' } });
      if (!r.ok) return null;
      const j = await r.json();
      const d = j.data || j;
      return d && d.ok ? d : null;
    } catch {
      return null;
    }
  });

  const scorecardPromise = isManifest ? null : (async () => {
    try {
      const u = `${OSS_API_ORIGIN}/v1/preview/oss/openssf-scorecard?repo=${encodeURIComponent(`github.com/${parsed.slug}`)}`;
      const r = await request(u, { headers: { Accept: 'application/json' } });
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
  const rawPackages = Array.isArray(sbomData.packages) ? sbomData.packages : [];
  if (sbomData.ok === false || !rawPackages.length) {
    throw new Error('The API returned no package results. Please retry.');
  }
  const alignedPackages = rawPackages.map((pkg) => {
    const key = `${String(pkg.ecosystem || '').toLowerCase()}:${String(pkg.name || '').toLowerCase()}`;
    return alignPackageWithThesis(pkg, parsedMetaByKey.get(key) || null);
  });

  const scannedCount = alignedPackages.length;
  const sbomSummary = {
    totalPackages: scannedCount,
    totalUniqueVulnerabilities: new Set(prioritizedFindings(alignedPackages).map(v => v.id)).size,
    ...sbomData.summary,
    totalKevHits: Math.max(sbomData.summary?.totalKevHits || 0,
      alignedPackages.reduce((sum, p) => sum + Number(p.kevCount || 0), 0)),
    highestEpss: Math.max(sbomData.summary?.highestEpss || 0, ...alignedPackages.map(p => p.maxEpss || 0)),
    highestCvss: Math.max(sbomData.summary?.highestCvss || 0, ...alignedPackages.map(p => p.maxCvss || 0)),
  };
  const supplyChain = supplyRaw.filter(Boolean);
  const gradeInfo = computeRepoSecurityGrade({
    sbomSummary,
    packages: alignedPackages,
    supplyChain,
    scorecard,
    totalDiscovered: allPackages.length,
    scannedCount,
  });

  return {
    isReadyState: false,
    isSnapshot: false,
    scannedAt: new Date().toISOString(),
    usedPreviewFallback: sbomOutcome.usedPreview,
    isManifest,
    repoSlug: isManifest ? manifest.path : parsed.slug,
    branch: manifest.branch,
    manifestPath: manifest.path,
    rawManifestUrl: manifest.rawUrl,
    ecosystemTotals: manifest.ecosystemTotals || {},
    sampledEcosystems,
    totalDiscovered: allPackages.length,
    scannedCount,
    authMode,
    trialRemaining,
    latencyMs: Date.now() - startedAt,
    epssDate: sbomData.epssDate || null,
    gradeInfo,
    sbomSummary,
    packages: alignedPackages,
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

  const initialTrial = loadStoredTrialKey();
  const state = {
    report: INITIAL_READY_STATE,
    filter: 'all',
    yamlMode: 'short',
    apiKey: '',
    trialKeyState: { key: initialTrial?.apiKey || null, exhausted: false },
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

  function downloadReport(format) {
    const { report } = state;
    if (report.isReadyState) {
      showToast('Run a repository audit first to export a report.');
      return;
    }
    const markdown = format === 'md';
    const content = markdown ? formatAuditMarkdownReport(report) : formatAuditCsvReport(report);
    const type = markdown ? 'text/markdown;charset=utf-8' : 'text/csv;charset=utf-8';
    const safeSlug = report.repoSlug.replace(/[^a-zA-Z0-9._-]+/g, '-');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([content], { type }));
    link.download = `${safeSlug}-security-audit.${format}`;
    document.body.appendChild(link);
    try {
      link.click();
      showToast(markdown ? 'Markdown audit report downloaded!' : 'CSV audit report downloaded!');
    } finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }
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
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (!document.execCommand('copy')) throw new Error();
        showToast(successMsg);
      } catch {
        showToast('Clipboard unavailable. Select the snippet to copy it.');
      } finally {
        ta.remove();
      }
    }
  }

  function fillTable(tbody, html) {
    tbody.innerHTML = html;
    const headers = tbody.closest('table').tHead.rows[0].cells;
    for (const row of tbody.rows) {
      for (const cell of row.cells) {
        if (cell.colSpan === 1) cell.dataset.label = headers[cell.cellIndex].textContent;
      }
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
    if (tbody) {
      fillTable(tbody, renderPackagesTableRows(state.report.packages, state.filter, {
        isReadyState: Boolean(state.report.isReadyState),
      }));
    }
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
    const stored = loadStoredTrialKey();
    if (state.apiKey) {
      el.textContent = 'Custom key in memory';
      el.className = 'pill pill-green';
    } else if (state.trialKeyState.key || stored?.apiKey) {
      const remVal = stored?.remaining ?? report?.trialRemaining;
      const rem = remVal !== null && remVal !== undefined ? ` · ${remVal} calls left` : '';
      el.textContent = `Trial active${rem}`;
      el.className = 'pill pill-sky';
    } else if (report?.authMode === 'preview-fallback' || state.trialKeyState.exhausted) {
      el.textContent = 'Limited preview';
      el.className = 'pill pill-amber';
    } else {
      el.textContent = '25 free calls · No signup';
      el.className = 'pill pill-green';
    }
  }

  // Isolate the illustrative dial from exports, links and actual scan state.
  const example = {
    gradeInfo: { grade: 'A', score: 94, gateStatus: 'pass', verdictLabel: 'PASS · 0 KEV' },
    sbomSummary: { totalKevHits: 0, highestEpss: 0.184, highestCvss: 9.1, totalUniqueVulnerabilities: 6 },
    scorecard: { score: 8.7 }, scannedCount: 25, totalDiscovered: 25,
  };

  function renderBreakdown(data, isReady) {
    const s = data.sbomSummary;
    const total = s.totalUniqueVulnerabilities;
    const kev = s.totalKevHits;
    const score = data.scorecard?.score;
    const byId = new Map(prioritizedFindings(data.packages).map(f => [f.id, f]));
    const comparable = [...byId.values()].filter(f =>
      Number.isFinite(f.epssScore) && (Number.isFinite(f.cvssScore) || /^(HIGH|CRITICAL|MEDIUM|LOW)$/.test(f.severity)));
    let quiet = 0;
    let missed = 0;
    for (const f of comparable) {
      const high = Number.isFinite(f.cvssScore) ? f.cvssScore >= 7 : /^(HIGH|CRITICAL)$/.test(f.severity);
      if (high && !f.inCisaKev && f.epssScore < 0.5) quiet++;
      if (!high && (f.inCisaKev || f.epssScore >= 0.5)) missed++;
    }
    const gap = isReady ? 4 : quiet + missed;
    const compared = isReady ? total : comparable.length;
    const peak = Math.max(s.highestCvss || 0, ...comparable.map(f => f.cvssScore || 0));
    function meter(key, value, ratio, detail) {
      const bar = getEl('ra-bar-' + key);
      const label = getEl('ra-val-' + key);
      bar.style.width = Math.min(100, Math.max(0, ratio * 100)) + '%';
      label.textContent = value;
      label.parentElement.title = detail;
    }
    meter('kev', kev, kev / Math.max(1, total), 'KEV hits relative to unique advisories. Any hit blocks CI.');
    meter('epss', formatEpssPct(s.highestEpss), s.highestEpss, 'Highest EPSS across dependencies');
    meter('cvss-gap', compared ? gap + '/' + compared : total ? 'N/A' : '0', gap / (compared || 1),
      'CVSS ≥ 7 versus KEV or EPSS ≥ 50%. Only returned advisories with comparable scores are counted.');
    meter('scorecard', Number.isFinite(score) ? score.toFixed(1) + '/10' : 'N/A', (score || 0) / 10,
      'Repository hygiene, when available for a public repository');
    const prefix = peak ? 'Peak CVSS ' + peak.toFixed(1) + ' · ' : '';
    let insight = 'KEV flags known exploitation. EPSS estimates 30-day risk.';
    if (missed) insight = missed + ' below CVSS 7 still trigger the KEV or EPSS gate.';
    else if (kev) insight = kev + (kev === 1 ? ' KEV hit blocks' : ' KEV hits block') + ' CI regardless of severity.';
    else if (s.highestEpss >= 0.5) insight = 'No KEV hits, but EPSS reaches the 50% threshold.';
    else if (gap) insight = gap + ' high-severity ' + (gap === 1 ? 'finding' : 'findings') + ' below 50% EPSS, no KEV hits.';
    else if (!total) insight = 'No advisories reported for the checked versions.';
    else if (compared) insight = 'No KEV hits or EPSS scores at or above 50%.';
    getEl('ra-breakdown-insight').textContent = prefix + insight;
  }

  function renderReport(report) {
    state.report = report;
    const isReady = Boolean(report.isReadyState);
    const data = isReady ? example : report;
    const g = data.gradeInfo;
    const s = data.sbomSummary;
    const isPartial = data.totalDiscovered > data.scannedCount;
    const publicResult = !isReady && !report.isManifest;
    const coverage = data.scannedCount + ' / ' + data.totalDiscovered;
    const source = getEl('source');
    source.textContent = isReady ? 'Sample data' : report.usedPreviewFallback ? 'Live preview' : 'Live scan';
    source.className = 'pill dot ' + (isReady ? 'pill-sky' : 'pill-green');
    getEl('ra-partial-pill').hidden = !isPartial;
    getEl('ra-partial-pill').textContent = 'Partial · ' + coverage;
    const note = getEl('ra-partial-note');
    note.hidden = !isPartial && !report.usedPreviewFallback;
    note.textContent = report.usedPreviewFallback
      ? 'Limited preview. Totals may include advisories omitted from the returned rows.'
      : 'Sampled up to 25 dependencies. Run the GitHub Action for full lockfile coverage.';

    getEl('ra-grade-ring').dataset.grade = g.grade;
    document.querySelector('#ra-grade-ring .gauge-value').style.strokeDashoffset = String(100 - g.score);
    getEl('ra-grade-letter').textContent = g.grade;
    getEl('ra-grade-score').textContent = g.score + ' / 100';
    getEl('ra-grade-verdict').textContent = isReady ? 'Pass' : g.verdictLabel;
    getEl('ra-grade-verdict').dataset.status = g.gateStatus;
    getEl('ra-repo-title').textContent = isReady ? 'Security report' : report.repoSlug;
    const repoLink = getEl('ra-repo-link');
    repoLink.hidden = !publicResult;
    if (publicResult) repoLink.href = 'https://github.com/' + report.repoSlug;
    else repoLink.removeAttribute('href');
    const meta = getEl('ra-manifest-meta');
    meta.hidden = isReady;
    meta.textContent = [report.isManifest ? 'Parsed locally' : report.branch + ' · ' + report.manifestPath,
      report.epssDate && 'EPSS ' + report.epssDate, (report.latencyMs / 1000).toFixed(2) + 's'].filter(Boolean).join(' · ');

    const statKev = getEl('ra-stat-kev');
    statKev.textContent = s.totalKevHits;
    statKev.style.color = s.totalKevHits ? 'var(--red)' : 'var(--mint)';
    getEl('ra-stat-epss').textContent = formatEpssPct(s.highestEpss);
    getEl('ra-stat-vulns').textContent = s.totalUniqueVulnerabilities;
    getEl('ra-stat-pkgs').textContent = coverage;
    const score = data.scorecard?.score;
    getEl('ra-stat-scorecard').textContent = Number.isFinite(score) ? score.toFixed(1) + ' / 10' : 'N/A';
    renderBreakdown(data, isReady);

    getEl('ra-details').hidden = isReady;
    getEl('ra-share').hidden = isReady;
    getEl('ra-copy-share-btn').hidden = !publicResult;
    getEl('ra-share-url-code').textContent = publicResult ? buildShareableAuditUrl(report.repoSlug) : '';
    const slug = publicResult ? report.repoSlug : REPO_PRESETS[0].repo;
    const img = getEl('ra-badge-preview-img');
    const caption = getEl('badge-caption');
    const url = buildRepoBadgeUrl(slug);
    caption.textContent = (publicResult ? '' : 'Example · ') + slug;
    img.alt = 'Security Grade for ' + slug;
    img.onload = () => { img.hidden = false; };
    img.onerror = () => {
      img.hidden = true;
      caption.textContent = slug + ' · SVG unavailable';
    };
    if (img.src !== url) {
      img.hidden = true;
      img.src = url;
    } else if (img.complete && !img.naturalWidth) img.onerror();
    getEl('ra-badge-md-code').textContent = buildReadmeBadgeMarkdown({ repoSlug: slug });

    // Packages & Vulnerabilities
    setActiveFilter('all');
    const vulnsEl = getEl('ra-vulns-list');
    if (vulnsEl) vulnsEl.innerHTML = renderVulnerabilityCards(report.packages, { isReadyState: isReady });

    // Supply-Chain Health Table
    const supplyTbody = getEl('ra-supply-tbody');
    if (supplyTbody) fillTable(supplyTbody, renderSupplyChainRows(report.supplyChain, { isReadyState: isReady }));

    // OpenSSF Scorecard summary pills
    const scEl = getEl('ra-scorecard-checks');
    if (scEl) {
      if (isReady || report.isManifest) {
        scEl.innerHTML = '';
      } else if (report.scorecard && typeof report.scorecard.score === 'number') {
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
      rawEl.textContent = isReady
        ? '// Run a live audit above to inspect the full JSON response.'
        : JSON.stringify(
            {
              repo: publicResult ? report.repoSlug : null,
              branch: report.branch,
              manifest: report.manifestPath,
              coverage: {
                scannedCount: report.scannedCount,
                totalDiscovered: report.totalDiscovered,
                isPartialScan: isPartial,
                ecosystemTotals: report.ecosystemTotals,
                sampledEcosystems: report.sampledEcosystems,
              },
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

  function showAuditError(message, recoverySlug = '') {
    getEl('ra-error-message').textContent = message;
    getEl('ra-error-repo').textContent = recoverySlug;
    getEl('ra-error-recovery').hidden = !recoverySlug;
    getEl('ra-error-banner').hidden = false;
  }

  async function runAudit(repoValue, { pushQuery = true } = {}) {
    if (state.busy) return;
    const errEl = getEl('ra-error-banner');
    const statusEl = getEl('ra-status-bar');
    const local = typeof repoValue === 'object';
    const btnEl = local ? getEl('ra-manifest-scan-btn') : getEl('ra-scan-btn');
    const inputEl = getEl('ra-repo-input');

    const parsed = local ? repoValue : parseGitHubRepoInput(repoValue);
    if (!parsed) {
      showAuditError('Enter a valid public GitHub repository such as "expressjs/express" or "https://github.com/vercel/next.js".');
      return;
    }

    if (!local && inputEl) inputEl.value = parsed.slug;
    if (errEl) errEl.hidden = true;

    // Highlight matching preset chip
    document.querySelectorAll('#ra-presets [data-repo]').forEach((chip) => {
      const match = chip.getAttribute('data-repo')?.toLowerCase() === parsed.slug?.toLowerCase();
      chip.classList.toggle('is-active', match);
      chip.setAttribute('aria-pressed', String(match));
    });

    const controls = document.querySelectorAll('#ra-presets button, .scan-tabs button, #ra-form input, #ra-form button, #ra-manifest-form :is(input,button,textarea,select)');
    controls.forEach(control => { control.disabled = true; });
    const panel = getEl('ra-report-section');
    panel.setAttribute('aria-busy', 'true');
    getEl('source').textContent = 'Scanning…';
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
      statusEl.textContent = (report.usedPreviewFallback ? 'Preview' : 'Audit') + ' complete · ' +
        report.scannedCount + ' of ' + report.totalDiscovered + ' dependencies returned.';
      if (pushQuery && window.history?.replaceState) {
        window.history.replaceState(null, '', window.location.pathname +
          (local ? '' : '?repo=' + encodeURIComponent(report.repoSlug)));
      }
      window.ScrollTrigger?.refresh();
      if (window.matchMedia('(max-width:980px)').matches) {
        panel.scrollIntoView({ block: 'start' });
      }
    } catch (err) {
      renderReport(INITIAL_READY_STATE);
      if (err?.code === 'PUBLIC_MANIFEST_UNAVAILABLE') {
        showAuditError('', parsed.slug);
      } else {
        showAuditError(err?.message || 'Audit failed. Verify the repository is public and contains a supported manifest.');
      }
      if (statusEl) statusEl.textContent = 'Audit could not complete — see details below.';
    } finally {
      state.busy = false;
      controls.forEach(control => { control.disabled = false; });
      panel.removeAttribute('aria-busy');
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = btnEl.dataset.prevLabel || 'Audit Repo Now';
      }
    }
  }

  const publicTab = getEl('ra-tab-public');
  const privateTab = getEl('ra-tab-private');
  const tabs = [publicTab, getEl('ra-tab-manifest'), privateTab];
  function selectTab(selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      getEl(tab.getAttribute('aria-controls')).hidden = !active;
    }
    getEl('ra-feedback').hidden = selected === privateTab;
    getEl('ra-error-banner').hidden = true;
    getEl('ra-status-bar').textContent = '';
    selected.focus({ preventScroll: true });
    window.ScrollTrigger?.refresh();
  }
  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'Home') selectTab(publicTab);
      else if (event.key === 'End') selectTab(privateTab);
      else selectTab(tabs[(tabs.indexOf(tab) + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]);
    });
  }
  getEl('ra-error-private-btn').addEventListener('click', () => {
    selectTab(privateTab);
    privateTab.parentElement.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  });

  const privateYaml = buildPrivateRepoActionYaml();
  getEl('ra-private-yaml-code').textContent = privateYaml;
  getEl('ra-copy-private-secret-btn').addEventListener('click', () => {
    copyText(getEl('ra-private-secret-code').textContent, 'GitHub secret command copied!');
  });
  getEl('ra-copy-private-yaml-btn').addEventListener('click', () => {
    copyText(privateYaml, 'Private GitHub Action YAML copied!');
  });
  getEl('ra-export-md-btn').addEventListener('click', () => downloadReport('md'));
  getEl('ra-export-csv-btn').addEventListener('click', () => downloadReport('csv'));

  const filename = getEl('ra-manifest-type');
  const manifestInput = getEl('ra-manifest-input');
  const samples = {
    'package.json': JSON.stringify({
      name: 'audit-demo', private: true,
      dependencies: { lodash: '4.17.20', axios: '1.6.0', minimist: '1.2.5', express: '4.19.2', zod: '3.23.8' },
    }, null, 2),
    'requirements.txt': 'urllib3==1.26.4\nrequests==2.31.0',
    'pyproject.toml': '[project]\nname = "audit-demo"\ndependencies = ["urllib3==1.26.4"]',
    'go.mod': 'module example.com/demo\n\ngo 1.21\nrequire golang.org/x/text v0.13.0',
    'Cargo.lock': 'version = 3\n\n[[package]]\nname = "serde"\nversion = "1.0.190"',
  };
  const drafts = new Map();
  let lastFile = filename.value;
  filename.addEventListener('change', () => {
    drafts.set(lastFile, manifestInput.value);
    lastFile = filename.value;
    manifestInput.value = drafts.get(lastFile) || '';
    manifestInput.placeholder = 'Paste ' + lastFile + ' contents here…';
  });
  getEl('ra-load-sample-manifest').addEventListener('click', () => {
    manifestInput.value = samples[filename.value];
    manifestInput.focus();
    manifestInput.setSelectionRange(0, 0);
    manifestInput.scrollTop = 0;
  });
  getEl('ra-manifest-form').addEventListener('submit', event => {
    event.preventDefault();
    runAudit({ filename: filename.value, manifestText: manifestInput.value });
  });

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

  const mcpArgs = ['webin-mcp', '--suite', 'devsecops'];
  const command = 'uvx ' + mcpArgs.join(' ');
  const snippets = {
    cli: command,
    claude: 'claude mcp add webin -- ' + command,
    json: JSON.stringify({ mcpServers: { webin: { command: 'uvx', args: mcpArgs } } }, null, 2),
  };
  const mcpCode = getEl('ra-mcp-cmd-code');
  const modes = [getEl('ra-mcp-mode-cli'), getEl('ra-mcp-mode-claude'), getEl('ra-mcp-mode-json')];
  for (const button of modes) {
    button.addEventListener('click', () => {
      for (const option of modes) {
        option.classList.toggle('is-active', button === option);
        option.setAttribute('aria-pressed', String(button === option));
      }
      mcpCode.textContent = snippets[button.dataset.mode];
      mcpCode.parentElement.scrollTop = 0;
    });
  }
  getEl('ra-copy-mcp-btn').addEventListener('click', () => copyText(mcpCode.textContent, 'MCP snippet copied!'));

  // Wire 1-click copy buttons
  getEl('ra-copy-share-btn')?.addEventListener('click', () => {
    copyText(getEl('ra-share-url-code').textContent, 'Shareable audit URL copied!');
  });
  getEl('ra-copy-badge-btn')?.addEventListener('click', () => {
    const md = getEl('ra-badge-md-code')?.textContent || '';
    copyText(md, 'README badge Markdown copied!');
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
      if (txt) copyText(txt, 'Badge Markdown copied!');
    });
  });

  // In-memory Pro/Trial API key apply/clear (paid keys NEVER persisted to localStorage!)
  getEl('ra-api-key-apply')?.addEventListener('click', () => {
    const keyVal = (getEl('ra-api-key-input')?.value || '').trim();
    if (!keyVal) return;
    if (isTrialApiKey(keyVal)) {
      state.apiKey = '';
      saveStoredTrialKey({ apiKey: keyVal });
      window.dispatchEvent(new CustomEvent('webin:trial-key-applied', { detail: { apiKey: keyVal } }));
    } else state.apiKey = keyVal;
    getEl('ra-api-key-input').value = '';
    updateAuthPill(state.report);
    showToast(
      isTrialApiKey(keyVal)
        ? 'Trial key applied & shared across pages.'
        : 'Pro key applied strictly in memory (never stored on disk).'
    );
  });
  getEl('ra-api-key-clear')?.addEventListener('click', () => {
    state.apiKey = '';
    const inp = getEl('ra-api-key-input');
    if (inp) inp.value = '';
    updateAuthPill(state.report);
    showToast('Custom API key cleared.');
  });

  window.addEventListener('webin:trial-key-applied', (ev) => {
    const k = ev?.detail?.apiKey;
    if (isTrialApiKey(k)) {
      state.trialKeyState.key = k;
      state.trialKeyState.exhausted = false;
      updateAuthPill(state.report);
    }
  });

  // Render clean empty ready state + YAML
  setYamlMode('short');
  renderReport(INITIAL_READY_STATE);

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
