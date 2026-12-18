// Webin Studio — Live US Fed Liquidity (TGA/ON RRP/SOFR), Treasury Debt, ECB FX & Global Macro Playground
// Connects directly to api.webinstudio.co.kr
// (zero-signup /v1/preview/macro/* or uncapped /v1/macro/* when visitor enters X-Webin-Api-Key in memory).

export const MACRO_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const MACRO_MCP_ORIGIN = 'https://webinstudio-macro-liquidity-api.thenthenthen.workers.dev';

export const MACRO_CTAS = {
  rapidApiUrl:
    'https://rapidapi.com/webinstudio-plugins-webinstudio-plugins-default/api/us-fed-liquidity-treasury-fx-global-macro-api',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/mcp/us-fed-liquidity-treasury-macro-mcp',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/fed-liquidity-macro-tracker',
  registryId: 'io.github.webinstudio-plugins/macro-liquidity-mcp@1.0.0',
};

export const FX_BASE_PRESETS = ['USD', 'EUR', 'KRW', 'JPY', 'GBP'];

export const COUNTRY_PRESETS = [
  { countries: 'USA,KOR,JPN,DEU', label: 'USA, KOR, JPN, DEU' },
  { countries: 'USA,CHN,IND,GBR', label: 'USA, CHN, IND, GBR' },
  { countries: 'FRA,ITA,ESP,CAN', label: 'FRA, ITA, ESP, CAN' },
];

export const LIQUIDITY_DAY_PRESETS = ['10', '30', '90', '180'];

export const FALLBACK_FED_LIQUIDITY = {
  preview: true,
  endpoint: '/v1/macro/fed-liquidity',
  data: {
    ok: true,
    source: 'NY Fed SOMA + US Treasury Fiscal Data TGA + NY Fed ON RRP (Offline Snapshot)',
    formula: 'netLiquidityBillions = somaTotalBillions - tgaClosingBillions - onRrpBillions',
    asOfDate: '2026-12-11',
    daysRequested: 10,
    observationsCount: 10,
    windowStartDate: '2026-11-30',
    latest: {
      date: '2026-12-11',
      somaAsOfDate: '2026-12-09',
      somaTotalBillions: 6365.037,
      tgaAsOfDate: '2026-12-10',
      tgaClosingBillions: 805.541,
      onRrpAsOfDate: '2026-12-11',
      onRrpBillions: 0.376,
      onRrpAwardRatePct: 4,
      onRrpCounterparties: 2,
      netLiquidityBillions: 5559.12,
      netLiquidityTrillions: 5.5591,
    },
    deltaBillions: 234.867,
    deltaPct: 4.411,
    delta5dBillions: 71.566,
    componentChanges: {
      somaDeltaBillions: 8.779,
      tgaDeltaBillions: -226.222,
      tgaLiquidityImpactBillions: 226.222,
      onRrpDeltaBillions: 0.134,
      onRrpLiquidityImpactBillions: -0.134,
    },
    liquidityRegime: 'EXPANSIONARY',
    somaBreakdown: {
      asOfDate: '2026-12-09',
      totalBillions: 6365.037,
      notesBondsBillions: 3595.906,
      mbsBillions: 1862.286,
      billsBillions: 594.706,
      tipsBillions: 279.614,
      tipsInflationCompBillions: 109.186,
      frnBillions: 22.873,
      cmbsBillions: 7.304,
      agenciesBillions: 2.347,
    },
    series: [
      {
        date: '2026-12-11',
        somaBillions: 6365.037,
        tgaClosingBillions: 805.541,
        onRrpBillions: 0.376,
        netLiquidityBillions: 5559.12,
      },
      {
        date: '2026-12-10',
        somaBillions: 6365.037,
        tgaClosingBillions: 805.541,
        onRrpBillions: 2.645,
        netLiquidityBillions: 5556.851,
      },
      {
        date: '2026-12-09',
        somaBillions: 6365.037,
        tgaClosingBillions: 823.025,
        onRrpBillions: 0.281,
        netLiquidityBillions: 5541.731,
      },
    ],
    previewTruncated: true,
    fullObservationsAvailable: 10,
  },
};

export const FALLBACK_POLICY_RATES = {
  preview: true,
  endpoint: '/v1/macro/policy-rates',
  data: {
    ok: true,
    source: 'Federal Reserve Bank of New York Reference Rates API (Offline Snapshot)',
    asOfDate: '2026-12-10',
    daysRequested: 5,
    observationsCount: 5,
    fomcTargetRange: { fromPct: 4, toPct: 4.25, midpointPct: 4.125 },
    sofr: {
      effectiveDate: '2026-12-10',
      type: 'SOFR',
      ratePct: 4.15,
      volumeBillions: 3303,
      percentile1: 3.95,
      percentile25: 4.13,
      percentile75: 4.21,
      percentile99: 4.23,
      dispersionBps: 28,
    },
    effr: {
      effectiveDate: '2026-12-10',
      type: 'EFFR',
      ratePct: 4.14,
      volumeBillions: 103,
      percentile1: 4.11,
      percentile25: 4.13,
      percentile75: 4.15,
      percentile99: 4.2,
      dispersionBps: 9,
    },
    obfr: {
      effectiveDate: '2026-12-10',
      type: 'OBFR',
      ratePct: 4.13,
      volumeBillions: 207,
      percentile1: 4.03,
      percentile25: 4.12,
      percentile75: 4.14,
      percentile99: 4.2,
      dispersionBps: 17,
    },
    tgcr: {
      effectiveDate: '2026-12-10',
      type: 'TGCR',
      ratePct: 4.13,
      volumeBillions: 1305,
      percentile1: 3.92,
      percentile99: 4.16,
      dispersionBps: 24,
    },
    bgcr: {
      effectiveDate: '2026-12-10',
      type: 'BGCR',
      ratePct: 4.13,
      volumeBillions: 1341,
      percentile1: 3.92,
      percentile99: 4.19,
      dispersionBps: 27,
    },
    spreads: {
      sofrMinusEffrBps: 1,
      avgPeriodSofrMinusEffrBps: 1.8,
      sofrToUpperTargetBps: -10,
      effrToMidTargetBps: 1.5,
      sofrMinusObfrBps: 2,
      sofrMinusTgcrBps: 2,
    },
    sofrMinusEffrBps: 1,
    fundingStressLevel: 'NORMAL',
    history: [
      {
        effectiveDate: '2026-12-10',
        sofrPct: 4.15,
        sofrVolumeBillions: 3303,
        effrPct: 4.14,
        obfrPct: 4.13,
        sofrMinusEffrBps: 1,
      },
      {
        effectiveDate: '2026-12-09',
        sofrPct: 3.91,
        sofrVolumeBillions: 3255,
        effrPct: 3.89,
        obfrPct: 3.88,
        sofrMinusEffrBps: 2,
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_TREASURY_DEBT = {
  preview: true,
  endpoint: '/v1/macro/treasury-debt',
  data: {
    ok: true,
    source: 'US Treasury Fiscal Data API (Offline Snapshot)',
    asOfDate: '2026-12-10',
    daysRequested: 10,
    observationsCount: 10,
    debt: {
      asOfDate: '2026-12-10',
      totalPublicDebtTrillions: 40.8068,
      totalPublicDebtBillions: 40806.77,
      debtHeldByPublicTrillions: 33.041,
      debtHeldByPublicBillions: 33040.96,
      intragovernmentalTrillions: 7.7658,
      intragovernmentalBillions: 7765.81,
      publicSharePct: 80.97,
      periodChangeBillions: -16.11,
      periodChangePct: -0.039,
      dailyRunRateBillions: -1.239,
      annualizedRunRateTrillions: -0.4525,
      estimatedAnnualizedInterestBillions: 1480.06,
    },
    averageInterestRates: {
      asOfDate: '2026-11-30',
      priorMonthDate: '2026-10-31',
      treasuryBillsPct: 4.101,
      treasuryNotesPct: 3.451,
      treasuryBondsPct: 3.495,
      tipsPct: 1.243,
      frnPct: 4.293,
      totalMarketablePct: 3.625,
      totalInterestBearingPct: 3.627,
      billsMinusNotesBps: 65,
      bySecurity: [
        {
          securityType: 'Marketable',
          securityDesc: 'Treasury Bills',
          avgInterestRatePct: 4.101,
          priorMonthPct: 4.014,
          momChangeBps: 8.7,
        },
        {
          securityType: 'Marketable',
          securityDesc: 'Treasury Notes',
          avgInterestRatePct: 3.451,
          priorMonthPct: 3.399,
          momChangeBps: 5.2,
        },
        {
          securityType: 'Marketable',
          securityDesc: 'Treasury Bonds',
          avgInterestRatePct: 3.495,
          priorMonthPct: 3.483,
          momChangeBps: 1.2,
        },
        {
          securityType: 'Marketable',
          securityDesc: 'Treasury Inflation-Protected Securities (TIPS)',
          avgInterestRatePct: 1.243,
          priorMonthPct: 1.227,
          momChangeBps: 1.6,
        },
        {
          securityType: 'Marketable',
          securityDesc: 'Treasury Floating Rate Notes (FRN)',
          avgInterestRatePct: 4.293,
          priorMonthPct: 4.17,
          momChangeBps: 12.3,
        },
      ],
    },
    series: [
      {
        date: '2026-12-10',
        totalPublicDebtTrillions: 40.8068,
        debtHeldByPublicTrillions: 33.041,
        intragovernmentalTrillions: 7.7658,
        publicSharePct: 80.97,
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_FX_RATES = {
  preview: true,
  endpoint: '/v1/macro/fx-rates',
  data: {
    ok: true,
    source: 'European Central Bank (ECB) Official Reference Exchange Rates API (Offline Snapshot)',
    base: 'USD',
    symbols: ['EUR', 'KRW', 'JPY'],
    asOfDate: '2026-12-11',
    daysRequested: 7,
    observationsAvailable: 7,
    summaryTable: [
      {
        symbol: 'EUR',
        pair: 'USD/EUR',
        currentRate: 0.924214,
        periodChangePct: 0.065,
        periodHigh: 0.92584,
        periodLow: 0.919118,
        annualizedVolatilityPct: 5.91,
      },
      {
        symbol: 'KRW',
        pair: 'USD/KRW',
        currentRate: 1325.5,
        periodChangePct: 0.302,
        periodHigh: 1325.5,
        periodLow: 1312.32,
        annualizedVolatilityPct: 5.89,
      },
      {
        symbol: 'JPY',
        pair: 'USD/JPY',
        currentRate: 161.2,
        periodChangePct: 0.532,
        periodHigh: 161.2,
        periodLow: 160.35,
        annualizedVolatilityPct: 4.61,
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_COUNTRY_MACRO = {
  preview: true,
  endpoint: '/v1/macro/country-macro',
  data: {
    ok: true,
    source: 'World Bank Open Data API v2 (Offline Snapshot)',
    countriesRequested: ['USA', 'KOR'],
    countriesCount: 2,
    profiles: [
      {
        iso3: 'USA',
        countryName: 'United States',
        gdpBillionsUsd: { value: 30769.7, year: 2025, priorValue: 29298.01, priorYear: 2024, yoyDelta: 1471.69 },
        gdpGrowthPct: { value: 2.16, year: 2025, priorValue: 2.79, priorYear: 2024, yoyDelta: -0.63 },
        cpiInflationPct: { value: 2.95, year: 2024, priorValue: 4.12, priorYear: 2023, yoyDelta: -1.17 },
        unemploymentPct: { value: 4.2, year: 2025, priorValue: 4.02, priorYear: 2024, yoyDelta: 0.18 },
        centralGovDebtPctGdp: { value: 115.79, year: 2024, priorValue: 114.74, priorYear: 2023, yoyDelta: 1.05 },
        currentAccountPctGdp: { value: -3.83, year: 2025, priorValue: -4.09, priorYear: 2024, yoyDelta: 0.27 },
      },
      {
        iso3: 'KOR',
        countryName: 'Korea, Rep.',
        gdpBillionsUsd: { value: 1872.37, year: 2025, priorValue: 1875.39, priorYear: 2024, yoyDelta: -3.01 },
        gdpGrowthPct: { value: 1.01, year: 2025, priorValue: 2, priorYear: 2024, yoyDelta: -1 },
        cpiInflationPct: { value: 2.12, year: 2025, priorValue: 2.32, priorYear: 2024, yoyDelta: -0.2 },
        unemploymentPct: { value: 2.68, year: 2025, priorValue: 2.78, priorYear: 2024, yoyDelta: -0.1 },
        centralGovDebtPctGdp: { value: 47.81, year: 2024, priorValue: 48.55, priorYear: 2023, yoyDelta: -0.74 },
        currentAccountPctGdp: { value: 6.57, year: 2025, priorValue: 5.33, priorYear: 2024, yoyDelta: 1.24 },
      },
    ],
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

export function unwrapMacroPayload(payload) {
  const data =
    payload && typeof payload.data === 'object' && payload.data !== null
      ? payload.data
      : payload || {};
  const isTruncated = Boolean(payload?.preview || data?.previewTruncated);
  return { data, isTruncated, upgrade: payload?._upgrade || null };
}

export function formatBillions(val, digits = 2, signed = false) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  const absFormatted = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  if (signed) return `${n >= 0 ? '+' : '-'}$${absFormatted}B`;
  return `${n < 0 ? '-' : ''}$${absFormatted}B`;
}

export function formatTrillions(val, digits = 2, signed = false) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  const absFormatted = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  if (signed) return `${n >= 0 ? '+' : '-'}$${absFormatted}T`;
  return `${n < 0 ? '-' : ''}$${absFormatted}T`;
}

export function formatPct(val, digits = 2, signed = false) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  const absStr = Math.abs(n).toFixed(digits);
  if (signed) return `${n >= 0 ? '+' : '-'}${absStr}%`;
  return `${n < 0 ? '-' : ''}${absStr}%`;
}

export function formatBps(val, signed = true) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  const absVal = Math.abs(n);
  const body = Number.isInteger(absVal) ? String(absVal) : absVal.toFixed(1);
  if (signed) {
    const prefix = n > 0 ? '+' : n < 0 ? '-' : '';
    return `${prefix}${body} bps`;
  }
  return `${body} bps`;
}

export function formatFxRate(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 100) {
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  if (Math.abs(n) >= 10) {
    return n.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  }
  return n.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
}

export function liquidityBannerClass(regime) {
  const r = String(regime || '').toUpperCase();
  if (r === 'EXPANSIONARY') return 'verdict-CLEAR';
  if (r === 'DRAINING') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function liquidityPillClass(regime) {
  const r = String(regime || '').toUpperCase();
  if (r === 'EXPANSIONARY') return 'signal-buy';
  if (r === 'DRAINING') return 'signal-sell';
  return 'signal-warn';
}

export function stressPillClass(level) {
  const s = String(level || '').toUpperCase();
  if (s === 'STRESSED') return 'signal-sell';
  if (s === 'ELEVATED') return 'signal-warn';
  if (s === 'NORMAL') return 'signal-buy';
  return 'signal-neutral';
}

export function defaultFxSymbolsForBase(base) {
  const b = String(base || 'USD').trim().toUpperCase();
  const pool = ['USD', 'EUR', 'KRW', 'JPY', 'GBP', 'CNY', 'CHF'];
  return pool.filter((c) => c !== b).slice(0, 5).join(',');
}

export function buildMacroEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/macro/' : '/v1/preview/macro/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  const qs = sp.toString();
  return `${MACRO_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function renderLiquiditySeriesRows(series) {
  const list = Array.isArray(series) ? series : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No aligned liquidity observations returned.</td></tr>';
  }
  return list
    .map((row) => {
      return `<tr>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(row.date || '—')}</td>
        <td class="td-num">${escapeHtml(formatBillions(row.somaBillions ?? row.somaTotalBillions, 2))}</td>
        <td class="td-num" style="color:var(--amber-bright);">${escapeHtml(formatBillions(row.tgaClosingBillions, 2))}</td>
        <td class="td-num">${escapeHtml(formatBillions(row.onRrpBillions, 3))}</td>
        <td class="td-num" style="font-weight:800;color:var(--emerald-bright);">${escapeHtml(formatBillions(row.netLiquidityBillions, 2))}</td>
      </tr>`;
    })
    .join('');
}

export function renderPolicyRatesRows(data) {
  const d = data || {};
  const entries = [
    ['SOFR', 'Secured Overnight Financing Rate (Treasuries Repo)', d.sofr],
    ['EFFR', 'Effective Federal Funds Rate (Unsecured Interbank)', d.effr],
    ['OBFR', 'Overnight Bank Funding Rate (Fed Funds + Eurodollar)', d.obfr],
    ['TGCR', 'Tri-Party General Collateral Rate', d.tgcr],
    ['BGCR', 'Broad General Collateral Rate', d.bgcr],
  ].filter(([, , rec]) => rec && rec.ratePct !== undefined && rec.ratePct !== null);

  if (entries.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:16px;">No NY Fed reference rate observations returned.</td></tr>';
  }

  return entries
    .map(([code, desc, rec]) => {
      const band =
        rec.percentile1 !== null && rec.percentile1 !== undefined && rec.percentile99 !== null && rec.percentile99 !== undefined
          ? `${formatPct(rec.percentile1, 2)} – ${formatPct(rec.percentile99, 2)}`
          : '—';
      return `<tr>
        <td>
          <div class="mono" style="font-weight:800;color:var(--text);">${escapeHtml(code)}</div>
          <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(desc)}</div>
        </td>
        <td class="td-num" style="font-weight:800;color:var(--sky-bright);">${escapeHtml(formatPct(rec.ratePct, 2))}</td>
        <td class="td-num">${escapeHtml(formatBillions(rec.volumeBillions, 0))}</td>
        <td class="mono" style="white-space:nowrap;">${escapeHtml(band)}</td>
        <td class="td-num">${escapeHtml(formatBps(rec.dispersionBps, false))}</td>
        <td class="mono" style="white-space:nowrap;color:var(--text-secondary);">${escapeHtml(rec.effectiveDate || '—')}</td>
      </tr>`;
    })
    .join('');
}

export function renderTreasuryRatesRows(bySecurity) {
  const list = Array.isArray(bySecurity) ? bySecurity : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No US Treasury security rate classes returned.</td></tr>';
  }
  return list
    .map((sec) => {
      const mom = Number(sec.momChangeBps);
      const momCls = Number.isFinite(mom) ? (mom > 0 ? 'neg-num' : mom < 0 ? 'pos-num' : '') : '';
      return `<tr>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(sec.securityDesc || '—')}</td>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(sec.securityType || '—')}</td>
        <td class="td-num" style="font-weight:800;color:var(--amber-bright);">${escapeHtml(formatPct(sec.avgInterestRatePct, 3))}</td>
        <td class="td-num">${escapeHtml(formatPct(sec.priorMonthPct, 3))}</td>
        <td class="td-num ${momCls}" style="font-weight:700;">${escapeHtml(formatBps(sec.momChangeBps, true))}</td>
      </tr>`;
    })
    .join('');
}

export function renderFxMatrixRows(summaryTable) {
  const list = Array.isArray(summaryTable) ? summaryTable : [];
  if (list.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:16px;">No ECB FX cross-rates returned for this base currency.</td></tr>';
  }
  return list
    .map((row) => {
      const chg = Number(row.periodChangePct);
      const chgCls = Number.isFinite(chg) ? (chg > 0 ? 'pos-num' : chg < 0 ? 'neg-num' : '') : '';
      const vol = Number(row.annualizedVolatilityPct);
      const volWidth = Number.isFinite(vol) ? Math.max(4, Math.min(100, (vol / 20) * 100)) : 0;
      return `<tr>
        <td class="mono" style="font-weight:800;color:var(--text);white-space:nowrap;">${escapeHtml(row.pair || row.symbol || '—')}</td>
        <td class="td-num" style="font-weight:800;color:var(--emerald-bright);">${escapeHtml(formatFxRate(row.currentRate))}</td>
        <td class="td-num ${chgCls}" style="font-weight:700;">${escapeHtml(formatPct(row.periodChangePct, 3, true))}</td>
        <td class="td-num">${escapeHtml(formatFxRate(row.periodLow))}</td>
        <td class="td-num">${escapeHtml(formatFxRate(row.periodHigh))}</td>
        <td style="min-width:140px;">
          <div class="mono" style="font-size:0.78rem;margin-bottom:3px;">${escapeHtml(formatPct(row.annualizedVolatilityPct, 2))}</div>
          <div class="meter-bar-track"><div class="meter-bar-fill meter-fill-amber" style="width:${volWidth.toFixed(1)}%;"></div></div>
        </td>
      </tr>`;
    })
    .join('');
}

export function formatCountryCell(ind, unit = '%', digits = 2) {
  if (!ind || ind.value === null || ind.value === undefined) {
    return '<span style="color:var(--text-muted);">—</span>';
  }
  const formatted =
    unit === '$B'
      ? formatBillions(ind.value, digits)
      : formatPct(ind.value, digits, false);
  const yr = ind.year ? `<div class="mono" style="font-size:0.7rem;color:var(--text-muted);">${escapeHtml(ind.year)}</div>` : '';
  return `<div class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(formatted)}</div>${yr}`;
}

export function renderCountryMacroRows(profiles) {
  const list = Array.isArray(profiles) ? profiles : [];
  if (list.length === 0) {
    return '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:16px;">No World Bank country profiles returned.</td></tr>';
  }
  return list
    .map((p) => {
      return `<tr>
        <td>
          <div class="mono" style="font-weight:800;color:var(--sky-bright);">${escapeHtml(p.iso3 || '—')}</div>
          <div style="font-size:0.76rem;color:var(--text-secondary);">${escapeHtml(p.countryName || '—')}</div>
        </td>
        <td class="td-num">${formatCountryCell(p.gdpBillionsUsd, '$B', 1)}</td>
        <td class="td-num">${formatCountryCell(p.gdpGrowthPct, '%', 2)}</td>
        <td class="td-num">${formatCountryCell(p.cpiInflationPct, '%', 2)}</td>
        <td class="td-num">${formatCountryCell(p.unemploymentPct, '%', 2)}</td>
        <td class="td-num">${formatCountryCell(p.centralGovDebtPctGdp, '%', 1)}</td>
        <td class="td-num">${formatCountryCell(p.currentAccountPctGdp, '%', 2)}</td>
      </tr>`;
    })
    .join('');
}

export function getMacroCodeSnippets(state = {}) {
  const days = String(state.liquidityDays || '30').trim() || '30';
  const fxBase = String(state.fxBase || 'USD').trim().toUpperCase() || 'USD';
  const fxSymbols = String(state.fxSymbols || defaultFxSymbolsForBase(fxBase)).trim().toUpperCase();
  const countries = String(state.countries || 'USA,KOR,JPN,DEU').trim().toUpperCase() || 'USA,KOR,JPN,DEU';
  const focusCountry = countries.split(',')[0] || 'USA';

  return {
    curl: `# 1. Zero-Signup Free Live Previews (zero API key required)
curl -sS "${MACRO_API_ORIGIN}/v1/preview/macro/fed-liquidity?days=${encodeURIComponent(days)}"
curl -sS "${MACRO_API_ORIGIN}/v1/preview/macro/policy-rates"
curl -sS "${MACRO_API_ORIGIN}/v1/preview/macro/treasury-debt"
curl -sS "${MACRO_API_ORIGIN}/v1/preview/macro/fx-rates?base=${encodeURIComponent(fxBase)}&symbols=${encodeURIComponent(fxSymbols)}"
curl -sS "${MACRO_API_ORIGIN}/v1/preview/macro/country-macro?countries=${encodeURIComponent(countries)}"

# 2. Uncapped 180-Day Liquidity/Debt, 15-Currency FX & 10-Country Macro (Polar $19/mo unlocks ALL 112 APIs across 12 gateways, or RapidAPI #11)
curl -sS "${MACRO_API_ORIGIN}/v1/macro/macro-dashboard?base=${encodeURIComponent(fxBase)}&country=${encodeURIComponent(focusCountry)}" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"

curl -sS "${MACRO_API_ORIGIN}/v1/macro/fed-liquidity?days=180" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"`,

    python: `# Zero-dependency Python 3.9+ (or run Starter Bot #8: ${MACRO_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${MACRO_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Optional: Polar $19/mo All-Access Key (112 APIs)

def macro_get(resource: str, params: dict):
    prefix = "/v1/macro/" if API_KEY else "/v1/preview/macro/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v is not None and str(v) != ""})
    req = urllib.request.Request(
        f"{BASE}{prefix}{resource}?{qs}",
        headers={"User-Agent": "webin-macro-client/1.0", **({"X-Webin-Api-Key": API_KEY} if API_KEY else {})},
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

liq = macro_get("fed-liquidity", {"days": ${Number(days) || 30}})
print("Net Liquidity ($B):", liq["latest"]["netLiquidityBillions"], "| Regime:", liq["liquidityRegime"])

rates = macro_get("policy-rates", {"days": 10})
print("SOFR:", rates["sofr"]["ratePct"], "| SOFR-EFFR bps:", rates["sofrMinusEffrBps"], "| Stress:", rates["fundingStressLevel"])

fx = macro_get("fx-rates", {"base": "${fxBase.replace(/"/g, '\\"')}", "symbols": "${fxSymbols.replace(/"/g, '\\"')}"})
for row in fx["summaryTable"]:
    print(row["pair"], row["currentRate"], f"({row['periodChangePct']:+.3f}% | vol {row['annualizedVolatilityPct']}%)")

wb = macro_get("country-macro", {"countries": "${countries.replace(/"/g, '\\"')}"})
print("Countries returned:", [p["iso3"] for p in wb["profiles"]])`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// 1-Click Hosted MCPize #7 (${MACRO_CTAS.mcpizeUrl})
// OR Direct Streamable HTTP with Polar $19/mo All-Access Key (Official MCP Registry #8: ${MACRO_CTAS.registryId})
{
  "mcpServers": {
    "webin-macro-liquidity-mcpize": {
      "type": "streamable-http",
      "url": "https://us-fed-liquidity-treasury-macro-mcp.mcpize.run/mcp"
    },
    "webin-macro-liquidity-direct": {
      "type": "streamable-http",
      "url": "${MACRO_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "WEBIN_API_YOUR_PRO_KEY"
      }
    }
  }
}
// Try asking Claude: "Check US Fed Net Liquidity (SOMA - TGA - ON RRP), NY Fed SOFR-EFFR funding stress, ${fxBase} ECB FX volatility (${fxSymbols}), and compare World Bank fundamentals for ${countries}."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    liquidityDays: '30',
    fxBase: 'USD',
    fxSymbols: 'EUR,KRW,JPY,GBP,CNY',
    countries: 'USA,KOR,JPN,DEU',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('macro-status-pill');
    const sub = getEl('macro-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('macro-error-banner');
    const txt = getEl('macro-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('macro-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchMacroJson(resource, params) {
    const url = buildMacroEndpointUrl(resource, params, state.apiKey);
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
    const snippets = getMacroCodeSnippets(state);
    const pre = getEl('macro-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.macro-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-days-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.daysPreset === String(state.liquidityDays));
    });
    document.querySelectorAll('[data-fx-base-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.fxBasePreset.toUpperCase() === state.fxBase.toUpperCase());
    });
    document.querySelectorAll('[data-country-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.countryPreset.toUpperCase() === state.countries.toUpperCase());
    });
  }

  function renderFedLiquidity(payload, isFallback = false) {
    const { data, isTruncated } = unwrapMacroPayload(payload);
    const latest = data.latest || {};
    const comp = data.componentChanges || {};
    const soma = data.somaBreakdown || {};
    const regime = data.liquidityRegime || 'NEUTRAL';

    getEl('macro-liq-badge').textContent = isFallback
      ? 'Fed Liquidity · Offline Snapshot'
      : `As Of ${data.asOfDate || 'Live'} · ${regime}`;

    const banner = getEl('macro-liq-banner');
    if (banner) banner.className = `verdict-banner ${liquidityBannerClass(regime)}`;
    getEl('macro-liq-regime-badge').textContent = regime;
    getEl('macro-liq-title').textContent = `US Dollar Net Liquidity: ${formatBillions(latest.netLiquidityBillions, 2)} (${formatTrillions(latest.netLiquidityTrillions, 4)})`;
    getEl('macro-liq-sub').textContent = `SOMA ${formatBillions(latest.somaTotalBillions, 1)} − TGA ${formatBillions(latest.tgaClosingBillions, 1)} − ON RRP ${formatBillions(latest.onRrpBillions, 3)} | Window Delta ${formatBillions(data.deltaBillions, 2, true)} (${formatPct(data.deltaPct, 2, true)})`;
    getEl('macro-liq-delta-window').textContent = formatBillions(data.deltaBillions, 2, true);
    getEl('macro-liq-delta-5d').textContent = formatBillions(data.delta5dBillions, 2, true);

    getEl('kpi-liq-soma').textContent = formatBillions(latest.somaTotalBillions, 2);
    getEl('kpi-liq-soma-sub').textContent = `SOMA as of ${latest.somaAsOfDate || '—'} · Δ ${formatBillions(comp.somaDeltaBillions, 2, true)}`;

    getEl('kpi-liq-tga').textContent = formatBillions(latest.tgaClosingBillions, 2);
    getEl('kpi-liq-tga-sub').textContent = `TGA Liq Impact ${formatBillions(comp.tgaLiquidityImpactBillions, 2, true)}`;

    getEl('kpi-liq-rrp').textContent = formatBillions(latest.onRrpBillions, 3);
    getEl('kpi-liq-rrp-sub').textContent = `Award ${formatPct(latest.onRrpAwardRatePct, 2)} · ${latest.onRrpCounterparties ?? '—'} counterparties`;

    getEl('kpi-liq-mix').textContent = formatBillions(soma.notesBondsBillions, 1);
    getEl('kpi-liq-mix-sub').textContent = `MBS ${formatBillions(soma.mbsBillions, 1)} · Bills ${formatBillions(soma.billsBillions, 1)}`;

    getEl('macro-liq-body').innerHTML = renderLiquiditySeriesRows(data.series);

    const truncEl = getEl('macro-liq-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-macro-liq-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderPolicyRates(payload, isFallback = false) {
    const { data, isTruncated } = unwrapMacroPayload(payload);
    const fomc = data.fomcTargetRange || {};
    const spreads = data.spreads || {};
    const sofr = data.sofr || {};
    const effr = data.effr || {};
    const stress = data.fundingStressLevel || 'NORMAL';
    const spreadBps = data.sofrMinusEffrBps ?? spreads.sofrMinusEffrBps;

    getEl('macro-rates-badge').textContent = isFallback
      ? 'NY Fed Rates · Offline Snapshot'
      : `As Of ${data.asOfDate || 'Live'} · Stress: ${stress}`;

    getEl('kpi-rates-sofr').textContent = formatPct(sofr.ratePct, 2);
    getEl('kpi-rates-sofr-sub').textContent = `Daily Vol ${formatBillions(sofr.volumeBillions, 0)} · Dispersion ${formatBps(sofr.dispersionBps, false)}`;

    getEl('kpi-rates-effr').textContent = formatPct(effr.ratePct, 2);
    getEl('kpi-rates-effr-sub').textContent =
      fomc.fromPct !== undefined && fomc.fromPct !== null
        ? `FOMC Target ${formatPct(fomc.fromPct, 2)}–${formatPct(fomc.toPct, 2)}`
        : 'NY Fed Effective Fed Funds Rate';

    getEl('kpi-rates-spread').textContent = formatBps(spreadBps, true);
    getEl('kpi-rates-spread-sub').textContent = `Avg ${formatBps(spreads.avgPeriodSofrMinusEffrBps, true)} · To Upper ${formatBps(spreads.sofrToUpperTargetBps, true)}`;

    getEl('kpi-rates-stress').innerHTML = `<span class="signal-pill ${stressPillClass(stress)}" style="font-size:0.86rem;">${escapeHtml(stress)}</span>`;
    getEl('kpi-rates-stress-sub').textContent = `SOFR-OBFR ${formatBps(spreads.sofrMinusObfrBps, true)} · SOFR-TGCR ${formatBps(spreads.sofrMinusTgcrBps, true)}`;

    getEl('macro-rates-body').innerHTML = renderPolicyRatesRows(data);

    const truncEl = getEl('macro-rates-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-macro-rates-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderTreasuryDebt(payload, isFallback = false) {
    const { data, isTruncated } = unwrapMacroPayload(payload);
    const debt = data.debt || {};
    const avg = data.averageInterestRates || {};

    getEl('macro-debt-badge').textContent = isFallback
      ? 'US Treasury · Offline Snapshot'
      : `Debt ${formatTrillions(debt.totalPublicDebtTrillions, 2)} · As Of ${data.asOfDate || 'Live'}`;

    getEl('kpi-debt-total').textContent = formatTrillions(debt.totalPublicDebtTrillions, 3);
    getEl('kpi-debt-total-sub').textContent = `Held by Public ${formatTrillions(debt.debtHeldByPublicTrillions, 2)} (${formatPct(debt.publicSharePct, 1)})`;

    getEl('kpi-debt-velocity').textContent = formatBillions(debt.periodChangeBillions, 2, true);
    getEl('kpi-debt-velocity-sub').textContent = `Daily run-rate ${formatBillions(debt.dailyRunRateBillions, 2, true)}`;

    getEl('kpi-debt-interest').textContent = formatBillions(debt.estimatedAnnualizedInterestBillions, 1);
    getEl('kpi-debt-interest-sub').textContent = `Avg interest-bearing rate ${formatPct(avg.totalInterestBearingPct, 3)}`;

    getEl('kpi-debt-bills').textContent = formatPct(avg.treasuryBillsPct, 3);
    getEl('kpi-debt-bills-sub').textContent = `Notes ${formatPct(avg.treasuryNotesPct, 3)} · Bonds ${formatPct(avg.treasuryBondsPct, 3)} · TIPS ${formatPct(avg.tipsPct, 3)}`;

    getEl('macro-debt-body').innerHTML = renderTreasuryRatesRows(avg.bySecurity);

    const truncEl = getEl('macro-debt-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-macro-debt-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderFxRates(payload, isFallback = false) {
    const { data, isTruncated } = unwrapMacroPayload(payload);
    const table = Array.isArray(data.summaryTable) ? data.summaryTable : [];
    const base = data.base || state.fxBase;

    getEl('macro-fx-badge').textContent = isFallback
      ? `ECB FX (${base}) · Offline Snapshot`
      : `Base ${base} · ${table.length} Pairs · As Of ${data.asOfDate || 'Live'}`;

    const top0 = table[0] || null;
    const top1 = table[1] || null;
    const top2 = table[2] || null;

    getEl('kpi-fx-pair1').textContent = top0 ? formatFxRate(top0.currentRate) : '—';
    getEl('kpi-fx-pair1-sub').textContent = top0
      ? `${top0.pair} · ${formatPct(top0.periodChangePct, 2, true)} · Vol ${formatPct(top0.annualizedVolatilityPct, 1)}`
      : 'ECB cross-rate #1';

    getEl('kpi-fx-pair2').textContent = top1 ? formatFxRate(top1.currentRate) : '—';
    getEl('kpi-fx-pair2-sub').textContent = top1
      ? `${top1.pair} · ${formatPct(top1.periodChangePct, 2, true)} · Vol ${formatPct(top1.annualizedVolatilityPct, 1)}`
      : 'ECB cross-rate #2';

    getEl('kpi-fx-pair3').textContent = top2 ? formatFxRate(top2.currentRate) : '—';
    getEl('kpi-fx-pair3-sub').textContent = top2
      ? `${top2.pair} · ${formatPct(top2.periodChangePct, 2, true)} · Vol ${formatPct(top2.annualizedVolatilityPct, 1)}`
      : 'ECB cross-rate #3';

    getEl('kpi-fx-window').textContent = `${data.observationsAvailable ?? table.length} sessions`;
    getEl('kpi-fx-window-sub').textContent = `ECB SDMX reference · ${data.asOfDate || '—'}`;

    getEl('macro-fx-body').innerHTML = renderFxMatrixRows(table);

    const truncEl = getEl('macro-fx-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-macro-fx-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderCountryMacro(payload, isFallback = false) {
    const { data, isTruncated } = unwrapMacroPayload(payload);
    const profiles = Array.isArray(data.profiles) ? data.profiles : [];
    const reqList = Array.isArray(data.countriesRequested) ? data.countriesRequested : [];

    getEl('macro-country-badge').textContent = isFallback
      ? 'World Bank v2 · Offline Snapshot'
      : `${profiles.length} Sovereign Profiles (${reqList.join(', ') || state.countries})`;

    const first = profiles[0] || null;
    const second = profiles[1] || null;

    getEl('kpi-wb-lead-gdp').textContent = first?.gdpBillionsUsd?.value != null ? formatBillions(first.gdpBillionsUsd.value, 1) : '—';
    getEl('kpi-wb-lead-gdp-sub').textContent = first
      ? `${first.iso3} Nominal GDP (${first.gdpBillionsUsd?.year || '—'})`
      : 'Primary country GDP';

    getEl('kpi-wb-lead-growth').textContent = first?.gdpGrowthPct?.value != null ? formatPct(first.gdpGrowthPct.value, 2) : '—';
    getEl('kpi-wb-lead-growth-sub').textContent = first
      ? `${first.iso3} Real GDP Growth · CPI ${formatPct(first.cpiInflationPct?.value, 2)}`
      : 'Real GDP growth & CPI';

    getEl('kpi-wb-peer-gdp').textContent = second?.gdpBillionsUsd?.value != null ? formatBillions(second.gdpBillionsUsd.value, 1) : '—';
    getEl('kpi-wb-peer-gdp-sub').textContent = second
      ? `${second.iso3} Nominal GDP (${second.gdpBillionsUsd?.year || '—'})`
      : 'Peer country GDP';

    getEl('kpi-wb-peer-growth').textContent = second?.gdpGrowthPct?.value != null ? formatPct(second.gdpGrowthPct.value, 2) : '—';
    getEl('kpi-wb-peer-growth-sub').textContent = second
      ? `${second.iso3} Real Growth · Unemp ${formatPct(second.unemploymentPct?.value, 2)}`
      : 'Peer growth & unemployment';

    getEl('macro-country-body').innerHTML = renderCountryMacroRows(profiles);

    const truncEl = getEl('macro-country-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-macro-country-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadLiquidity(days) {
    state.liquidityDays = String(days || '30').trim() || '30';
    if (getEl('select-liq-days')) getEl('select-liq-days').value = state.liquidityDays;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-liq-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchMacroJson('fed-liquidity', { days: state.liquidityDays });
      renderFedLiquidity(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Fed Liquidity load failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Update Liquidity'; }
    }
  }

  async function loadFxMatrix(base, symbols) {
    state.fxBase = String(base || 'USD').trim().toUpperCase() || 'USD';
    state.fxSymbols = String(symbols || defaultFxSymbolsForBase(state.fxBase)).trim().toUpperCase();
    if (getEl('select-fx-base')) getEl('select-fx-base').value = state.fxBase;
    if (getEl('input-fx-symbols')) getEl('input-fx-symbols').value = state.fxSymbols;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-fx-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchMacroJson('fx-rates', { base: state.fxBase, symbols: state.fxSymbols });
      renderFxRates(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`ECB FX load failed for base "${state.fxBase}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Load ECB FX'; }
    }
  }

  async function loadCountryComparator(countries) {
    state.countries = String(countries || 'USA,KOR,JPN,DEU').trim().toUpperCase() || 'USA,KOR,JPN,DEU';
    if (getEl('input-country-codes')) getEl('input-country-codes').value = state.countries;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-country-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Comparing...'; }
    try {
      const json = await fetchMacroJson('country-macro', { countries: state.countries });
      renderCountryMacro(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`World Bank macro load failed for "${state.countries}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Compare Countries'; }
    }
  }

  async function refreshAllFeeds() {
    setStatus(
      'loading',
      state.apiKey ? 'Querying Pro /v1/macro/*' : 'Connecting Live Edge...',
      'Fetching US Fed Net Liquidity (SOMA-TGA-RRP), NY Fed SOFR/EFFR rates, US Treasury Debt ($40.8T), ECB FX & World Bank macro...'
    );
    const t0 = performance.now();
    const results = await Promise.allSettled([
      fetchMacroJson('fed-liquidity', { days: state.liquidityDays }),
      fetchMacroJson('policy-rates', { days: 10 }),
      fetchMacroJson('treasury-debt', { days: 30 }),
      fetchMacroJson('fx-rates', { base: state.fxBase, symbols: state.fxSymbols }),
      fetchMacroJson('country-macro', { countries: state.countries }),
    ]);
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];
    const handlers = [
      ['fed-liquidity', renderFedLiquidity, FALLBACK_FED_LIQUIDITY],
      ['policy-rates', renderPolicyRates, FALLBACK_POLICY_RATES],
      ['treasury-debt', renderTreasuryDebt, FALLBACK_TREASURY_DEBT],
      ['fx-rates', renderFxRates, FALLBACK_FX_RATES],
      ['country-macro', renderCountryMacro, FALLBACK_COUNTRY_MACRO],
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
        `${okCount}/5 central-bank & sovereign feeds verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/macro/*' : 'Zero-signup /v1/preview/macro/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live feed (${okCount}/5 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/5)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach live Macro Liquidity edge worker (${errors[0] || 'network error'}). Showing verified offline snapshots.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying verified snapshots');
    }
  }

  function wireEvents() {
    getEl('btn-macro-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-macro-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: Fed Liquidity
    const triggerLiq = () => loadLiquidity(getEl('select-liq-days')?.value);
    getEl('btn-liq-load')?.addEventListener('click', triggerLiq);
    getEl('select-liq-days')?.addEventListener('change', triggerLiq);
    document.querySelectorAll('[data-days-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadLiquidity(btn.dataset.daysPreset));
    });

    // Panel 4: ECB FX Matrix
    const triggerFx = () =>
      loadFxMatrix(getEl('select-fx-base')?.value, getEl('input-fx-symbols')?.value);
    getEl('btn-fx-load')?.addEventListener('click', triggerFx);
    getEl('select-fx-base')?.addEventListener('change', () => {
      const nextBase = getEl('select-fx-base')?.value || 'USD';
      loadFxMatrix(nextBase, defaultFxSymbolsForBase(nextBase));
    });
    getEl('input-fx-symbols')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerFx();
    });
    document.querySelectorAll('[data-fx-base-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextBase = btn.dataset.fxBasePreset;
        loadFxMatrix(nextBase, defaultFxSymbolsForBase(nextBase));
      });
    });

    // Panel 5: World Bank Country Comparator
    const triggerCountries = () => loadCountryComparator(getEl('input-country-codes')?.value);
    getEl('btn-country-load')?.addEventListener('click', triggerCountries);
    getEl('input-country-codes')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') triggerCountries();
    });
    document.querySelectorAll('[data-country-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadCountryComparator(btn.dataset.countryPreset));
    });

    // Panel 6: Code Snippets
    document.querySelectorAll('.macro-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-macro-code')?.addEventListener('click', async () => {
      const pre = getEl('macro-code-pre');
      const btn = getEl('btn-copy-macro-code');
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
    getEl('btn-apply-macro-key')?.addEventListener('click', () => {
      const val = String(getEl('input-macro-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('macro-key-mode-badge');
      if (badge) {
        badge.textContent = val
          ? 'Pro Key Active (Uncapped /v1/macro/*)'
          : 'Free Preview Mode (Trimmed Window)';
        badge.className = val ? 'badge badge-mor' : 'badge badge-x402';
      }
      refreshAllFeeds();
    });

    getEl('btn-clear-macro-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-macro-api-key');
      if (inp) inp.value = '';
      const badge = getEl('macro-key-mode-badge');
      if (badge) {
        badge.textContent = 'Free Preview Mode (Trimmed Window)';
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
