// Webin Studio — Live Open-Source Supply Chain, OpenSSF Scorecard, Google deps.dev
// License/Dependency Tree & Package Health Intelligence Playground (#11)
// Connects directly to api.webinstudio.co.kr
// (zero-signup /v1/preview/oss/* or full /v1/oss/* with instant free WEBIN_TRIAL_... or Polar X-Webin-Api-Key in memory).

export const OSS_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const OSS_MCP_ORIGIN = 'https://webinstudio-oss-supplychain-api.thenthenthen.workers.dev';

export const OSS_CTAS = {
  rapidApiUrl:
    'https://rapidapi.com/webinstudio-plugins-webinstudio-plugins-default/api/open-source-supply-chain-openssf-deps-dev-api',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/mcp/oss-supplychain-openssf-deps-mcp',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/oss-supplychain-gatekeeper',
  registryId: 'io.github.webinstudio-plugins/oss-supplychain-mcp@1.0.0',
};

export const HEALTH_PRESETS = [
  { ecosystem: 'npm', name: 'lodash', label: 'npm:lodash' },
  { ecosystem: 'pypi', name: 'requests', label: 'pypi:requests' },
  { ecosystem: 'cargo', name: 'serde', label: 'cargo:serde' },
  { ecosystem: 'npm', name: 'express', label: 'npm:express' },
];

export const TREE_PRESETS = [
  { ecosystem: 'npm', name: 'express', label: 'express' },
  { ecosystem: 'npm', name: 'lodash', label: 'lodash' },
  { ecosystem: 'npm', name: 'axios', label: 'axios' },
];

export const SCORECARD_PRESETS = [
  'github.com/lodash/lodash',
  'github.com/expressjs/express',
  'github.com/psf/requests',
];

export const LICENSE_PRESETS = [
  {
    packages: 'npm:lodash@4.17.21,pypi:requests,cargo:serde',
    label: 'npm:lodash@4.17.21,pypi:requests,cargo:serde',
  },
  {
    packages: 'npm:express,npm:axios,npm:zod',
    label: 'npm:express,npm:axios,npm:zod',
  },
  {
    packages: 'pypi:fastapi,pypi:pydantic,cargo:tokio',
    label: 'pypi:fastapi,pypi:pydantic,cargo:tokio',
  },
];

export const TRIAGE_PRESETS = [
  { ecosystem: 'npm', name: 'express', label: 'npm:express' },
  { ecosystem: 'npm', name: 'lodash', label: 'npm:lodash' },
  { ecosystem: 'pypi', name: 'requests', label: 'pypi:requests' },
  { ecosystem: 'cargo', name: 'serde', label: 'cargo:serde' },
];

export const FALLBACK_PACKAGE_HEALTH = {
  preview: true,
  endpoint: '/v1/oss/package-health',
  data: {
    ok: true,
    source: 'Google deps.dev v3 + npm Registry & Downloads API (Offline Snapshot)',
    ecosystem: 'npm',
    name: 'lodash',
    requestedVersion: null,
    resolvedVersion: '4.18.1',
    latestVersion: '4.18.1',
    isLatestVersion: true,
    publishedAt: '2026-04-01T21:01:20Z',
    daysSincePublish: 256,
    licenses: ['MIT'],
    licenseClassification: 'PERMISSIVE',
    advisoryCount: 0,
    advisoryIds: [],
    monthlyDownloads: 876377817,
    sourceRepo: 'github.com/lodash/lodash',
    homepage: 'https://lodash.com/',
    description: 'Lodash modular utilities.',
    isDeprecated: false,
    deprecatedReason: null,
    hasProvenanceAttestation: false,
    totalVersions: 120,
    healthScore: 100,
    verdict: 'INSTALL_SAFE',
    signals: ['CLEAN: Zero known vulnerability advisories for resolved version'],
    previewTruncated: true,
  },
};

export const FALLBACK_DEPENDENCY_TREE = {
  preview: true,
  endpoint: '/v1/oss/dependency-tree',
  data: {
    ok: true,
    source: 'Google deps.dev v3 Dependency Graph API (Offline Snapshot)',
    ecosystem: 'npm',
    name: 'express',
    version: '5.3.0',
    totalNodes: 68,
    totalDependencies: 67,
    directCount: 28,
    transitiveCount: 39,
    edgeCount: 127,
    maxDepth: 6,
    cycleDetected: false,
    blastRadiusTier: 'LARGE',
    directDependencies: [
      { name: 'accepts', version: '2.0.0', ecosystem: 'npm', requirement: '^2.0.0' },
      { name: 'body-parser', version: '2.4.0', ecosystem: 'npm', requirement: '^2.3.0' },
      { name: 'content-disposition', version: '2.0.1', ecosystem: 'npm', requirement: '^2.0.1' },
      { name: 'content-type', version: '2.1.0', ecosystem: 'npm', requirement: '^2.0.0' },
      { name: 'cookie', version: '0.7.2', ecosystem: 'npm', requirement: '^0.7.1' },
    ],
    sampleTransitiveDependencies: [
      { name: 'bytes', version: '3.1.2', ecosystem: 'npm', depth: 2 },
      { name: 'call-bind-apply-helpers', version: '1.0.2', ecosystem: 'npm', depth: 3 },
      { name: 'call-bound', version: '1.0.4', ecosystem: 'npm', depth: 2 },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_OPENSSF_SCORECARD = {
  preview: true,
  endpoint: '/v1/oss/openssf-scorecard',
  data: {
    ok: true,
    source: 'OpenSSF Security Scorecards API (Offline Snapshot)',
    platform: 'github.com',
    owner: 'lodash',
    repoName: 'lodash',
    repo: 'github.com/lodash/lodash',
    score: 6.4,
    postureGrade: 'C',
    date: '2026-12-08T07:23:17Z',
    commit: '2b5e6f7399a7b48005140b5d5c6bc6c0e62919a8',
    scorecardVersion: 'v5.5.0',
    totalChecksCount: 18,
    scoredChecksCount: 15,
    criticalWeaknessesCount: 5,
    strengthsCount: 8,
    criticalWeaknesses: [
      { name: 'CII-Best-Practices', score: 0, reason: 'no effort to earn an OpenSSF best practices badge detected' },
      { name: 'Fuzzing', score: 0, reason: 'project is not fuzzed' },
      { name: 'Token-Permissions', score: 0, reason: 'detected GitHub workflow tokens with excessive permissions' },
    ],
    strengths: [
      { name: 'Binary-Artifacts', score: 10, reason: 'no binaries found in the repo' },
      { name: 'Security-Policy', score: 10, reason: 'security policy file detected' },
    ],
    checks: [
      { name: 'CII-Best-Practices', score: 0, inconclusive: false, reason: 'no effort to earn an OpenSSF best practices badge detected' },
      { name: 'Fuzzing', score: 0, inconclusive: false, reason: 'project is not fuzzed' },
      { name: 'Token-Permissions', score: 0, inconclusive: false, reason: 'detected GitHub workflow tokens with excessive permissions' },
      { name: 'Branch-Protection', score: 3, inconclusive: false, reason: 'branch protection is not maximal on development and all release branches' },
      { name: 'Pinned-Dependencies', score: 4, inconclusive: false, reason: 'dependency not pinned by hash detected' },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_LICENSE_COMPLIANCE = {
  preview: true,
  endpoint: '/v1/oss/license-compliance',
  data: {
    ok: true,
    source: 'Google deps.dev v3 SPDX License Resolver (Offline Snapshot)',
    packagesRequestedCount: 3,
    legalApprovalStatus: 'AUTO_APPROVED',
    summary: {
      permissiveCount: 3,
      weakCopyleftCount: 0,
      strongCopyleftCount: 0,
      unknownCount: 0,
      notFoundCount: 0,
    },
    flaggedPackages: [],
    packages: [
      {
        input: 'npm:lodash@4.17.21',
        ecosystem: 'npm',
        name: 'lodash',
        requestedVersion: '4.17.21',
        resolvedVersion: '4.17.21',
        found: true,
        licenses: ['MIT'],
        classification: 'PERMISSIVE',
        reason: 'Permissive commercial-friendly license (MIT)',
        advisoryCount: 2,
      },
      {
        input: 'pypi:requests',
        ecosystem: 'pypi',
        name: 'requests',
        requestedVersion: null,
        resolvedVersion: '2.34.2',
        found: true,
        licenses: ['Apache-2.0'],
        classification: 'PERMISSIVE',
        reason: 'Permissive commercial-friendly license (Apache-2.0)',
        advisoryCount: 0,
      },
      {
        input: 'cargo:serde',
        ecosystem: 'cargo',
        name: 'serde',
        requestedVersion: null,
        resolvedVersion: '1.0.230',
        found: true,
        licenses: ['Apache-2.0 OR MIT'],
        classification: 'PERMISSIVE',
        reason: 'Permissive commercial-friendly license (Apache-2.0 OR MIT)',
        advisoryCount: 0,
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_SUPPLY_CHAIN_TRIAGE = {
  preview: true,
  endpoint: '/v1/oss/supply-chain-triage',
  data: {
    ok: true,
    source: 'Google deps.dev v3 + OpenSSF Scorecard + Ecosystem Registry & Downloads (Offline Snapshot)',
    ecosystem: 'npm',
    name: 'express',
    version: '5.3.0',
    latestVersion: '5.3.0',
    trustScore: 93,
    agentInstallDecision: 'ALLOW',
    decisionReasons: [
      'Strong OpenSSF Scorecard posture (8.9/10, Grade A)',
      'Ecosystem-standard adoption velocity',
      'Permissive SPDX license (MIT)',
    ],
    scoreBreakdown: {
      securityAndHealth: { score: 30, max: 30 },
      openssfScorecard: { score: 22, max: 25 },
      adoptionAndTyposquat: { score: 20, max: 20 },
      licenseSafety: { score: 15, max: 15 },
      dependencyBlastRadius: { score: 6, max: 10 },
    },
    packageHealth: {
      publishedAt: '2026-10-08T00:00:00Z',
      daysSincePublish: 67,
      isDeprecated: false,
      advisoryCount: 0,
      advisoryIds: [],
      sourceRepo: 'github.com/expressjs/express',
      healthScore: 100,
      verdict: 'INSTALL_SAFE',
    },
    dependencyTree: {
      available: true,
      totalNodes: 68,
      totalDependencies: 67,
      directCount: 28,
      transitiveCount: 39,
      maxDepth: 6,
      blastRadiusTier: 'LARGE',
    },
    licenseCompliance: {
      licenses: ['MIT'],
      classification: 'PERMISSIVE',
      legalApprovalStatus: 'AUTO_APPROVED',
      reason: 'Permissive commercial-friendly license (MIT)',
    },
    downloadVelocity: {
      available: true,
      monthlyDownloads: 887900000,
      dailyAverageDownloads: 29596667,
      adoptionTier: 'ECOSYSTEM_STANDARD',
      typosquatRiskFlag: false,
      typosquatLookalikeTarget: null,
    },
    openssfScorecard: {
      available: true,
      repo: 'github.com/expressjs/express',
      score: 8.9,
      postureGrade: 'A',
      date: '2026-12-07T00:00:00Z',
      criticalWeaknessesCount: 2,
      topWeaknesses: [
        { name: 'CII-Best-Practices', score: 0, reason: 'no effort to earn an OpenSSF best practices badge detected' },
        { name: 'Fuzzing', score: 0, reason: 'project is not fuzzed' },
      ],
      strengthsCount: 13,
    },
    previewTruncated: true,
  },
};

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function unwrapOssPayload(payload) {
  const data =
    payload && typeof payload.data === 'object' && payload.data !== null
      ? payload.data
      : payload || {};
  const isTruncated = Boolean(payload?.preview || data?.previewTruncated);
  return { data, isTruncated, upgrade: payload?._upgrade || null };
}

export function formatInt(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return Math.round(n).toLocaleString('en-US');
}

export function formatCompactCount(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  if (abs >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return Math.round(n).toLocaleString('en-US');
}

export function formatScore(val, digits = 1) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(digits);
}

export function formatIsoDate(val) {
  if (!val) return '—';
  const s = String(val).trim();
  return s.length >= 10 ? s.slice(0, 10) : s;
}

export function healthBannerClass(verdict) {
  const v = String(verdict || '').toUpperCase();
  if (v === 'INSTALL_SAFE') return 'verdict-CLEAR';
  if (v === 'OUTDATED_OR_RISKY') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function decisionBannerClass(decision) {
  const d = String(decision || '').toUpperCase();
  if (d === 'ALLOW') return 'verdict-CLEAR';
  if (d === 'BLOCK_REVIEW') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function scorecardBannerClass(grade) {
  const g = String(grade || '').toUpperCase();
  if (g === 'A' || g === 'B') return 'verdict-CLEAR';
  if (g === 'C') return 'verdict-REVIEW';
  return 'verdict-BLOCK';
}

export function legalBannerClass(status) {
  const s = String(status || '').toUpperCase();
  if (s === 'AUTO_APPROVED') return 'verdict-CLEAR';
  if (s === 'COPYLEFT_BLOCKED') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function licenseClassPill(cls) {
  const c = String(cls || '').toUpperCase();
  if (c === 'PERMISSIVE') return 'signal-buy';
  if (c === 'STRONG_COPYLEFT') return 'signal-sell';
  if (c === 'WEAK_COPYLEFT' || c === 'UNKNOWN') return 'signal-warn';
  return 'signal-neutral';
}

export function blastRadiusPillClass(tier) {
  const t = String(tier || '').toUpperCase();
  if (t === 'MINIMAL' || t === 'MODERATE') return 'signal-buy';
  if (t === 'LARGE') return 'signal-warn';
  if (t === 'HEAVY_TREE') return 'signal-sell';
  return 'signal-neutral';
}

export function checkScorePillClass(score, inconclusive = false) {
  if (inconclusive || Number(score) < 0) return 'signal-neutral';
  const n = Number(score);
  if (n >= 8) return 'signal-buy';
  if (n >= 5) return 'signal-warn';
  return 'signal-sell';
}

export function buildOssEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/oss/' : '/v1/preview/oss/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  const qs = sp.toString();
  return `${OSS_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function renderHealthSignalsRows(data) {
  const d = data || {};
  const signals = Array.isArray(d.signals) ? d.signals : [];
  const rows = [
    [
      'Package & Version',
      `${d.ecosystem || '—'}:${d.name || '—'}@${d.resolvedVersion || '—'} (Latest: ${d.latestVersion || '—'})`,
    ],
    [
      'Source Repository & Homepage',
      `${d.sourceRepo || 'None linked'}${d.homepage ? ` · ${d.homepage}` : ''}`,
    ],
    [
      'Description',
      d.description || '—',
    ],
  ];
  for (const sig of signals) {
    rows.push(['Health Signal', String(sig || '—')]);
  }
  return rows
    .map(
      ([label, val]) => `<tr>
      <td style="font-weight:700;color:var(--text);white-space:nowrap;">${escapeHtml(label)}</td>
      <td class="mono" style="color:var(--text-secondary);word-break:break-word;">${escapeHtml(val)}</td>
    </tr>`
    )
    .join('');
}

export function renderDependencyTreeRows(data) {
  const d = data || {};
  const direct = Array.isArray(d.directDependencies) ? d.directDependencies : [];
  const transitive = Array.isArray(d.sampleTransitiveDependencies) ? d.sampleTransitiveDependencies : [];
  if (direct.length === 0 && transitive.length === 0) {
    return '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:16px;">Zero dependencies — minimal supply-chain blast radius.</td></tr>';
  }
  const rows = [];
  for (const dep of direct) {
    rows.push(`<tr>
      <td><span class="signal-pill signal-buy">DIRECT</span></td>
      <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(dep.name || '—')}</td>
      <td class="mono" style="color:var(--sky-bright);">${escapeHtml(dep.version || '—')}</td>
      <td class="mono" style="color:var(--text-secondary);">${escapeHtml(dep.requirement || 'depth 1')}</td>
    </tr>`);
  }
  for (const dep of transitive) {
    rows.push(`<tr>
      <td><span class="signal-pill signal-neutral">TRANSITIVE</span></td>
      <td class="mono" style="font-weight:600;color:var(--text);">${escapeHtml(dep.name || '—')}</td>
      <td class="mono" style="color:var(--text-secondary);">${escapeHtml(dep.version || '—')}</td>
      <td class="mono" style="color:var(--text-muted);">depth ${escapeHtml(formatInt(dep.depth))}</td>
    </tr>`);
  }
  return rows.join('');
}

export function renderScorecardChecksRows(checks) {
  const list = Array.isArray(checks) ? checks : [];
  if (list.length === 0) {
    return '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:16px;">No OpenSSF Scorecard checks returned for this repository.</td></tr>';
  }
  return list
    .map((chk) => {
      const inc = Boolean(chk.inconclusive || Number(chk.score) < 0);
      const scoreLabel = inc ? 'N/A' : `${chk.score}/10`;
      return `<tr>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(chk.name || '—')}</td>
        <td><span class="signal-pill ${checkScorePillClass(chk.score, inc)}">${escapeHtml(scoreLabel)}</span></td>
        <td style="color:var(--text-secondary);">${escapeHtml(chk.reason || '—')}</td>
      </tr>`;
    })
    .join('');
}

export function renderLicenseComplianceRows(packages) {
  const list = Array.isArray(packages) ? packages : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No packages analyzed.</td></tr>';
  }
  return list
    .map((pkg) => {
      const licStr = Array.isArray(pkg.licenses) && pkg.licenses.length ? pkg.licenses.join(', ') : 'UNKNOWN';
      const adv = Number(pkg.advisoryCount);
      const advCls = Number.isFinite(adv) && adv > 0 ? 'neg-num' : 'pos-num';
      return `<tr>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(`${pkg.ecosystem || '—'}:${pkg.name || '—'}`)}</td>
        <td class="mono" style="color:var(--sky-bright);">${escapeHtml(pkg.resolvedVersion || '—')}</td>
        <td class="mono" style="font-weight:700;color:var(--emerald-bright);">${escapeHtml(licStr)}</td>
        <td><span class="signal-pill ${licenseClassPill(pkg.classification)}">${escapeHtml(pkg.classification || 'UNKNOWN')}</span></td>
        <td class="td-num ${advCls}" style="font-weight:700;">${escapeHtml(formatInt(pkg.advisoryCount))}</td>
      </tr>`;
    })
    .join('');
}

export function renderTriageBreakdownRows(data) {
  const d = data || {};
  const brk = d.scoreBreakdown || {};
  const dims = [
    ['Security & Package Health', brk.securityAndHealth, `${d.packageHealth?.verdict || '—'} · ${formatInt(d.packageHealth?.advisoryCount)} advisories · Deprecated: ${d.packageHealth?.isDeprecated ? 'YES' : 'No'}`],
    ['OpenSSF Security Scorecard', brk.openssfScorecard, d.openssfScorecard?.available ? `${formatScore(d.openssfScorecard.score, 1)}/10 (Grade ${d.openssfScorecard.postureGrade || '—'}) · ${d.openssfScorecard.repo || '—'}` : 'Not indexed by OpenSSF Scorecards (neutral baseline)'],
    ['Adoption & Typosquat Resistance', brk.adoptionAndTyposquat, `${d.downloadVelocity?.adoptionTier || '—'} · ${formatCompactCount(d.downloadVelocity?.monthlyDownloads)}/mo · Typosquat Flag: ${d.downloadVelocity?.typosquatRiskFlag ? 'FLAGGED' : 'CLEAN'}`],
    ['SPDX License Safety', brk.licenseSafety, `${(d.licenseCompliance?.licenses || []).join(', ') || 'UNKNOWN'} (${d.licenseCompliance?.classification || '—'} / ${d.licenseCompliance?.legalApprovalStatus || '—'})`],
    ['Dependency Blast Radius', brk.dependencyBlastRadius, d.dependencyTree?.available ? `${formatInt(d.dependencyTree.totalNodes)} nodes (${formatInt(d.dependencyTree.directCount)} direct / ${formatInt(d.dependencyTree.transitiveCount)} transitive · depth ${formatInt(d.dependencyTree.maxDepth)} · ${d.dependencyTree.blastRadiusTier || '—'})` : 'Dependency graph unavailable'],
  ];

  return dims
    .map(([label, part, detail]) => {
      const s = part && Number.isFinite(Number(part.score)) ? Number(part.score) : null;
      const m = part && Number.isFinite(Number(part.max)) ? Number(part.max) : null;
      const scoreText = s !== null && m !== null ? `${s} / ${m}` : '—';
      const ratio = s !== null && m ? s / m : 0.5;
      const pillCls = ratio >= 0.8 ? 'signal-buy' : ratio >= 0.5 ? 'signal-warn' : 'signal-sell';
      return `<tr>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(label)}</td>
        <td><span class="signal-pill ${pillCls}">${escapeHtml(scoreText)}</span></td>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(detail)}</td>
      </tr>`;
    })
    .join('');
}

export function getOssCodeSnippets(state = {}) {
  const healthEco = String(state.healthEco || 'npm').trim() || 'npm';
  const healthName = String(state.healthName || 'lodash').trim() || 'lodash';
  const treeEco = String(state.treeEco || 'npm').trim() || 'npm';
  const treeName = String(state.treeName || 'express').trim() || 'express';
  const scorecardRepo = String(state.scorecardRepo || 'github.com/lodash/lodash').trim() || 'github.com/lodash/lodash';
  const licensePackages =
    String(state.licensePackages || 'npm:lodash@4.17.21,pypi:requests,cargo:serde').trim() ||
    'npm:lodash@4.17.21,pypi:requests,cargo:serde';
  const triageEco = String(state.triageEco || 'npm').trim() || 'npm';
  const triageName = String(state.triageName || 'express').trim() || 'express';
  const keyPlaceholder = state.apiKey ? String(state.apiKey).trim() : 'WEBIN_TRIAL_OR_POLAR_KEY';

  return {
    curl: `# 1. Zero-Signup Free Live Previews (no key required)
curl -sS "${OSS_API_ORIGIN}/v1/preview/oss/package-health?ecosystem=${encodeURIComponent(healthEco)}&name=${encodeURIComponent(healthName)}"
curl -sS "${OSS_API_ORIGIN}/v1/preview/oss/dependency-tree?ecosystem=${encodeURIComponent(treeEco)}&name=${encodeURIComponent(treeName)}"
curl -sS "${OSS_API_ORIGIN}/v1/preview/oss/openssf-scorecard?repo=${encodeURIComponent(scorecardRepo)}"
curl -sS "${OSS_API_ORIGIN}/v1/preview/oss/license-compliance?packages=${encodeURIComponent(licensePackages)}"
curl -sS "${OSS_API_ORIGIN}/v1/preview/oss/supply-chain-triage?ecosystem=${encodeURIComponent(triageEco)}&name=${encodeURIComponent(triageName)}"

# 2. Mint an Instant Free 25-Call Cross-Gateway Trial Key (works across all 12 gateways / 112 APIs)
curl -sS -X POST "${OSS_API_ORIGIN}/v1/trial-key"

# 3. Full Uncapped Paid Call (Free Trial Key, Polar $19/mo All-Access Key, or RapidAPI #13)
curl -sS "${OSS_API_ORIGIN}/v1/oss/supply-chain-triage?ecosystem=${encodeURIComponent(triageEco)}&name=${encodeURIComponent(triageName)}" \\
  -H "X-API-Key: ${keyPlaceholder}"`,

    python: `# Zero-dependency Python 3.9+ (or run Starter Bot #10: ${OSS_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${OSS_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Free WEBIN_TRIAL_... or Polar $19/mo (112 APIs)

def oss_get(resource: str, params: dict):
    prefix = "/v1/oss/" if API_KEY else "/v1/preview/oss/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v})
    headers = {"User-Agent": "webin-oss-client/1.0"}
    if API_KEY:
        headers["X-Webin-Api-Key"] = API_KEY
    req = urllib.request.Request(f"{BASE}{prefix}{resource}?{qs}", headers=headers)
    with urllib.request.urlopen(req, timeout=25) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

health = oss_get("package-health", {"ecosystem": "${healthEco.replace(/"/g, '\\"')}", "name": "${healthName.replace(/"/g, '\\"')}"})
print("Health:", health["verdict"], health["healthScore"], "| Downloads/mo:", health["monthlyDownloads"])

triage = oss_get("supply-chain-triage", {"ecosystem": "${triageEco.replace(/"/g, '\\"')}", "name": "${triageName.replace(/"/g, '\\"')}"})
print("AI Agent Gatekeeper:", triage["agentInstallDecision"], "| Trust Score:", triage["trustScore"])

spdx = oss_get("license-compliance", {"packages": "${licensePackages.replace(/"/g, '\\"')}"})
print("SPDX Legal Status:", spdx["legalApprovalStatus"])`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// 1-Click Hosted MCPize #9 (${OSS_CTAS.mcpizeUrl})
// OR Direct Streamable HTTP with Free Trial / Polar $19/mo All-Access Key (Official MCP Registry #10: ${OSS_CTAS.registryId})
{
  "mcpServers": {
    "webin-oss-supplychain-mcpize": {
      "type": "streamable-http",
      "url": "https://oss-supplychain-openssf-deps-mcp.mcpize.run/mcp"
    },
    "webin-oss-supplychain-direct": {
      "type": "streamable-http",
      "url": "${OSS_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "${keyPlaceholder}"
      }
    }
  }
}
// Try asking Claude: "Before installing ${triageEco}:${triageName}, run oss_supply_chain_triage, check OpenSSF Scorecard for ${scorecardRepo}, and verify SPDX license compliance for ${licensePackages}."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    healthEco: 'npm',
    healthName: 'lodash',
    healthVersion: '',
    treeEco: 'npm',
    treeName: 'express',
    treeVersion: '',
    scorecardRepo: 'github.com/lodash/lodash',
    licensePackages: 'npm:lodash@4.17.21,pypi:requests,cargo:serde',
    triageEco: 'npm',
    triageName: 'express',
    triageVersion: '',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('oss-status-pill');
    const sub = getEl('oss-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('oss-error-banner');
    const txt = getEl('oss-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('oss-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchOssJson(resource, params) {
    const url = buildOssEndpointUrl(resource, params, state.apiKey);
    const headers = { Accept: 'application/json' };
    if (state.apiKey) headers['X-Webin-Api-Key'] = state.apiKey;
    const resp = await fetch(url, { headers });

    const remainingHeader = resp.headers.get('X-Webin-Trial-Remaining');
    if (remainingHeader !== null && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('webin:trial-remaining', { detail: { remaining: Number(remainingHeader) } })
      );
    }

    let body = null;
    try {
      body = await resp.json();
    } catch {
      body = null;
    }
    if (!resp.ok) {
      const errMsg = body?.message || body?.error || `HTTP ${resp.status}`;
      const err = new Error(errMsg);
      err.status = resp.status;
      throw err;
    }
    return body;
  }

  function updateSnippetPanel() {
    const snippets = getOssCodeSnippets(state);
    const pre = getEl('oss-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.oss-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    const hKey = `${state.healthEco}:${state.healthName}`.toLowerCase();
    document.querySelectorAll('[data-health-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.healthPreset.toLowerCase() === hKey);
    });
    const tKey = `${state.treeEco}:${state.treeName}`.toLowerCase();
    document.querySelectorAll('[data-tree-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.treePreset.toLowerCase() === tKey);
    });
    document.querySelectorAll('[data-scorecard-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.scorecardPreset.toLowerCase() === state.scorecardRepo.toLowerCase());
    });
    document.querySelectorAll('[data-license-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.licensePreset.toLowerCase() === state.licensePackages.toLowerCase());
    });
    const gKey = `${state.triageEco}:${state.triageName}`.toLowerCase();
    document.querySelectorAll('[data-triage-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.triagePreset.toLowerCase() === gKey);
    });
  }

  function renderHealth(payload, isFallback = false) {
    const { data, isTruncated } = unwrapOssPayload(payload);
    const verdict = data.verdict || 'REVIEW_REQUIRED';
    const pkgLabel = `${data.ecosystem || state.healthEco}:${data.name || state.healthName}@${data.resolvedVersion || '—'}`;

    getEl('oss-health-badge').textContent = isFallback
      ? 'Package Health · Offline Snapshot'
      : `${pkgLabel} · ${data.healthScore ?? '—'}/100`;

    const banner = getEl('oss-health-banner');
    if (banner) banner.className = `verdict-banner ${healthBannerClass(verdict)}`;
    getEl('oss-health-verdict-badge').textContent = verdict;
    getEl('oss-health-title').textContent = `${pkgLabel} — Health Score ${data.healthScore ?? '—'}/100`;
    getEl('oss-health-sub').textContent = `${data.description || 'Google deps.dev v3 multi-ecosystem package audit'} · Source: ${data.sourceRepo || '—'}`;
    getEl('oss-health-score-val').textContent = `${data.healthScore ?? '—'}/100`;
    getEl('oss-health-latest-val').textContent = data.latestVersion || '—';

    getEl('kpi-health-downloads').textContent = data.monthlyDownloads != null ? `${formatCompactCount(data.monthlyDownloads)}/mo` : 'N/A';
    getEl('kpi-health-downloads-sub').textContent = `Published ${formatIsoDate(data.publishedAt)} (${formatInt(data.daysSincePublish)}d ago)`;

    const licStr = Array.isArray(data.licenses) && data.licenses.length ? data.licenses.join(', ') : 'UNKNOWN';
    getEl('kpi-health-license').innerHTML = `<span class="signal-pill ${licenseClassPill(data.licenseClassification)}">${escapeHtml(licStr)}</span>`;
    getEl('kpi-health-license-sub').textContent = `${data.licenseClassification || 'UNKNOWN'} · Deprecated: ${data.isDeprecated ? 'YES' : 'No'}`;

    getEl('kpi-health-advisories').textContent = formatInt(data.advisoryCount);
    getEl('kpi-health-advisories-sub').textContent = data.advisoryCount > 0 ? (data.advisoryIds || []).slice(0, 2).join(', ') : 'Zero known deps.dev advisories';

    getEl('kpi-health-provenance').textContent = data.hasProvenanceAttestation ? 'ATTESTED ✓' : 'UNATTESTED';
    getEl('kpi-health-provenance-sub').textContent = data.sourceRepo || 'No linked repository';

    getEl('oss-health-body').innerHTML = renderHealthSignalsRows(data);

    const truncEl = getEl('oss-health-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-oss-health-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderTree(payload, isFallback = false) {
    const { data, isTruncated } = unwrapOssPayload(payload);
    const pkgLabel = `${data.ecosystem || state.treeEco}:${data.name || state.treeName}@${data.version || '—'}`;

    getEl('oss-tree-badge').textContent = isFallback
      ? 'Dependency Tree · Offline Snapshot'
      : `${pkgLabel} · ${formatInt(data.totalNodes)} nodes`;

    getEl('kpi-tree-nodes').textContent = formatInt(data.totalNodes);
    getEl('kpi-tree-nodes-sub').textContent = `${formatInt(data.totalDependencies)} total deps · ${formatInt(data.edgeCount)} edges`;

    getEl('kpi-tree-split').textContent = `${formatInt(data.directCount)} / ${formatInt(data.transitiveCount)}`;
    getEl('kpi-tree-split-sub').textContent = 'Direct vs transitive packages';

    getEl('kpi-tree-depth').textContent = `${formatInt(data.maxDepth)} hops`;
    getEl('kpi-tree-depth-sub').textContent = `Cycles detected: ${data.cycleDetected ? 'YES' : 'No'}`;

    getEl('kpi-tree-blast').innerHTML = `<span class="signal-pill ${blastRadiusPillClass(data.blastRadiusTier)}">${escapeHtml(data.blastRadiusTier || 'UNKNOWN')}</span>`;
    getEl('kpi-tree-blast-sub').textContent = `Resolved version ${data.version || '—'}`;

    getEl('oss-tree-body').innerHTML = renderDependencyTreeRows(data);

    const truncEl = getEl('oss-tree-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-oss-tree-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderScorecard(payload, isFallback = false) {
    const { data, isTruncated } = unwrapOssPayload(payload);
    const grade = data.postureGrade || '—';

    getEl('oss-scorecard-badge').textContent = isFallback
      ? 'OpenSSF Scorecard · Offline Snapshot'
      : `${data.repo || state.scorecardRepo} · ${formatScore(data.score, 1)}/10 (${grade})`;

    const banner = getEl('oss-scorecard-banner');
    if (banner) banner.className = `verdict-banner ${scorecardBannerClass(grade)}`;
    getEl('oss-scorecard-grade-badge').textContent = `GRADE ${grade}`;
    getEl('oss-scorecard-title').textContent = `${data.repo || state.scorecardRepo} — OpenSSF Scorecard ${formatScore(data.score, 1)}/10`;
    getEl('oss-scorecard-sub').textContent = `Scorecard ${data.scorecardVersion || '—'} · Audited ${formatIsoDate(data.date)} · Commit ${String(data.commit || '—').slice(0, 12)}`;
    getEl('oss-scorecard-score-val').textContent = `${formatScore(data.score, 1)}/10`;
    getEl('oss-scorecard-weak-val').textContent = formatInt(data.criticalWeaknessesCount);

    getEl('kpi-sc-score').textContent = `${formatScore(data.score, 1)} / 10`;
    getEl('kpi-sc-score-sub').textContent = `Posture Grade ${grade}`;

    getEl('kpi-sc-checks').textContent = `${formatInt(data.scoredChecksCount)} / ${formatInt(data.totalChecksCount)}`;
    getEl('kpi-sc-checks-sub').textContent = 'Scored vs total OpenSSF checks';

    getEl('kpi-sc-weak').textContent = formatInt(data.criticalWeaknessesCount);
    getEl('kpi-sc-weak-sub').textContent = 'Checks scoring < 5/10';

    getEl('kpi-sc-strong').textContent = formatInt(data.strengthsCount);
    getEl('kpi-sc-strong-sub').textContent = 'Checks scoring >= 8/10';

    getEl('oss-scorecard-body').innerHTML = renderScorecardChecksRows(data.checks);

    const truncEl = getEl('oss-scorecard-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-oss-scorecard-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderLicense(payload, isFallback = false) {
    const { data, isTruncated } = unwrapOssPayload(payload);
    const status = data.legalApprovalStatus || 'LEGAL_REVIEW_REQUIRED';
    const sum = data.summary || {};
    const copyleftTotal = (Number(sum.weakCopyleftCount) || 0) + (Number(sum.strongCopyleftCount) || 0);

    getEl('oss-license-badge').textContent = isFallback
      ? 'SPDX Compliance · Offline Snapshot'
      : `${formatInt(data.packagesRequestedCount)} pkgs · ${status}`;

    const banner = getEl('oss-license-banner');
    if (banner) banner.className = `verdict-banner ${legalBannerClass(status)}`;
    getEl('oss-license-status-badge').textContent = status;
    getEl('oss-license-title').textContent = `Batch SPDX License Scan — ${status}`;
    getEl('oss-license-sub').textContent = `Evaluated ${formatInt(data.packagesRequestedCount)} package(s) via Google deps.dev v3 SPDX resolver`;
    getEl('oss-license-perm-val').textContent = formatInt(sum.permissiveCount);
    getEl('oss-license-copyleft-val').textContent = formatInt(copyleftTotal);

    getEl('kpi-lic-status').innerHTML = `<span class="signal-pill ${status === 'AUTO_APPROVED' ? 'signal-buy' : status === 'COPYLEFT_BLOCKED' ? 'signal-sell' : 'signal-warn'}">${escapeHtml(status)}</span>`;
    getEl('kpi-lic-status-sub').textContent = 'Deterministic legal policy gate';

    getEl('kpi-lic-permissive').textContent = formatInt(sum.permissiveCount);
    getEl('kpi-lic-permissive-sub').textContent = 'MIT, Apache-2.0, BSD, ISC';

    getEl('kpi-lic-copyleft').textContent = `${formatInt(sum.strongCopyleftCount)} strong / ${formatInt(sum.weakCopyleftCount)} weak`;
    getEl('kpi-lic-copyleft-sub').textContent = 'GPL/AGPL vs LGPL/MPL/EPL';

    getEl('kpi-lic-unknown').textContent = formatInt((Number(sum.unknownCount) || 0) + (Number(sum.notFoundCount) || 0));
    getEl('kpi-lic-unknown-sub').textContent = 'Missing or non-standard SPDX';

    getEl('oss-license-body').innerHTML = renderLicenseComplianceRows(data.packages);

    const truncEl = getEl('oss-license-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-oss-license-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderTriage(payload, isFallback = false) {
    const { data, isTruncated } = unwrapOssPayload(payload);
    const decision = data.agentInstallDecision || 'ALLOW_WITH_WARNING';
    const pkgLabel = `${data.ecosystem || state.triageEco}:${data.name || state.triageName}@${data.version || '—'}`;
    const health = data.packageHealth || {};
    const tree = data.dependencyTree || {};
    const lic = data.licenseCompliance || {};
    const dl = data.downloadVelocity || {};
    const sc = data.openssfScorecard || {};

    getEl('oss-triage-badge').textContent = isFallback
      ? 'AI Gatekeeper · Offline Snapshot'
      : `${pkgLabel} · ${decision} (${data.trustScore ?? '—'}/100)`;

    const banner = getEl('oss-triage-banner');
    if (banner) banner.className = `verdict-banner ${decisionBannerClass(decision)}`;
    getEl('oss-triage-decision-badge').textContent = decision;
    getEl('oss-triage-title').textContent = `${pkgLabel} — AI-Agent Pre-Install Decision: ${decision}`;
    getEl('oss-triage-sub').textContent = `Trust Score ${data.trustScore ?? '—'}/100 · OpenSSF ${sc.available ? `${formatScore(sc.score, 1)}/10 (${sc.postureGrade || '—'})` : 'Unindexed'} · Tree ${tree.available ? `${formatInt(tree.totalNodes)} nodes` : 'N/A'} · SPDX ${(lic.licenses || []).join(', ') || 'UNKNOWN'}`;
    getEl('oss-triage-trust-val').textContent = `${data.trustScore ?? '—'}/100`;
    getEl('oss-triage-scorecard-val').textContent = sc.available ? `${formatScore(sc.score, 1)} (${sc.postureGrade || '—'})` : 'N/A';

    getEl('kpi-triage-health').textContent = `${health.healthScore ?? '—'}/100`;
    getEl('kpi-triage-health-sub').textContent = `${health.verdict || '—'} · ${formatInt(health.advisoryCount)} advisories`;

    getEl('kpi-triage-tree').textContent = tree.available ? `${formatInt(tree.totalNodes)} nodes` : 'N/A';
    getEl('kpi-triage-tree-sub').textContent = tree.available ? `${formatInt(tree.directCount)} direct · ${tree.blastRadiusTier || '—'}` : 'Graph unavailable';

    getEl('kpi-triage-license').innerHTML = `<span class="signal-pill ${licenseClassPill(lic.classification)}">${escapeHtml((lic.licenses || []).join(', ') || 'UNKNOWN')}</span>`;
    getEl('kpi-triage-license-sub').textContent = lic.legalApprovalStatus || '—';

    getEl('kpi-triage-adoption').textContent = dl.available ? `${formatCompactCount(dl.monthlyDownloads)}/mo` : 'N/A';
    getEl('kpi-triage-adoption-sub').textContent = `${dl.adoptionTier || '—'} · Typosquat: ${dl.typosquatRiskFlag ? 'FLAGGED' : 'CLEAN'}`;

    getEl('oss-triage-body').innerHTML = renderTriageBreakdownRows(data);

    const reasonsEl = getEl('oss-triage-reasons');
    const reasons = Array.isArray(data.decisionReasons) ? data.decisionReasons : [];
    if (reasonsEl) {
      reasonsEl.innerHTML = reasons.length
        ? `<strong>Gatekeeper Decision Reasons:</strong> ${reasons.map((r) => escapeHtml(r)).join(' · ')}`
        : '<strong>No additional warnings raised.</strong>';
    }

    const truncEl = getEl('oss-triage-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-oss-triage-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadHealth(eco, name, version) {
    state.healthEco = String(eco || 'npm').trim().toLowerCase() || 'npm';
    state.healthName = String(name || 'lodash').trim() || 'lodash';
    state.healthVersion = String(version || '').trim();
    if (getEl('select-health-eco')) getEl('select-health-eco').value = state.healthEco;
    if (getEl('input-health-name')) getEl('input-health-name').value = state.healthName;
    if (getEl('input-health-version')) getEl('input-health-version').value = state.healthVersion;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-health-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Auditing...'; }
    try {
      const params = { ecosystem: state.healthEco, name: state.healthName };
      if (state.healthVersion) params.version = state.healthVersion;
      const json = await fetchOssJson('package-health', params);
      renderHealth(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Package health audit failed for "${state.healthEco}:${state.healthName}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Inspect Health'; }
    }
  }

  async function loadTree(eco, name, version) {
    state.treeEco = String(eco || 'npm').trim().toLowerCase() || 'npm';
    state.treeName = String(name || 'express').trim() || 'express';
    state.treeVersion = String(version || '').trim();
    if (getEl('select-tree-eco')) getEl('select-tree-eco').value = state.treeEco;
    if (getEl('input-tree-name')) getEl('input-tree-name').value = state.treeName;
    if (getEl('input-tree-version')) getEl('input-tree-version').value = state.treeVersion;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-tree-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Resolving...'; }
    try {
      const params = { ecosystem: state.treeEco, name: state.treeName };
      if (state.treeVersion) params.version = state.treeVersion;
      const json = await fetchOssJson('dependency-tree', params);
      renderTree(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Dependency tree audit failed for "${state.treeEco}:${state.treeName}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Resolve Dep Tree'; }
    }
  }

  async function loadScorecard(repo) {
    state.scorecardRepo = String(repo || 'github.com/lodash/lodash').trim() || 'github.com/lodash/lodash';
    if (getEl('input-scorecard-repo')) getEl('input-scorecard-repo').value = state.scorecardRepo;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-scorecard-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Auditing...'; }
    try {
      const json = await fetchOssJson('openssf-scorecard', { repo: state.scorecardRepo });
      renderScorecard(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`OpenSSF Scorecard lookup failed for "${state.scorecardRepo}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Run Scorecard'; }
    }
  }

  async function loadLicense(packages) {
    state.licensePackages =
      String(packages || 'npm:lodash@4.17.21,pypi:requests,cargo:serde').trim() ||
      'npm:lodash@4.17.21,pypi:requests,cargo:serde';
    if (getEl('input-license-packages')) getEl('input-license-packages').value = state.licensePackages;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-license-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Scanning...'; }
    try {
      const json = await fetchOssJson('license-compliance', { packages: state.licensePackages });
      renderLicense(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`SPDX license scan failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Scan SPDX Licenses'; }
    }
  }

  async function loadTriage(eco, name, version) {
    state.triageEco = String(eco || 'npm').trim().toLowerCase() || 'npm';
    state.triageName = String(name || 'express').trim() || 'express';
    state.triageVersion = String(version || '').trim();
    if (getEl('select-triage-eco')) getEl('select-triage-eco').value = state.triageEco;
    if (getEl('input-triage-name')) getEl('input-triage-name').value = state.triageName;
    if (getEl('input-triage-version')) getEl('input-triage-version').value = state.triageVersion;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-triage-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Triaging...'; }
    try {
      const params = { ecosystem: state.triageEco, name: state.triageName };
      if (state.triageVersion) params.version = state.triageVersion;
      const json = await fetchOssJson('supply-chain-triage', params);
      renderTriage(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Supply-chain gatekeeper triage failed for "${state.triageEco}:${state.triageName}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Run Gatekeeper'; }
    }
  }

  async function refreshAllFeeds() {
    const isTrial = state.apiKey.startsWith('WEBIN_TRIAL_');
    setStatus(
      'loading',
      state.apiKey ? (isTrial ? 'Querying Trial /v1/oss/*' : 'Querying Pro /v1/oss/*') : 'Connecting Live Edge...',
      'Querying Google deps.dev v3 Package Health, Transitive Dependency Tree, OpenSSF Scorecard, Batch SPDX Licenses & AI-Agent Pre-Install Gatekeeper...'
    );
    const t0 = performance.now();
    const healthParams = { ecosystem: state.healthEco, name: state.healthName };
    if (state.healthVersion) healthParams.version = state.healthVersion;
    const treeParams = { ecosystem: state.treeEco, name: state.treeName };
    if (state.treeVersion) treeParams.version = state.treeVersion;
    const triageParams = { ecosystem: state.triageEco, name: state.triageName };
    if (state.triageVersion) triageParams.version = state.triageVersion;

    const results = await Promise.allSettled([
      fetchOssJson('package-health', healthParams),
      fetchOssJson('dependency-tree', treeParams),
      fetchOssJson('openssf-scorecard', { repo: state.scorecardRepo }),
      fetchOssJson('license-compliance', { packages: state.licensePackages }),
      fetchOssJson('supply-chain-triage', triageParams),
    ]);
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];
    const handlers = [
      ['package-health', renderHealth, FALLBACK_PACKAGE_HEALTH],
      ['dependency-tree', renderTree, FALLBACK_DEPENDENCY_TREE],
      ['openssf-scorecard', renderScorecard, FALLBACK_OPENSSF_SCORECARD],
      ['license-compliance', renderLicense, FALLBACK_LICENSE_COMPLIANCE],
      ['supply-chain-triage', renderTriage, FALLBACK_SUPPLY_CHAIN_TRIAGE],
    ];

    results.forEach((res, idx) => {
      const [label, renderFn, fallback] = handlers[idx];
      if (res.status === 'fulfilled') {
        renderFn(res.value, false);
        okCount += 1;
      } else {
        renderFn(fallback, true);
        errors.push(`${label}: ${res.reason?.message || 'error'}`);
      }
    });

    if (okCount === 5) {
      clearError();
      setStatus(
        'live',
        state.apiKey ? (isTrial ? 'Free Trial Key Active (/v1/oss/*)' : 'Pro Key Active (Uncapped)') : 'Live Edge Connected',
        `${okCount}/5 OSS Supply-Chain feeds verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/oss/*' : 'Zero-signup /v1/preview/oss/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live feed (${okCount}/5 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/5)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach live OSS Supply-Chain edge worker (${errors[0] || 'network error'}). Showing verified offline snapshots.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying verified snapshots');
    }
  }

  function wireEvents() {
    getEl('btn-oss-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-oss-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: Package Health
    const triggerHealth = () =>
      loadHealth(getEl('select-health-eco')?.value, getEl('input-health-name')?.value, getEl('input-health-version')?.value);
    getEl('btn-health-load')?.addEventListener('click', triggerHealth);
    getEl('input-health-name')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerHealth(); });
    getEl('input-health-version')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerHealth(); });
    document.querySelectorAll('[data-health-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [eco, name] = btn.dataset.healthPreset.split(':');
        loadHealth(eco, name, '');
      });
    });

    // Panel 2: Dependency Tree
    const triggerTree = () =>
      loadTree(getEl('select-tree-eco')?.value, getEl('input-tree-name')?.value, getEl('input-tree-version')?.value);
    getEl('btn-tree-load')?.addEventListener('click', triggerTree);
    getEl('input-tree-name')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerTree(); });
    getEl('input-tree-version')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerTree(); });
    document.querySelectorAll('[data-tree-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [eco, name] = btn.dataset.treePreset.split(':');
        loadTree(eco, name, '');
      });
    });

    // Panel 3: OpenSSF Scorecard
    const triggerScorecard = () => loadScorecard(getEl('input-scorecard-repo')?.value);
    getEl('btn-scorecard-load')?.addEventListener('click', triggerScorecard);
    getEl('input-scorecard-repo')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerScorecard(); });
    document.querySelectorAll('[data-scorecard-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadScorecard(btn.dataset.scorecardPreset));
    });

    // Panel 4: Batch SPDX License Compliance
    const triggerLicense = () => loadLicense(getEl('input-license-packages')?.value);
    getEl('btn-license-load')?.addEventListener('click', triggerLicense);
    getEl('input-license-packages')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerLicense(); });
    document.querySelectorAll('[data-license-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadLicense(btn.dataset.licensePreset));
    });

    // Panel 5: Unified AI-Agent Pre-Install Gatekeeper
    const triggerTriage = () =>
      loadTriage(getEl('select-triage-eco')?.value, getEl('input-triage-name')?.value, getEl('input-triage-version')?.value);
    getEl('btn-triage-load')?.addEventListener('click', triggerTriage);
    getEl('input-triage-name')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerTriage(); });
    getEl('input-triage-version')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerTriage(); });
    document.querySelectorAll('[data-triage-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [eco, name] = btn.dataset.triagePreset.split(':');
        loadTriage(eco, name, '');
      });
    });

    // Panel 6: Code Snippets
    document.querySelectorAll('.oss-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-oss-code')?.addEventListener('click', async () => {
      const pre = getEl('oss-code-pre');
      const btn = getEl('btn-copy-oss-code');
      if (!pre) return;
      try {
        await navigator.clipboard.writeText(pre.textContent || '');
        if (btn) {
          btn.textContent = 'Copied!';
          setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 1600);
        }
      } catch {
        if (btn) btn.textContent = 'Copy failed';
      }
    });

    // In-memory-only X-Webin-Api-Key drawer (auto-populated by 1-click Free Trial Key widget!)
    getEl('btn-apply-oss-key')?.addEventListener('click', () => {
      const val = String(getEl('input-oss-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('oss-key-mode-badge');
      if (badge) {
        if (!val) {
          badge.textContent = 'Free Preview Mode (Trimmed Records)';
          badge.className = 'badge badge-x402';
        } else if (val.startsWith('WEBIN_TRIAL_')) {
          badge.textContent = 'Free Trial Key Active (Full /v1/oss/*)';
          badge.className = 'badge badge-mor';
        } else {
          badge.textContent = 'Pro Key Active (Uncapped /v1/oss/*)';
          badge.className = 'badge badge-mor';
        }
      }
      updateSnippetPanel();
      refreshAllFeeds();
    });

    getEl('btn-clear-oss-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-oss-api-key');
      if (inp) inp.value = '';
      const badge = getEl('oss-key-mode-badge');
      if (badge) {
        badge.textContent = 'Free Preview Mode (Trimmed Records)';
        badge.className = 'badge badge-x402';
      }
      updateSnippetPanel();
      refreshAllFeeds();
    });
  }

  wireEvents();
  syncActiveChips();
  updateSnippetPanel();
  refreshAllFeeds();
}
