// Webin Studio — Cloud & AI Outage Radar · 28 vendors · 6 LLM providers
// Connects directly to api.webinstudio.co.kr
// (zero-signup /v1/preview/status/* or full /v1/status/* with instant free WEBIN_TRIAL_... or Polar X-Webin-Api-Key in memory).

export const STATUS_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const STATUS_MCP_ORIGIN = 'https://webinstudio-cloud-status-api.thenthenthen.workers.dev';

export const STATUS_CTAS = {
  rapidApiUrl: 'https://rapidapi.com/organization/webinstudio-plugins',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/marketplace',
  pypiUrl: 'https://pypi.org/project/webin-mcp/',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/cloud-status-outage-radar',
  registryId: 'io.github.webinstudio-plugins/cloud-status-outage-mcp@1.0.0',
};

export const SUPPORTED_VENDORS = [
  'openai',
  'anthropic',
  'groq',
  'cohere',
  'elevenlabs',
  'aws',
  'gcp',
  'cloudflare',
  'vercel',
  'netlify',
  'digitalocean',
  'render',
  'flyio',
  'hashicorp',
  'github',
  'cursor',
  'sentry',
  'npm',
  'pypi',
  'linear',
  'atlassian',
  'discord',
  'stripe',
  'twilio',
  'supabase',
  'pinecone',
  'mongodb',
  'snowflake',
];

export const FAILOVER_PRESETS = ['anthropic', 'openai', 'gcp', 'aws', 'groq', 'cohere'];

export const VENDOR_PRESETS = [
  'aws',
  'gcp',
  'openai',
  'anthropic',
  'groq',
  'cohere',
  'elevenlabs',
  'pinecone',
  'cursor',
  'flyio',
  'cloudflare',
  'github',
  'stripe',
  'vercel',
];

export const STACK_PRESETS = [
  { label: 'AI SaaS Core', vendors: 'aws,gcp,openai,anthropic,groq,cloudflare' },
  { label: 'AI Agents & Vector', vendors: 'openai,anthropic,cohere,elevenlabs,pinecone,cursor' },
  { label: 'Cloud & Edge', vendors: 'aws,gcp,cloudflare,vercel,flyio,render' },
  { label: 'DevOps & Payments', vendors: 'github,cursor,stripe,supabase,sentry,npm' },
];

export const INCIDENT_CATEGORY_PRESETS = ['all', 'ai', 'cloud', 'devtools', 'payments', 'databases'];

export const OUTAGES_PRESETS = [
  { label: '24h All', hours: '24', entityType: 'all' },
  { label: '24h ASN', hours: '24', entityType: 'asn' },
  { label: '24h Country', hours: '24', entityType: 'country' },
  { label: '72h Global', hours: '72', entityType: 'all' },
];

export const PROBE_PRESETS = [
  'https://stripe.com',
  'https://status.claude.com',
  'https://www.cloudflare.com',
  'https://api.github.com',
];

const offlineLlmVendors = [
  { slug: 'anthropic', name: 'Anthropic', category: 'ai', latencyMs: 32 },
  { slug: 'gcp', name: 'GCP (Gemini & Vertex)', category: 'cloud', latencyMs: 48 },
  { slug: 'groq', name: 'Groq', category: 'ai', latencyMs: 52 },
  { slug: 'cohere', name: 'Cohere', category: 'ai', latencyMs: 67 },
  { slug: 'aws', name: 'AWS (Bedrock & Cloud)', category: 'cloud', latencyMs: 85 },
  {
    slug: 'openai', name: 'OpenAI', category: 'ai', latencyMs: 250,
    statusVerdict: 'MINOR_OUTAGE', indicator: 'minor', activeIncidentCount: 1, degradedComponentCount: 2,
    description: 'Partial System Degradation',
    topIncident: { name: 'Delays opening and sharing files in ChatGPT', status: 'monitoring', impact: 'minor' },
  },
].map(vendor => ({
  statusVerdict: 'HEALTHY', indicator: 'none', activeIncidentCount: 0, degradedComponentCount: 0,
  description: 'All Systems Operational', topIncident: null, ...vendor,
}));

export const FALLBACK_AI_FAILOVER = {
  preview: true,
  endpoint: '/v1/status/ai-failover',
  data: {
    ok: true,
    source: 'Webin Studio AI Stack Failover Radar (Offline Snapshot)',
    routingVerdict: 'FAILOVER_RECOMMENDED',
    recommendedLlmProvider: 'anthropic',
    fallbackLlmProvider: 'gcp',
    rankedLlmProviders: offlineLlmVendors.map(v => v.slug),
    llmHealth: Object.fromEntries(offlineLlmVendors.map(v => [v.slug, v])),
    totalVendorsChecked: offlineLlmVendors.length,
    healthyCount: 5,
    degradedCount: 1,
    degradedVendors: offlineLlmVendors.filter(v => v.statusVerdict !== 'HEALTHY'),
    vendors: offlineLlmVendors,
    routingAdvice: {
      summary: 'Use Anthropic as primary and GCP as fallback while OpenAI reports degraded service.',
      actions: ['Route primary LLM traffic to Anthropic.'],
      retryBackoffRecommended: true,
    },
    fetchedAt: '2026-12-15T02:15:00Z',
    previewTruncated: true,
  },
};

export const FALLBACK_VENDOR_STATUS = {
  preview: true,
  endpoint: '/v1/status/vendor',
  data: {
    ok: true,
    source: 'Official Vendor Statuspage JSON API (Offline Snapshot)',
    vendor: { slug: 'openai', name: 'OpenAI', category: 'ai', statusPageUrl: 'https://status.openai.com' },
    statusVerdict: 'MINOR_OUTAGE',
    indicator: 'minor',
    description: 'Partial System Degradation',
    pageUpdatedAt: '2026-12-15T01:35:11Z',
    componentSummary: { total: 24, operational: 22, degradedPerformance: 2, partialOutage: 0, majorOutage: 0, underMaintenance: 0, healthPct: 91.7 },
    degradedComponents: [
      { id: 'c1', name: 'Conversations', status: 'degraded_performance', updatedAt: '2026-12-15T01:20:00Z' },
      { id: 'c2', name: 'File uploads', status: 'degraded_performance', updatedAt: '2026-12-15T01:20:00Z' },
    ],
    activeIncidents: [
      { id: 'i1', name: 'Delays opening and sharing files in ChatGPT', status: 'monitoring', impact: 'minor', updatedAt: '2026-12-15T01:35:11Z', latestUpdate: { status: 'monitoring', body: 'Mitigation applied; monitoring recovery.' } },
    ],
    scheduledMaintenances: [],
    previewTruncated: true,
  },
};

export const FALLBACK_STACK_HEALTH = {
  preview: true,
  endpoint: '/v1/status/stack-health',
  data: {
    ok: true,
    source: 'Webin Studio Custom Stack Health Monitor (Offline Snapshot)',
    availabilityScore: 92,
    blastRadiusTier: 'AMBER',
    totalChecked: 6,
    healthyCount: 4,
    affectedCount: 2,
    totalActiveIncidents: 2,
    totalDegradedComponents: 92,
    affectedVendors: [
      { slug: 'openai', name: 'OpenAI', statusVerdict: 'MINOR_OUTAGE', activeIncidentCount: 1 },
      { slug: 'cloudflare', name: 'Cloudflare', statusVerdict: 'MINOR_OUTAGE', activeIncidentCount: 1 },
    ],
    vendors: [
      { slug: 'openai', name: 'OpenAI', category: 'ai', statusVerdict: 'MINOR_OUTAGE', activeIncidentCount: 1, degradedComponentCount: 2, description: 'Partial System Degradation', topIncident: { name: 'Delays opening files in ChatGPT' } },
      { slug: 'anthropic', name: 'Anthropic', category: 'ai', statusVerdict: 'HEALTHY', activeIncidentCount: 0, degradedComponentCount: 0, description: 'All Systems Operational', topIncident: null },
      { slug: 'stripe', name: 'Stripe', category: 'payments', statusVerdict: 'HEALTHY', activeIncidentCount: 0, degradedComponentCount: 0, description: 'All Systems Operational', topIncident: null },
      { slug: 'github', name: 'GitHub', category: 'devtools', statusVerdict: 'HEALTHY', activeIncidentCount: 0, degradedComponentCount: 0, description: 'All Systems Operational', topIncident: null },
      { slug: 'cloudflare', name: 'Cloudflare', category: 'cloud', statusVerdict: 'MINOR_OUTAGE', activeIncidentCount: 1, degradedComponentCount: 90, description: 'Partially Degraded Service', topIncident: { name: 'Workers Event Subscription lag' } },
      { slug: 'vercel', name: 'Vercel', category: 'cloud', statusVerdict: 'HEALTHY', activeIncidentCount: 0, degradedComponentCount: 0, description: 'All Systems Operational', topIncident: null },
    ],
    alertSummary: {
      severity: 'warning',
      title: 'Stack Blast Radius AMBER: 2/6 vendor(s) degraded (score 92/100)',
      pagerDutySummary: 'AMBER: OpenAI (MINOR_OUTAGE), Cloudflare (MINOR_OUTAGE) | 2 active incident(s) | score=92/100',
    },
    previewTruncated: true,
  },
};

export const FALLBACK_INCIDENTS_FEED = {
  preview: true,
  endpoint: '/v1/status/incidents-feed',
  data: {
    ok: true,
    source: 'Webin Studio Multi-Vendor Cloud & AI Incidents Feed (Offline Snapshot)',
    category: 'all',
    vendorsScanned: 28,
    vendorsReachable: 28,
    vendorsWithActiveIncidents: 4,
    totalActiveIncidents: 8,
    returnedCount: 3,
    severityBreakdown: { critical: 1, major: 1, minor: 6, maintenance: 0 },
    incidents: [
      { vendorSlug: 'hashicorp', vendorName: 'HashiCorp Cloud', category: 'cloud', title: 'HCP Terraform service restoration underway', status: 'investigating', severity: 'critical', updatedAt: '2026-12-14T19:39:22Z', latestUpdate: { body: 'Preparing HCP Terraform service restoration.' } },
      { vendorSlug: 'mongodb', vendorName: 'MongoDB Atlas', category: 'databases', title: 'Impaired cluster operations in regional AWS AZs', status: 'monitoring', severity: 'major', updatedAt: '2026-12-14T16:47:21Z', latestUpdate: { body: 'Continuing to monitor recovery.' } },
      { vendorSlug: 'openai', vendorName: 'OpenAI', category: 'ai', title: 'Delays opening and sharing files in ChatGPT', status: 'monitoring', severity: 'minor', updatedAt: '2026-12-15T01:35:11Z', latestUpdate: { body: 'Mitigation applied.' } },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_INTERNET_OUTAGES = {
  preview: true,
  endpoint: '/v1/status/internet-outages',
  data: {
    ok: true,
    source: 'Georgia Tech IODA API v2 (Offline Snapshot)',
    windowHours: 24,
    entityTypeFilter: 'all',
    globalStabilityTier: 'ELEVATED',
    totalAlertsFetched: 30,
    returnedCount: 3,
    summary: { criticalCount: 4, warningCount: 2, normalCount: 24, affectedCountriesCount: 3, affectedAsnsCount: 6 },
    affectedCountries: ['IQ', 'KW', 'MK'],
    affectedAsns: ['AS10439', 'AS31721', 'AS199128'],
    alerts: [
      { entityType: 'asn', entityCode: '10439', entityName: 'AS10439 (CARINET)', datasource: 'merit-nt', severity: 'CRITICAL', dropPct: 86.7, isoTime: '2026-12-14T02:28:00.000Z' },
      { entityType: 'asn', entityCode: '31721', entityName: 'AS31721 (AZERCELL-AS)', datasource: 'bgp', severity: 'MAJOR', dropPct: 12.2, isoTime: '2026-12-14T02:55:00.000Z' },
      { entityType: 'region', entityCode: '2196', entityName: 'Al Ahmadi', datasource: 'bgp', severity: 'MAJOR', dropPct: 2.3, isoTime: '2026-12-14T02:55:00.000Z' },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_ENDPOINT_PROBE = {
  preview: true,
  endpoint: '/v1/status/endpoint-probe',
  data: {
    ok: true,
    source: 'Webin Studio Global Edge Endpoint Probe (Offline Snapshot)',
    inputUrl: 'https://stripe.com/',
    finalUrl: 'https://stripe.com/',
    reachable: true,
    httpStatus: 200,
    statusText: 'OK',
    ttfbMs: 112,
    totalLatencyMs: 138,
    redirectHops: 0,
    cdnEdgeDetected: 'Cloudflare',
    serverHeader: 'cloudflare',
    tlsHttps: true,
    verdict: 'UP',
    hops: [{ hop: 0, url: 'https://stripe.com/', httpStatus: 200, ttfbMs: 112 }],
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

export function unwrapStatusPayload(payload) {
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

export function formatFloat(val, decimals = 1, suffix = '') {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(decimals)}${suffix}`;
}

export function failoverBannerClass(verdict) {
  const v = String(verdict || '').trim().toUpperCase();
  if (v === 'ALL_PRIMARY_HEALTHY') return 'verdict-CLEAR';
  if (v === 'MULTI_VENDOR_DEGRADED') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function vendorBannerClass(verdict) {
  const v = String(verdict || '').trim().toUpperCase();
  if (v === 'HEALTHY') return 'verdict-CLEAR';
  if (v === 'MAJOR_OUTAGE' || v === 'CRITICAL_OUTAGE') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function blastBannerClass(tier) {
  const t = String(tier || '').trim().toUpperCase();
  if (t === 'GREEN') return 'verdict-CLEAR';
  if (t === 'RED') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function stabilityBannerClass(tier) {
  const t = String(tier || '').trim().toUpperCase();
  if (t === 'STABLE') return 'verdict-CLEAR';
  if (t === 'MAJOR_DISRUPTION') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function probeBannerClass(verdict) {
  const v = String(verdict || '').trim().toUpperCase();
  if (v === 'UP') return 'verdict-CLEAR';
  if (v === 'DOWN') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function statusPillClass(val) {
  const v = String(val || '').trim().toUpperCase();
  if (['HEALTHY', 'ALL_PRIMARY_HEALTHY', 'GREEN', 'STABLE', 'UP', 'OPERATIONAL', 'RESOLVED'].includes(v)) {
    return 'signal-buy';
  }
  if (['CRITICAL', 'CRITICAL_OUTAGE', 'MAJOR', 'MAJOR_OUTAGE', 'RED', 'MAJOR_DISRUPTION', 'DOWN', 'MULTI_VENDOR_DEGRADED', 'SSRF_BLOCKED'].includes(v)) {
    return 'signal-sell';
  }
  if (['MINOR', 'MINOR_OUTAGE', 'OUTAGE', 'PARTIAL_OUTAGE', 'DEGRADED', 'AMBER', 'ELEVATED', 'FAILOVER_RECOMMENDED', 'MAINTENANCE', 'SLOW_DEGRADED', 'CLIENT_ERROR', 'DEGRADED_PERFORMANCE', 'MONITORING', 'INVESTIGATING', 'IDENTIFIED'].includes(v)) {
    return 'signal-warn';
  }
  return 'signal-neutral';
}

export function buildStatusEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/status/' : '/v1/preview/status/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  const qs = sp.toString();
  return `${STATUS_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

function records(items) {
  return Array.isArray(items) ? items.filter(item => item && typeof item === 'object') : [];
}

export function renderFailoverVendorsRows(vendors) {
  const list = records(vendors);
  if (list.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:16px;">No AI stack vendor status returned.</td></tr>';
  }
  return list
    .map((v) => {
      const verdict = v.statusVerdict || 'UNKNOWN';
      const detail = v.topIncident?.name || v.description || '—';
      return `<tr>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(v.name || v.slug || '—')}</td>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(v.category || '—')}</td>
        <td><span class="signal-pill ${statusPillClass(verdict)}">${escapeHtml(verdict)}</span></td>
        <td class="mono">${escapeHtml(formatInt(v.activeIncidentCount))} inc / ${escapeHtml(formatInt(v.degradedComponentCount))} deg</td>
        <td class="mono" style="color:var(--sky-bright);">${escapeHtml(formatInt(v.latencyMs))} ms</td>
        <td style="color:var(--text-secondary);">${escapeHtml(detail)}</td>
      </tr>`;
    })
    .join('');
}

export function renderVendorDetailsRows(data) {
  const d = data || {};
  const incidents = records(d.activeIncidents);
  const degraded = records(d.degradedComponents);
  const rows = [];

  for (const inc of incidents) {
    rows.push(`<tr>
      <td><span class="signal-pill ${statusPillClass(inc.impact || 'MINOR')}">INCIDENT · ${escapeHtml(String(inc.impact || 'minor').toUpperCase())}</span></td>
      <td style="font-weight:700;color:var(--text);">${escapeHtml(inc.name || 'Active Incident')}</td>
      <td><span class="signal-pill ${statusPillClass(inc.status)}">${escapeHtml(inc.status || 'active')}</span></td>
      <td style="color:var(--text-secondary);">${escapeHtml(inc.latestUpdate?.body || 'Monitoring vendor recovery')}</td>
      <td class="mono" style="color:var(--text-secondary);font-size:0.78rem;">${escapeHtml(String(inc.updatedAt || '—').slice(0, 19))}</td>
    </tr>`);
  }

  for (const comp of degraded.slice(0, 8)) {
    rows.push(`<tr>
      <td><span class="signal-pill ${statusPillClass(comp.status)}">COMPONENT</span></td>
      <td style="font-weight:600;color:var(--text);">${escapeHtml(comp.name || 'Service Component')}</td>
      <td class="mono">${escapeHtml(comp.status || 'degraded')}</td>
      <td style="color:var(--text-secondary);">Component telemetry reporting non-operational status</td>
      <td class="mono" style="color:var(--text-secondary);font-size:0.78rem;">${escapeHtml(String(comp.updatedAt || '—').slice(0, 19))}</td>
    </tr>`);
  }

  if (rows.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No incident or component details returned.</td></tr>';
  }
  return rows.join('');
}

export function renderStackHealthRows(vendors) {
  const list = records(vendors);
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No stack vendors evaluated.</td></tr>';
  }
  return list
    .map((v) => {
      const verdict = v.statusVerdict || 'UNKNOWN';
      const signal = v.topIncident?.name || v.description || '—';
      return `<tr>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(v.name || v.slug || '—')}</td>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(v.category || '—')}</td>
        <td><span class="signal-pill ${statusPillClass(verdict)}">${escapeHtml(verdict)}</span></td>
        <td class="mono">${escapeHtml(formatInt(v.activeIncidentCount))} inc · ${escapeHtml(formatInt(v.degradedComponentCount))} deg</td>
        <td style="color:var(--text-secondary);">${escapeHtml(signal)}</td>
      </tr>`;
    })
    .join('');
}

export function renderIncidentsFeedRows(incidents) {
  const list = records(incidents);
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--emerald-bright);padding:16px;">No active incidents matching this category right now.</td></tr>';
  }
  return list
    .map((inc) => {
      const sev = String(inc.severity || 'minor').toUpperCase();
      return `<tr>
        <td><span class="signal-pill ${statusPillClass(sev)}">${escapeHtml(sev)}</span></td>
        <td style="font-weight:700;color:var(--text);white-space:nowrap;">${escapeHtml(inc.vendorName || inc.vendorSlug || '—')}</td>
        <td><span class="signal-pill ${statusPillClass(inc.status)}">${escapeHtml(inc.status || 'active')}</span></td>
        <td style="color:var(--text);">${escapeHtml(inc.title || 'Active incident')}</td>
        <td class="mono" style="color:var(--text-secondary);font-size:0.78rem;white-space:nowrap;">${escapeHtml(String(inc.updatedAt || '—').slice(0, 19))}</td>
      </tr>`;
    })
    .join('');
}

export function renderInternetOutagesRows(alerts) {
  const list = records(alerts);
  if (list.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--emerald-bright);padding:16px;">No Georgia Tech IODA internet outage alerts matching this filter.</td></tr>';
  }
  return list
    .map((a) => {
      const sev = String(a.severity || 'MAJOR').toUpperCase();
      return `<tr>
        <td><span class="signal-pill ${statusPillClass(sev)}">${escapeHtml(sev)}</span></td>
        <td class="mono" style="color:var(--sky-bright);">${escapeHtml(String(a.entityType || '—').toUpperCase())}</td>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(a.entityName || a.entityCode || '—')}</td>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(a.datasource || '—')}</td>
        <td class="mono" style="color:var(--amber-bright);">${escapeHtml(formatFloat(a.dropPct, 1, '%'))}</td>
        <td class="mono" style="color:var(--text-secondary);font-size:0.78rem;white-space:nowrap;">${escapeHtml(String(a.isoTime || '—').slice(0, 19))}</td>
      </tr>`;
    })
    .join('');
}

export function renderEndpointProbeRows(hops) {
  const list = records(hops);
  if (list.length === 0) {
    return '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:16px;">No HTTP hop trace recorded.</td></tr>';
  }
  return list
    .map((h) => {
      const code = Number(h.httpStatus);
      const cls = code >= 200 && code < 400 ? 'signal-buy' : code >= 400 && code < 500 ? 'signal-warn' : 'signal-sell';
      return `<tr>
        <td class="mono" style="font-weight:700;color:var(--text);">#${escapeHtml(formatInt(h.hop))}</td>
        <td><span class="signal-pill ${cls}">HTTP ${escapeHtml(formatInt(h.httpStatus))}</span></td>
        <td class="mono" style="color:var(--sky-bright);">${escapeHtml(formatInt(h.ttfbMs))} ms</td>
        <td class="mono" style="color:var(--text-secondary);word-break:break-all;">${escapeHtml(h.url || '—')}</td>
      </tr>`;
    })
    .join('');
}

export function getStatusCodeSnippets(state = {}) {
  const preferredLlm = String(state.preferredLlm || 'anthropic').trim();
  const vendor = String(state.vendorSlug || 'openai').trim();
  const stack = String(state.stackVendors || STACK_PRESETS[0].vendors).trim();
  const category = String(state.incidentsCategory || 'all').trim();
  const hours = String(state.outagesHours || '24').trim();
  const entityType = String(state.outagesEntity || 'all').trim();
  const probeUrl = String(state.probeUrl || 'https://stripe.com').trim();
  const key = String(state.apiKey || '').trim();
  const keyPlaceholder = /^[\w.-]+$/.test(key) ? key : 'YOUR_KEY';

  return {
    curl: `# Get 25 trial calls via POST ${STATUS_API_ORIGIN}/v1/trial-key
# Run one command per call.
curl -fsS -H "X-API-Key: ${keyPlaceholder}" "${STATUS_API_ORIGIN}/v1/status/ai-failover?preferred_llm=${encodeURIComponent(preferredLlm)}"
curl -fsS -H "X-API-Key: ${keyPlaceholder}" "${STATUS_API_ORIGIN}/v1/status/vendor?vendor=${encodeURIComponent(vendor)}"
curl -fsS -H "X-API-Key: ${keyPlaceholder}" "${STATUS_API_ORIGIN}/v1/status/stack-health?vendors=${encodeURIComponent(stack)}"
curl -fsS -H "X-API-Key: ${keyPlaceholder}" "${STATUS_API_ORIGIN}/v1/status/incidents-feed?category=${encodeURIComponent(category)}"
curl -fsS -H "X-API-Key: ${keyPlaceholder}" "${STATUS_API_ORIGIN}/v1/status/internet-outages?hours=${encodeURIComponent(hours)}&entity_type=${encodeURIComponent(entityType)}"
curl -fsS -H "X-API-Key: ${keyPlaceholder}" "${STATUS_API_ORIGIN}/v1/status/endpoint-probe?url=${encodeURIComponent(probeUrl)}"`,

    python: `# Zero-dependency Python 3.9+ (or run the Python starter bot at ${STATUS_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${STATUS_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Free WEBIN_TRIAL_... or Polar $19/mo (122 Paid Edge APIs)

def status_get(resource: str, params: dict):
    prefix = "/v1/status/" if API_KEY else "/v1/preview/status/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v not in (None, "")})
    headers = {"User-Agent": "webin-cloud-status-client/1.0"}
    if API_KEY:
        headers["X-Webin-Api-Key"] = API_KEY
    url = f"{BASE}{prefix}{resource}" + (f"?{qs}" if qs else "")
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

failover = status_get("ai-failover", {"preferred_llm": "${preferredLlm}"})
print("Recommended LLM:", failover["recommendedLlmProvider"], "| Verdict:", failover["routingVerdict"])

stack = status_get("stack-health", {"vendors": "${stack.replace(/"/g, '\\"')}"})
print("Stack Score:", stack["availabilityScore"], "| Tier:", stack["blastRadiusTier"])

probe = status_get("endpoint-probe", {"url": "${probeUrl.replace(/"/g, '\\"')}"})
print("Probe:", probe["verdict"], "| HTTP", probe["httpStatus"], "| TTFB:", probe["ttfbMs"], "ms")`,

    mcp: `// PyPI webin-mcp v1.4.0 — 13 Edge Gateways · 122 Paid Edge APIs
// Terminal: uvx webin-mcp --install claude   (or cursor / windsurf / vscode)
{
  "mcpServers": {
    "webin-studio": {
      "command": "uvx",
      "args": ["webin-mcp"]
    }
  }
}

${state.includeDirectMcp === false ? '' : `// Direct Streamable HTTP MCP — Official MCP Registry (${STATUS_CTAS.registryId})
{
  "mcpServers": {
    "webin-cloud-status-outage": {
      "type": "streamable-http",
      "url": "${STATUS_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "${keyPlaceholder}"
      }
    }
  }
}
`}
// Ask Claude: "Run status_ai_failover to rank all 6 LLM providers with ${preferredLlm} preferred, check stack_health for ${stack}, and probe ${probeUrl}."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
// The public radar stays independent of the key and filters in either API tester.
function mountRadar() {
  const byId = id => document.getElementById(id);
  const { stackUrl, routeUrl } = document.querySelector('.radar').dataset;
  const probe = byId('probe-now');
  const timing = byId('probe-time');
  const cards = document.querySelectorAll('[data-provider]');
  const names = { openai: 'OpenAI', anthropic: 'Anthropic', aws: 'AWS', gcp: 'GCP', groq: 'Groq', cohere: 'Cohere' };
  const tones = { HEALTHY: 'good', MINOR_OUTAGE: 'warn', DEGRADED: 'warn', MAJOR_OUTAGE: 'bad', CRITICAL: 'bad' };

  function showProviders(vendors, pending = false) {
    for (const card of cards) {
      const slug = card.dataset.provider;
      const vendor = vendors?.find(v => v?.slug === slug);
      const verdict = vendor?.statusVerdict || (pending ? 'PENDING' : 'UNAVAILABLE');
      const tone = tones[verdict] || 'unknown';
      card.dataset.tone = byId('node-' + slug).dataset.tone = tone;
      card.querySelector('.verdict').textContent = verdict;
      card.querySelector('[data-ms]').textContent = vendor?.latencyMs ?? '—';
      card.querySelector('[data-count]').textContent = vendor?.activeIncidentCount ?? '—';
      card.querySelector('p').textContent = vendor?.topIncident?.name ||
        (pending ? 'Checking incidents…' : vendor?.activeIncidentCount === 0 ? 'No active incidents' : 'Incident details unavailable');
    }
  }

  async function preview(url) {
    const start = performance.now();
    const response = await fetch(url, {
      credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const payload = await response.json();
    if (!payload?.data || payload.data.ok === false) throw new Error('Unavailable');
    return { payload, ms: (performance.now() - start).toFixed(1), time: new Date() };
  }

  async function refresh(route = preview(routeUrl)) {
    probe.disabled = true;
    probe.querySelector('span').textContent = 'Probing…';
    timing.textContent = 'Connecting…';
    showProviders(null, true);
    const primary = byId('route-primary');
    const fallback = byId('route-fallback');
    primary.textContent = fallback.textContent = '—';
    await Promise.all([
      preview(stackUrl).then(({ payload: { data }, ms, time }) => {
        if (!Array.isArray(data.vendors) || !data.vendors.length) throw new Error('Empty stack');
        showProviders(data.vendors);
        timing.textContent = ms + ' ms RTT · ' + time.toISOString().slice(11, 19) + ' UTC';
        timing.title = 'Stack health round trip · ' + time.toISOString();
      }).catch(() => {
        showProviders(null);
        timing.textContent = 'Probe failed · retry';
        timing.removeAttribute('title');
      }),
      route.then(({ payload: { data } }) => {
        primary.textContent = names[data.recommendedLlmProvider] || 'None';
        fallback.textContent = names[data.fallbackLlmProvider] || 'None';
      }).catch(() => { primary.textContent = 'Offline'; }),
    ]);
    probe.querySelector('span').textContent = 'Probe Live Now';
    probe.disabled = false;
  }
  probe.addEventListener('click', () => refresh());
  const initialRoute = preview(routeUrl);
  refresh(initialRoute);

  // Follow the widget through hydration, mint, quota updates and drawer clears.
  const trial = document.querySelector('[data-webin-trial-widget]');
  const curl = byId('quick-curl');
  const template = curl.textContent;
  function syncTrial() {
    const key = trial.querySelector('[data-wt-key]')?.textContent;
    const quota = trial.querySelector('[data-wt-remaining]');
    const active = /^WEBIN_TRIAL_[\w.-]+$/.test(key) && !trial.querySelector('[data-wt-result]').hidden &&
      !quota?.textContent.startsWith('0 /');
    curl.textContent = active ? template.replace('YOUR_KEY', key) : template;
    if (quota && /\(\d+ APIs\)/.test(quota.textContent)) {
      quota.textContent = quota.textContent.replace(/\(\d+ APIs\)/, '(122 Paid Edge APIs)');
    }
    const applied = trial.querySelector('[data-wt-applied]');
    if (applied?.textContent.startsWith('Auto-Applied')) applied.textContent = 'Trial applied to this workbench';
    const mint = trial.querySelector('[data-wt-mint]');
    if (mint?.textContent.includes('Get Instant Free')) mint.textContent = 'Generate free trial key';
  }
  new MutationObserver(syncTrial).observe(trial, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  syncTrial();
  const clearKey = byId('btn-clear-cs-key') || byId('pseo-key-clear');
  clearKey.addEventListener('click', () => {
    const key = trial.querySelector('[data-wt-key]');
    if (!key?.textContent) return;
    // Use the widget's reset path to clear its private copy as well as the visible command.
    window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: 0 } }));
    key.textContent = '';
    trial.querySelector('[data-wt-result]').hidden = true;
  });
  for (const button of document.querySelectorAll('[data-command]')) {
    const label = button.textContent;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(byId(button.dataset.command).textContent);
        button.textContent = 'Copied!';
      } catch {
        button.textContent = 'Select to copy';
      }
      setTimeout(() => { button.textContent = label; }, 1600);
    });
  }
  return initialRoute;
}

const initialRoute = typeof document !== 'undefined' && document.getElementById('probe-now')
  ? mountRadar()
  : null;

if (typeof document !== 'undefined' && document.getElementById('cs-failover')) {
  const getEl = (id) => document.getElementById(id);

  const state = {
    preferredLlm: 'openai',
    vendorSlug: 'openai',
    stackVendors: STACK_PRESETS[0].vendors,
    incidentsCategory: 'all',
    outagesHours: '24',
    outagesEntity: 'all',
    probeUrl: 'https://stripe.com',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('cs-status-pill');
    const sub = getEl('cs-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('cs-error-banner');
    const txt = getEl('cs-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('cs-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchStatusJson(resource, params) {
    const url = buildStatusEndpointUrl(resource, params, state.apiKey);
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
    const snippets = getStatusCodeSnippets({ ...state, includeDirectMcp: false });
    const pre = getEl('cs-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.cs-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-failover-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.failoverPreset === state.preferredLlm);
    });
    document.querySelectorAll('[data-vendor-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.vendorPreset === state.vendorSlug);
    });
    document.querySelectorAll('[data-stack-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.stackPreset === state.stackVendors);
    });
    document.querySelectorAll('[data-inc-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.incPreset === state.incidentsCategory);
    });
    document.querySelectorAll('[data-outages-preset]').forEach((btn) => {
      const match =
        (btn.dataset.outagesHours || '24') === state.outagesHours &&
        (btn.dataset.outagesEntity || 'all') === state.outagesEntity;
      btn.classList.toggle('is-active', match);
    });
    document.querySelectorAll('[data-probe-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.probePreset === state.probeUrl);
    });
  }

  function renderFailover(payload, isFallback = false) {
    const { data, isTruncated } = unwrapStatusPayload(payload);
    const verdict = data.routingVerdict || 'UNKNOWN';
    const ranked = Array.isArray(data.rankedLlmProviders)
      ? data.rankedLlmProviders
          .map(entry => typeof entry === 'string' ? entry : entry?.provider || entry?.slug)
          .filter(Boolean)
          .map(provider => String(provider).toUpperCase())
      : [];
    const rec = String(data.recommendedLlmProvider || ranked[0] || '—').toUpperCase();
    const fb = String(data.fallbackLlmProvider || ranked.find(provider => provider !== rec) || '—').toUpperCase();
    const primary = data.llmHealth?.[rec.toLowerCase()];
    const oai = data.llmHealth?.openai || {};
    const ant = data.llmHealth?.anthropic || {};
    const advice = data.routingAdvice || {};

    getEl('cs-failover-badge').textContent = isFallback
      ? 'AI Failover · Offline Snapshot'
      : `Route → ${rec} · ${formatInt(data.healthyCount)}/${formatInt(data.totalVendorsChecked)} healthy`;

    const banner = getEl('cs-failover-banner');
    if (banner) banner.className = `verdict-banner ${failoverBannerClass(verdict)}`;
    getEl('cs-failover-verdict-badge').textContent = verdict;
    getEl('cs-failover-title').textContent = `Primary LLM: ${rec} · Fallback: ${fb}`;
    getEl('cs-failover-sub').textContent = advice.summary || 'The ranking reflects provider health and your preferred LLM.';
    getEl('cs-failover-ranked').innerHTML = ranked
      .map((provider, index) => `<li>${index + 1}. ${escapeHtml(provider)}</li>`)
      .join('');
    getEl('cs-failover-rec-val').textContent = rec;
    getEl('cs-failover-health-val').textContent = `${formatInt(data.healthyCount)}/${formatInt(data.totalVendorsChecked)}`;

    getEl('kpi-f-rec').innerHTML = `<span class="signal-pill ${statusPillClass(primary?.statusVerdict)}">${escapeHtml(rec)}</span>`;
    getEl('kpi-f-rec-sub').textContent = `Fallback: ${fb} · ${ranked.length} LLMs ranked`;

    getEl('kpi-f-openai').innerHTML = `<span class="signal-pill ${statusPillClass(oai.statusVerdict)}">${escapeHtml(oai.statusVerdict || 'UNKNOWN')}</span>`;
    getEl('kpi-f-openai-sub').textContent = `${formatInt(oai.activeIncidentCount)} active inc · ${formatInt(oai.degradedComponentCount)} degraded`;

    getEl('kpi-f-anthropic').innerHTML = `<span class="signal-pill ${statusPillClass(ant.statusVerdict)}">${escapeHtml(ant.statusVerdict || 'UNKNOWN')}</span>`;
    getEl('kpi-f-anthropic-sub').textContent = `${formatInt(ant.activeIncidentCount)} active inc · ${formatInt(ant.degradedComponentCount)} degraded`;

    const retry = advice.retryBackoffRecommended;
    const backoff = retry == null ? 'UNKNOWN' : retry ? 'BACKOFF ON' : 'NOMINAL';
    const backoffClass = retry == null ? 'signal-neutral' : retry ? 'signal-warn' : 'signal-buy';
    getEl('kpi-f-backoff').innerHTML = `<span class="signal-pill ${backoffClass}">${backoff}</span>`;
    getEl('kpi-f-backoff-sub').textContent = `${formatInt(data.degradedCount)} degraded stack vendor(s)`;

    getEl('cs-failover-body').innerHTML = renderFailoverVendorsRows(data.vendors);

    const truncEl = getEl('cs-failover-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-cs-failover-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderVendor(payload, isFallback = false) {
    const { data, isTruncated } = unwrapStatusPayload(payload);
    const v = data.vendor || {};
    const comp = data.componentSummary || {};
    const verdict = data.statusVerdict || 'UNKNOWN';
    const hasInventory = comp.total > 0;
    const affected = data.degradedComponentsCount ?? records(data.degradedComponents).length;
    const health = hasInventory ? formatFloat(comp.healthPct, 1, '%') : '—';
    const incCount = data.activeIncidentsCount ?? records(data.activeIncidents).length;
    const maintCount = data.scheduledMaintenancesCount ?? records(data.scheduledMaintenances).length;

    getEl('cs-vendor-badge').textContent = isFallback
      ? 'Vendor Status · Offline Snapshot'
      : `${v.name || state.vendorSlug} · ${verdict}`;

    const banner = getEl('cs-vendor-banner');
    if (banner) banner.className = `verdict-banner ${vendorBannerClass(verdict)}`;
    getEl('cs-vendor-verdict-badge').textContent = verdict;
    getEl('cs-vendor-title').textContent = `${v.name || state.vendorSlug} (${v.category || 'cloud'}) — ${data.description || 'Statuspage Telemetry'}`;
    getEl('cs-vendor-sub').textContent = `Status page: ${data.statusPageUrl || v.statusPageUrl || '—'} · Updated ${data.pageUpdatedAt || data.fetchedAt || '—'}`;
    getEl('cs-vendor-health-val').textContent = health;
    getEl('cs-vendor-inc-val').textContent = formatInt(incCount);

    getEl('kpi-v-ops-label').textContent = hasInventory ? 'Operational' : 'Service events';
    getEl('kpi-v-ops').textContent = hasInventory
      ? `${formatInt(comp.operational)} / ${formatInt(comp.total)}`
      : affected > 0 ? `${formatInt(affected)} affected` : 'Event feed';
    getEl('kpi-v-ops-sub').textContent = hasInventory ? `Component health ${health}` : 'No fixed component inventory';

    getEl('kpi-v-deg').textContent = formatInt(hasInventory ? comp.degradedPerformance : affected);
    getEl('kpi-v-deg-sub').textContent = hasInventory
      ? `Partial ${formatInt(comp.partialOutage)} · Major ${formatInt(comp.majorOutage)}`
      : 'Affected services reported';

    getEl('kpi-v-inc').textContent = formatInt(incCount);
    getEl('kpi-v-inc-sub').textContent = `Indicator: ${data.indicator || 'none'}`;

    getEl('kpi-v-maint').textContent = formatInt(maintCount);
    getEl('kpi-v-maint-sub').textContent = 'Scheduled maintenance windows';

    getEl('cs-vendor-body').innerHTML = renderVendorDetailsRows(data);

    const truncEl = getEl('cs-vendor-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-cs-vendor-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderStack(payload, isFallback = false) {
    const { data, isTruncated } = unwrapStatusPayload(payload);
    const tier = data.blastRadiusTier || 'GREEN';
    const alert = data.alertSummary || {};

    getEl('cs-stack-badge').textContent = isFallback
      ? 'Stack Health · Offline Snapshot'
      : `Score ${formatInt(data.availabilityScore)}/100 · ${tier}`;

    const banner = getEl('cs-stack-banner');
    if (banner) banner.className = `verdict-banner ${blastBannerClass(tier)}`;
    getEl('cs-stack-tier-badge').textContent = `BLAST RADIUS: ${tier}`;
    getEl('cs-stack-title').textContent = alert.title || `Multi-Vendor Stack Availability: ${formatInt(data.availabilityScore)}/100`;
    getEl('cs-stack-sub').textContent = `${formatInt(data.healthyCount)}/${formatInt(data.totalChecked)} healthy · ${formatInt(data.totalActiveIncidents)} active incident(s) across ${formatInt(data.affectedCount)} affected vendor(s)`;
    getEl('cs-stack-score-val').textContent = `${formatInt(data.availabilityScore)}/100`;
    getEl('cs-stack-affected-val').textContent = `${formatInt(data.affectedCount)}/${formatInt(data.totalChecked)}`;

    getEl('kpi-st-score').textContent = `${formatInt(data.availabilityScore)} / 100`;
    getEl('kpi-st-score-sub').textContent = `Blast Radius Tier: ${tier}`;

    getEl('kpi-st-healthy').textContent = `${formatInt(data.healthyCount)} / ${formatInt(data.totalChecked)}`;
    getEl('kpi-st-healthy-sub').textContent = 'Operational stack providers';

    getEl('kpi-st-inc').textContent = formatInt(data.totalActiveIncidents);
    getEl('kpi-st-inc-sub').textContent = 'Combined active incidents';

    getEl('kpi-st-deg').textContent = formatInt(data.totalDegradedComponents);
    getEl('kpi-st-deg-sub').textContent = 'Degraded sub-components';

    const sumEl = getEl('cs-stack-summary');
    if (sumEl) {
      sumEl.innerHTML = `<strong>PagerDuty / Slack Alert Payload:</strong> ${escapeHtml(alert.pagerDutySummary || alert.title || 'All monitored stack vendors operational.')}`;
    }

    getEl('cs-stack-body').innerHTML = renderStackHealthRows(data.vendors);

    const truncEl = getEl('cs-stack-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-cs-stack-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderIncidents(payload, isFallback = false) {
    const { data, isTruncated } = unwrapStatusPayload(payload);
    const sev = data.severityBreakdown || {};
    const crit = Number(sev.critical || 0);
    const maj = Number(sev.major || 0);
    const bannerCls = crit > 0 || maj > 0 ? 'verdict-BLOCK' : (data.totalActiveIncidents || 0) > 0 ? 'verdict-REVIEW' : 'verdict-CLEAR';

    getEl('cs-inc-badge').textContent = isFallback
      ? 'Incidents Feed · Offline Snapshot'
      : `${formatInt(data.totalActiveIncidents)} active · ${data.category || 'all'}`;

    const banner = getEl('cs-inc-banner');
    if (banner) banner.className = `verdict-banner ${bannerCls}`;
    getEl('cs-inc-sev-badge').textContent = crit > 0 ? `${crit} CRITICAL` : maj > 0 ? `${maj} MAJOR` : 'MONITORING';
    getEl('cs-inc-title').textContent = `Cross-Vendor Active Incidents Feed (${String(data.category || 'all').toUpperCase()})`;
    getEl('cs-inc-sub').textContent = `Scanned ${formatInt(data.vendorsReachable)}/${formatInt(data.vendorsScanned)} vendors · ${formatInt(data.vendorsWithActiveIncidents)} reporting active incidents`;
    getEl('cs-inc-total-val').textContent = formatInt(data.totalActiveIncidents);
    getEl('cs-inc-crit-val').textContent = formatInt(crit + maj);

    getEl('kpi-i-crit').textContent = formatInt(sev.critical);
    getEl('kpi-i-crit-sub').textContent = 'Critical severity incidents';

    getEl('kpi-i-maj').textContent = formatInt(sev.major);
    getEl('kpi-i-maj-sub').textContent = 'Major outage incidents';

    getEl('kpi-i-min').textContent = formatInt(sev.minor);
    getEl('kpi-i-min-sub').textContent = `Maintenance: ${formatInt(sev.maintenance)}`;

    getEl('kpi-i-scan').textContent = `${formatInt(data.vendorsReachable)} / ${formatInt(data.vendorsScanned)}`;
    getEl('kpi-i-scan-sub').textContent = `Showing ${formatInt(data.returnedCount)} severity-sorted`;

    getEl('cs-inc-body').innerHTML = renderIncidentsFeedRows(data.incidents);

    const truncEl = getEl('cs-inc-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-cs-inc-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderOutages(payload, isFallback = false) {
    const { data, isTruncated } = unwrapStatusPayload(payload);
    const s = data.summary || {};
    const tier = data.globalStabilityTier || 'STABLE';
    const countries = Array.isArray(data.affectedCountries) ? data.affectedCountries : [];

    getEl('cs-outages-badge').textContent = isFallback
      ? 'IODA v2 · Offline Snapshot'
      : `${tier} · ${formatInt(data.totalAlertsFetched)} alerts (${formatInt(data.windowHours)}h)`;

    const banner = getEl('cs-outages-banner');
    if (banner) banner.className = `verdict-banner ${stabilityBannerClass(tier)}`;
    getEl('cs-outages-tier-badge').textContent = `IODA: ${tier}`;
    getEl('cs-outages-title').textContent = `Georgia Tech IODA v2 Global Internet Disruptions (${formatInt(data.windowHours)}h Window)`;
    getEl('cs-outages-sub').textContent = `Entity filter: ${data.entityTypeFilter || 'all'} · Affected countries: ${countries.length ? countries.slice(0, 6).join(', ') : 'None'} · BGP + Merit-NT + Active Probing`;
    getEl('cs-outages-crit-val').textContent = formatInt(s.criticalCount);
    getEl('cs-outages-asn-val').textContent = formatInt(s.affectedAsnsCount);

    getEl('kpi-o-crit').textContent = formatInt(s.criticalCount);
    getEl('kpi-o-crit-sub').textContent = `Warnings: ${formatInt(s.warningCount)}`;

    getEl('kpi-o-countries').textContent = formatInt(s.affectedCountriesCount);
    getEl('kpi-o-countries-sub').textContent = countries.length ? countries.slice(0, 5).join(', ') : 'No country-wide drops';

    getEl('kpi-o-asns').textContent = formatInt(s.affectedAsnsCount);
    getEl('kpi-o-asns-sub').textContent = 'Impacted autonomous systems';

    getEl('kpi-o-total').textContent = formatInt(data.totalAlertsFetched);
    getEl('kpi-o-total-sub').textContent = `Showing top ${formatInt(data.returnedCount)} alerts`;

    getEl('cs-outages-body').innerHTML = renderInternetOutagesRows(data.alerts);

    const truncEl = getEl('cs-outages-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-cs-outages-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderProbe(payload, isFallback = false) {
    const { data, isTruncated } = unwrapStatusPayload(payload);
    const verdict = data.verdict || 'UP';

    getEl('cs-probe-badge').textContent = isFallback
      ? 'Endpoint Probe · Offline Snapshot'
      : `${verdict} · HTTP ${formatInt(data.httpStatus)} · ${formatInt(data.ttfbMs)} ms`;

    const banner = getEl('cs-probe-banner');
    if (banner) banner.className = `verdict-banner ${probeBannerClass(verdict)}`;
    getEl('cs-probe-verdict-badge').textContent = verdict;
    getEl('cs-probe-title').textContent = `${data.inputUrl || state.probeUrl} -> HTTP ${formatInt(data.httpStatus)} ${data.statusText || ''}`.trim();
    getEl('cs-probe-sub').textContent = `Final URL: ${data.finalUrl || '—'} · CDN/Edge: ${data.cdnEdgeDetected || 'Direct'} · SSRF-guarded (${formatInt(data.redirectHops)} redirect hop(s))`;
    getEl('cs-probe-ttfb-val').textContent = `${formatInt(data.ttfbMs)} ms`;
    getEl('cs-probe-http-val').textContent = `HTTP ${formatInt(data.httpStatus)}`;

    getEl('kpi-p-http').innerHTML = `<span class="signal-pill ${statusPillClass(verdict)}">HTTP ${escapeHtml(formatInt(data.httpStatus))}</span>`;
    getEl('kpi-p-http-sub').textContent = data.reachable ? 'Reachable over TLS HTTPS' : 'Unreachable';

    getEl('kpi-p-ttfb').textContent = `${formatInt(data.ttfbMs)} ms`;
    getEl('kpi-p-ttfb-sub').textContent = `Total latency: ${formatInt(data.totalLatencyMs)} ms`;

    getEl('kpi-p-cdn').textContent = data.cdnEdgeDetected || 'Direct';
    getEl('kpi-p-cdn-sub').textContent = `Server: ${data.serverHeader || '—'}`;

    getEl('kpi-p-hops').textContent = formatInt(data.redirectHops);
    getEl('kpi-p-hops-sub').textContent = data.hasRedirectLoop ? 'Redirect loop detected' : 'Zero redirect loops';

    getEl('cs-probe-body').innerHTML = renderEndpointProbeRows(data.hops);

    const truncEl = getEl('cs-probe-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-cs-probe-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadFailover(preferredLlm) {
    state.preferredLlm = String(preferredLlm || 'anthropic').trim();
    if (getEl('select-failover-llm')) getEl('select-failover-llm').value = state.preferredLlm;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-failover-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Checking...'; }
    const requested = state.preferredLlm;
    try {
      const json = await fetchStatusJson('ai-failover', { preferred_llm: requested });
      if (requested !== state.preferredLlm) return false;
      renderFailover(json, false);
      clearError();
      return true;
    } catch (err) {
      if (requested !== state.preferredLlm) return false;
      showError(`AI Failover check failed: ${err.message}`);
      return false;
    } finally {
      if (btn && requested === state.preferredLlm) { btn.disabled = false; btn.textContent = 'Check AI Failover'; }
    }
  }

  async function loadVendor(slug) {
    state.vendorSlug = String(slug || 'openai').trim().toLowerCase() || 'openai';
    if (getEl('select-vendor-slug')) getEl('select-vendor-slug').value = state.vendorSlug;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-vendor-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Checking...'; }
    const requested = state.vendorSlug;
    try {
      const json = await fetchStatusJson('vendor', { vendor: requested });
      if (requested !== state.vendorSlug) return false;
      renderVendor(json, false);
      clearError();
      return true;
    } catch (err) {
      if (requested !== state.vendorSlug) return false;
      showError(`Vendor check failed: ${err.message}`);
      return false;
    } finally {
      if (btn && requested === state.vendorSlug) { btn.disabled = false; btn.textContent = 'Check Vendor'; }
    }
  }

  async function loadStack(vendors) {
    state.stackVendors = String(vendors || STACK_PRESETS[0].vendors).trim();
    if (getEl('input-stack-vendors')) getEl('input-stack-vendors').value = state.stackVendors;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-stack-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Scoring...'; }
    const requested = state.stackVendors;
    try {
      const json = await fetchStatusJson('stack-health', { vendors: requested });
      if (requested !== state.stackVendors) return false;
      renderStack(json, false);
      clearError();
      return true;
    } catch (err) {
      if (requested !== state.stackVendors) return false;
      showError(`Stack Health failed: ${err.message}`);
      return false;
    } finally {
      if (btn && requested === state.stackVendors) { btn.disabled = false; btn.textContent = 'Score Stack Health'; }
    }
  }

  async function loadIncidents(category) {
    state.incidentsCategory = String(category || 'all').trim();
    if (getEl('select-inc-category')) getEl('select-inc-category').value = state.incidentsCategory;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-inc-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Scanning...'; }
    try {
      const json = await fetchStatusJson('incidents-feed', { category: state.incidentsCategory });
      renderIncidents(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Incidents Feed failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Scan Incidents'; }
    }
  }

  async function loadOutages(hours, entityType) {
    state.outagesHours = String(hours || '24').trim();
    state.outagesEntity = String(entityType || 'all').trim();
    if (getEl('select-outages-hours')) getEl('select-outages-hours').value = state.outagesHours;
    if (getEl('select-outages-entity')) getEl('select-outages-entity').value = state.outagesEntity;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-outages-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Scanning...'; }
    try {
      const json = await fetchStatusJson('internet-outages', { hours: state.outagesHours, entity_type: state.outagesEntity });
      renderOutages(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`IODA Outages check failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Query IODA v2'; }
    }
  }

  async function loadProbe(url) {
    state.probeUrl = String(url || 'https://stripe.com').trim() || 'https://stripe.com';
    if (getEl('input-probe-url')) getEl('input-probe-url').value = state.probeUrl;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-probe-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Probing...'; }
    try {
      const json = await fetchStatusJson('endpoint-probe', { url: state.probeUrl });
      renderProbe(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Endpoint Probe failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Run Edge Probe'; }
    }
  }

  async function refreshAllFeeds(route = null) {
    const isTrial = state.apiKey.startsWith('WEBIN_TRIAL_');
    setStatus(
      'loading',
      state.apiKey ? (isTrial ? 'Querying Trial /v1/status/*' : 'Querying Pro /v1/status/*') : 'Connecting Live Edge...',
      'Checking 28 vendors, ranking 6 LLM providers and loading IODA alerts and endpoint latency…'
    );
    const t0 = performance.now();
    // A quick pick can finish while the other feeds are still loading.
    const requested = { ...state };
    const results = await Promise.allSettled([
      route ? route.then(result => result.payload) : fetchStatusJson('ai-failover', { preferred_llm: state.preferredLlm }),
      fetchStatusJson('vendor', { vendor: state.vendorSlug }),
      fetchStatusJson('stack-health', { vendors: state.stackVendors }),
      fetchStatusJson('incidents-feed', { category: state.incidentsCategory }),
      fetchStatusJson('internet-outages', { hours: state.outagesHours, entity_type: state.outagesEntity }),
      fetchStatusJson('endpoint-probe', { url: state.probeUrl }),
    ]);
    if (requested.apiKey !== state.apiKey) return;
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];
    const handlers = [
      ['ai-failover', renderFailover, FALLBACK_AI_FAILOVER, 'preferredLlm'],
      ['vendor', renderVendor, FALLBACK_VENDOR_STATUS, 'vendorSlug'],
      ['stack-health', renderStack, FALLBACK_STACK_HEALTH, 'stackVendors'],
      ['incidents-feed', renderIncidents, FALLBACK_INCIDENTS_FEED],
      ['internet-outages', renderOutages, FALLBACK_INTERNET_OUTAGES],
      ['endpoint-probe', renderProbe, FALLBACK_ENDPOINT_PROBE],
    ];

    results.forEach((res, idx) => {
      const [label, renderFn, fallback, field] = handlers[idx];
      const stillSelected = !field || requested[field] === state[field];
      if (res.status === 'fulfilled') {
        if (stillSelected) renderFn(res.value, false);
        okCount += 1;
      } else {
        if (stillSelected) renderFn(fallback, true);
        errors.push(`${label}: ${res.reason?.message || 'error'}`);
      }
    });

    if (okCount === 6) {
      clearError();
      setStatus(
        'live',
        state.apiKey ? (isTrial ? 'Free Trial Key Active (/v1/status/*)' : 'Pro Key Active') : 'Live Edge Connected',
        `${okCount}/6 Cloud & AI Outage feeds verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/status/*' : 'Zero-signup /v1/preview/status/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live telemetry (${okCount}/6 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/6)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach Cloud Status edge worker (${errors[0] || 'network error'}). Showing offline examples.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying offline examples');
    }
  }

  function wireEvents() {
    getEl('btn-cs-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-cs-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: AI Failover
    getEl('btn-failover-load')?.addEventListener('click', () => loadFailover(getEl('select-failover-llm')?.value));
    getEl('select-failover-llm')?.addEventListener('change', (e) => loadFailover(e.target.value));
    document.querySelectorAll('[data-failover-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadFailover(btn.dataset.failoverPreset));
    });

    // Panel 2: Vendor status
    getEl('btn-vendor-load')?.addEventListener('click', () => loadVendor(getEl('select-vendor-slug')?.value));
    getEl('select-vendor-slug')?.addEventListener('change', (e) => loadVendor(e.target.value));
    document.querySelectorAll('[data-vendor-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadVendor(btn.dataset.vendorPreset));
    });

    // Panel 3: Stack Health
    const triggerStack = () => loadStack(getEl('input-stack-vendors')?.value);
    getEl('btn-stack-load')?.addEventListener('click', triggerStack);
    getEl('input-stack-vendors')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerStack(); });
    document.querySelectorAll('[data-stack-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadStack(btn.dataset.stackPreset));
    });

    // Panel 4: Incidents Feed
    getEl('btn-inc-load')?.addEventListener('click', () => loadIncidents(getEl('select-inc-category')?.value));
    getEl('select-inc-category')?.addEventListener('change', (e) => loadIncidents(e.target.value));
    document.querySelectorAll('[data-inc-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadIncidents(btn.dataset.incPreset));
    });

    // Panel 5: IODA Internet Outages
    const triggerOutages = () => loadOutages(getEl('select-outages-hours')?.value, getEl('select-outages-entity')?.value);
    getEl('btn-outages-load')?.addEventListener('click', triggerOutages);
    document.querySelectorAll('[data-outages-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadOutages(btn.dataset.outagesHours || '24', btn.dataset.outagesEntity || 'all'));
    });

    // Panel 6: Synthetic Endpoint Probe
    const triggerProbe = () => loadProbe(getEl('input-probe-url')?.value);
    getEl('btn-probe-load')?.addEventListener('click', triggerProbe);
    getEl('input-probe-url')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerProbe(); });
    document.querySelectorAll('[data-probe-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadProbe(btn.dataset.probePreset));
    });

    // Panel 7: Code Snippets
    document.querySelectorAll('.cs-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-cs-code')?.addEventListener('click', async () => {
      const pre = getEl('cs-code-pre');
      const btn = getEl('btn-copy-cs-code');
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

    // In-memory-only X-Webin-Api-Key drawer
    getEl('btn-apply-cs-key')?.addEventListener('click', () => {
      const val = String(getEl('input-cs-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('cs-key-mode-badge');
      if (badge) {
        if (!val) {
          badge.textContent = 'Free Preview Mode (Trimmed Records)';
          badge.className = 'badge badge-x402';
        } else if (val.startsWith('WEBIN_TRIAL_')) {
          badge.textContent = 'Free Trial Key Active (Full /v1/status/*)';
          badge.className = 'badge badge-mor';
        } else {
          badge.textContent = 'Pro Key Active (/v1/status/*)';
          badge.className = 'badge badge-mor';
        }
      }
      updateSnippetPanel();
      refreshAllFeeds();
    });

    getEl('btn-clear-cs-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-cs-api-key');
      if (inp) inp.value = '';
      const badge = getEl('cs-key-mode-badge');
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
  refreshAllFeeds(initialRoute);
}
