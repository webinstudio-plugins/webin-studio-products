// Webin Studio — Live Domain Security, Email Deliverability (SPF/DMARC/DKIM/BIMI),
// ICANN RDAP WHOIS & RIPE Stat BGP/RPKI ASN Intelligence Playground (#10)
// Connects directly to api.webinstudio.co.kr
// (zero-signup /v1/preview/net/* or full /v1/net/* with instant free WEBIN_TRIAL_... or Polar X-Webin-Api-Key in memory).

export const DOMAIN_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const DOMAIN_MCP_ORIGIN = 'https://webinstudio-domain-bgp-intel-api.thenthenthen.workers.dev';

export const DOMAIN_CTAS = {
  rapidApiUrl:
    'https://rapidapi.com/webinstudio-plugins-webinstudio-plugins-default/api/domain-security-email-auth-rdap-bgp-rpki-api',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/mcp/domain-email-auth-rdap-bgp-mcp',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/domain-email-bgp-auditor',
  registryId: 'io.github.webinstudio-plugins/domain-bgp-intel-mcp@1.0.0',
};

export const DOMAIN_PRESETS = ['stripe.com', 'cloudflare.com', 'github.com'];
export const IP_PRESETS = ['1.1.1.1', '8.8.8.8', '9.9.9.9'];
export const ASN_PRESETS = ['AS13335', 'AS15169', 'AS16509'];

export const FALLBACK_EMAIL_DELIVERABILITY = {
  preview: true,
  endpoint: '/v1/net/email-deliverability',
  data: {
    ok: true,
    source: 'Cloudflare DoH JSON (MX, TXT/SPF, DMARC, MTA-STS, BIMI, DKIM) (Offline Snapshot)',
    domain: 'stripe.com',
    checkedAt: '2026-12-14T12:41:32.995Z',
    mailProvider: 'Google Workspace',
    deliverabilityScore: 92,
    grade: 'A',
    scoreBreakdown: { mx: 15, spf: 27, dmarc: 45, mtaSts: 0, bimi: 0, dkimBonus: 5 },
    mx: {
      present: true,
      count: 5,
      primaryHost: 'aspmx.l.google.com',
      records: [
        { priority: 10, host: 'aspmx.l.google.com', ttl: 86400 },
        { priority: 20, host: 'alt1.aspmx.l.google.com', ttl: 86400 },
        { priority: 20, host: 'alt2.aspmx.l.google.com', ttl: 86400 },
      ],
    },
    spf: {
      present: true,
      multipleSpfRecordsError: false,
      spfRecordCount: 1,
      dnsLookupCount: 3,
      maxDnsLookups: 10,
      exceedsLookupLimit: false,
      allQualifier: 'SOFT_FAIL',
      raw: 'v=spf1 ip4:198.2.180.60/32 include:spf1.stripe.com include:greenhouse-outbound-mail.stripe.com include:_spf.qualtrics.com ~all',
    },
    dmarc: {
      present: true,
      policy: 'reject',
      subdomainPolicy: 'reject',
      pct: 100,
      hasRua: true,
    },
    mtaSts: { present: false, id: null },
    bimi: { present: false, hasVmc: false, logoUrl: null },
    dkim: {
      checkedSelectors: ['google', 'selector1', 'default'],
      foundSelectors: ['google'],
      present: true,
    },
    remediationActions: [
      'Tighten SPF all mechanism on stripe.com from ~all (softfail) to -all (hardfail) once all legitimate senders are audited.',
      'Publish MTA-STS record at _mta-sts.stripe.com and policy file to prevent SMTP downgrade attacks.',
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_DOMAIN_WHOIS = {
  preview: true,
  endpoint: '/v1/net/domain-whois',
  data: {
    ok: true,
    source: 'ICANN RDAP (rdap.org) + Cloudflare DoH (NS, DS, CAA) (Offline Snapshot)',
    domain: 'stripe.com',
    checkedAt: '2026-12-14T12:42:47.352Z',
    rdapAvailable: true,
    handle: '891022_DOMAIN_COM-VRSN',
    registrar: 'SafeNames Ltd.',
    registrarIanaId: '447',
    registeredAt: '1995-09-12T04:00:00Z',
    expiresAt: '2027-09-11T04:00:00Z',
    lastChangedAt: '2025-10-01T01:39:51Z',
    domainAgeDays: 11416,
    domainAgeYears: 31.26,
    daysUntilExpiry: 270,
    newlyRegisteredFlag: false,
    expiringSoonFlag: false,
    statuses: ['client delete prohibited', 'client transfer prohibited', 'client update prohibited'],
    transferLockActive: true,
    deleteLockActive: true,
    updateLockActive: true,
    dnssecEnabled: false,
    dsRecordCount: 0,
    nameserverProvider: 'AWS Route 53',
    nameservers: ['ns-1087.awsdns-07.org', 'ns-1882.awsdns-43.co.uk', 'ns-423.awsdns-52.com'],
    caa: {
      configured: true,
      recordCount: 4,
      issueIssuers: ['amazon.com', 'digicert.com', 'visa.com'],
      iodefTargets: ['mailto:caa-violations@stripe.com'],
    },
    previewTruncated: true,
  },
};

export const FALLBACK_IP_BGP_INTEL = {
  preview: true,
  endpoint: '/v1/net/ip-bgp-intel',
  data: {
    ok: true,
    source: 'RIPE Stat + RIR RDAP (Offline Snapshot)',
    ip: '1.1.1.1',
    ipVersion: 4,
    checkedAt: '2026-12-14T12:42:49.392Z',
    asn: 'AS13335',
    asnNumber: 13335,
    originAsns: ['AS13335'],
    asHolder: 'CLOUDFLARENET - Cloudflare, Inc.',
    announced: true,
    announcedPrefix: '1.1.1.0/24',
    rpkiStatus: 'valid',
    rpkiValidatingRoas: [
      { origin: '13335', prefix: '1.1.1.0/24', validity: 'valid', max_length: 24 },
    ],
    country: 'AU',
    rir: 'APNIC',
    abuseContacts: ['helpdesk@apnic.net'],
    hostingClassification: 'CDN_EDGE_WAF',
    isCloudOrHosting: true,
    rdapAllocation: {
      available: true,
      handle: '1.1.1.0 - 1.1.1.255',
      networkName: 'APNIC-LABS',
      allocationType: 'ASSIGNED PORTABLE',
      registrantOrg: 'APNICRANDNET Infrastructure Contact',
      cidrs: ['1.1.1.0/24'],
    },
    previewTruncated: true,
  },
};

export const FALLBACK_ASN_PROFILE = {
  preview: true,
  endpoint: '/v1/net/asn-profile',
  data: {
    ok: true,
    source: 'RIPE Stat (Offline Snapshot)',
    asn: 'AS13335',
    asnNumber: 13335,
    checkedAt: '2026-12-14T12:42:50.147Z',
    holder: 'CLOUDFLARENET - Cloudflare, Inc.',
    announced: true,
    rir: 'ARIN',
    ianaBlock: {
      range: '13312-15359',
      description: 'Assigned by ARIN',
      registry: 'IANA 16-bit Autonomous System (AS) Numbers Registry',
    },
    networkScale: 'TIER1_OR_HYPERSCALE',
    hostingClassification: 'CDN_EDGE_WAF',
    isCloudOrHosting: true,
    prefixCounts: { total: 5931, ipv4: 2737, ipv6: 3194, ipv6SharePct: 53.85 },
    sampleIpv4Prefixes: ['104.29.170.0/24', '104.31.18.0/24', '172.69.232.0/24'],
    sampleIpv6Prefixes: ['2400:cb00:ddf7::/48', '2400:cb00:ef81::/48', '2400:cb00:de65::/48'],
    abuseContacts: ['abuse@cloudflare.com'],
    previewTruncated: true,
  },
};

export const FALLBACK_DOMAIN_RISK_TRIAGE = {
  preview: true,
  endpoint: '/v1/net/domain-risk-triage',
  data: {
    ok: true,
    source: 'ICANN RDAP + Cloudflare DoH + RIPE Stat BGP/RPKI (Offline Snapshot)',
    domain: 'stripe.com',
    checkedAt: '2026-12-14T12:42:50.363Z',
    riskScore: 0,
    trustVerdict: 'ESTABLISHED_TRUSTED',
    totalSignalsCount: 5,
    signals: [
      {
        factor: 'ESTABLISHED_DOMAIN_AGE',
        impact: -15,
        severity: 'POSITIVE',
        detail: 'Well-established domain registered 11416 days (31.26 years) ago.',
      },
      {
        factor: 'REGISTRAR_TRANSFER_LOCK',
        impact: -5,
        severity: 'POSITIVE',
        detail: 'Registrar transfer prohibition lock is active.',
      },
      {
        factor: 'DMARC_ENFORCED',
        impact: -6,
        severity: 'POSITIVE',
        detail: 'Enforced DMARC policy active (p=reject, pct=100%).',
      },
    ],
    summary: {
      registrar: 'SafeNames Ltd.',
      domainAgeDays: 11416,
      domainAgeYears: 31.26,
      daysUntilExpiry: 270,
      newlyRegisteredFlag: false,
      transferLockActive: true,
      mailProvider: 'Google Workspace',
      emailDeliverabilityScore: 87,
      emailDeliverabilityGrade: 'A',
      spfAllQualifier: 'SOFT_FAIL',
      dmarcPolicy: 'reject',
      dnsSecurityScore: 58,
      dnsSecurityGrade: 'D',
      dnssecEnabled: false,
      caaConfigured: true,
      ipv6Enabled: false,
      primaryIp: '198.137.150.41',
      primaryAsn: 'AS16509',
      primaryAsHolder: 'AMAZON-02 - Amazon.com, Inc.',
      primaryPrefix: '198.137.150.0/24',
      primaryRpkiStatus: 'valid',
      hostingClassification: 'HYPERSCALE_CLOUD',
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

export function unwrapDomainPayload(payload) {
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

export function formatPct(val, digits = 2) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(digits)}%`;
}

export function formatIsoDate(val) {
  if (!val) return '—';
  const s = String(val).trim();
  return s.length >= 10 ? s.slice(0, 10) : s;
}

export function gradeBannerClass(grade) {
  const g = String(grade || '').toUpperCase();
  if (g === 'A+' || g === 'A') return 'verdict-CLEAR';
  if (g === 'B' || g === 'C') return 'verdict-REVIEW';
  return 'verdict-BLOCK';
}

export function gradePillClass(grade) {
  const g = String(grade || '').toUpperCase();
  if (g === 'A+' || g === 'A') return 'signal-buy';
  if (g === 'B' || g === 'C') return 'signal-warn';
  return 'signal-sell';
}

export function rpkiPillClass(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'valid') return 'signal-buy';
  if (s === 'invalid') return 'signal-sell';
  return 'signal-warn';
}

export function trustBannerClass(verdict) {
  const v = String(verdict || '').toUpperCase();
  if (v === 'ESTABLISHED_TRUSTED') return 'verdict-CLEAR';
  if (v === 'HIGH_RISK_PHISHING') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function signalSeverityPillClass(sev) {
  const s = String(sev || '').toUpperCase();
  if (s === 'POSITIVE') return 'signal-buy';
  if (s === 'CRITICAL' || s === 'HIGH') return 'signal-sell';
  if (s === 'MEDIUM' || s === 'WARNING') return 'signal-warn';
  return 'signal-neutral';
}

export function buildDomainEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/net/' : '/v1/preview/net/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  const qs = sp.toString();
  return `${DOMAIN_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function renderEmailMxRows(records) {
  const list = Array.isArray(records) ? records : [];
  if (list.length === 0) {
    return '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:16px;">No MX mail exchanger records found for this domain.</td></tr>';
  }
  return list
    .map((rec) => {
      return `<tr>
        <td class="td-num" style="font-weight:800;color:var(--sky-bright);">${escapeHtml(formatInt(rec.priority))}</td>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(rec.host || '—')}</td>
        <td class="td-num">${escapeHtml(formatInt(rec.ttl))}s</td>
      </tr>`;
    })
    .join('');
}

export function renderWhoisRows(data) {
  const d = data || {};
  const statuses = Array.isArray(d.statuses) && d.statuses.length ? d.statuses.join(', ') : '—';
  const nameservers = Array.isArray(d.nameservers) && d.nameservers.length ? d.nameservers.join(', ') : '—';
  const caaIssuers =
    Array.isArray(d.caa?.issueIssuers) && d.caa.issueIssuers.length ? d.caa.issueIssuers.join(', ') : 'None configured';
  const iodef =
    Array.isArray(d.caa?.iodefTargets) && d.caa.iodefTargets.length ? d.caa.iodefTargets.join(', ') : '—';

  const rows = [
    ['RDAP Handle & Dates', `${d.handle || '—'} · Registered ${formatIsoDate(d.registeredAt)} · Expires ${formatIsoDate(d.expiresAt)}`],
    ['EPP Domain Statuses', statuses],
    ['Authoritative Nameservers', `${d.nameserverProvider || 'Unknown'} — ${nameservers}`],
    ['CAA Authorized CAs', `${caaIssuers}${iodef !== '—' ? ` (iodef: ${iodef})` : ''}`],
  ];

  return rows
    .map(([label, val]) => {
      return `<tr>
        <td style="font-weight:700;color:var(--text);white-space:nowrap;">${escapeHtml(label)}</td>
        <td class="mono" style="color:var(--text-secondary);word-break:break-word;">${escapeHtml(val)}</td>
      </tr>`;
    })
    .join('');
}

export function renderIpRoaRows(data) {
  const d = data || {};
  const roas = Array.isArray(d.rpkiValidatingRoas) ? d.rpkiValidatingRoas : [];
  if (roas.length === 0) {
    return `<tr>
      <td class="mono">${escapeHtml(d.asn || '—')}</td>
      <td class="mono">${escapeHtml(d.announcedPrefix || '—')}</td>
      <td class="td-num">—</td>
      <td><span class="signal-pill ${rpkiPillClass(d.rpkiStatus)}">${escapeHtml(String(d.rpkiStatus || 'unknown').toUpperCase())}</span></td>
      <td class="mono">${escapeHtml(Array.isArray(d.abuseContacts) && d.abuseContacts.length ? d.abuseContacts.join(', ') : '—')}</td>
    </tr>`;
  }
  const abuseStr = Array.isArray(d.abuseContacts) && d.abuseContacts.length ? d.abuseContacts.join(', ') : '—';
  return roas
    .map((roa) => {
      const origin = roa.origin ? `AS${String(roa.origin).replace(/^AS/i, '')}` : d.asn || '—';
      const valStatus = String(roa.validity || d.rpkiStatus || 'unknown');
      return `<tr>
        <td class="mono" style="font-weight:800;color:var(--sky-bright);">${escapeHtml(origin)}</td>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(roa.prefix || d.announcedPrefix || '—')}</td>
        <td class="td-num">/${escapeHtml(formatInt(roa.max_length))}</td>
        <td><span class="signal-pill ${rpkiPillClass(valStatus)}">${escapeHtml(valStatus.toUpperCase())}</span></td>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(abuseStr)}</td>
      </tr>`;
    })
    .join('');
}

export function renderAsnPrefixRows(data) {
  const d = data || {};
  const v4 = Array.isArray(d.sampleIpv4Prefixes) ? d.sampleIpv4Prefixes : [];
  const v6 = Array.isArray(d.sampleIpv6Prefixes) ? d.sampleIpv6Prefixes : [];
  const maxLen = Math.max(v4.length, v6.length);
  if (maxLen === 0) {
    return '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:16px;">No announced IPv4/IPv6 prefixes returned for this ASN.</td></tr>';
  }
  const rows = [];
  for (let i = 0; i < maxLen; i += 1) {
    rows.push(`<tr>
      <td class="td-num" style="color:var(--text-muted);">${i + 1}</td>
      <td class="mono" style="font-weight:700;color:var(--emerald-bright);">${escapeHtml(v4[i] || '—')}</td>
      <td class="mono" style="font-weight:700;color:var(--sky-bright);">${escapeHtml(v6[i] || '—')}</td>
    </tr>`);
  }
  return rows.join('');
}

export function renderRiskSignalsRows(signals) {
  const list = Array.isArray(signals) ? signals : [];
  if (list.length === 0) {
    return '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:16px;">No risk signals returned.</td></tr>';
  }
  return list
    .map((sig) => {
      const imp = Number(sig.impact);
      const impStr = Number.isFinite(imp) ? (imp > 0 ? `+${imp}` : String(imp)) : '—';
      const impCls = Number.isFinite(imp) ? (imp > 0 ? 'neg-num' : imp < 0 ? 'pos-num' : '') : '';
      return `<tr>
        <td><span class="signal-pill ${signalSeverityPillClass(sig.severity)}">${escapeHtml(sig.severity || 'INFO')}</span></td>
        <td class="td-num ${impCls}" style="font-weight:800;">${escapeHtml(impStr)}</td>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(sig.factor || '—')}</td>
        <td style="color:var(--text-secondary);">${escapeHtml(sig.detail || '—')}</td>
      </tr>`;
    })
    .join('');
}

export function getDomainCodeSnippets(state = {}) {
  const emailDomain = String(state.emailDomain || 'stripe.com').trim() || 'stripe.com';
  const whoisDomain = String(state.whoisDomain || 'stripe.com').trim() || 'stripe.com';
  const targetIp = String(state.targetIp || '1.1.1.1').trim() || '1.1.1.1';
  const targetAsn = String(state.targetAsn || 'AS13335').trim().toUpperCase() || 'AS13335';
  const triageDomain = String(state.triageDomain || 'stripe.com').trim() || 'stripe.com';
  const keyPlaceholder = state.apiKey ? String(state.apiKey).trim() : 'WEBIN_TRIAL_OR_POLAR_KEY';

  return {
    curl: `# 1. Zero-Signup Free Live Previews (no key required)
curl -sS "${DOMAIN_API_ORIGIN}/v1/preview/net/email-deliverability?domain=${encodeURIComponent(emailDomain)}"
curl -sS "${DOMAIN_API_ORIGIN}/v1/preview/net/domain-whois?domain=${encodeURIComponent(whoisDomain)}"
curl -sS "${DOMAIN_API_ORIGIN}/v1/preview/net/ip-bgp-intel?ip=${encodeURIComponent(targetIp)}"
curl -sS "${DOMAIN_API_ORIGIN}/v1/preview/net/asn-profile?asn=${encodeURIComponent(targetAsn)}"
curl -sS "${DOMAIN_API_ORIGIN}/v1/preview/net/domain-risk-triage?domain=${encodeURIComponent(triageDomain)}"

# 2. Mint an Instant Free 25-Call Cross-Gateway Trial Key (works across all 12 gateways / 112 APIs)
curl -sS -X POST "${DOMAIN_API_ORIGIN}/v1/trial-key"

# 3. Full Uncapped Paid Call (Free Trial Key, Polar $19/mo All-Access Key, or RapidAPI #12)
curl -sS "${DOMAIN_API_ORIGIN}/v1/net/domain-risk-triage?domain=${encodeURIComponent(triageDomain)}" \\
  -H "X-API-Key: ${keyPlaceholder}"`,

    python: `# Zero-dependency Python 3.9+ (or run Starter Bot #9: ${DOMAIN_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${DOMAIN_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Free WEBIN_TRIAL_... or Polar $19/mo (112 APIs)

def net_get(resource: str, params: dict):
    prefix = "/v1/net/" if API_KEY else "/v1/preview/net/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v})
    headers = {"User-Agent": "webin-domain-client/1.0"}
    if API_KEY:
        headers["X-Webin-Api-Key"] = API_KEY
    req = urllib.request.Request(f"{BASE}{prefix}{resource}?{qs}", headers=headers)
    with urllib.request.urlopen(req, timeout=25) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

email = net_get("email-deliverability", {"domain": "${emailDomain.replace(/"/g, '\\"')}"})
print("Email Grade:", email["deliverabilityScore"], email["grade"], "| DMARC:", email["dmarc"]["policy"])

ip_info = net_get("ip-bgp-intel", {"ip": "${targetIp.replace(/"/g, '\\"')}"})
print("IP BGP:", ip_info["asn"], ip_info["announcedPrefix"], "| RPKI:", ip_info["rpkiStatus"])

triage = net_get("domain-risk-triage", {"domain": "${triageDomain.replace(/"/g, '\\"')}"})
print("SOC Verdict:", triage["trustVerdict"], "| Risk Score:", triage["riskScore"])`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// 1-Click Hosted MCPize #8 (${DOMAIN_CTAS.mcpizeUrl})
// OR Direct Streamable HTTP with Free Trial / Polar $19/mo All-Access Key (Official MCP Registry #9: ${DOMAIN_CTAS.registryId})
{
  "mcpServers": {
    "webin-domain-bgp-mcpize": {
      "type": "streamable-http",
      "url": "https://domain-email-auth-rdap-bgp-mcp.mcpize.run/mcp"
    },
    "webin-domain-bgp-direct": {
      "type": "streamable-http",
      "url": "${DOMAIN_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "${keyPlaceholder}"
      }
    }
  }
}
// Try asking Claude: "Audit SPF/DMARC/BIMI deliverability for ${emailDomain}, check RDAP age for ${whoisDomain}, verify RPKI routing for ${targetIp} / ${targetAsn}, and run SOC phishing triage on ${triageDomain}."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    emailDomain: 'stripe.com',
    dkimSelector: '',
    whoisDomain: 'stripe.com',
    targetIp: '1.1.1.1',
    targetAsn: 'AS13335',
    triageDomain: 'stripe.com',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('domain-status-pill');
    const sub = getEl('domain-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('domain-error-banner');
    const txt = getEl('domain-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('domain-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchDomainJson(resource, params) {
    const url = buildDomainEndpointUrl(resource, params, state.apiKey);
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
    const snippets = getDomainCodeSnippets(state);
    const pre = getEl('domain-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.domain-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-email-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.emailPreset.toLowerCase() === state.emailDomain.toLowerCase());
    });
    document.querySelectorAll('[data-whois-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.whoisPreset.toLowerCase() === state.whoisDomain.toLowerCase());
    });
    document.querySelectorAll('[data-ip-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.ipPreset === state.targetIp);
    });
    document.querySelectorAll('[data-asn-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.asnPreset.toUpperCase() === state.targetAsn.toUpperCase());
    });
    document.querySelectorAll('[data-triage-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.triagePreset.toLowerCase() === state.triageDomain.toLowerCase());
    });
  }

  function renderEmailDeliverability(payload, isFallback = false) {
    const { data, isTruncated } = unwrapDomainPayload(payload);
    const spf = data.spf || {};
    const dmarc = data.dmarc || {};
    const mtaSts = data.mtaSts || {};
    const bimi = data.bimi || {};
    const dkim = data.dkim || {};
    const mx = data.mx || {};
    const grade = data.grade || '—';

    getEl('domain-email-badge').textContent = isFallback
      ? 'Email Auth · Offline Snapshot'
      : `${data.domain || state.emailDomain} · ${data.deliverabilityScore ?? '—'}/100 (${grade})`;

    const banner = getEl('domain-email-banner');
    if (banner) banner.className = `verdict-banner ${gradeBannerClass(grade)}`;
    getEl('domain-email-grade-badge').textContent = `GRADE ${grade}`;
    getEl('domain-email-title').textContent = `${data.domain || state.emailDomain} — Deliverability Score ${data.deliverabilityScore ?? '—'}/100`;
    getEl('domain-email-sub').textContent = `Mail Provider: ${data.mailProvider || '—'} · Primary MX: ${mx.primaryHost || 'None'} (${formatInt(mx.count)} MX records)`;
    getEl('domain-email-score-val').textContent = `${data.deliverabilityScore ?? '—'}/100`;
    getEl('domain-email-dmarc-val').textContent = dmarc.present ? `p=${dmarc.policy || 'none'}` : 'MISSING';

    getEl('kpi-email-spf').textContent = spf.present
      ? `${formatInt(spf.dnsLookupCount)}/${formatInt(spf.maxDnsLookups ?? 10)} lookups`
      : 'MISSING';
    getEl('kpi-email-spf-sub').textContent = spf.present
      ? `Policy: ${spf.allQualifier || '—'} · ${spf.exceedsLookupLimit ? 'EXCEEDS RFC 7208 LIMIT' : 'RFC 7208 Compliant'}`
      : 'No v=spf1 record published';

    getEl('kpi-email-dmarc').textContent = dmarc.present ? `p=${dmarc.policy || '—'}` : 'MISSING';
    getEl('kpi-email-dmarc-sub').textContent = dmarc.present
      ? `sp=${dmarc.subdomainPolicy || '—'} · pct=${dmarc.pct ?? '—'}% · RUA ${dmarc.hasRua ? 'Yes' : 'No'}`
      : 'No _dmarc TXT record published';

    getEl('kpi-email-sts-bimi').textContent = `${mtaSts.present ? 'STS ✓' : 'STS ✕'} · ${bimi.present ? 'BIMI ✓' : 'BIMI ✕'}`;
    getEl('kpi-email-sts-bimi-sub').textContent = bimi.present
      ? `BIMI VMC: ${bimi.hasVmc ? 'Verified' : 'No VMC'}`
      : 'Publish _mta-sts & default._bimi';

    const dkimFound = Array.isArray(dkim.foundSelectors) ? dkim.foundSelectors : [];
    getEl('kpi-email-dkim').textContent = dkimFound.length > 0 ? dkimFound.join(', ') : 'None probed';
    getEl('kpi-email-dkim-sub').textContent = `Probed: ${(dkim.checkedSelectors || []).join(', ') || 'default'}`;

    getEl('domain-email-body').innerHTML = renderEmailMxRows(mx.records);

    const remEl = getEl('domain-email-remediation');
    const actions = Array.isArray(data.remediationActions) ? data.remediationActions : [];
    if (remEl) {
      remEl.innerHTML = actions.length
        ? `<strong>Remediation Actions:</strong> ${actions.map((a) => escapeHtml(a)).join(' · ')}`
        : '<strong>Zero critical email deliverability issues detected.</strong>';
    }

    const truncEl = getEl('domain-email-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-domain-email-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderWhois(payload, isFallback = false) {
    const { data, isTruncated } = unwrapDomainPayload(payload);

    getEl('domain-whois-badge').textContent = isFallback
      ? 'RDAP WHOIS · Offline Snapshot'
      : `${data.domain || state.whoisDomain} · ${formatInt(data.domainAgeDays)}d old`;

    getEl('kpi-whois-registrar').textContent = data.registrar || '—';
    getEl('kpi-whois-registrar-sub').textContent = `IANA ID: ${data.registrarIanaId || '—'} · RDAP ${data.rdapAvailable ? 'Verified' : 'DNS Fallback'}`;

    getEl('kpi-whois-age').textContent = data.domainAgeDays != null ? `${formatInt(data.domainAgeDays)} days` : '—';
    getEl('kpi-whois-age-sub').textContent = data.domainAgeYears != null
      ? `${Number(data.domainAgeYears).toFixed(2)} yrs · Reg ${formatIsoDate(data.registeredAt)}`
      : `Registered ${formatIsoDate(data.registeredAt)}`;

    getEl('kpi-whois-expiry').textContent = data.daysUntilExpiry != null ? `${formatInt(data.daysUntilExpiry)} days` : '—';
    getEl('kpi-whois-expiry-sub').textContent = `Expires ${formatIsoDate(data.expiresAt)} · New (<30d): ${data.newlyRegisteredFlag ? 'YES' : 'No'}`;

    getEl('kpi-whois-locks').innerHTML = `<span class="signal-pill ${data.transferLockActive ? 'signal-buy' : 'signal-warn'}">${data.transferLockActive ? 'TRANSFER LOCKED' : 'UNLOCKED'}</span>`;
    getEl('kpi-whois-locks-sub').textContent = `Delete Lock: ${data.deleteLockActive ? 'Yes' : 'No'} · DNSSEC: ${data.dnssecEnabled ? 'Signed' : 'Unsigned'}`;

    getEl('domain-whois-body').innerHTML = renderWhoisRows(data);

    const truncEl = getEl('domain-whois-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-domain-whois-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderIpBgp(payload, isFallback = false) {
    const { data, isTruncated } = unwrapDomainPayload(payload);
    const rpki = String(data.rpkiStatus || 'unknown');

    getEl('domain-ip-badge').textContent = isFallback
      ? 'IP BGP/RPKI · Offline Snapshot'
      : `${data.ip || state.targetIp} · ${data.asn || '—'} · RPKI ${rpki.toUpperCase()}`;

    getEl('kpi-ip-asn').textContent = data.asn || '—';
    getEl('kpi-ip-asn-sub').textContent = data.asHolder || 'RIPE Stat Origin ASN';

    getEl('kpi-ip-prefix').textContent = data.announcedPrefix || '—';
    getEl('kpi-ip-prefix-sub').textContent = `IPv${data.ipVersion || 4} · Announced: ${data.announced ? 'Yes' : 'No'}`;

    getEl('kpi-ip-rpki').innerHTML = `<span class="signal-pill ${rpkiPillClass(rpki)}" style="font-size:0.86rem;">RPKI ${escapeHtml(rpki.toUpperCase())}</span>`;
    getEl('kpi-ip-rpki-sub').textContent = `ROAs: ${(data.rpkiValidatingRoas || []).length} validating`;

    getEl('kpi-ip-class').textContent = data.hostingClassification || '—';
    getEl('kpi-ip-class-sub').textContent = `Country: ${data.country || '—'} · RIR: ${data.rir || '—'} · ${data.rdapAllocation?.networkName || ''}`;

    getEl('domain-ip-body').innerHTML = renderIpRoaRows(data);

    const truncEl = getEl('domain-ip-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-domain-ip-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderAsnProfile(payload, isFallback = false) {
    const { data, isTruncated } = unwrapDomainPayload(payload);
    const pfx = data.prefixCounts || {};

    getEl('domain-asn-badge').textContent = isFallback
      ? 'ASN Profile · Offline Snapshot'
      : `${data.asn || state.targetAsn} · ${formatInt(pfx.total)} prefixes`;

    getEl('kpi-asn-holder').textContent = data.asn || '—';
    getEl('kpi-asn-holder-sub').textContent = `${data.holder || '—'} · RIR ${data.rir || '—'}`;

    getEl('kpi-asn-total').textContent = formatInt(pfx.total);
    getEl('kpi-asn-total-sub').textContent = `IPv4 ${formatInt(pfx.ipv4)} · IPv6 ${formatInt(pfx.ipv6)}`;

    getEl('kpi-asn-v6share').textContent = formatPct(pfx.ipv6SharePct, 2);
    getEl('kpi-asn-v6share-sub').textContent = `Announced: ${data.announced ? 'Active BGP' : 'Unannounced'}`;

    getEl('kpi-asn-scale').textContent = data.hostingClassification || '—';
    getEl('kpi-asn-scale-sub').textContent = `${data.networkScale || '—'} · Abuse: ${(data.abuseContacts || [])[0] || '—'}`;

    getEl('domain-asn-body').innerHTML = renderAsnPrefixRows(data);

    const truncEl = getEl('domain-asn-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-domain-asn-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderRiskTriage(payload, isFallback = false) {
    const { data, isTruncated } = unwrapDomainPayload(payload);
    const sum = data.summary || {};
    const verdict = data.trustVerdict || 'MODERATE_REVIEW';

    getEl('domain-triage-badge').textContent = isFallback
      ? 'SOC Risk Triage · Offline Snapshot'
      : `${data.domain || state.triageDomain} · ${verdict} (${data.riskScore ?? '—'}/100)`;

    const banner = getEl('domain-triage-banner');
    if (banner) banner.className = `verdict-banner ${trustBannerClass(verdict)}`;
    getEl('domain-triage-verdict-badge').textContent = verdict;
    getEl('domain-triage-title').textContent = `${data.domain || state.triageDomain} — Unified SOC Trust Verdict: ${verdict}`;
    getEl('domain-triage-sub').textContent = `Registrar: ${sum.registrar || '—'} (${formatInt(sum.domainAgeDays)}d) · Email ${sum.emailDeliverabilityGrade || '—'} (DMARC p=${sum.dmarcPolicy || '—'}) · Primary IP ${sum.primaryIp || '—'} (${sum.primaryAsn || '—'} · RPKI ${String(sum.primaryRpkiStatus || '—').toUpperCase()})`;
    getEl('domain-triage-risk-val').textContent = `${data.riskScore ?? '—'}/100`;
    getEl('domain-triage-rpki-val').textContent = String(sum.primaryRpkiStatus || '—').toUpperCase();

    getEl('kpi-triage-age').textContent = sum.domainAgeDays != null ? `${formatInt(sum.domainAgeDays)}d` : '—';
    getEl('kpi-triage-age-sub').textContent = `Transfer Lock: ${sum.transferLockActive ? 'Active' : 'Missing'} · New: ${sum.newlyRegisteredFlag ? 'YES' : 'No'}`;

    getEl('kpi-triage-email').innerHTML = `<span class="signal-pill ${gradePillClass(sum.emailDeliverabilityGrade)}">${escapeHtml(String(sum.emailDeliverabilityScore ?? '—'))}/100 (${escapeHtml(sum.emailDeliverabilityGrade || '—')})</span>`;
    getEl('kpi-triage-email-sub').textContent = `${sum.mailProvider || '—'} · SPF ${sum.spfAllQualifier || '—'}`;

    getEl('kpi-triage-dns').textContent = `${sum.dnsSecurityScore ?? '—'}/100 (${sum.dnsSecurityGrade || '—'})`;
    getEl('kpi-triage-dns-sub').textContent = `CAA: ${sum.caaConfigured ? 'Yes' : 'No'} · DNSSEC: ${sum.dnssecEnabled ? 'Yes' : 'No'} · IPv6: ${sum.ipv6Enabled ? 'Yes' : 'No'}`;

    getEl('kpi-triage-bgp').textContent = sum.primaryAsn || '—';
    getEl('kpi-triage-bgp-sub').textContent = `${sum.primaryIp || '—'} · ${sum.hostingClassification || '—'}`;

    getEl('domain-triage-body').innerHTML = renderRiskSignalsRows(data.signals);

    const truncEl = getEl('domain-triage-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-domain-triage-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadEmail(domain, dkimSelector) {
    state.emailDomain = String(domain || 'stripe.com').trim() || 'stripe.com';
    state.dkimSelector = String(dkimSelector || '').trim();
    if (getEl('input-email-domain')) getEl('input-email-domain').value = state.emailDomain;
    if (getEl('input-email-dkim')) getEl('input-email-dkim').value = state.dkimSelector;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-email-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Auditing...'; }
    try {
      const params = { domain: state.emailDomain };
      if (state.dkimSelector) params.dkimSelector = state.dkimSelector;
      const json = await fetchDomainJson('email-deliverability', params);
      renderEmailDeliverability(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Email deliverability audit failed for "${state.emailDomain}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Audit Email Auth'; }
    }
  }

  async function loadWhois(domain) {
    state.whoisDomain = String(domain || 'stripe.com').trim() || 'stripe.com';
    if (getEl('input-whois-domain')) getEl('input-whois-domain').value = state.whoisDomain;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-whois-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Looking up...'; }
    try {
      const json = await fetchDomainJson('domain-whois', { domain: state.whoisDomain });
      renderWhois(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`RDAP WHOIS lookup failed for "${state.whoisDomain}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Lookup RDAP WHOIS'; }
    }
  }

  async function loadIpBgp(ip) {
    state.targetIp = String(ip || '1.1.1.1').trim() || '1.1.1.1';
    if (getEl('input-ip-address')) getEl('input-ip-address').value = state.targetIp;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-ip-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Validating...'; }
    try {
      const json = await fetchDomainJson('ip-bgp-intel', { ip: state.targetIp });
      renderIpBgp(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`IP BGP/RPKI lookup failed for "${state.targetIp}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Validate IP BGP/RPKI'; }
    }
  }

  async function loadAsn(asn) {
    state.targetAsn = String(asn || 'AS13335').trim().toUpperCase() || 'AS13335';
    if (getEl('input-asn-number')) getEl('input-asn-number').value = state.targetAsn;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-asn-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Profiling...'; }
    try {
      const json = await fetchDomainJson('asn-profile', { asn: state.targetAsn });
      renderAsnProfile(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`ASN profile lookup failed for "${state.targetAsn}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Profile ASN'; }
    }
  }

  async function loadTriage(domain) {
    state.triageDomain = String(domain || 'stripe.com').trim() || 'stripe.com';
    if (getEl('input-triage-domain')) getEl('input-triage-domain').value = state.triageDomain;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-triage-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Triaging...'; }
    try {
      const json = await fetchDomainJson('domain-risk-triage', { domain: state.triageDomain });
      renderRiskTriage(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`SOC domain risk triage failed for "${state.triageDomain}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Run SOC Risk Triage'; }
    }
  }

  async function refreshAllFeeds() {
    const isTrial = state.apiKey.startsWith('WEBIN_TRIAL_');
    setStatus(
      'loading',
      state.apiKey ? (isTrial ? 'Querying Trial /v1/net/*' : 'Querying Pro /v1/net/*') : 'Connecting Live Edge...',
      'Querying Cloudflare DoH (SPF/DMARC/DKIM/BIMI), ICANN RDAP WHOIS, RIPE Stat IP BGP/RPKI, ASN Prefixes & Unified SOC Risk Triage...'
    );
    const t0 = performance.now();
    const emailParams = { domain: state.emailDomain };
    if (state.dkimSelector) emailParams.dkimSelector = state.dkimSelector;

    const results = await Promise.allSettled([
      fetchDomainJson('email-deliverability', emailParams),
      fetchDomainJson('domain-whois', { domain: state.whoisDomain }),
      fetchDomainJson('ip-bgp-intel', { ip: state.targetIp }),
      fetchDomainJson('asn-profile', { asn: state.targetAsn }),
      fetchDomainJson('domain-risk-triage', { domain: state.triageDomain }),
    ]);
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];
    const handlers = [
      ['email-deliverability', renderEmailDeliverability, FALLBACK_EMAIL_DELIVERABILITY],
      ['domain-whois', renderWhois, FALLBACK_DOMAIN_WHOIS],
      ['ip-bgp-intel', renderIpBgp, FALLBACK_IP_BGP_INTEL],
      ['asn-profile', renderAsnProfile, FALLBACK_ASN_PROFILE],
      ['domain-risk-triage', renderRiskTriage, FALLBACK_DOMAIN_RISK_TRIAGE],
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
        state.apiKey ? (isTrial ? 'Free Trial Key Active (/v1/net/*)' : 'Pro Key Active (Uncapped)') : 'Live Edge Connected',
        `${okCount}/5 Domain/RDAP/BGP feeds verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/net/*' : 'Zero-signup /v1/preview/net/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live feed (${okCount}/5 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/5)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach live Domain & BGP Intel edge worker (${errors[0] || 'network error'}). Showing verified offline snapshots.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying verified snapshots');
    }
  }

  function wireEvents() {
    getEl('btn-domain-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-domain-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: Email Deliverability
    const triggerEmail = () =>
      loadEmail(getEl('input-email-domain')?.value, getEl('input-email-dkim')?.value);
    getEl('btn-email-load')?.addEventListener('click', triggerEmail);
    getEl('input-email-domain')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerEmail(); });
    getEl('input-email-dkim')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerEmail(); });
    document.querySelectorAll('[data-email-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadEmail(btn.dataset.emailPreset, getEl('input-email-dkim')?.value));
    });

    // Panel 2: RDAP WHOIS
    const triggerWhois = () => loadWhois(getEl('input-whois-domain')?.value);
    getEl('btn-whois-load')?.addEventListener('click', triggerWhois);
    getEl('input-whois-domain')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerWhois(); });
    document.querySelectorAll('[data-whois-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadWhois(btn.dataset.whoisPreset));
    });

    // Panel 3: IP BGP & RPKI
    const triggerIp = () => loadIpBgp(getEl('input-ip-address')?.value);
    getEl('btn-ip-load')?.addEventListener('click', triggerIp);
    getEl('input-ip-address')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerIp(); });
    document.querySelectorAll('[data-ip-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadIpBgp(btn.dataset.ipPreset));
    });

    // Panel 4: ASN Profile
    const triggerAsn = () => loadAsn(getEl('input-asn-number')?.value);
    getEl('btn-asn-load')?.addEventListener('click', triggerAsn);
    getEl('input-asn-number')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerAsn(); });
    document.querySelectorAll('[data-asn-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadAsn(btn.dataset.asnPreset));
    });

    // Panel 5: SOC Domain Risk Triage
    const triggerTriage = () => loadTriage(getEl('input-triage-domain')?.value);
    getEl('btn-triage-load')?.addEventListener('click', triggerTriage);
    getEl('input-triage-domain')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerTriage(); });
    document.querySelectorAll('[data-triage-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadTriage(btn.dataset.triagePreset));
    });

    // Panel 6: Code Snippets
    document.querySelectorAll('.domain-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-domain-code')?.addEventListener('click', async () => {
      const pre = getEl('domain-code-pre');
      const btn = getEl('btn-copy-domain-code');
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
    getEl('btn-apply-domain-key')?.addEventListener('click', () => {
      const val = String(getEl('input-domain-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('domain-key-mode-badge');
      if (badge) {
        if (!val) {
          badge.textContent = 'Free Preview Mode (Trimmed Records)';
          badge.className = 'badge badge-x402';
        } else if (val.startsWith('WEBIN_TRIAL_')) {
          badge.textContent = 'Free Trial Key Active (Full /v1/net/*)';
          badge.className = 'badge badge-mor';
        } else {
          badge.textContent = 'Pro Key Active (Uncapped /v1/net/*)';
          badge.className = 'badge badge-mor';
        }
      }
      updateSnippetPanel();
      refreshAllFeeds();
    });

    getEl('btn-clear-domain-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-domain-api-key');
      if (inp) inp.value = '';
      const badge = getEl('domain-key-mode-badge');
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
