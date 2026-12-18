// Webin Studio — Live US Federal Contracts, Defense Awards, GovCon Recompete Radar & Federal Register Playground
// Connects directly to api.webinstudio.co.kr
// (zero-signup /v1/preview/govcon/* or uncapped /v1/govcon/* when visitor enters X-Webin-Api-Key in memory).

export const GOVCON_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const GOVCON_MCP_ORIGIN = 'https://webinstudio-govcon-intel-api.thenthenthen.workers.dev';

export const GOVCON_CTAS = {
  rapidApiUrl:
    'https://rapidapi.com/webinstudio-plugins-webinstudio-plugins-default/api/us-federal-contracts-defense-awards-govcon-api',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/mcp/us-federal-contracts-govcon-mcp',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/govcon-recompete-radar',
};

export const CONTRACTOR_PRESETS = [
  'Palantir',
  'SpaceX',
  'Lockheed Martin',
  'Booz Allen',
];

export const NAICS_PRESETS = [
  { code: '541511', label: 'Custom Software & AI' },
  { code: '541715', label: 'Defense & Biotech R&D' },
  { code: '336411', label: 'Aircraft Manufacturing' },
];

export const AGENCY_PRESETS = ['Defense', 'HHS', 'NASA', ''];

export const REGULATION_PRESETS = [
  'artificial intelligence',
  'defense acquisition',
  'semiconductor',
  'cybersecurity',
];

export const FALLBACK_GOVCON_EXPIRING = {
  preview: true,
  endpoint: '/v1/govcon/expiring-contracts',
  data: {
    ok: true,
    source: 'USASpending.gov API v2 (GovCon Recompete Radar — Offline Snapshot)',
    window: { startDate: '2026-12-14', endDate: '2027-06-14', monthsAhead: 6 },
    filters: {
      naicsCodes: ['541511'],
      agency: 'Department of Defense',
      minAmount: 1000000,
      monthsAhead: 6,
      limit: 3,
    },
    scannedActiveAwardsCount: 200,
    totalMatchingExpiringFound: 30,
    expiringCount: 3,
    totalExpiringValueUsd: 214237426.27,
    urgencySummary: { imminent30d: 3, nearTerm90d: 0, pipeline180d: 0, extendedPipeline: 0 },
    contracts: [
      {
        awardId: 'FA873022F0004',
        recipientName: 'RAFT LLC',
        recipientUei: 'M9ALV9LKVDC3',
        awardingAgency: 'Department of Defense',
        awardingSubAgency: 'Department of the Air Force',
        obligatedUsd: 35266580.63,
        sizeTier: 'LARGE_10M',
        startDate: '2022-06-15',
        endDate: '2026-12-14',
        daysRemaining: 0,
        isActive: true,
        naicsCode: '541511',
        naicsDescription: 'CUSTOM COMPUTER PROGRAMMING SERVICES',
        pscCode: 'DA01',
        contractAwardType: 'DELIVERY ORDER',
        placeOfPerformanceState: 'VA',
        description: 'ENTERPRISE DEVELOPER/DESIGNER OPERATIONAL REQUIREMENT (ENDOR)',
        usaspendingUrl: 'https://www.usaspending.gov/award/CONT_AWD_FA873022F0004_9700_FA830721G0020_9700',
        daysUntilExpiration: 0,
        recompeteUrgency: 'IMMINENT_30D',
      },
      {
        awardId: 'FA873022F0001',
        recipientName: 'OMNI FED LLC',
        recipientUei: 'H5CNKFXTJ973',
        awardingAgency: 'Department of Defense',
        awardingSubAgency: 'Department of the Air Force',
        obligatedUsd: 33937754.44,
        sizeTier: 'LARGE_10M',
        startDate: '2022-01-21',
        endDate: '2026-12-14',
        daysRemaining: 0,
        isActive: true,
        naicsCode: '541511',
        naicsDescription: 'CUSTOM COMPUTER PROGRAMMING SERVICES',
        pscCode: 'DA01',
        contractAwardType: 'DELIVERY ORDER',
        placeOfPerformanceState: 'VA',
        description: 'ENTERPRISE DEVELOPER/DESIGNER OPERATIONAL REQUIREMENT (ENDOR)',
        usaspendingUrl: 'https://www.usaspending.gov/award/CONT_AWD_FA873022F0001_9700_FA830721G0018_9700',
        daysUntilExpiration: 0,
        recompeteUrgency: 'IMMINENT_30D',
      },
      {
        awardId: 'W519TC26F0012',
        recipientName: 'PALANTIR USG INC',
        recipientUei: 'HNN4F9JZWDY8',
        awardingAgency: 'Department of Defense',
        awardingSubAgency: 'Department of the Army',
        obligatedUsd: 145033091.2,
        sizeTier: 'MEGA_100M',
        startDate: '2025-12-11',
        endDate: '2026-12-15',
        daysRemaining: 1,
        isActive: true,
        naicsCode: '541511',
        naicsDescription: 'CUSTOM COMPUTER PROGRAMMING SERVICES',
        pscCode: '7F20',
        contractAwardType: 'DELIVERY ORDER',
        placeOfPerformanceState: 'CA',
        description: 'ARMY VANTAGE DATA ANALYTICS PLATFORM.',
        usaspendingUrl: 'https://www.usaspending.gov/award/CONT_AWD_W519TC26F0012_9700_W519TC25D0039_9700',
        daysUntilExpiration: 1,
        recompeteUrgency: 'IMMINENT_30D',
      },
    ],
    previewTruncated: true,
    fullExpiringAvailable: 30,
  },
};

export const FALLBACK_GOVCON_CONTRACTOR = {
  preview: true,
  endpoint: '/v1/govcon/contractor-profile',
  data: {
    ok: true,
    source: 'USASpending.gov API v2 (Offline Snapshot)',
    query: 'Palantir',
    resolvedSearchTerm: 'Palantir',
    window: { startDate: '2025-12-14', endDate: '2026-12-14', daysBack: 365 },
    totalRecentObligationsUsd: 1972844947.76,
    contractAwardCount: 107,
    matchedEntitiesCount: 5,
    topAwardingAgencies: [
      { agencyName: 'Department of Defense', agencyCode: 'DOD', obligatedUsd: 1335925088.83, sharePct: 67.72 },
      { agencyName: 'Department of Homeland Security', agencyCode: 'DHS', obligatedUsd: 214430619.44, sharePct: 10.87 },
      { agencyName: 'Department of Agriculture', agencyCode: 'USDA', obligatedUsd: 134968532.9, sharePct: 6.84 },
    ],
    primaryNaicsCodes: [
      { naicsCode: '541511', naicsDescription: 'Custom Computer Programming Services', obligatedUsd: 1191415369.5, sharePct: 59.21 },
      { naicsCode: '513210', naicsDescription: 'Software Publishers', obligatedUsd: 671410637.24, sharePct: 33.37 },
      { naicsCode: '511210', naicsDescription: 'Software Publishers', obligatedUsd: 115380338.63, sharePct: 5.73 },
    ],
    largestContractsCount: 3,
    largestContracts: [
      {
        awardId: 'W9128Z26FA001',
        recipientName: 'PALANTIR USG INC',
        recipientUei: 'HNN4F9JZWDY8',
        awardingAgency: 'Department of Defense',
        awardingSubAgency: 'Department of the Army',
        obligatedUsd: 742957252.86,
        sizeTier: 'MEGA_100M',
        startDate: '2025-10-15',
        endDate: '2029-05-31',
        daysRemaining: 899,
        isActive: true,
        naicsCode: '541511',
        description: 'CDAO MSS TASK ORDER OFF OF CONTRACT W519TC25D0039',
        usaspendingUrl: 'https://www.usaspending.gov/award/CONT_AWD_W9128Z26FA001_9700_W519TC25D0039_9700',
      },
      {
        awardId: '70CTD022FR0000170',
        recipientName: 'PALANTIR TECHNOLOGIES INC.',
        recipientUei: 'FSY4LVSBGWB7',
        awardingAgency: 'Department of Homeland Security',
        awardingSubAgency: 'U.S. Immigration and Customs Enforcement',
        obligatedUsd: 170765322.37,
        sizeTier: 'MEGA_100M',
        startDate: '2022-09-26',
        endDate: '2027-09-25',
        daysRemaining: 285,
        isActive: true,
        naicsCode: '511210',
        description: 'INVESTIGATIVE CASE MANAGEMENT (ICM) OPERATIONS AND MAINTENANCE (O&M)',
        usaspendingUrl: 'https://www.usaspending.gov/award/CONT_AWD_70CTD022FR0000170_7012_GS35F0086U_4730',
      },
      {
        awardId: 'W519TC26F0012',
        recipientName: 'PALANTIR USG INC',
        recipientUei: 'HNN4F9JZWDY8',
        awardingAgency: 'Department of Defense',
        awardingSubAgency: 'Department of the Army',
        obligatedUsd: 145033091.2,
        sizeTier: 'MEGA_100M',
        startDate: '2025-12-11',
        endDate: '2026-12-15',
        daysRemaining: 1,
        isActive: true,
        naicsCode: '541511',
        description: 'ARMY VANTAGE DATA ANALYTICS PLATFORM.',
        usaspendingUrl: 'https://www.usaspending.gov/award/CONT_AWD_W519TC26F0012_9700_W519TC25D0039_9700',
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_GOVCON_TOP = {
  preview: true,
  endpoint: '/v1/govcon/top-contractors',
  data: {
    ok: true,
    source: 'USASpending.gov API v2 (Offline Snapshot)',
    window: { startDate: '2025-12-14', endDate: '2026-12-14', daysBack: 365 },
    filters: { agency: 'Department of Defense', naicsCodes: ['541511'], limit: 3 },
    totalCategoryObligatedUsd: 4608842845.3,
    topContractorsObligatedUsd: 1794719398.39,
    topContractorsSharePct: 38.94,
    contractorsCount: 3,
    hasMore: true,
    contractors: [
      {
        rank: 1,
        recipientName: 'PALANTIR USG INC',
        recipientUei: 'HNN4F9JZWDY8',
        dunsCode: '825284321',
        obligatedUsd: 1163898646.85,
        marketSharePct: 25.25,
        sizeTier: 'MEGA_100M',
      },
      {
        rank: 2,
        recipientName: 'GENERAL DYNAMICS INFORMATION TECHNOLOGY, INC.',
        recipientUei: 'SMNWM6HN79X5',
        dunsCode: '067641597',
        obligatedUsd: 369404275.47,
        marketSharePct: 8.02,
        sizeTier: 'MEGA_100M',
      },
      {
        rank: 3,
        recipientName: 'LOCKHEED MARTIN CORPORATION',
        recipientUei: 'XYUMJHQ1LJV5',
        dunsCode: '002995582',
        obligatedUsd: 261416476.07,
        marketSharePct: 5.67,
        sizeTier: 'MEGA_100M',
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_GOVCON_AGENCIES = {
  preview: true,
  endpoint: '/v1/govcon/agency-spending',
  data: {
    ok: true,
    source: 'USASpending.gov API v2 (Offline Snapshot)',
    filters: { query: 'Defense', limit: 3 },
    activeFiscalYear: '2026',
    activeFiscalQuarter: '4',
    totalAgenciesInRegistry: 111,
    matchingAgenciesCount: 2,
    agenciesCount: 2,
    totalFederalBudgetAuthorityUsd: 14142952299307.62,
    returnedSummary: {
      budgetAuthorityUsd: 2243492702899.27,
      obligatedUsd: 1721782981580.75,
      outlayUsd: 1486219326899.26,
    },
    agencies: [
      {
        toptierCode: '097',
        abbreviation: 'DOD',
        agencyName: 'Department of Defense',
        budgetAuthorityUsd: 2243442090821.89,
        obligatedUsd: 1721742306829.84,
        outlayUsd: 1486179044490.89,
        obligationRatePct: 76.75,
        outlayRatePct: 66.25,
        budgetSharePct: 15.86,
        usaspendingProfileUrl: 'https://www.usaspending.gov/agency/department-of-defense',
      },
      {
        toptierCode: '347',
        abbreviation: 'DNFSB',
        agencyName: 'Defense Nuclear Facilities Safety Board',
        budgetAuthorityUsd: 50612077.38,
        obligatedUsd: 40674750.91,
        outlayUsd: 40282408.37,
        obligationRatePct: 80.37,
        outlayRatePct: 79.59,
        budgetSharePct: 0,
        usaspendingProfileUrl: 'https://www.usaspending.gov/agency/defense-nuclear-facilities-safety-board',
      },
    ],
    previewTruncated: true,
    fullAgenciesAvailable: 2,
  },
};

export const FALLBACK_GOVCON_REGS = {
  preview: true,
  endpoint: '/v1/govcon/federal-regulations',
  data: {
    ok: true,
    source: 'US Federal Register API v1 (Offline Snapshot)',
    filters: { query: 'artificial intelligence', types: ['RULE', 'PRORULE', 'PRESDOCU'], agency: null, limit: 3 },
    totalMatches: 677,
    documentsCount: 3,
    openForCommentCount: 1,
    documents: [
      {
        documentNumber: '2026-25395',
        title: 'Off-Channel Communications Safe Harbor for Investment Advisers and Broker-Dealers',
        type: 'Proposed Rule',
        publicationDate: '2026-12-14',
        commentsCloseOn: '2027-02-12',
        commentDaysRemaining: 60,
        commentStatus: 'OPEN',
        citation: '91 FR 82466',
        agencies: [{ name: 'Securities and Exchange Commission', slug: 'securities-and-exchange-commission' }],
        abstract: 'The Securities and Exchange Commission proposes amendments to recordkeeping rules under the Investment Advisers Act of 1940.',
        htmlUrl: 'https://www.federalregister.gov/documents/2026/12/14/2026-25395/off-channel-communications-safe-harbor-for-investment-advisers-broker-dealers-security-based-swap',
        pdfUrl: 'https://www.govinfo.gov/content/pkg/FR-2026-12-14/pdf/2026-25395.pdf',
      },
      {
        documentNumber: '2026-25225',
        title: 'Improving Wage Protections for the Temporary and Permanent Employment of Certain Foreign Nationals',
        type: 'Rule',
        publicationDate: '2026-12-11',
        commentsCloseOn: null,
        commentDaysRemaining: null,
        commentStatus: 'NOT_APPLICABLE',
        citation: '91 FR 82032',
        agencies: [{ name: 'Labor Department', slug: 'labor-department' }],
        abstract: 'The Department of Labor is issuing this final rule to adopt amendments revising ETA regulations.',
        htmlUrl: 'https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals',
        pdfUrl: 'https://www.govinfo.gov/content/pkg/FR-2026-12-11/pdf/2026-25225.pdf',
      },
    ],
    previewTruncated: true,
    fullMatchesAvailable: 677,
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

export function unwrapGovConPayload(payload) {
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

export function formatUsdCompact(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  const sign = n < 0 ? '-' : '';
  const a = Math.abs(n);
  if (a >= 1e12) return `${sign}$${(a / 1e12).toFixed(2)}T`;
  if (a >= 1e9) return `${sign}$${(a / 1e9).toFixed(2)}B`;
  if (a >= 1e6) return `${sign}$${(a / 1e6).toFixed(2)}M`;
  if (a >= 1e3) return `${sign}$${(a / 1e3).toFixed(1)}K`;
  return `${sign}$${Math.round(a).toLocaleString('en-US')}`;
}

export function formatPct(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(2)}%`;
}

export function urgencyPillClass(urgency) {
  const u = String(urgency || '').toUpperCase();
  if (u === 'IMMINENT_30D') return 'urgency-IMMINENT_30D';
  if (u === 'NEAR_TERM_90D') return 'urgency-NEAR_TERM_90D';
  return 'urgency-MID_TERM';
}

export function sizeTierPillClass(tier) {
  const t = String(tier || '').toUpperCase();
  if (t === 'MEGA_100M') return 'signal-sell';
  if (t === 'LARGE_10M') return 'signal-warn';
  if (t === 'MID_1M') return 'signal-buy';
  return 'signal-neutral';
}

export function commentStatusPillClass(status) {
  const s = String(status || '').toUpperCase();
  if (s === 'OPEN') return 'signal-buy';
  if (s === 'CLOSED') return 'signal-sell';
  return 'signal-neutral';
}

export function buildGovConEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/govcon/' : '/v1/preview/govcon/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  if (paid && !sp.has('limit')) {
    if (resource === 'contractor-profile') sp.set('limit', '15');
    else if (resource === 'agency-spending') sp.set('limit', '30');
    else sp.set('limit', '20');
  }
  const qs = sp.toString();
  return `${GOVCON_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function renderExpiringRows(contracts) {
  const list = Array.isArray(contracts) ? contracts : [];
  if (list.length === 0) {
    return '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:18px;">No expiring prime contracts matched these NAICS / agency filters.</td></tr>';
  }
  return list
    .map((c) => {
      const awardLink = c.usaspendingUrl
        ? `<a href="${escapeHtml(safeHref(c.usaspendingUrl))}" target="_blank" rel="noopener" class="mono" style="font-weight:700;color:var(--sky);">${escapeHtml(c.awardId || '—')}</a>`
        : `<span class="mono" style="font-weight:700;">${escapeHtml(c.awardId || '—')}</span>`;
      const daysVal = c.daysUntilExpiration ?? c.daysRemaining;
      const daysTxt = Number.isFinite(Number(daysVal)) ? `${Math.round(Number(daysVal))}d left` : '—';
      const recName = c.recipientName || '—';
      return `<tr>
        <td style="white-space:nowrap;">
          <div>${awardLink}</div>
          <div class="mono" style="font-size:0.73rem;color:var(--text-muted);">NAICS ${escapeHtml(c.naicsCode || '—')} · ${escapeHtml(c.placeOfPerformanceState || 'US')}</div>
        </td>
        <td>
          <button type="button" class="tree-lei-btn" data-inspect-contractor="${escapeHtml(recName)}" title="Load 360 profile for ${escapeHtml(recName)}">${escapeHtml(recName)}</button>
          <div class="mono" style="font-size:0.73rem;color:var(--text-muted);">UEI ${escapeHtml(c.recipientUei || '—')}</div>
        </td>
        <td style="font-size:0.82rem;color:var(--text-secondary);">
          <div>${escapeHtml(c.awardingSubAgency || c.awardingAgency || '—')}</div>
          <div style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(c.contractAwardType || 'CONTRACT')}</div>
        </td>
        <td class="td-num">
          <div style="font-weight:700;color:var(--text);">${escapeHtml(formatUsdCompact(c.obligatedUsd))}</div>
          <div><span class="signal-pill ${sizeTierPillClass(c.sizeTier)}" style="margin-top:3px;">${escapeHtml(c.sizeTier || 'SMALL')}</span></div>
        </td>
        <td class="mono" style="white-space:nowrap;">
          <div style="font-weight:700;color:var(--text);">${escapeHtml(String(c.endDate || '—').slice(0, 10))}</div>
          <div style="font-size:0.74rem;color:var(--amber-bright);">${escapeHtml(daysTxt)}</div>
        </td>
        <td style="white-space:nowrap;">
          <span class="signal-pill ${urgencyPillClass(c.recompeteUrgency)}">${escapeHtml(c.recompeteUrgency || 'PIPELINE')}</span>
        </td>
        <td style="font-size:0.79rem;color:var(--text-secondary);max-width:260px;">${escapeHtml(String(c.description || '—').slice(0, 110))}${String(c.description || '').length > 110 ? '…' : ''}</td>
      </tr>`;
    })
    .join('');
}

export function renderContractorContractsRows(contracts) {
  const list = Array.isArray(contracts) ? contracts : [];
  if (list.length === 0) {
    return '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:18px;">No prime contracts found for this contractor in the selected lookback window.</td></tr>';
  }
  return list
    .map((c) => {
      const awardLink = c.usaspendingUrl
        ? `<a href="${escapeHtml(safeHref(c.usaspendingUrl))}" target="_blank" rel="noopener" class="mono" style="font-weight:700;color:var(--sky);">${escapeHtml(c.awardId || '—')}</a>`
        : `<span class="mono" style="font-weight:700;">${escapeHtml(c.awardId || '—')}</span>`;
      const daysVal = c.daysRemaining;
      const statusTxt = c.isActive === false ? 'Ended' : (Number.isFinite(Number(daysVal)) ? `${Math.round(Number(daysVal))}d rem` : 'Active');
      return `<tr>
        <td style="white-space:nowrap;">
          <div>${awardLink}</div>
          <div class="mono" style="font-size:0.73rem;color:var(--text-muted);">UEI ${escapeHtml(c.recipientUei || '—')}</div>
        </td>
        <td>
          <div style="font-weight:700;color:var(--text);">${escapeHtml(c.recipientName || '—')}</div>
          <div style="font-size:0.76rem;color:var(--text-secondary);">${escapeHtml(c.awardingSubAgency || c.awardingAgency || '—')}</div>
        </td>
        <td class="td-num" style="font-weight:700;color:var(--emerald-bright);">${escapeHtml(formatUsdCompact(c.obligatedUsd))}</td>
        <td style="white-space:nowrap;"><span class="signal-pill ${sizeTierPillClass(c.sizeTier)}">${escapeHtml(c.sizeTier || 'SMALL')}</span></td>
        <td class="mono" style="white-space:nowrap;">
          <div>${escapeHtml(String(c.endDate || '—').slice(0, 10))}</div>
          <div style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(statusTxt)}</div>
        </td>
        <td class="mono">${escapeHtml(c.naicsCode || '—')}</td>
        <td style="font-size:0.79rem;color:var(--text-secondary);max-width:260px;">${escapeHtml(String(c.description || '—').slice(0, 110))}${String(c.description || '').length > 110 ? '…' : ''}</td>
      </tr>`;
    })
    .join('');
}

export function renderTopContractorsRows(contractors) {
  const list = Array.isArray(contractors) ? contractors : [];
  if (list.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:18px;">No ranked prime contractors returned for this filter.</td></tr>';
  }
  return list
    .map((c) => {
      const shareNum = Number(c.marketSharePct ?? 0);
      const barWidth = Number.isFinite(shareNum) ? Math.max(2, Math.min(100, shareNum)) : 0;
      const name = c.recipientName || '—';
      return `<tr>
        <td class="mono" style="font-weight:800;color:var(--emerald-bright);">#${escapeHtml(formatInt(c.rank))}</td>
        <td>
          <button type="button" class="tree-lei-btn" data-inspect-contractor="${escapeHtml(name)}" title="Inspect 360 profile for ${escapeHtml(name)}">${escapeHtml(name)}</button>
        </td>
        <td class="mono" style="font-size:0.78rem;color:var(--text-secondary);">
          <div>${escapeHtml(c.recipientUei || '—')}</div>
          ${c.dunsCode ? `<div style="font-size:0.72rem;color:var(--text-muted);">DUNS ${escapeHtml(c.dunsCode)}</div>` : ''}
        </td>
        <td class="td-num" style="font-weight:700;color:var(--text);">${escapeHtml(formatUsdCompact(c.obligatedUsd))}</td>
        <td style="min-width:170px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
            <span class="mono" style="font-size:0.78rem;font-weight:700;">${escapeHtml(formatPct(c.marketSharePct))}</span>
          </div>
          <div class="meter-bar-track"><div class="meter-bar-fill meter-fill-emerald" style="width:${barWidth.toFixed(1)}%;"></div></div>
        </td>
        <td style="white-space:nowrap;"><span class="signal-pill ${sizeTierPillClass(c.sizeTier)}">${escapeHtml(c.sizeTier || 'SMALL')}</span></td>
      </tr>`;
    })
    .join('');
}

export function renderAgencySpendingRows(agencies) {
  const list = Array.isArray(agencies) ? agencies : [];
  if (list.length === 0) {
    return '<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:18px;">No US federal agencies matched that query.</td></tr>';
  }
  return list
    .map((a) => {
      const link = a.usaspendingProfileUrl
        ? `<a href="${escapeHtml(safeHref(a.usaspendingProfileUrl))}" target="_blank" rel="noopener" style="font-weight:700;color:var(--text);">${escapeHtml(a.agencyName || '—')}</a>`
        : `<span style="font-weight:700;color:var(--text);">${escapeHtml(a.agencyName || '—')}</span>`;
      return `<tr>
        <td class="mono" style="white-space:nowrap;">
          <div style="font-weight:700;color:var(--sky);">${escapeHtml(a.abbreviation || '—')}</div>
          <div style="font-size:0.72rem;color:var(--text-muted);">Code ${escapeHtml(a.toptierCode || '—')}</div>
        </td>
        <td>${link}</td>
        <td class="td-num" style="font-weight:700;color:var(--text);">${escapeHtml(formatUsdCompact(a.budgetAuthorityUsd))}</td>
        <td class="td-num">${escapeHtml(formatUsdCompact(a.obligatedUsd))}</td>
        <td class="td-num">${escapeHtml(formatUsdCompact(a.outlayUsd))}</td>
        <td class="td-num pos-num">${escapeHtml(formatPct(a.obligationRatePct))}</td>
        <td class="td-num">${escapeHtml(formatPct(a.outlayRatePct))}</td>
        <td class="td-num">${escapeHtml(formatPct(a.budgetSharePct))}</td>
      </tr>`;
    })
    .join('');
}

export function renderRegulationsRows(documents) {
  const list = Array.isArray(documents) ? documents : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:18px;">No Federal Register documents matched that query.</td></tr>';
  }
  return list
    .map((d) => {
      const docLink = d.htmlUrl
        ? `<a href="${escapeHtml(safeHref(d.htmlUrl))}" target="_blank" rel="noopener" class="mono" style="font-weight:700;color:var(--sky);">${escapeHtml(d.documentNumber || '—')}</a>`
        : `<span class="mono" style="font-weight:700;">${escapeHtml(d.documentNumber || '—')}</span>`;
      const pdfLink = d.pdfUrl
        ? ` · <a href="${escapeHtml(safeHref(d.pdfUrl))}" target="_blank" rel="noopener" class="mono" style="font-size:0.72rem;">PDF</a>`
        : '';
      const status = String(d.commentStatus || 'NOT_APPLICABLE').toUpperCase();
      const statusLabel =
        status === 'OPEN' && Number.isFinite(Number(d.commentDaysRemaining))
          ? `OPEN (${Math.round(Number(d.commentDaysRemaining))}d)`
          : status;
      const agencyNames = Array.isArray(d.agencies) && d.agencies.length
        ? d.agencies.map((ag) => (typeof ag === 'string' ? ag : ag?.name || ag?.slug || '')).filter(Boolean).join(', ')
        : '—';
      return `<tr>
        <td style="white-space:nowrap;">
          <div>${docLink}${pdfLink}</div>
          <div class="mono" style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(d.citation || 'Federal Register')}</div>
        </td>
        <td style="white-space:nowrap;">
          <div style="font-weight:600;color:var(--text);">${escapeHtml(d.type || 'Rule')}</div>
          <div class="mono" style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(String(d.publicationDate || '—').slice(0, 10))}</div>
        </td>
        <td style="white-space:nowrap;">
          <span class="signal-pill ${commentStatusPillClass(status)}">${escapeHtml(statusLabel)}</span>
          ${d.commentsCloseOn ? `<div class="mono" style="font-size:0.72rem;color:var(--text-muted);margin-top:3px;">Closes ${escapeHtml(String(d.commentsCloseOn).slice(0, 10))}</div>` : ''}
        </td>
        <td style="font-size:0.8rem;color:var(--text-secondary);max-width:210px;">${escapeHtml(agencyNames)}</td>
        <td style="max-width:340px;">
          <div style="font-weight:700;color:var(--text);font-size:0.84rem;">${escapeHtml(d.title || '—')}</div>
          ${d.abstract ? `<div style="font-size:0.77rem;color:var(--text-muted);margin-top:3px;">${escapeHtml(String(d.abstract).slice(0, 180))}${String(d.abstract).length > 180 ? '…' : ''}</div>` : ''}
        </td>
      </tr>`;
    })
    .join('');
}

export function getGovConCodeSnippets(state = {}) {
  const naics = String(state.expiringNaics || '541511').trim() || '541511';
  const agency = String(state.expiringAgency ?? 'Department of Defense').trim();
  const months = String(state.expiringMonths || '6').trim() || '6';
  const contractor = String(state.contractorName || 'Palantir').trim() || 'Palantir';
  const agQuery = String(state.agencyQuery ?? 'Defense').trim();
  const regQuery = String(state.regsQuery || 'artificial intelligence').trim() || 'artificial intelligence';

  const expParams = new URLSearchParams({ naics });
  if (agency) expParams.set('agency', agency);
  const conParams = new URLSearchParams({ name: contractor });
  const agParams = new URLSearchParams();
  if (agQuery) agParams.set('query', agQuery);
  const regParams = new URLSearchParams({ query: regQuery });

  return {
    curl: `# 1. Zero-Signup Free Live Preview (zero API key required)
curl -sS "${GOVCON_API_ORIGIN}/v1/preview/govcon/expiring-contracts?${expParams.toString()}"
curl -sS "${GOVCON_API_ORIGIN}/v1/preview/govcon/contractor-profile?${conParams.toString()}"
curl -sS "${GOVCON_API_ORIGIN}/v1/preview/govcon/top-contractors?${expParams.toString()}"
curl -sS "${GOVCON_API_ORIGIN}/v1/preview/govcon/agency-spending${agParams.toString() ? `?${agParams.toString()}` : ''}"
curl -sS "${GOVCON_API_ORIGIN}/v1/preview/govcon/federal-regulations?${regParams.toString()}"

# 2. Uncapped Production GovCon Recompete & Defense Awards (Polar $19/mo All-Access Key unlocks all 112 APIs, or RapidAPI #9)
curl -sS "${GOVCON_API_ORIGIN}/v1/govcon/expiring-contracts?${expParams.toString()}&monthsAhead=${encodeURIComponent(months)}&limit=50" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"

curl -sS "${GOVCON_API_ORIGIN}/v1/govcon/contractor-profile?${conParams.toString()}&daysBack=365&limit=25" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"`,

    python: `# Zero-dependency Python 3.9+ (or clone Starter Bot #6: ${GOVCON_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${GOVCON_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Optional: Polar $19/mo All-Access Key (112 APIs)

def govcon_get(resource: str, params: dict):
    prefix = "/v1/govcon/" if API_KEY else "/v1/preview/govcon/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v is not None and str(v) != ""})
    req = urllib.request.Request(f"{BASE}{prefix}{resource}?{qs}")
    if API_KEY:
        req.add_header("X-Webin-Api-Key", API_KEY)
    with urllib.request.urlopen(req, timeout=25) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

exp = govcon_get("expiring-contracts", {"naics": "${naics.replace(/"/g, '\\"')}", "agency": "${agency.replace(/"/g, '\\"')}"})
print("Expiring Found:", exp["totalMatchingExpiringFound"], "| IMMINENT_30D:", exp["urgencySummary"]["imminent30d"])

profile = govcon_get("contractor-profile", {"name": "${contractor.replace(/"/g, '\\"')}"})
print("${contractor.replace(/"/g, '\\"')} Obligations USD:", profile["totalRecentObligationsUsd"], "| Awards:", profile["contractAwardCount"])

regs = govcon_get("federal-regulations", {"query": "${regQuery.replace(/"/g, '\\"')}"})
print("Federal Register Matches:", regs["totalMatches"], "| Open for Comment:", regs["openForCommentCount"])`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// 1-Click Hosted MCPize #5 (https://mcpize.com/mcp/us-federal-contracts-govcon-mcp)
// OR Direct Streamable HTTP with Polar $19/mo All-Access Key (Official MCP Registry #6: io.github.webinstudio-plugins/govcon-intel-mcp@1.0.0)
{
  "mcpServers": {
    "webin-govcon-intel-mcpize": {
      "type": "streamable-http",
      "url": "https://us-federal-contracts-govcon-mcp.mcpize.run/mcp"
    },
    "webin-govcon-intel-direct": {
      "type": "streamable-http",
      "url": "${GOVCON_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "WEBIN_API_YOUR_PRO_KEY"
      }
    }
  }
}
// Try asking Claude: "Scan DoD NAICS ${naics} contracts expiring within ${months} months, inspect ${contractor}'s federal obligations, and summarize Federal Register rules on ${regQuery}."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    expiringNaics: '541511',
    expiringAgency: 'Department of Defense',
    expiringMonths: '6',
    contractorName: 'Palantir',
    topAgency: 'Department of Defense',
    topNaics: '541511',
    agencyQuery: 'Defense',
    regsQuery: 'artificial intelligence',
    regsType: 'RULE,PRORULE,PRESDOCU',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('govcon-status-pill');
    const sub = getEl('govcon-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('govcon-error-banner');
    const txt = getEl('govcon-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('govcon-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchGovConJson(resource, params) {
    const url = buildGovConEndpointUrl(resource, params, state.apiKey);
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
    const snippets = getGovConCodeSnippets(state);
    const pre = getEl('govcon-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.govcon-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-naics-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.naicsPreset === state.expiringNaics.trim());
    });
    document.querySelectorAll('[data-contractor-preset]').forEach((btn) => {
      btn.classList.toggle(
        'is-active',
        btn.dataset.contractorPreset.toLowerCase() === state.contractorName.trim().toLowerCase()
      );
    });
    document.querySelectorAll('[data-top-naics]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.topNaics === state.topNaics.trim());
    });
    document.querySelectorAll('[data-agency-preset]').forEach((btn) => {
      btn.classList.toggle(
        'is-active',
        btn.dataset.agencyPreset.toLowerCase() === state.agencyQuery.trim().toLowerCase()
      );
    });
    document.querySelectorAll('[data-reg-preset]').forEach((btn) => {
      btn.classList.toggle(
        'is-active',
        btn.dataset.regPreset.toLowerCase() === state.regsQuery.trim().toLowerCase()
      );
    });
  }

  function renderExpiring(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGovConPayload(payload);
    const contracts = Array.isArray(data.contracts) ? data.contracts : [];
    const urg = data.urgencySummary || {};
    const win = data.window || {};
    const totalFound = data.fullExpiringAvailable ?? data.totalMatchingExpiringFound ?? contracts.length;

    getEl('govcon-expiring-badge').textContent = isFallback
      ? `NAICS ${state.expiringNaics} · Offline Snapshot`
      : `NAICS ${state.expiringNaics || 'ALL'} · ${formatInt(totalFound)} Expiring (${win.monthsAhead || state.expiringMonths}mo)`;

    getEl('kpi-exp-found').textContent = formatInt(totalFound);
    getEl('kpi-exp-found-sub').textContent = `${contracts.length} shown · ${win.startDate || 'Now'} -> ${win.endDate || ''}`;

    getEl('kpi-exp-value').textContent = formatUsdCompact(data.totalExpiringValueUsd);
    getEl('kpi-exp-value-sub').textContent = isTruncated ? 'Top 3 preview sum (uncapped via API key)' : 'Sum of returned expiring contracts';

    getEl('kpi-exp-imminent').textContent = formatInt(urg.imminent30d ?? 0);
    getEl('kpi-exp-imminent-sub').textContent = `90D: ${formatInt(urg.nearTerm90d ?? 0)} · 180D: ${formatInt(urg.pipeline180d ?? 0)}`;

    getEl('kpi-exp-scanned').textContent = formatInt(data.scannedActiveAwardsCount ?? 0);
    getEl('kpi-exp-scanned-sub').textContent = state.expiringAgency || 'All Federal Agencies';

    getEl('govcon-expiring-body').innerHTML = renderExpiringRows(contracts);

    const truncEl = getEl('govcon-expiring-truncation');
    const truncText = getEl('govcon-expiring-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing top <strong>${contracts.length} of ${formatInt(totalFound)} matching expiring contracts</strong> — Unlock up to <strong>50 soonest-expiring recompetes per call</strong> with Polar $19/mo (112 APIs) or RapidAPI #9.`;
    }
    getEl('raw-govcon-expiring-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderContractor(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGovConPayload(payload);
    const contracts = Array.isArray(data.largestContracts) ? data.largestContracts : [];
    const agencies = Array.isArray(data.topAwardingAgencies) ? data.topAwardingAgencies : [];
    const naicsList = Array.isArray(data.primaryNaicsCodes) ? data.primaryNaicsCodes : [];
    const nameLabel = data.query || state.contractorName;

    getEl('govcon-contractor-badge').textContent = isFallback
      ? `${nameLabel} · Offline Snapshot`
      : `${nameLabel} · ${formatUsdCompact(data.totalRecentObligationsUsd)} (${formatInt(data.contractAwardCount)} awards)`;

    getEl('kpi-con-obligated').textContent = formatUsdCompact(data.totalRecentObligationsUsd);
    getEl('kpi-con-obligated-sub').textContent = `${data.window?.startDate || ''} -> ${data.window?.endDate || ''}`;

    getEl('kpi-con-awards').textContent = formatInt(data.contractAwardCount);
    getEl('kpi-con-awards-sub').textContent = `${formatInt(data.matchedEntitiesCount ?? 0)} USASpending legal entities`;

    const topAg = agencies[0] || null;
    getEl('kpi-con-top-agency').textContent = topAg
      ? `${topAg.agencyCode || topAg.agencyName} (${formatPct(topAg.sharePct)})`
      : '—';
    getEl('kpi-con-top-agency-sub').textContent = topAg
      ? `${topAg.agencyName || '—'} · ${formatUsdCompact(topAg.obligatedUsd)}`
      : 'No agency breakdown';

    const topN = naicsList[0] || null;
    getEl('kpi-con-top-naics').textContent = topN
      ? `${topN.naicsCode} (${formatPct(topN.sharePct)})`
      : '—';
    getEl('kpi-con-top-naics-sub').textContent = topN
      ? `${topN.naicsDescription || 'Primary NAICS'}`
      : 'No NAICS breakdown';

    getEl('govcon-con-agencies-detail').innerHTML = agencies.length
      ? agencies
          .map((ag) => {
            const w = Number.isFinite(Number(ag.sharePct)) ? Math.max(2, Math.min(100, Number(ag.sharePct))) : 0;
            return `<div style="margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;gap:8px;font-size:0.8rem;">
                <span><strong>${escapeHtml(ag.agencyCode || '—')}</strong> · ${escapeHtml(ag.agencyName || '—')}</span>
                <span class="mono">${escapeHtml(formatUsdCompact(ag.obligatedUsd))} (${escapeHtml(formatPct(ag.sharePct))})</span>
              </div>
              <div class="meter-bar-track" style="margin-top:3px;"><div class="meter-bar-fill meter-fill-emerald" style="width:${w.toFixed(1)}%;"></div></div>
            </div>`;
          })
          .join('')
      : '<span style="color:var(--text-muted);">No awarding agency breakdown returned.</span>';

    getEl('govcon-con-naics-detail').innerHTML = naicsList.length
      ? naicsList
          .map((n) => {
            const w = Number.isFinite(Number(n.sharePct)) ? Math.max(2, Math.min(100, Number(n.sharePct))) : 0;
            return `<div style="margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;gap:8px;font-size:0.8rem;">
                <span><code>${escapeHtml(n.naicsCode || '—')}</code> · ${escapeHtml(n.naicsDescription || '—')}</span>
                <span class="mono">${escapeHtml(formatUsdCompact(n.obligatedUsd))} (${escapeHtml(formatPct(n.sharePct))})</span>
              </div>
              <div class="meter-bar-track" style="margin-top:3px;"><div class="meter-bar-fill meter-fill-sky" style="width:${w.toFixed(1)}%;"></div></div>
            </div>`;
          })
          .join('')
      : '<span style="color:var(--text-muted);">No NAICS concentration breakdown returned.</span>';

    getEl('govcon-contractor-body').innerHTML = renderContractorContractsRows(contracts);

    const truncEl = getEl('govcon-contractor-truncation');
    const truncText = getEl('govcon-contractor-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing top <strong>${contracts.length} largest awards of ${formatInt(data.contractAwardCount)} total prime contracts</strong> for <strong>${escapeHtml(nameLabel)}</strong> — Unlock up to 25 contracts &amp; 5-year lookback.`;
    }
    getEl('raw-govcon-contractor-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderTopContractors(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGovConPayload(payload);
    const contractors = Array.isArray(data.contractors) ? data.contractors : [];
    const leader = contractors[0] || null;

    getEl('govcon-top-badge').textContent = isFallback
      ? `NAICS ${state.topNaics} · Offline Snapshot`
      : `${state.topAgency || 'All Agencies'} · NAICS ${state.topNaics || 'ALL'}`;

    getEl('kpi-top-cat-total').textContent = formatUsdCompact(data.totalCategoryObligatedUsd);
    getEl('kpi-top-cat-total-sub').textContent = `${data.window?.startDate || ''} -> ${data.window?.endDate || ''}`;

    getEl('kpi-top-returned-total').textContent = formatUsdCompact(data.topContractorsObligatedUsd);
    getEl('kpi-top-returned-total-sub').textContent = `Top ${contractors.length} ranked prime contractors`;

    getEl('kpi-top-share').textContent = formatPct(data.topContractorsSharePct);
    getEl('kpi-top-share-sub').textContent = 'Combined market share of shown primes';

    getEl('kpi-top-leader').textContent = leader ? leader.recipientName : '—';
    getEl('kpi-top-leader-sub').textContent = leader
      ? `${formatUsdCompact(leader.obligatedUsd)} (${formatPct(leader.marketSharePct)} share)`
      : 'No leader returned';

    getEl('govcon-top-body').innerHTML = renderTopContractorsRows(contractors);

    const truncEl = getEl('govcon-top-truncation');
    const truncText = getEl('govcon-top-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing top <strong>${contractors.length} prime contractors</strong> (${escapeHtml(formatPct(data.topContractorsSharePct))} of ${escapeHtml(formatUsdCompact(data.totalCategoryObligatedUsd))} market) — Unlock top 50 ranked contractors per agency &amp; NAICS.`;
    }
    getEl('raw-govcon-top-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderAgencySpending(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGovConPayload(payload);
    const agencies = Array.isArray(data.agencies) ? data.agencies : [];
    const ret = data.returnedSummary || {};
    const avail = data.fullAgenciesAvailable ?? data.matchingAgenciesCount ?? agencies.length;

    getEl('govcon-agencies-badge').textContent = isFallback
      ? `${state.agencyQuery || 'All Agencies'} · Offline Snapshot`
      : `${state.agencyQuery || 'All Top Cabinet'} · FY${data.activeFiscalYear || '2026'} Q${data.activeFiscalQuarter || '4'}`;

    getEl('kpi-ag-federal-total').textContent = formatUsdCompact(data.totalFederalBudgetAuthorityUsd);
    getEl('kpi-ag-federal-total-sub').textContent = `${formatInt(data.totalAgenciesInRegistry ?? 111)} US toptier agencies indexed`;

    getEl('kpi-ag-fy').textContent = `FY${data.activeFiscalYear || '2026'} Q${data.activeFiscalQuarter || '4'}`;
    getEl('kpi-ag-fy-sub').textContent = 'Official USASpending Treasury fiscal period';

    getEl('kpi-ag-matched').textContent = `${formatInt(agencies.length)} / ${formatInt(avail)}`;
    getEl('kpi-ag-matched-sub').textContent = `Registry total: ${formatInt(data.totalAgenciesInRegistry ?? 111)} departments`;

    getEl('kpi-ag-returned-auth').textContent = formatUsdCompact(ret.budgetAuthorityUsd);
    getEl('kpi-ag-returned-auth-sub').textContent = `Obligated ${formatUsdCompact(ret.obligatedUsd)} · Outlays ${formatUsdCompact(ret.outlayUsd)}`;

    getEl('govcon-agencies-body').innerHTML = renderAgencySpendingRows(agencies);

    const truncEl = getEl('govcon-agencies-truncation');
    const truncText = getEl('govcon-agencies-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing <strong>${agencies.length} of ${formatInt(avail)} matching agencies</strong> (${formatInt(data.totalAgenciesInRegistry ?? 111)} total federal departments) — Unlock all 111 agencies in 1 call.`;
    }
    getEl('raw-govcon-agencies-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderRegulations(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGovConPayload(payload);
    const docs = Array.isArray(data.documents) ? data.documents : [];
    const totalMatches = data.fullMatchesAvailable ?? data.totalMatches ?? docs.length;

    getEl('govcon-regs-badge').textContent = isFallback
      ? `${state.regsQuery} · Offline Snapshot`
      : `${state.regsQuery} · ${formatInt(totalMatches)} Matches`;

    getEl('kpi-reg-total').textContent = formatInt(totalMatches);
    getEl('kpi-reg-total-sub').textContent = `Types: ${(data.filters?.types || []).join(', ') || state.regsType}`;

    getEl('kpi-reg-returned').textContent = formatInt(docs.length);
    getEl('kpi-reg-returned-sub').textContent = isTruncated ? 'Preview capped at newest 3 rules' : 'Newest-first regulatory feed';

    getEl('kpi-reg-open').textContent = formatInt(data.openForCommentCount ?? 0);
    getEl('kpi-reg-open-sub').textContent = 'Shown docs with active comment deadline';

    getEl('kpi-reg-source').textContent = 'FR API v1';
    getEl('kpi-reg-source-sub').textContent = 'Official Federal Register + GovInfo PDFs';

    getEl('govcon-regs-body').innerHTML = renderRegulationsRows(docs);

    const truncEl = getEl('govcon-regs-truncation');
    const truncText = getEl('govcon-regs-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing newest <strong>${docs.length} of ${formatInt(totalMatches)} Federal Register matches</strong> — Unlock up to 50 rules per call, full abstracts &amp; <code>openForComment=true</code> filtering.`;
    }
    getEl('raw-govcon-regs-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadExpiring(naics, agency, months) {
    state.expiringNaics = String(naics ?? '541511').trim();
    state.expiringAgency = String(agency ?? '').trim();
    state.expiringMonths = String(months || '6').trim();
    if (getEl('input-expiring-naics')) getEl('input-expiring-naics').value = state.expiringNaics;
    if (getEl('select-expiring-agency')) getEl('select-expiring-agency').value = state.expiringAgency;
    if (getEl('select-expiring-months')) getEl('select-expiring-months').value = state.expiringMonths;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-expiring-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Scanning...'; }
    try {
      const params = { monthsAhead: state.expiringMonths };
      if (state.expiringNaics) params.naics = state.expiringNaics;
      if (state.expiringAgency) params.agency = state.expiringAgency;
      const json = await fetchGovConJson('expiring-contracts', params);
      renderExpiring(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`GovCon expiring-contracts failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Scan Recompetes'; }
    }
  }

  async function loadContractor(name) {
    state.contractorName = String(name || 'Palantir').trim() || 'Palantir';
    if (getEl('input-contractor-name')) getEl('input-contractor-name').value = state.contractorName;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-contractor-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchGovConJson('contractor-profile', { name: state.contractorName });
      renderContractor(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Contractor profile failed for "${state.contractorName}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Load Contractor 360'; }
    }
  }

  async function loadTopContractors(agency, naics) {
    state.topAgency = String(agency ?? '').trim();
    state.topNaics = String(naics ?? '').trim();
    if (getEl('select-top-agency')) getEl('select-top-agency').value = state.topAgency;
    if (getEl('input-top-naics')) getEl('input-top-naics').value = state.topNaics;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-top-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Ranking...'; }
    try {
      const params = {};
      if (state.topAgency) params.agency = state.topAgency;
      if (state.topNaics) params.naics = state.topNaics;
      const json = await fetchGovConJson('top-contractors', params);
      renderTopContractors(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Top contractors leaderboard failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Rank Top Primes'; }
    }
  }

  async function loadAgencySpending(query) {
    state.agencyQuery = String(query ?? '').trim();
    if (getEl('input-agency-query')) getEl('input-agency-query').value = state.agencyQuery;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-agency-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Querying...'; }
    try {
      const params = state.agencyQuery ? { query: state.agencyQuery } : {};
      const json = await fetchGovConJson('agency-spending', params);
      renderAgencySpending(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Agency spending lookup failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Query Agency Budgets'; }
    }
  }

  async function loadRegulations(query, docType) {
    state.regsQuery = String(query || 'artificial intelligence').trim() || 'artificial intelligence';
    if (docType !== undefined) state.regsType = String(docType || 'RULE,PRORULE,PRESDOCU');
    if (getEl('input-regs-query')) getEl('input-regs-query').value = state.regsQuery;
    if (getEl('select-regs-type')) getEl('select-regs-type').value = state.regsType;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-regs-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Searching...'; }
    try {
      const json = await fetchGovConJson('federal-regulations', {
        query: state.regsQuery,
        type: state.regsType,
      });
      renderRegulations(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Federal Register search failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Search Federal Register'; }
    }
  }

  async function refreshAllFeeds() {
    setStatus(
      'loading',
      state.apiKey ? 'Querying Pro /v1/govcon/*' : 'Connecting Live Edge...',
      'Fetching USASpending.gov v2 recompetes, contractor 360, top primes, agency budgets & Federal Register rules...'
    );
    const t0 = performance.now();
    const results = await Promise.allSettled([
      fetchGovConJson('expiring-contracts', {
        ...(state.expiringNaics ? { naics: state.expiringNaics } : {}),
        ...(state.expiringAgency ? { agency: state.expiringAgency } : {}),
        monthsAhead: state.expiringMonths,
      }),
      fetchGovConJson('contractor-profile', { name: state.contractorName }),
      fetchGovConJson('top-contractors', {
        ...(state.topAgency ? { agency: state.topAgency } : {}),
        ...(state.topNaics ? { naics: state.topNaics } : {}),
      }),
      fetchGovConJson('agency-spending', state.agencyQuery ? { query: state.agencyQuery } : {}),
      fetchGovConJson('federal-regulations', { query: state.regsQuery, type: state.regsType }),
    ]);
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];
    const handlers = [
      ['expiring-contracts', renderExpiring, FALLBACK_GOVCON_EXPIRING],
      ['contractor-profile', renderContractor, FALLBACK_GOVCON_CONTRACTOR],
      ['top-contractors', renderTopContractors, FALLBACK_GOVCON_TOP],
      ['agency-spending', renderAgencySpending, FALLBACK_GOVCON_AGENCIES],
      ['federal-regulations', renderRegulations, FALLBACK_GOVCON_REGS],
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
        state.apiKey ? 'Pro Key Active (Uncapped)' : 'Live Edge Connected',
        `${okCount}/5 GovCon & Federal Register feeds verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/govcon/*' : 'Zero-signup /v1/preview/govcon/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live feed (${okCount}/5 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/5)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach live GovCon edge worker (${errors[0] || 'network error'}). Showing verified offline snapshots.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying verified snapshots');
    }
  }

  function wireEvents() {
    getEl('btn-govcon-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-govcon-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: Recompete Radar
    const triggerExpiring = () =>
      loadExpiring(
        getEl('input-expiring-naics')?.value,
        getEl('select-expiring-agency')?.value,
        getEl('select-expiring-months')?.value
      );
    getEl('btn-expiring-load')?.addEventListener('click', triggerExpiring);
    getEl('input-expiring-naics')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerExpiring();
    });
    getEl('select-expiring-agency')?.addEventListener('change', triggerExpiring);
    getEl('select-expiring-months')?.addEventListener('change', triggerExpiring);
    document.querySelectorAll('[data-naics-preset]').forEach((btn) => {
      btn.addEventListener('click', () =>
        loadExpiring(
          btn.dataset.naicsPreset,
          getEl('select-expiring-agency')?.value,
          getEl('select-expiring-months')?.value
        )
      );
    });

    // Panel 2: Contractor 360
    const triggerContractor = () => loadContractor(getEl('input-contractor-name')?.value);
    getEl('btn-contractor-load')?.addEventListener('click', triggerContractor);
    getEl('input-contractor-name')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerContractor();
    });
    document.querySelectorAll('[data-contractor-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadContractor(btn.dataset.contractorPreset));
    });
    // Delegate click on any contractor drill-down button across Panels 1 & 3
    document.addEventListener('click', (e) => {
      const target = e.target?.closest?.('[data-inspect-contractor]');
      if (target && target.dataset.inspectContractor) {
        loadContractor(target.dataset.inspectContractor);
        getEl('heading-govcon-contractor')?.scrollIntoView({ block: 'start' });
      }
    });

    // Panel 3: Top Contractors Leaderboard
    const triggerTop = () =>
      loadTopContractors(getEl('select-top-agency')?.value, getEl('input-top-naics')?.value);
    getEl('btn-top-load')?.addEventListener('click', triggerTop);
    getEl('input-top-naics')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerTop();
    });
    getEl('select-top-agency')?.addEventListener('change', triggerTop);
    document.querySelectorAll('[data-top-naics]').forEach((btn) => {
      btn.addEventListener('click', () =>
        loadTopContractors(getEl('select-top-agency')?.value, btn.dataset.topNaics)
      );
    });

    // Panel 4: Agency Budgets
    const triggerAgencies = () => loadAgencySpending(getEl('input-agency-query')?.value);
    getEl('btn-agency-load')?.addEventListener('click', triggerAgencies);
    getEl('input-agency-query')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerAgencies();
    });
    document.querySelectorAll('[data-agency-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadAgencySpending(btn.dataset.agencyPreset));
    });

    // Panel 5: Federal Register
    const triggerRegs = () =>
      loadRegulations(getEl('input-regs-query')?.value, getEl('select-regs-type')?.value);
    getEl('btn-regs-load')?.addEventListener('click', triggerRegs);
    getEl('input-regs-query')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerRegs();
    });
    getEl('select-regs-type')?.addEventListener('change', triggerRegs);
    document.querySelectorAll('[data-reg-preset]').forEach((btn) => {
      btn.addEventListener('click', () =>
        loadRegulations(btn.dataset.regPreset, getEl('select-regs-type')?.value)
      );
    });

    // Panel 6: Code Snippets
    document.querySelectorAll('.govcon-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-govcon-code')?.addEventListener('click', async () => {
      const pre = getEl('govcon-code-pre');
      const btn = getEl('btn-copy-govcon-code');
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
    getEl('btn-apply-govcon-key')?.addEventListener('click', () => {
      const val = String(getEl('input-govcon-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('govcon-key-mode-badge');
      if (badge) {
        badge.textContent = val
          ? 'Pro Key Active (Uncapped /v1/govcon/*)'
          : 'Free Preview Mode (Top 3 Rows)';
        badge.className = val ? 'badge badge-mor' : 'badge badge-x402';
      }
      refreshAllFeeds();
    });

    getEl('btn-clear-govcon-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-govcon-api-key');
      if (inp) inp.value = '';
      const badge = getEl('govcon-key-mode-badge');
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
