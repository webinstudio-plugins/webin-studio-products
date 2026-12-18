// Webin Studio — Live Website Tech Stack (BuiltWith/Wappalyzer Alt), HTTP Security Headers Grader,
// TLS Certificate Transparency Subdomains & AI Crawler Policy Playground (#13 — 12 Gateways · 112 Paid APIs)
// Connects directly to api.webinstudio.co.kr
// (zero-signup /v1/preview/asm/* or full /v1/asm/* with instant free WEBIN_TRIAL_... or Polar X-Webin-Api-Key in memory).

export const ASM_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const ASM_MCP_ORIGIN = 'https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev';

export const ASM_CTAS = {
  rapidApiUrl: 'https://rapidapi.com/organization/webinstudio-plugins',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/marketplace',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/web-asm-techstack-scanner',
  registryId: 'io.github.webinstudio-plugins/web-asm-techstack-mcp@1.0.0',
};

export const TECH_PRESETS = ['stripe.com', 'github.com', 'cloudflare.com', 'vercel.com'];
export const HEADERS_PRESETS = ['stripe.com', 'cloudflare.com', 'github.com', 'vercel.com'];
export const CT_PRESETS = ['stripe.com', 'cloudflare.com', 'github.com', 'openai.com'];
export const AI_POLICY_PRESETS = ['stripe.com', 'nytimes.com', 'cloudflare.com', 'openai.com'];
export const REDIRECT_PRESETS = [
  'http://stripe.com',
  'http://github.com',
  'http://cloudflare.com',
  'http://vercel.com',
];
export const DOSSIER_PRESETS = ['stripe.com', 'cloudflare.com', 'github.com', 'vercel.com'];

export const FALLBACK_TECH_STACK = {
  preview: true,
  endpoint: '/v1/asm/tech-stack',
  data: {
    ok: true,
    source: 'HTTPS HTML/Headers Fingerprinter + Cloudflare DoH (Offline Snapshot)',
    domain: 'stripe.com',
    finalUrl: 'https://stripe.com/en-us',
    httpStatus: 200,
    htmlBytesInspected: 204800,
    htmlTruncatedAt200Kb: true,
    techCount: 7,
    signatureCatalogSize: 76,
    byCategory: {
      'CDN/WAF': ['Cloudflare'],
      'Frontend/CMS': ['Next.js', 'React'],
      'Payments/Commerce': ['Stripe'],
      'Email/DNS': ['Google Workspace', 'Microsoft 365 / Entra ID', 'AWS Route 53'],
    },
    technologies: [
      {
        name: 'Cloudflare',
        category: 'CDN/WAF',
        confidence: 'high',
        evidence: ['Header: cf-ray', 'Header: server=cloudflare'],
      },
      {
        name: 'Next.js',
        category: 'Frontend/CMS',
        confidence: 'high',
        evidence: ['HTML: Next.js runtime/assets'],
      },
      {
        name: 'React',
        category: 'Frontend/CMS',
        confidence: 'high',
        evidence: ['HTML: React DOM/bundle marker'],
      },
      {
        name: 'Stripe',
        category: 'Payments/Commerce',
        confidence: 'high',
        evidence: ['HTML: Stripe JS/CDN assets', 'DNS TXT: stripe-verification'],
      },
      {
        name: 'Google Workspace',
        category: 'Email/DNS',
        confidence: 'high',
        evidence: ['DNS MX: Google Workspace'],
      },
    ],
    saasSignalCount: 13,
    saasSignals: [
      {
        vendor: 'Microsoft 365 / Entra ID',
        category: 'Cloud/Productivity',
        signalType: 'dns_txt_verification',
        recordPrefix: 'MS',
      },
      {
        vendor: 'Apple Business / Apple Pay',
        category: 'Identity/Payments',
        signalType: 'dns_txt_verification',
        recordPrefix: 'apple-domain-verification',
      },
      {
        vendor: 'Atlassian (Jira/Confluence)',
        category: 'DevOps/Collaboration',
        signalType: 'dns_txt_verification',
        recordPrefix: 'atlassian-domain-verification',
      },
    ],
    dnsSummary: {
      nameservers: ['ns-1.awsdns-01.com'],
      mxRecords: ['aspmx.l.google.com'],
      cnameRecords: [],
      txtRecordCount: 28,
      hasSpf: true,
    },
    previewTruncated: true,
  },
};

export const FALLBACK_SECURITY_HEADERS = {
  preview: true,
  endpoint: '/v1/asm/security-headers',
  data: {
    ok: true,
    source: 'Live HTTPS Security Headers & Set-Cookie Auditor (Offline Snapshot)',
    domain: 'stripe.com',
    finalUrl: 'https://stripe.com/en-us',
    httpStatus: 200,
    securityScore: 84,
    grade: 'A-',
    passedChecks: [
      'Strict-Transport-Security present (max-age=63072000)',
      'Content-Security-Policy present (18 directives)',
      'X-Frame-Options: SAMEORIGIN',
      'X-Content-Type-Options: nosniff',
    ],
    missingHeaders: [
      'Permissions-Policy',
      'Cross-Origin-Resource-Policy',
      'Cross-Origin-Embedder-Policy',
    ],
    warnings: [],
    cookieAudit: {
      totalCookies: 0,
      missingSecureCount: 0,
      missingHttpOnlyCount: 0,
      missingSameSiteCount: 0,
      sameSiteNoneWithoutSecureCount: 0,
      cookies: [],
    },
    remediation: [
      {
        priority: 'LOW',
        header: 'Permissions-Policy',
        recommendation:
          'Restrict unused browser features with `Permissions-Policy: camera=(), microphone=(), geolocation=()`.',
      },
    ],
    parsedHeaders: {
      hsts: { present: true, maxAge: 63072000, includeSubDomains: true, preload: true },
      csp: { present: true, directiveCount: 18, hasUnsafeInline: false, hasUnsafeEval: false },
      infoLeak: { detected: false, server: 'cloudflare', xPoweredBy: null },
    },
    previewTruncated: true,
  },
};

export const FALLBACK_CT_SUBDOMAINS = {
  preview: true,
  endpoint: '/v1/asm/ct-subdomains',
  data: {
    ok: true,
    source: 'CertSpotter Certificate Transparency API (Offline Snapshot)',
    usedFallback: false,
    fallbackReason: null,
    domain: 'stripe.com',
    totalUniqueSubdomains: 99,
    returnedCount: 10,
    issuancesAnalyzed: 100,
    subdomains: [
      'api.stripe.com',
      'auth.stripe.com',
      'checkout.stripe.com',
      'dashboard-admin.stripe.com',
    ],
    wildcardCerts: ['*.stripe.com', '*.corp.stripe.com'],
    wildcardCertCount: 16,
    caIssuers: [
      { issuer: 'DigiCert', certificateCount: 93 },
      { issuer: 'Amazon Trust Services', certificateCount: 7 },
    ],
    expiringWithin30d: [],
    expiringWithin30dCount: 36,
    highValueSubdomains: [
      {
        subdomain: 'dashboard-admin.stripe.com',
        matchedPrefix: 'admin',
        riskLevel: 'CRITICAL',
        reason: 'Administrative control interface',
      },
      {
        subdomain: 'auth.stripe.com',
        matchedPrefix: 'auth',
        riskLevel: 'HIGH',
        reason: 'Authentication service',
      },
      {
        subdomain: 'api.stripe.com',
        matchedPrefix: 'api',
        riskLevel: 'MEDIUM',
        reason: 'API gateway surface',
      },
    ],
    highValueCount: 7,
    previewTruncated: true,
  },
};

export const FALLBACK_AI_POLICY = {
  preview: true,
  endpoint: '/v1/asm/ai-crawler-policy',
  data: {
    ok: true,
    source: 'Live /robots.txt + /llms.txt + /.well-known/security.txt (Offline Snapshot)',
    domain: 'stripe.com',
    robotsTxtPresent: true,
    robotsTxtUrl: 'https://stripe.com/robots.txt',
    aiTrainingPosture: 'SELECTIVE',
    crawlerSummary: {
      totalEvaluated: 12,
      allowed: 0,
      partial: 12,
      disallowed: 0,
      unspecified: 0,
    },
    crawlers: [
      {
        bot: 'GPTBot',
        status: 'PARTIAL',
        matchedBy: 'wildcard',
        disallowRules: ['/bitcoin/refund', '/sources/refund'],
        allowRules: [],
      },
      {
        bot: 'ClaudeBot',
        status: 'PARTIAL',
        matchedBy: 'wildcard',
        disallowRules: ['/bitcoin/refund', '/sources/refund'],
        allowRules: [],
      },
      {
        bot: 'Google-Extended',
        status: 'PARTIAL',
        matchedBy: 'wildcard',
        disallowRules: ['/bitcoin/refund', '/sources/refund'],
        allowRules: [],
      },
    ],
    sitemaps: ['https://stripe.com/sitemap/sitemap.xml'],
    llmsTxt: {
      present: true,
      url: 'https://stripe.com/llms.txt',
      byteLength: 69815,
      title: 'Stripe',
      linkCount: 307,
      sectionCount: 31,
    },
    securityTxt: {
      present: true,
      url: 'https://stripe.com/.well-known/security.txt',
      contacts: ['https://hackerone.com/stripe'],
      expires: '2026-12-31T23:59:00.000Z',
      isExpired: false,
    },
    previewTruncated: true,
  },
};

export const FALLBACK_REDIRECT_CHAIN = {
  preview: true,
  endpoint: '/v1/asm/redirect-chain',
  data: {
    ok: true,
    source: 'SSRF-Guarded Manual HTTP Redirect Tracer (Offline Snapshot)',
    inputUrl: 'http://stripe.com/',
    hops: [
      { step: 1, url: 'http://stripe.com/', status: 301, location: 'https://stripe.com/', latencyMs: 145 },
      { step: 2, url: 'https://stripe.com/', status: 307, location: 'https://stripe.com/en-us', latencyMs: 220 },
      { step: 3, url: 'https://stripe.com/en-us', status: 200, location: null, latencyMs: 65 },
    ],
    hopCount: 2,
    enforcesHttps: true,
    downgradedToHttp: false,
    hasRedirectLoop: false,
    finalUrl: 'https://stripe.com/en-us',
    finalStatus: 200,
    canonicalUrl: 'https://stripe.com/en-us',
    idnHomographRisk: {
      isPunycode: false,
      mixedScriptWarning: false,
      detectedScripts: ['Latin'],
      riskLevel: 'NONE',
    },
    previewTruncated: true,
  },
};

export const FALLBACK_SITE_DOSSIER = {
  preview: true,
  endpoint: '/v1/asm/site-dossier',
  data: {
    ok: true,
    source: 'Unified Webin Studio ASM Dossier (Offline Snapshot)',
    domain: 'stripe.com',
    postureScore: 85,
    postureGrade: 'A-',
    attackSurfaceRiskTier: 'MODERATE',
    executiveSummary:
      'stripe.com achieved an overall ASM posture score of 85/100 (Grade A-, Risk Tier: MODERATE). Detected 7 technologies (Cloudflare, Next.js, React, Stripe, Google Workspace) and 13 enterprise SaaS DNS verification signals.',
    techStackSummary: {
      techCount: 7,
      saasSignalCount: 13,
      byCategory: { 'CDN/WAF': ['Cloudflare'], 'Frontend/CMS': ['Next.js', 'React'] },
      topTechnologies: [
        { name: 'Cloudflare', category: 'CDN/WAF', confidence: 'high' },
        { name: 'Next.js', category: 'Frontend/CMS', confidence: 'high' },
        { name: 'Stripe', category: 'Payments/Commerce', confidence: 'high' },
      ],
      saasVendors: ['Microsoft 365 / Entra ID', 'Atlassian (Jira/Confluence)'],
    },
    securityHeadersSummary: {
      securityScore: 84,
      grade: 'A-',
      passedCount: 8,
      missingHeaders: ['Permissions-Policy', 'Cross-Origin-Resource-Policy'],
      warningCount: 0,
      topRemediation: [{ priority: 'LOW', header: 'Permissions-Policy' }],
    },
    aiCrawlerSummary: {
      aiTrainingPosture: 'SELECTIVE',
      robotsTxtPresent: true,
      crawlerSummary: { totalEvaluated: 12, allowed: 0, partial: 12, disallowed: 0, unspecified: 0 },
      llmsTxtPresent: true,
      securityTxtPresent: true,
      securityTxtExpired: false,
    },
    redirectSummary: {
      hopCount: 2,
      enforcesHttps: true,
      hasRedirectLoop: false,
      finalUrl: 'https://stripe.com/en-us',
      finalStatus: 200,
      canonicalUrl: 'https://stripe.com/en-us',
      idnRiskLevel: 'NONE',
    },
    ctSubdomainSummary: {
      totalUniqueSubdomains: 99,
      wildcardCertCount: 16,
      highValueCount: 7,
      expiringWithin30dCount: 36,
      topHighValueSubdomains: [
        { subdomain: 'dashboard-admin.stripe.com', matchedPrefix: 'admin', riskLevel: 'CRITICAL' },
      ],
      topCaIssuers: [{ issuer: 'DigiCert', certificateCount: 93 }],
      usedFallback: false,
    },
    sourcesSucceeded: ['tech-stack', 'security-headers', 'ai-crawler-policy', 'redirect-chain', 'ct-subdomains'],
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

export function unwrapAsmPayload(payload) {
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

export function formatBytes(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n) || n < 0) return '—';
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${Math.round(n)} B`;
}

export function gradeBannerClass(grade) {
  const g = String(grade || '').trim().toUpperCase();
  if (g === 'A+' || g === 'A' || g === 'A-') return 'verdict-CLEAR';
  if (g === 'D' || g === 'F') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function riskTierBannerClass(tier) {
  const t = String(tier || '').trim().toUpperCase();
  if (t === 'LOW') return 'verdict-CLEAR';
  if (t === 'HIGH') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function aiPostureBannerClass(posture) {
  const p = String(posture || '').trim().toUpperCase();
  if (p === 'OPEN') return 'verdict-CLEAR';
  if (p === 'BLOCKED_ALL' || p === 'RESTRICTIVE') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function riskLevelPillClass(level) {
  const lv = String(level || '').trim().toUpperCase();
  if (lv === 'CRITICAL' || lv === 'HIGH' || lv === 'DISALLOW') return 'signal-sell';
  if (lv === 'MEDIUM' || lv === 'PARTIAL' || lv === 'WARN') return 'signal-warn';
  if (lv === 'ALLOW' || lv === 'PASS' || lv === 'LOW' || lv === 'NONE') return 'signal-buy';
  return 'signal-neutral';
}

export function buildAsmEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/asm/' : '/v1/preview/asm/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  const qs = sp.toString();
  return `${ASM_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function renderTechStackRows(technologies) {
  const list = Array.isArray(technologies) ? technologies : [];
  if (list.length === 0) {
    return '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:16px;">No technologies fingerprinted for this target.</td></tr>';
  }
  return list
    .map((t) => {
      const ev = Array.isArray(t.evidence) && t.evidence.length ? t.evidence.join(' · ') : '—';
      const conf = String(t.confidence || 'medium').toUpperCase();
      return `<tr>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(t.name || '—')}</td>
        <td><span class="signal-pill signal-buy">${escapeHtml(t.category || 'Other')}</span></td>
        <td class="mono" style="color:var(--emerald-bright);">${escapeHtml(conf)}</td>
        <td class="mono" style="color:var(--text-secondary);font-size:0.78rem;">${escapeHtml(ev)}</td>
      </tr>`;
    })
    .join('');
}

export function renderSaasSignalsRows(saasSignals) {
  const list = Array.isArray(saasSignals) ? saasSignals : [];
  if (list.length === 0) {
    return '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:14px;">No enterprise SaaS DNS TXT verification signals found.</td></tr>';
  }
  return list
    .map(
      (s) => `<tr>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(s.vendor || '—')}</td>
        <td style="color:var(--text-secondary);">${escapeHtml(s.category || '—')}</td>
        <td class="mono" style="color:var(--sky-bright);">${escapeHtml(s.recordPrefix || '—')}</td>
      </tr>`
    )
    .join('');
}

export function renderSecurityHeadersRows(data) {
  const d = data || {};
  const rows = [];
  for (const r of Array.isArray(d.remediation) ? d.remediation : []) {
    rows.push(`<tr>
      <td><span class="signal-pill ${riskLevelPillClass(r.priority)}">${escapeHtml(r.priority || 'FIX')}</span></td>
      <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(r.header || 'Header')}</td>
      <td style="color:var(--text-secondary);">${escapeHtml(r.recommendation || '—')}</td>
    </tr>`);
  }
  for (const w of Array.isArray(d.warnings) ? d.warnings : []) {
    rows.push(`<tr>
      <td><span class="signal-pill signal-warn">WARNING</span></td>
      <td class="mono" style="font-weight:600;color:var(--text);">Policy Warning</td>
      <td style="color:var(--text-secondary);">${escapeHtml(w)}</td>
    </tr>`);
  }
  for (const chk of Array.isArray(d.passedChecks) ? d.passedChecks : []) {
    rows.push(`<tr>
      <td><span class="signal-pill signal-buy">PASS</span></td>
      <td class="mono" style="font-weight:600;color:var(--emerald-bright);">Verified Control</td>
      <td style="color:var(--text-secondary);">${escapeHtml(chk)}</td>
    </tr>`);
  }
  if (rows.length === 0) {
    return '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:16px;">No security header findings available.</td></tr>';
  }
  return rows.join('');
}

export function renderCtSubdomainsRows(data) {
  const d = data || {};
  const rows = [];
  const seen = new Set();
  for (const hv of Array.isArray(d.highValueSubdomains) ? d.highValueSubdomains : []) {
    seen.add(hv.subdomain);
    rows.push(`<tr>
      <td><span class="signal-pill ${riskLevelPillClass(hv.riskLevel)}">${escapeHtml(hv.riskLevel || 'HIGH')}</span></td>
      <td class="mono" style="color:var(--sky-bright);">${escapeHtml(hv.matchedPrefix || '—')}</td>
      <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(hv.subdomain || '—')}</td>
      <td style="color:var(--text-secondary);">${escapeHtml(hv.reason || 'High-value attack surface')}</td>
    </tr>`);
  }
  for (const sub of Array.isArray(d.subdomains) ? d.subdomains.slice(0, 10) : []) {
    if (seen.has(sub)) continue;
    rows.push(`<tr>
      <td><span class="signal-pill signal-neutral">OBSERVED</span></td>
      <td class="mono" style="color:var(--text-muted);">ct-log</td>
      <td class="mono" style="color:var(--text);">${escapeHtml(sub)}</td>
      <td style="color:var(--text-secondary);">Public TLS certificate issuance hostname</td>
    </tr>`);
  }
  if (rows.length === 0) {
    return '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:16px;">No TLS CT subdomains discovered.</td></tr>';
  }
  return rows.join('');
}

export function renderAiCrawlerRows(crawlers) {
  const list = Array.isArray(crawlers) ? crawlers : [];
  if (list.length === 0) {
    return '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:16px;">No AI crawler rules evaluated.</td></tr>';
  }
  return list
    .map((bot) => {
      const rules = Array.isArray(bot.disallowRules) && bot.disallowRules.length
        ? `Disallow: ${bot.disallowRules.slice(0, 3).join(', ')}`
        : Array.isArray(bot.allowRules) && bot.allowRules.length
          ? `Allow: ${bot.allowRules.slice(0, 3).join(', ')}`
          : 'No path restrictions';
      return `<tr>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(bot.bot || '—')}</td>
        <td><span class="signal-pill ${riskLevelPillClass(bot.status)}">${escapeHtml(bot.status || 'UNSPECIFIED')}</span></td>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(bot.matchedBy || 'none')}</td>
        <td class="mono" style="color:var(--text-secondary);font-size:0.78rem;">${escapeHtml(rules)}</td>
      </tr>`;
    })
    .join('');
}

export function renderRedirectHopRows(hops) {
  const list = Array.isArray(hops) ? hops : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No redirect hops recorded.</td></tr>';
  }
  return list
    .map((hop) => {
      const st = Number(hop.status) || 0;
      const pillCls = st >= 200 && st < 300 ? 'signal-buy' : st >= 300 && st < 400 ? 'signal-warn' : 'signal-sell';
      return `<tr>
        <td class="mono" style="color:var(--text-secondary);">#${escapeHtml(hop.step ?? '—')}</td>
        <td><span class="signal-pill ${pillCls}">HTTP ${escapeHtml(hop.status ?? '—')}</span></td>
        <td class="td-num mono">${escapeHtml(formatInt(hop.latencyMs))} ms</td>
        <td class="mono" style="color:var(--text);word-break:break-all;">${escapeHtml(hop.url || '—')}</td>
        <td class="mono" style="color:var(--sky-bright);word-break:break-all;">${escapeHtml(hop.location || '(final response)')}</td>
      </tr>`;
    })
    .join('');
}

export function renderDossierRows(data) {
  const d = data || {};
  const tech = d.techStackSummary || {};
  const sec = d.securityHeadersSummary || {};
  const ai = d.aiCrawlerSummary || {};
  const redir = d.redirectSummary || {};
  const ct = d.ctSubdomainSummary || {};

  const topTech = Array.isArray(tech.topTechnologies)
    ? tech.topTechnologies.map((t) => t.name).filter(Boolean).join(', ')
    : '—';
  const rows = [
    [
      'Tech Stack & SaaS DNS',
      `${formatInt(tech.techCount)} techs · ${formatInt(tech.saasSignalCount)} SaaS TXT`,
      topTech || 'No technologies detected',
    ],
    [
      'HTTP Security Headers',
      `${formatInt(sec.securityScore)}/100 (Grade ${sec.grade || '—'})`,
      `Passed ${formatInt(sec.passedCount)} checks · Missing: ${(sec.missingHeaders || []).slice(0, 4).join(', ') || 'None'}`,
    ],
    [
      'AI Crawler & RFC 9116 Policy',
      ai.aiTrainingPosture || '—',
      `robots.txt: ${ai.robotsTxtPresent ? 'YES' : 'NO'} · llms.txt: ${ai.llmsTxtPresent ? 'YES' : 'NO'} · security.txt: ${ai.securityTxtPresent ? 'YES' : 'NO'}`,
    ],
    [
      'Redirect Chain & HTTPS',
      redir.enforcesHttps ? `HTTPS Enforced (${formatInt(redir.hopCount)} hops)` : 'HTTPS NOT Enforced',
      `Final: ${redir.finalUrl || '—'} (HTTP ${redir.finalStatus ?? '—'}) · IDN Risk: ${redir.idnRiskLevel || 'NONE'}`,
    ],
    [
      'TLS CT Attack Surface',
      `${formatInt(ct.totalUniqueSubdomains)} subdomains · ${formatInt(ct.highValueCount)} high-value`,
      `Wildcards: ${formatInt(ct.wildcardCertCount)} · Expiring <=30d: ${formatInt(ct.expiringWithin30dCount)}`,
    ],
  ];

  return rows
    .map(
      ([pillar, metric, findings]) => `<tr>
        <td style="font-weight:700;color:var(--text);white-space:nowrap;">${escapeHtml(pillar)}</td>
        <td class="mono" style="color:var(--emerald-bright);white-space:nowrap;">${escapeHtml(metric)}</td>
        <td style="color:var(--text-secondary);word-break:break-word;">${escapeHtml(findings)}</td>
      </tr>`
    )
    .join('');
}

export function getAsmCodeSnippets(state = {}) {
  const techDomain = String(state.techDomain || 'stripe.com').trim();
  const headersDomain = String(state.headersDomain || 'stripe.com').trim();
  const ctDomain = String(state.ctDomain || 'stripe.com').trim();
  const aiDomain = String(state.aiDomain || 'stripe.com').trim();
  const redirUrl = String(state.redirUrl || 'http://stripe.com').trim();
  const dossierDomain = String(state.dossierDomain || 'stripe.com').trim();
  const keyPlaceholder = state.apiKey ? String(state.apiKey).trim() : 'WEBIN_TRIAL_OR_POLAR_KEY';

  return {
    curl: `# 1. Zero-Signup Free Live Previews (no key required)
curl -sS "${ASM_API_ORIGIN}/v1/preview/asm/tech-stack?domain=${encodeURIComponent(techDomain)}"
curl -sS "${ASM_API_ORIGIN}/v1/preview/asm/security-headers?domain=${encodeURIComponent(headersDomain)}"
curl -sS "${ASM_API_ORIGIN}/v1/preview/asm/ct-subdomains?domain=${encodeURIComponent(ctDomain)}"
curl -sS "${ASM_API_ORIGIN}/v1/preview/asm/ai-crawler-policy?domain=${encodeURIComponent(aiDomain)}"
curl -sS "${ASM_API_ORIGIN}/v1/preview/asm/redirect-chain?url=${encodeURIComponent(redirUrl)}"
curl -sS "${ASM_API_ORIGIN}/v1/preview/asm/site-dossier?domain=${encodeURIComponent(dossierDomain)}"

# 2. Mint an Instant Free 25-Call Cross-Gateway Trial Key (works across all 12 gateways / 112 APIs)
curl -sS -X POST "${ASM_API_ORIGIN}/v1/trial-key"

# 3. Full Uncapped Paid Call (Free Trial Key or Polar $19/mo All-Access Key unlocking 112 APIs)
curl -sS "${ASM_API_ORIGIN}/v1/asm/site-dossier?domain=${encodeURIComponent(dossierDomain)}" \\
  -H "X-API-Key: ${keyPlaceholder}"`,

    python: `# Zero-dependency Python 3.9+ (or run Starter Bot #12: ${ASM_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${ASM_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Free WEBIN_TRIAL_... or Polar $19/mo (112 APIs)

def asm_get(resource: str, params: dict):
    prefix = "/v1/asm/" if API_KEY else "/v1/preview/asm/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v})
    headers = {"User-Agent": "webin-asm-client/1.0"}
    if API_KEY:
        headers["X-Webin-Api-Key"] = API_KEY
    req = urllib.request.Request(f"{BASE}{prefix}{resource}?{qs}", headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

tech = asm_get("tech-stack", {"domain": "${techDomain.replace(/"/g, '\\"')}"})
print("Tech Count:", tech["techCount"], "| SaaS DNS Signals:", tech["saasSignalCount"])

hdrs = asm_get("security-headers", {"domain": "${headersDomain.replace(/"/g, '\\"')}"})
print("Security Headers:", hdrs["securityScore"], hdrs["grade"])

dossier = asm_get("site-dossier", {"domain": "${dossierDomain.replace(/"/g, '\\"')}"})
print("ASM Dossier:", dossier["postureScore"], dossier["postureGrade"], dossier["attackSurfaceRiskTier"])`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// Official MCP Registry #12 (${ASM_CTAS.registryId}) — 12 Edge Gateways · 112 Paid APIs
{
  "mcpServers": {
    "webin-web-asm-techstack": {
      "type": "streamable-http",
      "url": "${ASM_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "${keyPlaceholder}"
      }
    }
  }
}
// Try asking Claude: "Fingerprint ${techDomain}'s tech stack with asm_tech_stack, grade ${headersDomain}'s HTTP security headers with asm_security_headers, and generate a full ASM dossier for ${dossierDomain}."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    techDomain: 'stripe.com',
    headersDomain: 'stripe.com',
    ctDomain: 'stripe.com',
    aiDomain: 'stripe.com',
    redirUrl: 'http://stripe.com',
    dossierDomain: 'stripe.com',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('asm-status-pill');
    const sub = getEl('asm-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('asm-error-banner');
    const txt = getEl('asm-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('asm-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchAsmJson(resource, params) {
    const url = buildAsmEndpointUrl(resource, params, state.apiKey);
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
    const snippets = getAsmCodeSnippets(state);
    const pre = getEl('asm-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.asm-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-tech-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.techPreset.toLowerCase() === state.techDomain.toLowerCase());
    });
    document.querySelectorAll('[data-headers-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.headersPreset.toLowerCase() === state.headersDomain.toLowerCase());
    });
    document.querySelectorAll('[data-ct-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.ctPreset.toLowerCase() === state.ctDomain.toLowerCase());
    });
    document.querySelectorAll('[data-ai-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.aiPreset.toLowerCase() === state.aiDomain.toLowerCase());
    });
    document.querySelectorAll('[data-redir-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.redirPreset.toLowerCase() === state.redirUrl.toLowerCase());
    });
    document.querySelectorAll('[data-dossier-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.dossierPreset.toLowerCase() === state.dossierDomain.toLowerCase());
    });
  }

  function renderTech(payload, isFallback = false) {
    const { data, isTruncated } = unwrapAsmPayload(payload);
    const catCount = data.byCategory && typeof data.byCategory === 'object' ? Object.keys(data.byCategory).length : 0;

    getEl('asm-tech-badge').textContent = isFallback
      ? 'Tech Stack · Offline Snapshot'
      : `${data.domain || state.techDomain} · ${formatInt(data.techCount)} techs`;

    getEl('kpi-tech-count').textContent = formatInt(data.techCount);
    getEl('kpi-tech-count-sub').textContent = `Out of ${formatInt(data.signatureCatalogSize || 76)} signatures`;

    getEl('kpi-tech-saas').textContent = formatInt(data.saasSignalCount);
    getEl('kpi-tech-saas-sub').textContent = `TXT records: ${formatInt(data.dnsSummary?.txtRecordCount)} · SPF: ${data.dnsSummary?.hasSpf ? 'YES' : 'NO'}`;

    getEl('kpi-tech-cats').textContent = `${catCount} / 8`;
    getEl('kpi-tech-cats-sub').textContent = Object.keys(data.byCategory || {}).slice(0, 3).join(', ') || 'Categories matched';

    getEl('kpi-tech-http').textContent = `HTTP ${data.httpStatus ?? '—'} · ${formatBytes(data.htmlBytesInspected)}`;
    getEl('kpi-tech-http-sub').textContent = data.finalUrl || 'Live HTTPS homepage';

    getEl('asm-tech-body').innerHTML = renderTechStackRows(data.technologies);
    getEl('asm-saas-body').innerHTML = renderSaasSignalsRows(data.saasSignals);

    const truncEl = getEl('asm-tech-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-asm-tech-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderHeaders(payload, isFallback = false) {
    const { data, isTruncated } = unwrapAsmPayload(payload);
    const grade = data.grade || 'C';
    const parsed = data.parsedHeaders || {};
    const hsts = parsed.hsts || {};
    const csp = parsed.csp || {};
    const cookies = data.cookieAudit || {};
    const leak = parsed.infoLeak || {};

    getEl('asm-headers-badge').textContent = isFallback
      ? 'Headers Grader · Offline Snapshot'
      : `${data.domain || state.headersDomain} · ${formatInt(data.securityScore)}/100 (${grade})`;

    const banner = getEl('asm-headers-banner');
    if (banner) banner.className = `verdict-banner ${gradeBannerClass(grade)}`;
    getEl('asm-headers-grade-badge').textContent = `Grade ${grade}`;
    getEl('asm-headers-title').textContent = `${data.domain || state.headersDomain} — Security Headers Score ${formatInt(data.securityScore)}/100`;
    getEl('asm-headers-sub').textContent = `Final URL: ${data.finalUrl || '—'} (HTTP ${data.httpStatus ?? '—'}) · ${(data.warnings || []).length} warning(s)`;
    getEl('asm-headers-score-val').textContent = `${formatInt(data.securityScore)}/100`;
    getEl('asm-headers-missing-val').textContent = formatInt((data.missingHeaders || []).length);

    getEl('kpi-hdr-hsts').innerHTML = hsts.present
      ? '<span class="signal-pill signal-buy">ENABLED</span>'
      : '<span class="signal-pill signal-sell">MISSING</span>';
    getEl('kpi-hdr-hsts-sub').textContent = hsts.present
      ? `max-age=${formatInt(hsts.maxAge)} · preload=${hsts.preload ? 'YES' : 'NO'}`
      : 'Strict-Transport-Security absent';

    getEl('kpi-hdr-csp').innerHTML = csp.present
      ? '<span class="signal-pill signal-buy">CONFIGURED</span>'
      : '<span class="signal-pill signal-sell">MISSING</span>';
    getEl('kpi-hdr-csp-sub').textContent = csp.present
      ? `${formatInt(csp.directiveCount)} directives · unsafe-inline=${csp.hasUnsafeInline ? 'YES' : 'NO'}`
      : 'Content-Security-Policy absent';

    getEl('kpi-hdr-cookies').textContent = `${formatInt(cookies.totalCookies)} cookie(s)`;
    getEl('kpi-hdr-cookies-sub').textContent = `Missing Secure: ${formatInt(cookies.missingSecureCount)} · SameSite: ${formatInt(cookies.missingSameSiteCount)}`;

    getEl('kpi-hdr-leak').innerHTML = leak.detected
      ? '<span class="signal-pill signal-warn">LEAK DETECTED</span>'
      : '<span class="signal-pill signal-buy">CLEAN</span>';
    getEl('kpi-hdr-leak-sub').textContent = leak.xPoweredBy
      ? `X-Powered-By: ${leak.xPoweredBy}`
      : leak.server
        ? `Server: ${leak.server}`
        : 'No version disclosure';

    getEl('asm-headers-body').innerHTML = renderSecurityHeadersRows(data);

    const truncEl = getEl('asm-headers-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-asm-headers-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderCt(payload, isFallback = false) {
    const { data, isTruncated } = unwrapAsmPayload(payload);
    const topIssuer = Array.isArray(data.caIssuers) && data.caIssuers[0]
      ? `${data.caIssuers[0].issuer} (${formatInt(data.caIssuers[0].certificateCount)})`
      : 'CT log issuers';

    getEl('asm-ct-badge').textContent = isFallback
      ? 'CT Subdomains · Offline Snapshot'
      : `${formatInt(data.totalUniqueSubdomains)} subdomains · ${formatInt(data.highValueCount)} high-value`;

    getEl('kpi-ct-total').textContent = formatInt(data.totalUniqueSubdomains);
    getEl('kpi-ct-total-sub').textContent = `Showing ${formatInt(data.returnedCount)} · ${data.usedFallback ? 'HackerTarget fallback' : 'CertSpotter CT'}`;

    getEl('kpi-ct-highval').textContent = formatInt(data.highValueCount);
    getEl('kpi-ct-highval-sub').textContent = 'admin / auth / staging / vpn / api';

    getEl('kpi-ct-wildcards').textContent = formatInt(data.wildcardCertCount);
    getEl('kpi-ct-wildcards-sub').textContent = topIssuer;

    getEl('kpi-ct-expiring').textContent = formatInt(data.expiringWithin30dCount);
    getEl('kpi-ct-expiring-sub').textContent = `From ${formatInt(data.issuancesAnalyzed)} CT issuances`;

    getEl('asm-ct-body').innerHTML = renderCtSubdomainsRows(data);

    const truncEl = getEl('asm-ct-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-asm-ct-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderAiPolicy(payload, isFallback = false) {
    const { data, isTruncated } = unwrapAsmPayload(payload);
    const posture = data.aiTrainingPosture || 'OPEN';
    const sum = data.crawlerSummary || {};
    const llms = data.llmsTxt || {};
    const sec = data.securityTxt || {};

    getEl('asm-ai-badge').textContent = isFallback
      ? 'AI Policy · Offline Snapshot'
      : `${data.domain || state.aiDomain} · ${posture}`;

    const banner = getEl('asm-ai-banner');
    if (banner) banner.className = `verdict-banner ${aiPostureBannerClass(posture)}`;
    getEl('asm-ai-posture-badge').textContent = posture;
    getEl('asm-ai-title').textContent = `${data.domain || state.aiDomain} — AI Crawler Posture: ${posture}`;
    getEl('asm-ai-sub').textContent = `robots.txt: ${data.robotsTxtPresent ? 'Present' : 'Absent'} · llms.txt: ${llms.present ? 'Present' : 'Absent'} · RFC 9116 security.txt: ${sec.present ? (sec.isExpired ? 'EXPIRED' : 'Valid') : 'Absent'}`;
    getEl('asm-ai-blocked-val').textContent = `${formatInt(sum.disallowed)}/12`;
    getEl('asm-ai-llms-val').textContent = llms.present ? 'YES' : 'NO';

    getEl('kpi-ai-robots').innerHTML = data.robotsTxtPresent
      ? '<span class="signal-pill signal-buy">PRESENT</span>'
      : '<span class="signal-pill signal-warn">ABSENT</span>';
    getEl('kpi-ai-robots-sub').textContent = `${formatInt((data.sitemaps || []).length)} sitemap(s) declared`;

    getEl('kpi-ai-llms').innerHTML = llms.present
      ? '<span class="signal-pill signal-buy">PRESENT</span>'
      : '<span class="signal-pill signal-neutral">ABSENT</span>';
    getEl('kpi-ai-llms-sub').textContent = llms.present
      ? `${formatBytes(llms.byteLength)} · ${formatInt(llms.linkCount)} links · ${formatInt(llms.sectionCount)} sections`
      : 'No /llms.txt published';

    getEl('kpi-ai-sectxt').innerHTML = sec.present
      ? sec.isExpired
        ? '<span class="signal-pill signal-sell">EXPIRED</span>'
        : '<span class="signal-pill signal-buy">VALID</span>'
      : '<span class="signal-pill signal-warn">ABSENT</span>';
    getEl('kpi-ai-sectxt-sub').textContent = sec.present
      ? `${(sec.contacts || [])[0] || 'Contact published'}`
      : 'No RFC 9116 security.txt';

    getEl('kpi-ai-split').textContent = `${formatInt(sum.allowed)} / ${formatInt(sum.partial)} / ${formatInt(sum.disallowed)}`;
    getEl('kpi-ai-split-sub').textContent = `Allow / Partial / Disallow (12 bots)`;

    getEl('asm-ai-body').innerHTML = renderAiCrawlerRows(data.crawlers);

    const truncEl = getEl('asm-ai-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-asm-ai-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderRedirects(payload, isFallback = false) {
    const { data, isTruncated } = unwrapAsmPayload(payload);
    const idn = data.idnHomographRisk || {};

    getEl('asm-redir-badge').textContent = isFallback
      ? 'Redirect Tracer · Offline Snapshot'
      : `${formatInt(data.hopCount)} hops · HTTPS ${data.enforcesHttps ? 'OK' : 'WARN'}`;

    getEl('kpi-redir-https').innerHTML = data.enforcesHttps
      ? '<span class="signal-pill signal-buy">ENFORCED</span>'
      : '<span class="signal-pill signal-sell">NOT ENFORCED</span>';
    getEl('kpi-redir-https-sub').textContent = `Loop: ${data.hasRedirectLoop ? 'YES' : 'NO'} · Downgraded: ${data.downgradedToHttp ? 'YES' : 'NO'}`;

    getEl('kpi-redir-hops').textContent = `${formatInt(data.hopCount)} hop(s)`;
    getEl('kpi-redir-hops-sub').textContent = `Input: ${data.inputUrl || state.redirUrl}`;

    getEl('kpi-redir-final').textContent = `HTTP ${data.finalStatus ?? '—'}`;
    getEl('kpi-redir-final-sub').textContent = data.canonicalUrl || data.finalUrl || '—';

    getEl('kpi-redir-idn').innerHTML = `<span class="signal-pill ${riskLevelPillClass(idn.riskLevel || 'NONE')}">${escapeHtml(idn.riskLevel || 'NONE')}</span>`;
    getEl('kpi-redir-idn-sub').textContent = `Punycode: ${idn.isPunycode ? 'YES' : 'NO'} · Mixed Script: ${idn.mixedScriptWarning ? 'YES' : 'NO'}`;

    getEl('asm-redir-body').innerHTML = renderRedirectHopRows(data.hops);

    const truncEl = getEl('asm-redir-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-asm-redir-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderDossier(payload, isFallback = false) {
    const { data, isTruncated } = unwrapAsmPayload(payload);
    const tier = data.attackSurfaceRiskTier || 'MODERATE';
    const tech = data.techStackSummary || {};
    const sec = data.securityHeadersSummary || {};
    const ct = data.ctSubdomainSummary || {};

    getEl('asm-dossier-badge').textContent = isFallback
      ? 'Site Dossier · Offline Snapshot'
      : `${formatInt(data.postureScore)}/100 (${data.postureGrade || '—'}) · ${tier}`;

    const banner = getEl('asm-dossier-banner');
    if (banner) banner.className = `verdict-banner ${riskTierBannerClass(tier)}`;
    getEl('asm-dossier-tier-badge').textContent = `RISK: ${tier}`;
    getEl('asm-dossier-title').textContent = `Unified ASM Site Dossier: ${data.domain || state.dossierDomain}`;
    getEl('asm-dossier-sub').textContent = `Active Probes (${(data.sourcesSucceeded || []).length}/5): ${(data.sourcesSucceeded || []).join(', ') || '5/5'}`;
    getEl('asm-dossier-score-val').textContent = `${formatInt(data.postureScore)}/100`;
    getEl('asm-dossier-grade-val').textContent = data.postureGrade || '—';

    getEl('kpi-dos-score').textContent = `${formatInt(data.postureScore)} / 100`;
    getEl('kpi-dos-score-sub').textContent = `Grade ${data.postureGrade || '—'} · Tier ${tier}`;

    getEl('kpi-dos-tech').textContent = `${formatInt(tech.techCount)} techs`;
    getEl('kpi-dos-tech-sub').textContent = `${formatInt(tech.saasSignalCount)} enterprise SaaS DNS signals`;

    getEl('kpi-dos-headers').textContent = `${formatInt(sec.securityScore)}/100 (${sec.grade || '—'})`;
    getEl('kpi-dos-headers-sub').textContent = `${formatInt((sec.missingHeaders || []).length)} missing header(s)`;

    getEl('kpi-dos-ct').textContent = `${formatInt(ct.totalUniqueSubdomains)} subs`;
    getEl('kpi-dos-ct-sub').textContent = `${formatInt(ct.highValueCount)} high-value · ${formatInt(ct.wildcardCertCount)} wildcards`;

    const sumEl = getEl('asm-dossier-summary');
    if (sumEl) {
      sumEl.innerHTML = `<strong>Executive ASM Summary:</strong> ${escapeHtml(data.executiveSummary || '5-pillar Attack Surface Management synthesis complete.')}`;
    }

    getEl('asm-dossier-body').innerHTML = renderDossierRows(data);

    const truncEl = getEl('asm-dossier-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-asm-dossier-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadTech(domain) {
    state.techDomain = String(domain || 'stripe.com').trim() || 'stripe.com';
    if (getEl('input-tech-domain')) getEl('input-tech-domain').value = state.techDomain;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-tech-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Scanning...'; }
    try {
      const json = await fetchAsmJson('tech-stack', { domain: state.techDomain });
      renderTech(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Tech stack detection failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Detect Tech Stack'; }
    }
  }

  async function loadHeaders(domain) {
    state.headersDomain = String(domain || 'stripe.com').trim() || 'stripe.com';
    if (getEl('input-headers-domain')) getEl('input-headers-domain').value = state.headersDomain;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-headers-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Grading...'; }
    try {
      const json = await fetchAsmJson('security-headers', { domain: state.headersDomain });
      renderHeaders(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Security headers audit failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Grade Security Headers'; }
    }
  }

  async function loadCt(domain) {
    state.ctDomain = String(domain || 'stripe.com').trim() || 'stripe.com';
    if (getEl('input-ct-domain')) getEl('input-ct-domain').value = state.ctDomain;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-ct-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Discovering...'; }
    try {
      const json = await fetchAsmJson('ct-subdomains', { domain: state.ctDomain });
      renderCt(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`TLS CT subdomain discovery failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Discover CT Subdomains'; }
    }
  }

  async function loadAiPolicy(domain) {
    state.aiDomain = String(domain || 'stripe.com').trim() || 'stripe.com';
    if (getEl('input-ai-domain')) getEl('input-ai-domain').value = state.aiDomain;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-ai-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Auditing...'; }
    try {
      const json = await fetchAsmJson('ai-crawler-policy', { domain: state.aiDomain });
      renderAiPolicy(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`AI crawler policy audit failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Audit AI & Security Policy'; }
    }
  }

  async function loadRedirects(targetUrl) {
    state.redirUrl = String(targetUrl || 'http://stripe.com').trim() || 'http://stripe.com';
    if (getEl('input-redir-url')) getEl('input-redir-url').value = state.redirUrl;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-redir-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Tracing...'; }
    try {
      const params = /^https?:\/\//i.test(state.redirUrl) ? { url: state.redirUrl } : { domain: state.redirUrl };
      const json = await fetchAsmJson('redirect-chain', params);
      renderRedirects(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Redirect chain trace failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Trace Redirect Chain'; }
    }
  }

  async function loadDossier(domain) {
    state.dossierDomain = String(domain || 'stripe.com').trim() || 'stripe.com';
    if (getEl('input-dossier-domain')) getEl('input-dossier-domain').value = state.dossierDomain;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-dossier-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Synthesizing...'; }
    try {
      const json = await fetchAsmJson('site-dossier', { domain: state.dossierDomain });
      renderDossier(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`ASM site dossier synthesis failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Generate ASM Dossier'; }
    }
  }

  async function refreshAllFeeds() {
    const isTrial = state.apiKey.startsWith('WEBIN_TRIAL_');
    setStatus(
      'loading',
      state.apiKey ? (isTrial ? 'Querying Trial /v1/asm/*' : 'Querying Pro /v1/asm/*') : 'Connecting Live Edge...',
      'Querying Tech Stack, HTTP Security Headers, TLS CT Subdomains, AI Crawler Policy, Redirect Chain & ASM Dossier...'
    );
    const t0 = performance.now();
    const redirParams = /^https?:\/\//i.test(state.redirUrl) ? { url: state.redirUrl } : { domain: state.redirUrl };

    const results = await Promise.allSettled([
      fetchAsmJson('tech-stack', { domain: state.techDomain }),
      fetchAsmJson('security-headers', { domain: state.headersDomain }),
      fetchAsmJson('ct-subdomains', { domain: state.ctDomain }),
      fetchAsmJson('ai-crawler-policy', { domain: state.aiDomain }),
      fetchAsmJson('redirect-chain', redirParams),
      fetchAsmJson('site-dossier', { domain: state.dossierDomain }),
    ]);
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];
    const handlers = [
      ['tech-stack', renderTech, FALLBACK_TECH_STACK],
      ['security-headers', renderHeaders, FALLBACK_SECURITY_HEADERS],
      ['ct-subdomains', renderCt, FALLBACK_CT_SUBDOMAINS],
      ['ai-crawler-policy', renderAiPolicy, FALLBACK_AI_POLICY],
      ['redirect-chain', renderRedirects, FALLBACK_REDIRECT_CHAIN],
      ['site-dossier', renderDossier, FALLBACK_SITE_DOSSIER],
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

    if (okCount === 6) {
      clearError();
      setStatus(
        'live',
        state.apiKey ? (isTrial ? 'Free Trial Key Active (/v1/asm/*)' : 'Pro Key Active (Uncapped)') : 'Live Edge Connected',
        `${okCount}/6 ASM scanners verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/asm/*' : 'Zero-signup /v1/preview/asm/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live scan (${okCount}/6 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/6)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach live Web ASM edge worker (${errors[0] || 'network error'}). Showing verified offline snapshots.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying verified snapshots');
    }
  }

  function wireEvents() {
    getEl('btn-asm-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-asm-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: Tech Stack
    const triggerTech = () => loadTech(getEl('input-tech-domain')?.value);
    getEl('btn-tech-load')?.addEventListener('click', triggerTech);
    getEl('input-tech-domain')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerTech(); });
    document.querySelectorAll('[data-tech-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadTech(btn.dataset.techPreset));
    });

    // Panel 2: Security Headers
    const triggerHeaders = () => loadHeaders(getEl('input-headers-domain')?.value);
    getEl('btn-headers-load')?.addEventListener('click', triggerHeaders);
    getEl('input-headers-domain')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerHeaders(); });
    document.querySelectorAll('[data-headers-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadHeaders(btn.dataset.headersPreset));
    });

    // Panel 3: TLS CT Subdomains
    const triggerCt = () => loadCt(getEl('input-ct-domain')?.value);
    getEl('btn-ct-load')?.addEventListener('click', triggerCt);
    getEl('input-ct-domain')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerCt(); });
    document.querySelectorAll('[data-ct-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadCt(btn.dataset.ctPreset));
    });

    // Panel 4: AI Crawler Policy
    const triggerAi = () => loadAiPolicy(getEl('input-ai-domain')?.value);
    getEl('btn-ai-load')?.addEventListener('click', triggerAi);
    getEl('input-ai-domain')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerAi(); });
    document.querySelectorAll('[data-ai-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadAiPolicy(btn.dataset.aiPreset));
    });

    // Panel 5: Redirect Chain
    const triggerRedir = () => loadRedirects(getEl('input-redir-url')?.value);
    getEl('btn-redir-load')?.addEventListener('click', triggerRedir);
    getEl('input-redir-url')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerRedir(); });
    document.querySelectorAll('[data-redir-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadRedirects(btn.dataset.redirPreset));
    });

    // Panel 6: Site Dossier
    const triggerDossier = () => loadDossier(getEl('input-dossier-domain')?.value);
    getEl('btn-dossier-load')?.addEventListener('click', triggerDossier);
    getEl('input-dossier-domain')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerDossier(); });
    document.querySelectorAll('[data-dossier-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadDossier(btn.dataset.dossierPreset));
    });

    // Panel 7: Code Snippets
    document.querySelectorAll('.asm-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-asm-code')?.addEventListener('click', async () => {
      const pre = getEl('asm-code-pre');
      const btn = getEl('btn-copy-asm-code');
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
    getEl('btn-apply-asm-key')?.addEventListener('click', () => {
      const val = String(getEl('input-asm-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('asm-key-mode-badge');
      if (badge) {
        if (!val) {
          badge.textContent = 'Free Preview Mode (Trimmed Records)';
          badge.className = 'badge badge-x402';
        } else if (val.startsWith('WEBIN_TRIAL_')) {
          badge.textContent = 'Free Trial Key Active (Full /v1/asm/*)';
          badge.className = 'badge badge-mor';
        } else {
          badge.textContent = 'Pro Key Active (Uncapped /v1/asm/*)';
          badge.className = 'badge badge-mor';
        }
      }
      updateSnippetPanel();
      refreshAllFeeds();
    });

    getEl('btn-clear-asm-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-asm-api-key');
      if (inp) inp.value = '';
      const badge = getEl('asm-key-mode-badge');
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
