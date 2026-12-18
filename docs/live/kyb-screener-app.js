// Webin Studio — Live Global Corporate KYB, GLEIF LEI Ownership & US Treasury OFAC Sanctions Screener
// Connects directly to api.webinstudio.co.kr
// (zero-signup /v1/preview/kyb/* or uncapped /v1/kyb/* when visitor enters X-Webin-Api-Key in memory).

export const KYB_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const KYB_MCP_ORIGIN = 'https://webinstudio-kyb-sanctions-api.thenthenthen.workers.dev';

export const KYB_CTAS = {
  rapidApiUrl:
    'https://rapidapi.com/webinstudio-plugins-webinstudio-plugins-default/api/global-corporate-kyb-lei-ofac-sanctions-api',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/mcp/global-kyb-lei-ofac-sanctions-mcp',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/kyb-sanctions-screener',
};

export const ENTITY_PRESETS = [
  { id: 'apple', label: 'Apple Inc', name: 'Apple Inc', country: 'US', domain: 'apple.com' },
  { id: 'lazarus', label: 'Lazarus Group', name: 'Lazarus Group', country: 'KP', domain: '' },
  { id: 'sberbank', label: 'Sberbank', name: 'Sberbank', country: 'RU', domain: 'sberbank.ru' },
  { id: 'garantex', label: 'Garantex', name: 'Garantex', country: 'EE', domain: 'garantex.io' },
  { id: 'stripe', label: 'Stripe', name: 'Stripe', country: 'US', domain: 'stripe.com' },
];

export const WALLET_PRESETS = [
  {
    id: 'lazarus_eth',
    label: 'Lazarus ETH (0x098B...)',
    address: '0x098B716B8Aaf21512996dC57EB0615e2383E2f96',
  },
  {
    id: 'garantex_eth',
    label: 'Garantex ETH (0x57EC...)',
    address: '0x57EC89A0C056163A0314e413320f9B3ABe761259',
  },
  {
    id: 'blender_btc',
    label: 'Blender BTC (15Pgg...)',
    address: '15PggTG7YhJKiE6B16vkKzA1YDTZipXEX4',
  },
  {
    id: 'clean_dead',
    label: 'Clean (0x0000...dEaD)',
    address: '0x000000000000000000000000000000000000dEaD',
  },
];

export const TREE_PRESETS = [
  { lei: 'HWUPKR0MPOU8FGXBT394', label: 'Apple Inc. (HWUPKR...T394)' },
  { lei: '2549008YU9EOMHFUA249', label: 'Apple Operations India (Subsidiary)' },
  { lei: '549300CLHGIPTCYHQ143', label: 'Stripe, LLC (549300...Q143)' },
  { lei: '549300YX4S1LLSMK2627', label: 'Apple Energy LLC (Subsidiary)' },
];

export const SANCTIONS_PRESETS = [
  'Lazarus Group',
  'Sberbank',
  'Garantex',
  'Tornado Cash',
  'Apple Inc',
];

export const FALLBACK_KYB_SCREEN = {
  preview: true,
  endpoint: '/v1/kyb/screen-entity',
  data: {
    ok: true,
    verdict: 'CLEAR',
    riskScore: 0,
    subject: {
      queryName: 'Apple Inc',
      resolvedLegalName: 'Apple Inc.',
      lei: 'HWUPKR0MPOU8FGXBT394',
      country: 'US',
      domain: 'apple.com',
      wallet: null,
    },
    findings: [
      {
        code: 'OFAC_SANCTIONS_CLEAR',
        severity: 'INFO',
        message: 'No US Treasury OFAC SDN/Consolidated matches found (4369 shard candidates screened).',
      },
      {
        code: 'GLEIF_LEI_VERIFIED_ACTIVE',
        severity: 'INFO',
        message: 'Verified active GLEIF LEI HWUPKR0MPOU8FGXBT394 (Apple Inc., jurisdiction: US-CA, status: ISSUED).',
      },
      {
        code: 'DOMAIN_DNS_VERIFIED',
        severity: 'INFO',
        message: 'Domain apple.com resolves live (A=true, MX=true, SPF=true, DMARC=true, emailReadiness=HIGH).',
      },
    ],
    leiVerification: {
      verified: true,
      entity: {
        lei: 'HWUPKR0MPOU8FGXBT394',
        legalName: 'Apple Inc.',
        entityStatus: 'ACTIVE',
        registrationStatus: 'ISSUED',
        conformityFlag: 'CONFORMING',
        jurisdiction: 'US-CA',
        registrationAuthorityId: 'RA000598',
        registrationNumber: '806592',
        creationDate: '1977-01-03T00:00:00Z',
        legalAddress: {
          formatted: 'C/O C T Corporation System, 330 N. Brand Blvd, Suite 700, Glendale, US-CA, 91203, US',
        },
        headquartersAddress: {
          formatted: 'One Apple Park Way, Cupertino, US-CA, 95014, US',
        },
        bics: ['APLEUS66XXX'],
        nextRenewalDate: '2027-03-08T17:27:20Z',
        corroborationLevel: 'FULLY_CORROBORATED',
        gleifUrl: 'https://search.gleif.org/#/record/HWUPKR0MPOU8FGXBT394',
      },
      directParent: null,
      ultimateParent: null,
      gleifGoldenCopyDate: '2026-12-14T00:00:00Z',
    },
    sanctionsScreening: {
      verdict: 'CLEAR',
      topMatchScore: 0,
      totalMatches: 0,
      matches: [],
      sourceMode: 'live-github-shards',
      parentEntityScreening: null,
    },
    walletScreening: null,
    domainVerification: {
      domain: 'apple.com',
      resolvable: true,
      hasA: true,
      hasMx: true,
      hasSpf: true,
      hasDmarc: true,
      emailReadiness: 'HIGH',
      aRecords: ['17.253.144.10'],
      mxRecords: ['10 mx-in.g.apple.com'],
      spfRecord: 'v=spf1 include:_spf.apple.com include:_spf-txn.apple.com ~all',
      dmarcRecord: 'v=DMARC1; p=quarantine; sp=reject;',
    },
    ofacIndexMeta: {
      sourceMode: 'live-github-shards',
      treasuryPublishDate: '2026-12-09',
      generatedAt: '2026-12-14T07:14:59.721Z',
      totalUniqueEntries: 20028,
      sdnPrimaryCount: 19635,
      consolidatedPrimaryCount: 486,
      totalAliasesIndexed: 21342,
      totalSanctionedWallets: 1063,
      cached: 'edge-cache',
    },
    auditReceipt: {
      algorithm: 'SHA-256',
      auditReceiptHash: 'da1f57b1dc6590fec4c2292d6d1a9ec866f7eead442e7066fb2ad49aa2073a8e',
      screenedAt: '2026-12-14T07:43:13.578Z',
      treasuryPublishDate: '2026-12-09',
      gleifGoldenCopyDate: '2026-12-14T00:00:00Z',
    },
    previewTruncated: true,
  },
};

export const FALLBACK_KYB_TREE = {
  preview: true,
  endpoint: '/v1/kyb/ownership-tree',
  data: {
    ok: true,
    lei: 'HWUPKR0MPOU8FGXBT394',
    corporateRole: 'ULTIMATE_PARENT_HOLDING',
    subject: {
      lei: 'HWUPKR0MPOU8FGXBT394',
      legalName: 'Apple Inc.',
      entityStatus: 'ACTIVE',
      registrationStatus: 'ISSUED',
      jurisdiction: 'US-CA',
      headquartersAddress: { formatted: 'One Apple Park Way, Cupertino, US-CA, 95014, US' },
      bics: ['APLEUS66XXX'],
      nextRenewalDate: '2027-03-08T17:27:20Z',
      gleifUrl: 'https://search.gleif.org/#/record/HWUPKR0MPOU8FGXBT394',
    },
    directParent: null,
    ultimateParent: null,
    reportingExceptions: {
      directParent: 'NO_KNOWN_PERSON',
      ultimateParent: 'NO_KNOWN_PERSON',
    },
    directSubsidiariesCount: 2,
    totalDirectSubsidiaries: 8,
    directSubsidiaries: [
      {
        lei: '2549008YU9EOMHFUA249',
        legalName: 'APPLE OPERATIONS INDIA PRIVATE LIMITED',
        entityStatus: 'ACTIVE',
        registrationStatus: 'ISSUED',
        jurisdiction: 'IN',
        headquartersAddress: { formatted: 'PrimeCo Union City, Bangalore, IN-KA, 560067, IN' },
        nextRenewalDate: '2027-05-25T14:07:19Z',
        gleifUrl: 'https://search.gleif.org/#/record/2549008YU9EOMHFUA249',
      },
      {
        lei: '549300YX4S1LLSMK2627',
        legalName: 'APPLE ENERGY LLC',
        entityStatus: 'ACTIVE',
        registrationStatus: 'ISSUED',
        jurisdiction: 'US-DE',
        headquartersAddress: { formatted: 'One Apple Park Way, Cupertino, US-CA, 95014, US' },
        nextRenewalDate: '2027-03-08T17:20:49Z',
        gleifUrl: 'https://search.gleif.org/#/record/549300YX4S1LLSMK2627',
      },
    ],
    gleifGoldenCopyDate: '2026-12-14T00:00:00Z',
    source: 'GLEIF Global LEI Level 1 & Level 2 Relationship API v1 (Offline Snapshot)',
    previewTruncated: true,
    fullSubsidiariesAvailable: 8,
  },
};

export const FALLBACK_KYB_SANCTIONS = {
  preview: true,
  endpoint: '/v1/kyb/sanctions-screen',
  data: {
    ok: true,
    query: 'Lazarus Group',
    normalizedQuery: 'lazarus group',
    verdict: 'BLOCK',
    topMatchScore: 100,
    totalMatches: 2,
    matches: [
      {
        ofacId: '27307',
        name: 'LAZARUS GROUP',
        entityType: 'entity',
        list: 'SDN',
        programs: ['DPRK3'],
        matchScore: 100,
        matchType: 'EXACT',
        matchedOn: 'primary_name',
        matchedValue: 'LAZARUS GROUP',
        aliases: [],
        addresses: ['Potonggang District, Pyongyang, Korea, North'],
        remarks: 'Secondary sanctions risk; Transactions Prohibited For Persons Owned or Controlled By...',
        sanctionedWalletCount: 8,
      },
      {
        ofacId: '47496',
        name: 'LIMITED LIABILITY COMPANY ALLRUS',
        entityType: 'entity',
        list: 'SDN',
        programs: ['RUSSIA-EO14024'],
        matchScore: 75,
        matchType: 'FUZZY',
        matchedOn: 'alias',
        matchedValue: 'ALLRUS GROUP',
        aliases: ['ALLRUS GROUP'],
        addresses: ['Ul. Krasnoproletarskaya D. 16, Str. 2, Floor 3, Moscow 127473, Russia'],
        remarks: 'Secondary sanctions risk; Tax ID No. 7707637710 (Russia).',
        sanctionedWalletCount: 0,
      },
    ],
    shardsQueried: ['l'],
    candidatesScanned: 2349,
    sourceMode: 'live-github-shards',
    ofacIndexMeta: {
      sourceMode: 'live-github-shards',
      treasuryPublishDate: '2026-12-09',
      generatedAt: '2026-12-14T07:14:59.721Z',
      totalUniqueEntries: 20028,
      sdnPrimaryCount: 19635,
      consolidatedPrimaryCount: 486,
      totalAliasesIndexed: 21342,
      totalSanctionedWallets: 1063,
      cached: 'isolate-lru',
    },
    matchesCount: 2,
    source: 'US Treasury OFAC SDN & Consolidated Non-SDN Pre-Indexed Shards (Offline Snapshot)',
    previewTruncated: true,
    fullMatchesAvailable: 2,
  },
};

export const FALLBACK_KYB_WALLET = {
  preview: true,
  endpoint: '/v1/kyb/wallet-sanctions',
  data: {
    ok: true,
    address: '0x098B716B8Aaf21512996dC57EB0615e2383E2f96',
    canonicalAddress: '0x098B716B8Aaf21512996dC57EB0615e2383E2f96',
    sanctioned: true,
    verdict: 'BLOCK',
    riskScore: 100,
    currencyTag: 'ETH',
    entity: {
      ofacId: '27307',
      name: 'LAZARUS GROUP',
      entityType: 'entity',
      programs: ['DPRK3'],
      list: 'SDN',
    },
    ofacWalletIndex: {
      sourceMode: 'live-github-shards',
      treasuryPublishDate: '2026-12-09',
      totalSanctionedWalletsIndexed: 1063,
      byCurrency: {
        XBT: 531,
        TRX: 273,
        ETH: 123,
        USDT: 86,
        LTC: 13,
        XMR: 11,
        BCH: 6,
        DASH: 5,
        ZEC: 4,
        SOL: 4,
      },
    },
    chainHint: 'EVM (ETH/ERC-20/BSC/Polygon)',
    source: 'US Treasury OFAC SDN Digital Currency Address Index (Offline Snapshot)',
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

export function safeHref(url) {
  if (typeof url !== 'string') return '#';
  return /^https?:\/\//i.test(url) ? url : '#';
}

export function unwrapKybPayload(payload) {
  const data =
    payload && typeof payload.data === 'object' && payload.data !== null
      ? payload.data
      : payload || {};
  const isTruncated = Boolean(payload?.preview || data?.previewTruncated);
  return { data, isTruncated, upgrade: payload?._upgrade || null };
}

export function formatInt(num) {
  if (num === null || num === undefined || num === '') return '—';
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  return Math.round(n).toLocaleString('en-US');
}

export function formatIsoDate(iso) {
  if (!iso || typeof iso !== 'string') return '—';
  return iso.slice(0, 10);
}

export function isLeiCode(value) {
  return /^[A-Z0-9]{20}$/i.test(String(value || '').trim());
}

export function verdictBannerClass(verdict) {
  const v = String(verdict || 'REVIEW').toUpperCase();
  if (v === 'BLOCK') return 'verdict-BLOCK';
  if (v === 'CLEAR') return 'verdict-CLEAR';
  return 'verdict-REVIEW';
}

export function verdictPillClass(verdict) {
  const v = String(verdict || '').toUpperCase();
  if (v === 'BLOCK') return 'signal-sell';
  if (v === 'CLEAR') return 'signal-buy';
  if (v === 'REVIEW') return 'signal-warn';
  return 'signal-neutral';
}

export function severityPillClass(severity) {
  const s = String(severity || 'INFO').toUpperCase();
  if (s === 'CRITICAL') return 'sev-CRITICAL';
  if (s === 'HIGH') return 'sev-HIGH';
  if (s === 'MEDIUM') return 'sev-MEDIUM';
  return 'sev-INFO';
}

export function buildKybEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/kyb/' : '/v1/preview/kyb/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  if (paid && !sp.has('limit') && (resource === 'sanctions-screen' || resource === 'lei-lookup')) {
    sp.set('limit', '20');
  }
  const qs = sp.toString();
  return `${KYB_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function renderScreenFindingsRows(findings) {
  const list = Array.isArray(findings) ? findings : [];
  if (list.length === 0) {
    return '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:18px;">No compliance findings returned.</td></tr>';
  }
  return list
    .map(
      (f) => `<tr>
        <td><span class="sev-pill ${severityPillClass(f.severity)}">${escapeHtml(f.severity || 'INFO')}</span></td>
        <td class="mono" style="font-weight:600;white-space:nowrap;">${escapeHtml(f.code || 'CHECK')}</td>
        <td style="color:var(--text-secondary);">${escapeHtml(f.message || '—')}</td>
      </tr>`
    )
    .join('');
}

export function renderSubsidiariesRows(subsidiaries) {
  const list = Array.isArray(subsidiaries) ? subsidiaries : [];
  if (list.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:18px;">No direct Level 2 subsidiaries reported for this LEI in GLEIF.</td></tr>';
  }
  return list
    .map((sub) => {
      const lei = sub.lei || '';
      const hq = sub.headquartersAddress?.formatted || sub.legalAddress?.formatted || '—';
      const statusCls = String(sub.entityStatus || '').toUpperCase() === 'ACTIVE' ? 'signal-buy' : 'signal-warn';
      const gleifLink = sub.gleifUrl
        ? `<a href="${escapeHtml(safeHref(sub.gleifUrl))}" target="_blank" rel="noopener" class="mono" style="font-size:0.73rem;">GLEIF &rarr;</a>`
        : '';
      return `<tr>
        <td style="white-space:nowrap;">
          <div><button type="button" class="tree-lei-btn" data-inspect-lei="${escapeHtml(lei)}" title="Inspect ownership tree for ${escapeHtml(lei)}">${escapeHtml(lei || '—')}</button></div>
          <div>${gleifLink}</div>
        </td>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(sub.legalName || '—')}</td>
        <td class="mono">${escapeHtml(sub.jurisdiction || '—')}</td>
        <td><span class="signal-pill ${statusCls}">${escapeHtml(sub.entityStatus || '—')} · ${escapeHtml(sub.registrationStatus || '—')}</span></td>
        <td style="font-size:0.8rem;color:var(--text-secondary);max-width:280px;">${escapeHtml(hq)}</td>
        <td class="mono" style="white-space:nowrap;">${escapeHtml(formatIsoDate(sub.nextRenewalDate))}</td>
      </tr>`;
    })
    .join('');
}

export function renderSanctionsRows(matches) {
  const list = Array.isArray(matches) ? matches : [];
  if (list.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--emerald-bright);padding:20px;">CLEAR — Zero US Treasury OFAC SDN or Consolidated Non-SDN matches above threshold.</td></tr>';
  }
  return list
    .map((m) => {
      const score = Number(m.matchScore ?? 0);
      const scoreCls = score >= 90 ? 'signal-sell' : score >= 75 ? 'signal-warn' : 'signal-neutral';
      const programs = Array.isArray(m.programs) && m.programs.length ? m.programs.join(', ') : '—';
      const aliases = Array.isArray(m.aliases) && m.aliases.length
        ? m.aliases.slice(0, 3).join('; ') + (m.aliases.length > 3 ? ` (+${m.aliases.length - 3} more)` : '')
        : '';
      const addr = Array.isArray(m.addresses) && m.addresses.length ? m.addresses[0] : '';
      const wallets = Number(m.sanctionedWalletCount ?? 0);
      return `<tr>
        <td class="mono" style="white-space:nowrap;">
          <div style="font-weight:700;color:var(--text);">#${escapeHtml(m.ofacId || '—')}</div>
          <div style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(m.list || 'SDN')} · ${escapeHtml(m.entityType || 'entity')}</div>
        </td>
        <td>
          <div style="font-weight:700;color:var(--text);">${escapeHtml(m.name || '—')}</div>
          <div style="font-size:0.75rem;color:var(--text-muted);">Matched on ${escapeHtml(m.matchedOn || 'name')}: <code>${escapeHtml(m.matchedValue || m.name || '—')}</code></div>
          ${aliases ? `<div style="font-size:0.74rem;color:var(--text-secondary);margin-top:2px;">Aliases: ${escapeHtml(aliases)}</div>` : ''}
        </td>
        <td style="white-space:nowrap;">
          <span class="signal-pill ${scoreCls}">${formatInt(score)}/100 · ${escapeHtml(m.matchType || 'MATCH')}</span>
        </td>
        <td>
          <div class="chip-list">${(Array.isArray(m.programs) && m.programs.length ? m.programs : [programs])
            .map((p) => `<span class="chip">${escapeHtml(p)}</span>`)
            .join('')}</div>
        </td>
        <td style="font-size:0.78rem;color:var(--text-secondary);max-width:260px;">
          ${addr ? `<div>${escapeHtml(addr)}</div>` : ''}
          ${m.remarks ? `<div style="color:var(--text-muted);margin-top:2px;">${escapeHtml(String(m.remarks).slice(0, 110))}${String(m.remarks).length > 110 ? '…' : ''}</div>` : (!addr ? '—' : '')}
        </td>
        <td class="td-num ${wallets > 0 ? 'neg-num' : ''}">${formatInt(wallets)}</td>
      </tr>`;
    })
    .join('');
}

export function getKybCodeSnippets(state = {}) {
  const name = String(state.entityName || 'Apple Inc').trim() || 'Apple Inc';
  const country = String(state.entityCountry || 'US').trim().toUpperCase();
  const domain = String(state.entityDomain || 'apple.com').trim();
  const lei = String(state.treeLei || 'HWUPKR0MPOU8FGXBT394').trim().toUpperCase() || 'HWUPKR0MPOU8FGXBT394';
  const sanctionsName = String(state.sanctionsName || 'Lazarus Group').trim() || 'Lazarus Group';
  const wallet = String(state.walletAddress || '0x098B716B8Aaf21512996dC57EB0615e2383E2f96').trim();

  const screenParams = new URLSearchParams({ name });
  if (country) screenParams.set('country', country);
  if (domain) screenParams.set('domain', domain);

  const sanctionsParams = new URLSearchParams({ name: sanctionsName });
  const walletParams = new URLSearchParams({ address: wallet });
  const treeParams = isLeiCode(lei) ? new URLSearchParams({ lei }) : new URLSearchParams({ query: lei });

  return {
    curl: `# 1. Zero-Signup Free Live Preview (zero API key required)
curl -sS "${KYB_API_ORIGIN}/v1/preview/kyb/screen-entity?${screenParams.toString()}"
curl -sS "${KYB_API_ORIGIN}/v1/preview/kyb/ownership-tree?${treeParams.toString()}"
curl -sS "${KYB_API_ORIGIN}/v1/preview/kyb/sanctions-screen?${sanctionsParams.toString()}"
curl -sS "${KYB_API_ORIGIN}/v1/preview/kyb/wallet-sanctions?${walletParams.toString()}"

# 2. Uncapped Production KYB & Batch Screening (Polar $19/mo All-Access Key unlocks all 112 APIs, or RapidAPI #8)
curl -sS "${KYB_API_ORIGIN}/v1/kyb/screen-entity?${screenParams.toString()}" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"

curl -sS "${KYB_API_ORIGIN}/v1/kyb/batch-screen?names=Apple+Inc,Lazarus+Group,Sberbank&wallets=${encodeURIComponent(wallet)}" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"`,

    python: `# Zero-dependency Python 3.9+ (or clone Starter Bot #5: ${KYB_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${KYB_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Optional: Polar $19/mo All-Access Key (112 APIs)

def kyb_get(resource: str, params: dict):
    prefix = "/v1/kyb/" if API_KEY else "/v1/preview/kyb/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v})
    req = urllib.request.Request(f"{BASE}{prefix}{resource}?{qs}")
    if API_KEY:
        req.add_header("X-Webin-Api-Key", API_KEY)
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

screen = kyb_get("screen-entity", {"name": "${name.replace(/"/g, '\\"')}", "country": "${country}", "domain": "${domain}"})
print("KYB Verdict:", screen["verdict"], "| Risk:", screen["riskScore"],
      "| LEI:", screen["subject"]["lei"],
      "| SHA-256 Receipt:", screen["auditReceipt"]["auditReceiptHash"])

ofac = kyb_get("sanctions-screen", {"name": "${sanctionsName.replace(/"/g, '\\"')}"})
print("OFAC Verdict:", ofac["verdict"], "| Top Score:", ofac["topMatchScore"],
      "| Indexed Entries:", ofac["ofacIndexMeta"]["totalUniqueEntries"])

wallet = kyb_get("wallet-sanctions", {"address": "${wallet}"})
print("Wallet Verdict:", wallet["verdict"], "| Sanctioned:", wallet["sanctioned"],
      "| Entity:", (wallet.get("entity") or {}).get("name"))`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// 1-Click Hosted MCPize #4 (https://mcpize.com/mcp/global-kyb-lei-ofac-sanctions-mcp)
// OR Direct Streamable HTTP with Polar $19/mo All-Access Key (Official MCP Registry: io.github.webinstudio-plugins/kyb-sanctions-mcp@1.0.0)
{
  "mcpServers": {
    "webin-kyb-sanctions-mcpize": {
      "type": "streamable-http",
      "url": "https://global-kyb-lei-ofac-sanctions-mcp.mcpize.run/mcp"
    },
    "webin-kyb-sanctions-direct": {
      "type": "streamable-http",
      "url": "${KYB_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "WEBIN_API_YOUR_PRO_KEY"
      }
    }
  }
}
// Try asking Claude: "Run full KYB + GLEIF LEI ownership + OFAC sanctions screening on ${name} (${domain || 'no domain'}) and check wallet ${wallet}."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    entityName: 'Apple Inc',
    entityCountry: 'US',
    entityDomain: 'apple.com',
    treeLei: 'HWUPKR0MPOU8FGXBT394',
    sanctionsName: 'Lazarus Group',
    sanctionsMinScore: '70',
    walletAddress: '0x098B716B8Aaf21512996dC57EB0615e2383E2f96',
    lastAuditHash: '',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('kyb-status-pill');
    const sub = getEl('kyb-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('kyb-error-banner');
    const txt = getEl('kyb-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('kyb-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchKybJson(resource, params) {
    const url = buildKybEndpointUrl(resource, params, state.apiKey);
    const headers = { Accept: 'application/json' };
    if (state.apiKey) headers['X-Webin-Api-Key'] = state.apiKey;
    const resp = await fetch(url, { headers });
    let body = null;
    try {
      body = await resp.json();
    } catch {
      body = null;
    }
    if (!resp.ok) {
      const errMsg = body?.error || body?.message || `HTTP ${resp.status}`;
      const err = new Error(errMsg);
      err.status = resp.status;
      throw err;
    }
    return body;
  }

  function updateSnippetPanel() {
    const snippets = getKybCodeSnippets(state);
    const pre = getEl('kyb-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.kyb-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-kyb-preset]').forEach((btn) => {
      const preset = ENTITY_PRESETS.find((p) => p.id === btn.dataset.kybPreset);
      const active =
        preset && preset.name.toLowerCase() === state.entityName.trim().toLowerCase();
      btn.classList.toggle('is-active', Boolean(active));
    });
    document.querySelectorAll('[data-tree-lei]').forEach((btn) => {
      btn.classList.toggle(
        'is-active',
        btn.dataset.treeLei.toUpperCase() === state.treeLei.trim().toUpperCase()
      );
    });
    document.querySelectorAll('[data-sanctions-name]').forEach((btn) => {
      btn.classList.toggle(
        'is-active',
        btn.dataset.sanctionsName.toLowerCase() === state.sanctionsName.trim().toLowerCase()
      );
    });
    document.querySelectorAll('[data-wallet-address]').forEach((btn) => {
      btn.classList.toggle(
        'is-active',
        btn.dataset.walletAddress.toLowerCase() === state.walletAddress.trim().toLowerCase()
      );
    });
  }

  function renderScreenEntity(payload, isFallback = false) {
    const { data, isTruncated } = unwrapKybPayload(payload);
    const subject = data.subject || {};
    const leiVer = data.leiVerification || {};
    const leiEnt = leiVer.entity || null;
    const sanc = data.sanctionsScreening || {};
    const dom = data.domainVerification || null;
    const meta = data.ofacIndexMeta || {};
    const receipt = data.auditReceipt || {};

    const verdict = String(data.verdict || 'REVIEW').toUpperCase();
    const riskScore = Number(data.riskScore ?? 0);
    const resolvedName = subject.resolvedLegalName || subject.queryName || state.entityName;

    getEl('kyb-screen-badge').textContent = isFallback
      ? `${resolvedName} · ${verdict} (Fallback)`
      : `${resolvedName} · ${verdict} (${formatInt(riskScore)}/100)`;

    const banner = getEl('kyb-verdict-banner');
    banner.className = `verdict-banner ${verdictBannerClass(verdict)}`;
    getEl('kyb-verdict-badge').textContent = verdict;
    getEl('kyb-verdict-title').textContent = `${resolvedName}${subject.lei ? ` · LEI ${subject.lei}` : ''}`;
    getEl('kyb-verdict-sub').textContent =
      verdict === 'CLEAR'
        ? `Zero OFAC SDN hits across ${formatInt(meta.totalUniqueEntries ?? 20028)} Treasury entries · Ready for onboarding audit trail.`
        : verdict === 'BLOCK'
          ? `CRITICAL sanctions match detected (top score ${formatInt(sanc.topMatchScore ?? 100)}/100) — Onboarding blocked per US Treasury OFAC compliance.`
          : `Manual compliance review required (risk score ${formatInt(riskScore)}/100).`;

    getEl('kyb-verdict-risk').textContent = `${formatInt(riskScore)} / 100`;
    getEl('kyb-verdict-ofac-score').textContent = `${formatInt(sanc.topMatchScore ?? 0)} / 100`;

    state.lastAuditHash = receipt.auditReceiptHash || '';
    getEl('kyb-audit-hash').textContent = state.lastAuditHash || '—';
    getEl('kyb-audit-meta').textContent =
      `SHA-256 · Screened ${formatIsoDate(receipt.screenedAt)} · Treasury ${receipt.treasuryPublishDate || meta.treasuryPublishDate || '—'} · GLEIF ${formatIsoDate(receipt.gleifGoldenCopyDate || leiVer.gleifGoldenCopyDate)}`;

    // 4-cell telemetry strip
    getEl('kpi-kyb-lei').textContent = leiEnt?.lei || 'Unverified';
    getEl('kpi-kyb-lei-sub').textContent = leiEnt
      ? `${leiEnt.entityStatus || 'ACTIVE'} · ${leiEnt.registrationStatus || 'ISSUED'} · ${leiEnt.jurisdiction || '—'}`
      : `No active GLEIF LEI matched in ${subject.country || 'query'}`;

    const sancVerdict = String(sanc.verdict || verdict).toUpperCase();
    const kpiSanc = getEl('kpi-kyb-sanctions');
    kpiSanc.innerHTML = `<span class="signal-pill ${verdictPillClass(sancVerdict)}">${escapeHtml(sancVerdict)} · ${formatInt(sanc.topMatchScore ?? 0)}/100</span>`;
    getEl('kpi-kyb-sanctions-sub').textContent =
      `${formatInt(sanc.totalMatches ?? 0)} hit(s) · ${formatInt(meta.totalUniqueEntries ?? 20028)} OFAC entries`;

    // Domain DNS verification card (handle preview fallback domain gracefully if user left domain blank)
    const previewDefaultDomain =
      !state.entityDomain &&
      isTruncated &&
      dom?.domain === 'apple.com' &&
      !/apple/i.test(state.entityName);

    if (dom && !previewDefaultDomain) {
      getEl('kpi-kyb-dns').textContent = dom.resolvable
        ? `${dom.domain} · ${dom.emailReadiness || 'LIVE'}`
        : `${dom.domain} · UNRESOLVABLE`;
      getEl('kpi-kyb-dns').className = `telemetry-val ${dom.resolvable ? 'pos-num' : 'neg-num'}`;
      getEl('kpi-kyb-dns-sub').textContent =
        `A=${dom.hasA ? 'OK' : 'NO'} · MX=${dom.hasMx ? 'OK' : 'NO'} · SPF=${dom.hasSpf ? 'OK' : 'NO'} · DMARC=${dom.hasDmarc ? 'OK' : 'NO'}`;
    } else {
      getEl('kpi-kyb-dns').textContent = 'Not Requested';
      getEl('kpi-kyb-dns').className = 'telemetry-val';
      getEl('kpi-kyb-dns-sub').textContent = 'Enter a corporate domain above for live DNS/MX/SPF/DMARC';
    }

    getEl('kpi-kyb-treasury').textContent = meta.treasuryPublishDate || receipt.treasuryPublishDate || '—';
    getEl('kpi-kyb-treasury-sub').textContent =
      `${formatInt(meta.totalUniqueEntries ?? 20028)} SDN/Consol · ${formatInt(meta.totalSanctionedWallets ?? 1063)} wallets`;

    // Corporate Profile + DNS Detail KV cards
    const corpBox = getEl('kyb-corp-detail');
    if (leiEnt) {
      const bics = Array.isArray(leiEnt.bics) && leiEnt.bics.length ? leiEnt.bics.join(', ') : 'None listed';
      const gleifLink = leiEnt.gleifUrl
        ? `<a href="${escapeHtml(safeHref(leiEnt.gleifUrl))}" target="_blank" rel="noopener">Open GLEIF Record &rarr;</a>`
        : '';
      corpBox.innerHTML = `
        <div><strong>${escapeHtml(leiEnt.legalName || '—')}</strong> · LEI <code>${escapeHtml(leiEnt.lei)}</code></div>
        <div>HQ: ${escapeHtml(leiEnt.headquartersAddress?.formatted || '—')}</div>
        <div>Legal: ${escapeHtml(leiEnt.legalAddress?.formatted || '—')}</div>
        <div class="mono" style="font-size:0.77rem;margin-top:4px;">BIC: ${escapeHtml(bics)} · Reg #${escapeHtml(leiEnt.registrationNumber || '—')} · Renews ${escapeHtml(formatIsoDate(leiEnt.nextRenewalDate))} ${gleifLink}</div>`;
    } else {
      corpBox.innerHTML = `<div>No verified ISO 17442 GLEIF LEI record matched <strong>${escapeHtml(subject.queryName || state.entityName)}</strong>.</div>
        <div style="margin-top:4px;color:var(--text-muted);">Try searching by exact 20-character LEI or legal entity name in Panel 2 below.</div>`;
    }

    const dnsBox = getEl('kyb-dns-detail');
    if (dom && !previewDefaultDomain) {
      const pill = (label, ok) =>
        `<span class="signal-pill ${ok ? 'signal-buy' : 'signal-sell'}">${escapeHtml(label)}: ${ok ? 'PASS' : 'FAIL'}</span>`;
      const mxSample = Array.isArray(dom.mxRecords) && dom.mxRecords.length ? dom.mxRecords[0] : 'No MX record';
      const aSample = Array.isArray(dom.aRecords) && dom.aRecords.length ? dom.aRecords.join(', ') : 'No A record';
      dnsBox.innerHTML = `
        <div><strong>${escapeHtml(dom.domain || '—')}</strong> · Email Readiness: <code>${escapeHtml(dom.emailReadiness || 'NONE')}</code></div>
        <div class="dns-pill-row">
          ${pill('DNS A', Boolean(dom.hasA))}
          ${pill('MX', Boolean(dom.hasMx))}
          ${pill('SPF', Boolean(dom.hasSpf))}
          ${pill('DMARC', Boolean(dom.hasDmarc))}
        </div>
        <div class="mono" style="font-size:0.76rem;margin-top:6px;color:var(--text-muted);">A: ${escapeHtml(aSample)} · Primary MX: ${escapeHtml(mxSample)}</div>`;
    } else {
      dnsBox.innerHTML = `<div>No corporate domain check requested for this entity.</div>
        <div style="margin-top:4px;color:var(--text-muted);">Supply a domain (e.g. <code>apple.com</code>, <code>stripe.com</code>, <code>garantex.io</code>) to verify live Cloudflare DoH A/MX/SPF/DMARC liveness.</div>`;
    }

    // Findings table
    const findings = Array.isArray(data.findings)
      ? data.findings.filter((f) => !(previewDefaultDomain && f.code === 'DOMAIN_DNS_VERIFIED'))
      : [];
    getEl('kyb-findings-body').innerHTML = renderScreenFindingsRows(findings);

    const truncEl = getEl('kyb-screen-truncation');
    const truncText = getEl('kyb-screen-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Free preview caps findings &amp; nested OFAC matches — Unlock <strong>uncapped KYB onboarding verdicts, 50% Rule parent sanctions screening, wallet screening &amp; 25-item batch throughput</strong>.`;
    }

    getEl('raw-kyb-screen-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderOwnershipTree(payload, isFallback = false) {
    const { data, isTruncated } = unwrapKybPayload(payload);
    const subj = data.subject || {};
    const directP = data.directParent || null;
    const ultP = data.ultimateParent || null;
    const exc = data.reportingExceptions || {};
    const subs = Array.isArray(data.directSubsidiaries) ? data.directSubsidiaries : [];

    const roleLabel = String(data.corporateRole || 'ENTITY').replace(/_/g, ' ');
    getEl('kyb-tree-badge').textContent = isFallback
      ? `${subj.legalName || data.lei} · Offline Snapshot`
      : `${subj.legalName || data.lei || state.treeLei} · ${roleLabel}`;

    getEl('kpi-tree-role').textContent = roleLabel;
    getEl('kpi-tree-role-sub').textContent = `GLEIF Golden Copy ${formatIsoDate(data.gleifGoldenCopyDate)}`;

    getEl('kpi-tree-lei').textContent = data.lei || subj.lei || '—';
    getEl('kpi-tree-lei-sub').textContent =
      `${subj.entityStatus || '—'} · ${subj.registrationStatus || '—'} · ${subj.jurisdiction || '—'}`;

    getEl('kpi-tree-parent').textContent = ultP?.legalName || directP?.legalName || 'Ultimate Parent / None';
    getEl('kpi-tree-parent-sub').textContent = ultP?.lei
      ? `Ultimate LEI ${ultP.lei}`
      : exc.ultimateParent
        ? `GLEIF Exception: ${exc.ultimateParent}`
        : 'Top-level parent reporting entity';

    const totalSubs = data.fullSubsidiariesAvailable ?? data.totalDirectSubsidiaries ?? subs.length;
    getEl('kpi-tree-subs').textContent = `${formatInt(subs.length)} / ${formatInt(totalSubs)}`;
    getEl('kpi-tree-subs-sub').textContent =
      totalSubs > subs.length ? `Preview shows top ${subs.length} of ${totalSubs} subsidiaries` : 'Direct Level 2 subsidiaries';

    // Hierarchy cards
    const renderNodeCard = (node, emptyTitle, excReason) => {
      if (!node) {
        return `<div style="font-weight:700;color:var(--text-secondary);">${escapeHtml(emptyTitle)}</div>
          <div class="mono" style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(excReason ? `GLEIF Exception: ${excReason}` : 'None reported')}</div>`;
      }
      return `<div style="font-weight:700;color:var(--text);">${escapeHtml(node.legalName || '—')}</div>
        <div><button type="button" class="tree-lei-btn" data-inspect-lei="${escapeHtml(node.lei || '')}">${escapeHtml(node.lei || '—')}</button></div>
        <div class="mono" style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(node.jurisdiction || '—')} · ${escapeHtml(node.entityStatus || 'ACTIVE')}</div>`;
    };

    getEl('tree-node-subject').innerHTML = `
      <div style="font-weight:700;color:var(--text);">${escapeHtml(subj.legalName || '—')}</div>
      <div class="mono" style="font-size:0.8rem;color:var(--emerald-bright);">${escapeHtml(subj.lei || data.lei || '—')}</div>
      <div class="mono" style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(subj.jurisdiction || '—')} · ${escapeHtml(subj.entityStatus || 'ACTIVE')} · Renews ${escapeHtml(formatIsoDate(subj.nextRenewalDate))}</div>`;

    getEl('tree-node-direct-parent').innerHTML = renderNodeCard(
      directP,
      'No Direct Parent Reported',
      exc.directParent
    );
    getEl('tree-node-ultimate-parent').innerHTML = renderNodeCard(
      ultP,
      'Top Ultimate Parent / No Parent',
      exc.ultimateParent
    );

    getEl('kyb-tree-body').innerHTML = renderSubsidiariesRows(subs);

    const truncEl = getEl('kyb-tree-truncation');
    const truncText = getEl('kyb-tree-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing top <strong>${subs.length} of ${formatInt(totalSubs)} direct subsidiaries</strong> — Unlock up to <strong>20 Level 2 subsidiaries per call</strong>, full GLEIF search &amp; 50% Rule parent sanctions screening.`;
    }

    getEl('raw-kyb-tree-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderSanctions(payload, isFallback = false) {
    const { data, isTruncated } = unwrapKybPayload(payload);
    const matches = Array.isArray(data.matches) ? data.matches : [];
    const meta = data.ofacIndexMeta || {};
    const verdict = String(data.verdict || 'CLEAR').toUpperCase();

    getEl('kyb-sanctions-badge').textContent = isFallback
      ? `${data.query || state.sanctionsName} · ${verdict} (Fallback)`
      : `${data.query || state.sanctionsName} · ${verdict} (${formatInt(data.topMatchScore ?? 0)}/100)`;

    const kpiVer = getEl('kpi-ofac-verdict');
    kpiVer.innerHTML = `<span class="signal-pill ${verdictPillClass(verdict)}">${escapeHtml(verdict)}</span>`;
    getEl('kpi-ofac-verdict-sub').textContent =
      `Scanned ${formatInt(data.candidatesScanned ?? 0)} shard candidates`;

    const topScore = Number(data.topMatchScore ?? 0);
    const kpiScore = getEl('kpi-ofac-score');
    kpiScore.textContent = `${formatInt(topScore)} / 100`;
    kpiScore.className = `telemetry-val ${topScore >= 85 ? 'neg-num' : topScore >= 70 ? '' : 'pos-num'}`;
    getEl('kpi-ofac-score-sub').textContent =
      matches[0]?.matchType ? `Top match type: ${matches[0].matchType}` : 'Exact / token / fuzzy score';

    const fullAvail = data.fullMatchesAvailable ?? data.totalMatches ?? matches.length;
    getEl('kpi-ofac-matches').textContent = formatInt(fullAvail);
    getEl('kpi-ofac-matches-sub').textContent =
      `Showing ${formatInt(matches.length)} match(es) · minScore=${state.sanctionsMinScore}`;

    getEl('kpi-ofac-indexed').textContent = formatInt(meta.totalUniqueEntries ?? 20028);
    getEl('kpi-ofac-indexed-sub').textContent =
      `Treasury ${meta.treasuryPublishDate || '2026-12-09'} · ${formatInt(meta.totalAliasesIndexed ?? 21342)} aliases`;

    getEl('kyb-sanctions-body').innerHTML = renderSanctionsRows(matches);

    const truncEl = getEl('kyb-sanctions-truncation');
    const truncText = getEl('kyb-sanctions-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing top <strong>${matches.length} of ${formatInt(fullAvail)} OFAC matches</strong> across <strong>${formatInt(meta.totalUniqueEntries ?? 20028)} daily-synced Treasury SDN &amp; Consolidated entries</strong> — Unlock up to 50 matches &amp; 25-entity batch screening.`;
    }

    getEl('raw-kyb-sanctions-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderWalletSanctions(payload, isFallback = false) {
    const { data, isTruncated } = unwrapKybPayload(payload);
    const entity = data.entity || null;
    const idx = data.ofacWalletIndex || {};
    const byCurrency = idx.byCurrency || {};
    const verdict = String(data.verdict || (data.sanctioned ? 'BLOCK' : 'CLEAR')).toUpperCase();
    const sanctioned = Boolean(data.sanctioned);

    const addrDisplay = data.canonicalAddress || data.address || state.walletAddress;
    getEl('kyb-wallet-badge').textContent = isFallback
      ? `${verdict} · Offline Snapshot`
      : `${verdict} · ${data.currencyTag || data.chainHint || 'Wallet'}`;

    const banner = getEl('kyb-wallet-banner');
    banner.className = `verdict-banner ${verdictBannerClass(verdict)}`;
    getEl('kyb-wallet-verdict-badge').textContent = verdict;
    getEl('kyb-wallet-title').textContent = sanctioned && entity
      ? `SANCTIONED WALLET — ${entity.name} (OFAC #${entity.ofacId || '—'})`
      : `CLEAR — Not Listed in US Treasury OFAC SDN Digital Currency Index`;
    getEl('kyb-wallet-sub').textContent = sanctioned && entity
      ? `Address ${addrDisplay} · Programs: ${(entity.programs || []).join(', ') || 'SDN'} · List: ${entity.list || 'SDN'} (${data.currencyTag || data.chainHint || 'Crypto'})`
      : `Address ${addrDisplay} (${data.chainHint || 'Digital Currency'}) was not matched across ${formatInt(idx.totalSanctionedWalletsIndexed ?? 1063)} OFAC SDN addresses.`;

    getEl('kyb-wallet-risk').textContent = `${formatInt(data.riskScore ?? (sanctioned ? 100 : 0))} / 100`;
    getEl('kyb-wallet-chain').textContent = data.currencyTag || data.chainHint || '—';

    getEl('kpi-wallet-status').textContent = sanctioned ? 'SANCTIONED' : 'CLEAN';
    getEl('kpi-wallet-status').className = `telemetry-val ${sanctioned ? 'neg-num' : 'pos-num'}`;
    getEl('kpi-wallet-status-sub').textContent = data.chainHint || 'Case-insensitive OFAC lookup';

    getEl('kpi-wallet-entity').textContent = entity?.name || 'None (Clean)';
    getEl('kpi-wallet-entity-sub').textContent = entity
      ? `OFAC ID #${entity.ofacId || '—'} · ${(entity.programs || []).join(', ') || 'SDN'}`
      : 'No owning SDN entity';

    getEl('kpi-wallet-indexed').textContent = formatInt(idx.totalSanctionedWalletsIndexed ?? 1063);
    getEl('kpi-wallet-indexed-sub').textContent =
      `XBT ${formatInt(byCurrency.XBT)} · TRX ${formatInt(byCurrency.TRX)} · ETH ${formatInt(byCurrency.ETH)} · USDT ${formatInt(byCurrency.USDT)}`;

    getEl('kpi-wallet-date').textContent = idx.treasuryPublishDate || '2026-12-09';
    getEl('kpi-wallet-date-sub').textContent = `Daily auto-refreshed OFAC SDN XML`;

    const currEl = getEl('kyb-wallet-currencies');
    const entries = Object.entries(byCurrency);
    if (currEl) {
      currEl.innerHTML = entries.length
        ? entries
            .slice(0, 12)
            .map(([ccy, cnt]) => `<span class="chip">${escapeHtml(ccy)}: ${formatInt(cnt)}</span>`)
            .join('')
        : '<span class="chip">1,063 OFAC Wallets Indexed</span>';
    }

    const truncEl = getEl('kyb-wallet-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;

    getEl('raw-kyb-wallet-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadScreenEntity(name, country, domain) {
    state.entityName = String(name || 'Apple Inc').trim() || 'Apple Inc';
    state.entityCountry = String(country ?? '').trim().toUpperCase();
    state.entityDomain = String(domain ?? '').trim();

    const inpName = getEl('input-kyb-name');
    const inpCountry = getEl('input-kyb-country');
    const inpDomain = getEl('input-kyb-domain');
    if (inpName) inpName.value = state.entityName;
    if (inpCountry) inpCountry.value = state.entityCountry;
    if (inpDomain) inpDomain.value = state.entityDomain;

    syncActiveChips();
    updateSnippetPanel();

    const btn = getEl('btn-kyb-screen');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Screening...';
    }
    try {
      const params = { name: state.entityName };
      if (state.entityCountry) params.country = state.entityCountry;
      if (state.entityDomain) params.domain = state.entityDomain;
      const json = await fetchKybJson('screen-entity', params);
      renderScreenEntity(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`KYB screen-entity failed for "${state.entityName}": ${err.message}`);
      return false;
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Run KYB Screen';
      }
    }
  }

  async function loadOwnershipTree(rawQuery) {
    const cleaned = String(rawQuery || 'HWUPKR0MPOU8FGXBT394').trim() || 'HWUPKR0MPOU8FGXBT394';
    const inp = getEl('input-tree-query');
    if (inp) inp.value = cleaned;

    const btn = getEl('btn-tree-load');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Resolving...';
    }
    try {
      let resolvedLei = cleaned.toUpperCase();
      if (!isLeiCode(cleaned)) {
        // Resolve company name via GLEIF LEI lookup first so preview mode never falls back to default Apple LEI
        const lookupJson = await fetchKybJson('lei-lookup', { query: cleaned });
        const { data: lookupData } = unwrapKybPayload(lookupJson);
        const firstEnt = Array.isArray(lookupData.entities) ? lookupData.entities[0] : null;
        if (!firstEnt?.lei) {
          throw new Error(`No GLEIF LEI found matching "${cleaned}". Try an exact 20-char LEI or legal name.`);
        }
        resolvedLei = firstEnt.lei;
      }
      state.treeLei = resolvedLei;
      if (inp) inp.value = resolvedLei;
      syncActiveChips();
      updateSnippetPanel();
      const json = await fetchKybJson('ownership-tree', { lei: resolvedLei });
      renderOwnershipTree(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`GLEIF ownership-tree lookup failed for "${cleaned}": ${err.message}`);
      return false;
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Resolve Ownership Tree';
      }
    }
  }

  async function loadSanctions(name, minScore) {
    state.sanctionsName = String(name || 'Lazarus Group').trim() || 'Lazarus Group';
    if (minScore !== undefined) state.sanctionsMinScore = String(minScore || '70');

    const inp = getEl('input-sanctions-name');
    const sel = getEl('select-sanctions-minscore');
    if (inp) inp.value = state.sanctionsName;
    if (sel) sel.value = state.sanctionsMinScore;

    syncActiveChips();
    updateSnippetPanel();

    const btn = getEl('btn-sanctions-search');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Screening...';
    }
    try {
      const json = await fetchKybJson('sanctions-screen', {
        name: state.sanctionsName,
        minScore: state.sanctionsMinScore,
      });
      renderSanctions(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`OFAC sanctions screening failed for "${state.sanctionsName}": ${err.message}`);
      return false;
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Screen OFAC SDN';
      }
    }
  }

  async function loadWallet(address) {
    state.walletAddress =
      String(address || '0x098B716B8Aaf21512996dC57EB0615e2383E2f96').trim() ||
      '0x098B716B8Aaf21512996dC57EB0615e2383E2f96';
    const inp = getEl('input-wallet-address');
    if (inp) inp.value = state.walletAddress;

    syncActiveChips();
    updateSnippetPanel();

    const btn = getEl('btn-wallet-check');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Checking...';
    }
    try {
      const json = await fetchKybJson('wallet-sanctions', { address: state.walletAddress });
      renderWalletSanctions(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`OFAC wallet lookup failed: ${err.message}`);
      return false;
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Screen Wallet';
      }
    }
  }

  async function refreshAllFeeds() {
    setStatus(
      'loading',
      state.apiKey ? 'Querying Pro /v1/kyb/*' : 'Connecting Live Edge...',
      'Fetching GLEIF LEI, Level 2 ownership tree, 20,028 OFAC SDN entries & 1,063 wallets...'
    );
    const t0 = performance.now();
    const results = await Promise.allSettled([
      fetchKybJson('screen-entity', {
        name: state.entityName,
        ...(state.entityCountry ? { country: state.entityCountry } : {}),
        ...(state.entityDomain ? { domain: state.entityDomain } : {}),
      }),
      fetchKybJson('ownership-tree', { lei: state.treeLei }),
      fetchKybJson('sanctions-screen', {
        name: state.sanctionsName,
        minScore: state.sanctionsMinScore,
      }),
      fetchKybJson('wallet-sanctions', { address: state.walletAddress }),
    ]);
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];

    if (results[0].status === 'fulfilled') {
      renderScreenEntity(results[0].value, false);
      okCount += 1;
    } else {
      renderScreenEntity(FALLBACK_KYB_SCREEN, true);
      errors.push(`screen-entity: ${results[0].reason?.message || 'error'}`);
    }

    if (results[1].status === 'fulfilled') {
      renderOwnershipTree(results[1].value, false);
      okCount += 1;
    } else {
      renderOwnershipTree(FALLBACK_KYB_TREE, true);
      errors.push(`ownership-tree: ${results[1].reason?.message || 'error'}`);
    }

    if (results[2].status === 'fulfilled') {
      renderSanctions(results[2].value, false);
      okCount += 1;
    } else {
      renderSanctions(FALLBACK_KYB_SANCTIONS, true);
      errors.push(`sanctions-screen: ${results[2].reason?.message || 'error'}`);
    }

    if (results[3].status === 'fulfilled') {
      renderWalletSanctions(results[3].value, false);
      okCount += 1;
    } else {
      renderWalletSanctions(FALLBACK_KYB_WALLET, true);
      errors.push(`wallet-sanctions: ${results[3].reason?.message || 'error'}`);
    }

    if (okCount === 4) {
      clearError();
      setStatus(
        'live',
        state.apiKey ? 'Pro Key Active (Uncapped)' : 'Live Edge Connected',
        `${okCount}/4 KYB & OFAC feeds verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/kyb/*' : 'Zero-signup /v1/preview/kyb/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live feed (${okCount}/4 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/4)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach live KYB edge worker (${errors[0] || 'network error'}). Showing verified offline snapshots.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying verified snapshots');
    }
  }

  function wireEvents() {
    getEl('btn-kyb-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-kyb-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: All-in-one KYB Screen
    const triggerScreen = () =>
      loadScreenEntity(
        getEl('input-kyb-name')?.value,
        getEl('input-kyb-country')?.value,
        getEl('input-kyb-domain')?.value
      );
    getEl('btn-kyb-screen')?.addEventListener('click', triggerScreen);
    ['input-kyb-name', 'input-kyb-country', 'input-kyb-domain'].forEach((id) => {
      getEl(id)?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') triggerScreen();
      });
    });
    document.querySelectorAll('[data-kyb-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = ENTITY_PRESETS.find((p) => p.id === btn.dataset.kybPreset);
        if (preset) loadScreenEntity(preset.name, preset.country, preset.domain);
      });
    });

    getEl('btn-copy-audit-hash')?.addEventListener('click', async () => {
      if (!state.lastAuditHash) return;
      const btn = getEl('btn-copy-audit-hash');
      try {
        await navigator.clipboard.writeText(state.lastAuditHash);
        if (btn) {
          btn.textContent = 'Copied SHA-256!';
          setTimeout(() => {
            btn.textContent = 'Copy SHA-256';
          }, 1600);
        }
      } catch {
        if (btn) btn.textContent = 'Copy failed';
      }
    });

    // Panel 2: GLEIF LEI & Ownership Tree
    const triggerTree = () => loadOwnershipTree(getEl('input-tree-query')?.value);
    getEl('btn-tree-load')?.addEventListener('click', triggerTree);
    getEl('input-tree-query')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerTree();
    });
    document.querySelectorAll('[data-tree-lei]').forEach((btn) => {
      btn.addEventListener('click', () => loadOwnershipTree(btn.dataset.treeLei));
    });
    // Delegate click on any LEI drill-down button inside Panel 2
    document.addEventListener('click', (e) => {
      const target = e.target?.closest?.('[data-inspect-lei]');
      if (target && target.dataset.inspectLei) {
        loadOwnershipTree(target.dataset.inspectLei);
      }
    });

    // Panel 3: OFAC Sanctions Screening
    const triggerSanctions = () =>
      loadSanctions(getEl('input-sanctions-name')?.value, getEl('select-sanctions-minscore')?.value);
    getEl('btn-sanctions-search')?.addEventListener('click', triggerSanctions);
    getEl('input-sanctions-name')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerSanctions();
    });
    getEl('select-sanctions-minscore')?.addEventListener('change', triggerSanctions);
    document.querySelectorAll('[data-sanctions-name]').forEach((btn) => {
      btn.addEventListener('click', () =>
        loadSanctions(btn.dataset.sanctionsName, getEl('select-sanctions-minscore')?.value)
      );
    });

    // Panel 4: OFAC Wallet Sanctions
    const triggerWallet = () => loadWallet(getEl('input-wallet-address')?.value);
    getEl('btn-wallet-check')?.addEventListener('click', triggerWallet);
    getEl('input-wallet-address')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerWallet();
    });
    document.querySelectorAll('[data-wallet-address]').forEach((btn) => {
      btn.addEventListener('click', () => loadWallet(btn.dataset.walletAddress));
    });

    // Panel 5: Code snippet tabs & copy
    document.querySelectorAll('.kyb-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-kyb-code')?.addEventListener('click', async () => {
      const pre = getEl('kyb-code-pre');
      const btn = getEl('btn-copy-kyb-code');
      if (!pre) return;
      try {
        await navigator.clipboard.writeText(pre.textContent || '');
        if (btn) {
          btn.textContent = 'Copied!';
          setTimeout(() => {
            btn.textContent = 'Copy Snippet';
          }, 1600);
        }
      } catch {
        if (btn) btn.textContent = 'Copy failed';
      }
    });

    // Optional in-memory-only X-Webin-Api-Key drawer
    getEl('btn-apply-kyb-key')?.addEventListener('click', () => {
      const val = String(getEl('input-kyb-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('kyb-key-mode-badge');
      if (badge) {
        badge.textContent = val
          ? 'Pro Key Active (Uncapped /v1/kyb/*)'
          : 'Free Preview Mode (Top 3 Rows)';
        badge.className = val ? 'badge badge-mor' : 'badge badge-x402';
      }
      refreshAllFeeds();
    });

    getEl('btn-clear-kyb-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-kyb-api-key');
      if (inp) inp.value = '';
      const badge = getEl('kyb-key-mode-badge');
      if (badge) {
        badge.textContent = 'Free Preview Mode (Top 3 Rows)';
        badge.className = 'badge badge-x402';
      }
      refreshAllFeeds();
    });
  }

  wireEvents();
  syncActiveChips();
  updateSnippetPanel();
  refreshAllFeeds();
}
