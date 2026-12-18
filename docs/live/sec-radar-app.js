// Webin Studio — Live SEC EDGAR Form 4 Insider, 13F Hedge Fund & XBRL GAAP Radar
// Connects directly to api.webinstudio.co.kr (zero-signup /v1/preview/sec/*
// or uncapped /v1/sec/* when the visitor enters their own X-Webin-Api-Key in memory).

export const SEC_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const SEC_MCP_ORIGIN = 'https://webinstudio-sec-edgar-api.thenthenthen.workers.dev';

export const SEC_CTAS = {
  rapidApiUrl:
    'https://rapidapi.com/webinstudio-plugins-webinstudio-plugins-default/api/sec-edgar-insider-trading-13f-gaap-financials',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/mcp/sec-edgar-insider-13f-gaap',
  starterBotUrl: 'https://github.com/webinstudio-plugins/sec-13f-insider-tracker',
};

export const INSIDER_PRESET_TICKERS = ['TSLA', 'NVDA', 'AAPL', 'MSFT', 'META', 'PLTR'];

export const HEDGE_FUND_MANAGERS = [
  { slug: 'berkshire', label: 'Berkshire Hathaway', principal: 'Warren Buffett / Greg Abel' },
  { slug: 'bridgewater', label: 'Bridgewater Associates', principal: 'Ray Dalio / Nir Bar Dea' },
  { slug: 'citadel', label: 'Citadel Advisors', principal: 'Ken Griffin' },
  { slug: 'renaissance', label: 'Renaissance Technologies', principal: 'Medallion / Quant' },
  { slug: 'pershing', label: 'Pershing Square', principal: 'Bill Ackman' },
  { slug: 'scion', label: 'Scion Asset Mgmt', principal: 'Michael Burry' },
  { slug: 'ark', label: 'ARK Invest', principal: 'Cathie Wood' },
  { slug: 'point72', label: 'Point72 Asset Mgmt', principal: 'Steve Cohen' },
];

export const SCREENER_METRICS = [
  { id: 'Revenues', label: 'Revenues' },
  { id: 'NetIncomeLoss', label: 'NetIncomeLoss' },
  { id: 'Cash', label: 'Cash' },
];

export const FALLBACK_SEC_INSIDER = {
  preview: true,
  endpoint: '/v1/sec/insider-trades',
  data: {
    ok: true,
    ticker: 'TSLA',
    cik: '0001318605',
    companyName: 'Tesla, Inc. (Offline Snapshot)',
    filingsAttempted: 6,
    filingsParsed: 6,
    filingsFailed: 0,
    transactionCount: 6,
    summary: {
      totalBuysUsd: 0,
      totalSalesUsd: 1995201.17,
      netInsiderFlowUsd: -1995201.17,
      openMarketBuyCount: 0,
      openMarketSaleCount: 2,
      optionExerciseCount: 3,
      awardCount: 0,
      distinctBuyers: 0,
      distinctSellers: 1,
      clusterSignal: 'NET_SELLING',
    },
    transactions: [
      {
        filingDate: '2026-12-08',
        transactionDate: '2026-12-07',
        accessionNumber: '0001104659-26-135696',
        securityTitle: 'Common Stock',
        insiderName: 'Taneja Vaibhav',
        isDirector: false,
        isOfficer: true,
        isTenPercentOwner: false,
        officerTitle: 'Chief Financial Officer',
        transactionCode: 'S',
        transactionCodeLabel: 'Open Market Sale',
        acquiredDisposedCode: 'D',
        shares: 2897.5,
        pricePerShare: 364.722,
        totalValueUsd: 1056782,
        sharesOwnedAfter: 29612.75,
        is10b51Plan: false,
        secUrl: 'https://www.sec.gov/edgar/browse/?CIK=0001318605',
      },
    ],
    edgarBrowseUrl: 'https://www.sec.gov/edgar/browse/?CIK=0001318605',
    previewTruncated: true,
    fullTransactionsAvailable: 6,
  },
};

export const FALLBACK_SEC_13F = {
  preview: true,
  endpoint: '/v1/sec/13f-holdings',
  data: {
    ok: true,
    managerSlug: 'berkshire',
    managerName: 'BERKSHIRE HATHAWAY INC (Offline Snapshot)',
    notablePrincipal: 'Warren Buffett / Greg Abel',
    cik: '0001067983',
    reportDate: '2026-09-30',
    filingDate: '2026-11-16',
    priorReportDate: '2026-06-30',
    totalPortfolioValueUsd: 304196581325,
    priorPortfolioValueUsd: 299253556246,
    totalUniquePositions: 30,
    diffSummary: {
      newBuysCount: 1,
      addedCount: 4,
      trimmedCount: 6,
      unchangedCount: 19,
      soldOutCount: 0,
    },
    holdings: [
      {
        cusip: '037833100',
        issuer: 'APPLE INC',
        titleOfClass: 'COM',
        putCall: null,
        valueUsd: 75901188420,
        shares: 227917808,
        weightPct: 24.9514,
        impliedPriceUsd: 333.02,
        diffStatus: 'UNCHANGED',
        shareChange: 0,
        shareChangePct: 0,
        valueChangeUsd: 9950891497,
      },
    ],
    soldOutPositions: [],
    secInfoTableUrl: 'https://www.sec.gov/edgar/browse/?CIK=0001067983',
    supportedManagerSlugsCount: 30,
    previewTruncated: true,
    fullHoldingsAvailable: 30,
  },
};

export const FALLBACK_SEC_FINANCIALS = {
  preview: true,
  endpoint: '/v1/sec/financials',
  data: {
    ok: true,
    ticker: 'NVDA',
    cik: '0001045810',
    companyName: 'NVIDIA CORP (Offline Snapshot)',
    period: 'annual',
    currency: 'USD',
    periodsReturned: 5,
    latest: {
      periodEnd: '2026-01-25',
      fiscalPeriod: 'FY',
      filedDate: '2026-02-25',
      form: '10-K',
      revenueUsd: 215938000000,
      operatingIncomeUsd: 130387000000,
      netIncomeUsd: 120067000000,
      epsDiluted: 4.9,
      operatingCashFlowUsd: 102718000000,
      assetsUsd: 206803000000,
      liabilitiesUsd: 49510000000,
      stockholdersEquityUsd: 157293000000,
      cashAndEquivalentsUsd: 10605000000,
      netMarginPct: 55.6,
      operatingMarginPct: 60.38,
      revenueYoYGrowthPct: 65.47,
      debtToEquity: 0.31,
    },
    statements: [
      {
        periodEnd: '2026-01-25',
        fiscalPeriod: 'FY',
        filedDate: '2026-02-25',
        form: '10-K',
        revenueUsd: 215938000000,
        operatingIncomeUsd: 130387000000,
        netIncomeUsd: 120067000000,
        epsDiluted: 4.9,
        operatingCashFlowUsd: 102718000000,
        cashAndEquivalentsUsd: 10605000000,
        netMarginPct: 55.6,
        operatingMarginPct: 60.38,
        revenueYoYGrowthPct: 65.47,
        debtToEquity: 0.31,
      },
    ],
    source: 'SEC EDGAR XBRL companyconcept',
    previewTruncated: true,
    fullPeriodsAvailable: 5,
  },
};

export const FALLBACK_SEC_SCREENER = {
  preview: true,
  endpoint: '/v1/sec/screener',
  data: {
    ok: true,
    metric: 'Revenues',
    requestedPeriod: 'CY2025',
    resolvedPeriod: 'CY2025',
    unit: 'USD',
    totalCompaniesReported: 4412,
    returnedCount: 10,
    results: [
      {
        rank: 1,
        cik: '0001018724',
        entityName: 'AMAZON.COM, INC.',
        valueUsd: 716924000000,
        periodEnd: '2025-12-31',
        location: 'US-WA',
        gaapTag: 'RevenueFromContractWithCustomerExcludingAssessedTax',
      },
    ],
    source: 'SEC EDGAR XBRL Frames API',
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

export function unwrapSecPayload(payload) {
  const data =
    payload && typeof payload.data === 'object' && payload.data !== null
      ? payload.data
      : payload || {};
  const isTruncated = Boolean(payload?.preview || data?.previewTruncated);
  return { data, isTruncated, upgrade: payload?._upgrade || null };
}

export function formatUsdCompact(num) {
  if (num === null || num === undefined || num === '') return '—';
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '$0';
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1e12) return `${sign}$${(abs / 1e12).toFixed(2)}T`;
  if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${sign}$${(abs / 1e3).toFixed(1)}K`;
  return `${sign}$${abs.toFixed(abs >= 100 ? 0 : 2)}`;
}

export function formatSignedUsdCompact(num) {
  if (num === null || num === undefined || num === '') return '—';
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '$0';
  const formatted = formatUsdCompact(Math.abs(n));
  return n > 0 ? `+${formatted}` : `-${formatted}`;
}

export function formatNumberCompact(num) {
  if (num === null || num === undefined || num === '') return '—';
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1e9) return `${sign}${(abs / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sign}${(abs / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${sign}${(abs / 1e3).toFixed(1)}K`;
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function formatPct(num, signed = false) {
  if (num === null || num === undefined || num === '') return '—';
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  const prefix = signed && n > 0 ? '+' : '';
  return `${prefix}${n.toFixed(2)}%`;
}

export function formatSharePrice(num) {
  if (num === null || num === undefined || num === '') return '—';
  const n = Number(num);
  if (!Number.isFinite(n) || n <= 0) return '—';
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function buildSecEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/sec/' : '/v1/preview/sec/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  if (paid && !sp.has('limit')) {
    if (resource === '13f-holdings') sp.set('limit', '50');
    else if (resource === 'financials') sp.set('limit', '10');
    else sp.set('limit', '25');
  }
  const qs = sp.toString();
  return `${SEC_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function getSecCodeSnippets(state = {}) {
  const ticker = String(state.insiderTicker || 'TSLA').toUpperCase().replace(/[^A-Z0-9.-]/g, '') || 'TSLA';
  const manager = String(state.manager || 'berkshire').toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'berkshire';
  const finTicker = String(state.financialsTicker || 'NVDA').toUpperCase().replace(/[^A-Z0-9.-]/g, '') || 'NVDA';
  const metric = String(state.metric || 'Revenues');
  const period = String(state.screenerPeriod || 'CY2025');

  return {
    curl: `# 1. Zero-Signup Free Live Preview (top 3 rows, zero API key)
curl -sS "${SEC_API_ORIGIN}/v1/preview/sec/insider-trades?ticker=${ticker}"
curl -sS "${SEC_API_ORIGIN}/v1/preview/sec/13f-holdings?manager=${manager}"
curl -sS "${SEC_API_ORIGIN}/v1/preview/sec/financials?ticker=${finTicker}"
curl -sS "${SEC_API_ORIGIN}/v1/preview/sec/screener?metric=${metric}&period=${period}"

# 2. Uncapped Pro Data (Polar $19/mo All-Access Key unlocks all 112 APIs, or RapidAPI #6)
curl -sS "${SEC_API_ORIGIN}/v1/sec/insider-trades?ticker=${ticker}&limit=25" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"

curl -sS "${SEC_API_ORIGIN}/v1/sec/13f-holdings?manager=${manager}&limit=50" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"`,

    python: `# Zero-dependency Python 3.9+ (or clone ${SEC_CTAS.starterBotUrl})
import json, os, urllib.request

BASE = "${SEC_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Optional: Polar $19/mo All-Access Key

def sec_get(path: str):
    prefix = "/v1/sec/" if API_KEY else "/v1/preview/sec/"
    req = urllib.request.Request(f"{BASE}{prefix}{path}")
    if API_KEY:
        req.add_header("X-Webin-Api-Key", API_KEY)
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

insiders = sec_get("insider-trades?ticker=${ticker}")
print("${ticker} Cluster Signal:", insiders["summary"]["clusterSignal"],
      "Net Flow:", insiders["summary"]["netInsiderFlowUsd"])

fund = sec_get("13f-holdings?manager=${manager}")
print(fund["managerName"], "| Portfolio $", fund["totalPortfolioValueUsd"],
      "| Diff:", fund["diffSummary"])

fin = sec_get("financials?ticker=${finTicker}")
print("${finTicker} Latest FY Revenue:", fin["latest"]["revenueUsd"],
      "Net Margin %:", fin["latest"]["netMarginPct"])`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// 1-Click Hosted MCPize #2 ($0 / $19 / $49 / $149) OR Direct Streamable HTTP with Polar Key
{
  "mcpServers": {
    "webin-sec-edgar-mcpize": {
      "type": "streamable-http",
      "url": "https://sec-edgar-insider-13f-gaap.mcpize.run/mcp"
    },
    "webin-sec-edgar-direct": {
      "type": "streamable-http",
      "url": "${SEC_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "WEBIN_API_YOUR_PRO_KEY"
      }
    }
  }
}
// Try asking Claude: "Check ${ticker} Form 4 insider cluster buys, ${manager} 13F QoQ diffs, and ${finTicker} GAAP margins."`,
  };
}

function insiderRoleLabel(tx) {
  if (tx?.officerTitle) return tx.officerTitle;
  const parts = [];
  if (tx?.isOfficer) parts.push('Officer');
  if (tx?.isDirector) parts.push('Director');
  if (tx?.isTenPercentOwner) parts.push('10% Owner');
  return parts.length ? parts.join(' · ') : 'Reporting Insider';
}

function clusterSignalClass(signal) {
  const s = String(signal || '').toUpperCase();
  if (s.includes('BUY')) return 'signal-buy';
  if (s.includes('SELL')) return 'signal-sell';
  if (s.includes('MIX')) return 'signal-warn';
  return 'signal-neutral';
}

function txCodeClass(code) {
  const c = String(code || '').toUpperCase();
  if (c === 'P') return 'signal-buy';
  if (c === 'S') return 'signal-sell';
  if (c === 'M' || c === 'A') return 'signal-warn';
  return 'signal-neutral';
}

function diffStatusClass(status) {
  const s = String(status || 'UNCHANGED').toUpperCase();
  if (s === 'NEW_BUY' || s === 'ADDED' || s === 'TRIMMED' || s === 'SOLD_OUT' || s === 'UNCHANGED') {
    return `diff-${s}`;
  }
  return 'signal-neutral';
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    insiderTicker: 'TSLA',
    manager: 'berkshire',
    financialsTicker: 'NVDA',
    metric: 'Revenues',
    screenerPeriod: 'CY2025',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('sec-status-pill');
    const sub = getEl('sec-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  async function fetchSecJson(resource, params) {
    const url = buildSecEndpointUrl(resource, params, state.apiKey);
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
    const snippets = getSecCodeSnippets(state);
    const pre = getEl('sec-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.sec-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-insider-ticker]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.insiderTicker === state.insiderTicker);
    });
    document.querySelectorAll('[data-manager-slug]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.managerSlug === state.manager);
    });
    document.querySelectorAll('[data-fin-ticker]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.finTicker === state.financialsTicker);
    });
    document.querySelectorAll('[data-screener-metric]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.screenerMetric === state.metric);
    });
  }

  function renderInsiderTrades(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSecPayload(payload);
    const summary = data.summary || {};
    const txs = Array.isArray(data.transactions) ? data.transactions : [];

    const companyLabel = data.companyName
      ? `${data.ticker || state.insiderTicker} · ${data.companyName}`
      : state.insiderTicker;
    getEl('sec-insider-company-badge').textContent = isFallback
      ? `${companyLabel} (Fallback)`
      : `${companyLabel} (CIK ${data.cik || '—'})`;

    const signal = summary.clusterSignal || 'NEUTRAL';
    const sigEl = getEl('kpi-insider-signal');
    sigEl.innerHTML = `<span class="signal-pill ${clusterSignalClass(signal)}">${escapeHtml(signal.replace(/_/g, ' '))}</span>`;
    getEl('kpi-insider-signal-sub').textContent =
      `${summary.distinctBuyers ?? 0} buyers · ${summary.distinctSellers ?? 0} sellers`;

    const netFlow = Number(summary.netInsiderFlowUsd ?? 0);
    const netEl = getEl('kpi-insider-net');
    netEl.textContent = formatSignedUsdCompact(netFlow);
    netEl.className = `telemetry-val ${netFlow > 0 ? 'pos-num' : netFlow < 0 ? 'neg-num' : ''}`;
    getEl('kpi-insider-net-sub').textContent = `Open-market net USD flow`;

    getEl('kpi-insider-buys').textContent = formatUsdCompact(summary.totalBuysUsd ?? 0);
    getEl('kpi-insider-buys-sub').textContent = `${summary.openMarketBuyCount ?? 0} open-market buy(s)`;

    getEl('kpi-insider-sales').textContent = formatUsdCompact(summary.totalSalesUsd ?? 0);
    getEl('kpi-insider-sales-sub').textContent =
      `${summary.openMarketSaleCount ?? 0} sale(s) · ${summary.optionExerciseCount ?? 0} exercise(s)`;

    const tbody = getEl('sec-insider-body');
    if (txs.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:20px;">No recent Form 4 transactions returned for this ticker.</td></tr>';
    } else {
      tbody.innerHTML = txs
        .map((tx) => {
          const val = Number(tx.totalValueUsd ?? 0);
          const valCls =
            tx.transactionCode === 'P' ? 'pos-num' : tx.transactionCode === 'S' ? 'neg-num' : '';
          const planTag = tx.is10b51Plan
            ? ' <span class="badge badge-platform" style="font-size:0.68rem;">10b5-1</span>'
            : '';
          const secLink = tx.secUrl
            ? `<a href="${escapeHtml(safeHref(tx.secUrl))}" target="_blank" rel="noopener" class="mono" style="font-size:0.75rem;">Form 4 XML &rarr;</a>`
            : '';
          return `<tr>
            <td class="mono" style="white-space:nowrap;">
              <div>${escapeHtml(tx.transactionDate || tx.filingDate || '—')}</div>
              <div style="font-size:0.73rem;color:var(--text-muted);">Filed ${escapeHtml(tx.filingDate || '—')}</div>
            </td>
            <td>
              <div style="font-weight:700;color:var(--text);">${escapeHtml(tx.insiderName || '—')}</div>
              <div style="font-size:0.77rem;color:var(--text-muted);">${escapeHtml(insiderRoleLabel(tx))}</div>
            </td>
            <td>
              <span class="signal-pill ${txCodeClass(tx.transactionCode)}">${escapeHtml(tx.transactionCode || '—')} · ${escapeHtml(tx.transactionCodeLabel || tx.acquiredDisposedCode || 'Filing')}</span>${planTag}
            </td>
            <td class="td-num">${formatNumberCompact(tx.shares)}</td>
            <td class="td-num">${formatSharePrice(tx.pricePerShare)}</td>
            <td class="td-num ${valCls}">
              <div>${val > 0 ? formatUsdCompact(val) : '—'}</div>
              <div>${secLink}</div>
            </td>
          </tr>`;
        })
        .join('');
    }

    const truncEl = getEl('sec-insider-truncation');
    const truncText = getEl('sec-insider-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      const avail = data.fullTransactionsAvailable ?? data.transactionCount ?? txs.length;
      truncText.innerHTML = `Showing top <strong>${txs.length} preview rows</strong> (${avail} parsed in recent Form 4 filings) — Unlock unlimited Form 4 history, 10b5-1 filters &amp; Discord/Slack insider alerts.`;
    }

    getEl('raw-sec-insider-json').textContent = JSON.stringify(payload, null, 2);
  }

  function render13FHoldings(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSecPayload(payload);
    const diff = data.diffSummary || {};
    const holdings = Array.isArray(data.holdings) ? data.holdings : [];

    const name = data.managerName || state.manager.toUpperCase();
    const principal = data.notablePrincipal ? ` · ${data.notablePrincipal}` : '';
    getEl('sec-13f-manager-badge').textContent = isFallback
      ? `${name} (Fallback)`
      : `${name}${principal}`;

    getEl('kpi-13f-aum').textContent = formatUsdCompact(data.totalPortfolioValueUsd);
    const aumDelta =
      data.totalPortfolioValueUsd != null && data.priorPortfolioValueUsd != null
        ? Number(data.totalPortfolioValueUsd) - Number(data.priorPortfolioValueUsd)
        : null;
    getEl('kpi-13f-aum-sub').textContent =
      aumDelta != null
        ? `QoQ ${formatSignedUsdCompact(aumDelta)} vs ${data.priorReportDate || 'prior Q'}`
        : `Report ${data.reportDate || '—'}`;

    getEl('kpi-13f-positions').textContent =
      data.totalUniquePositions != null ? Number(data.totalUniquePositions).toLocaleString('en-US') : '—';
    getEl('kpi-13f-positions-sub').textContent =
      `Filed ${data.filingDate || '—'} · Report ${data.reportDate || '—'}`;

    getEl('kpi-13f-buys').textContent = `+${diff.newBuysCount ?? 0} New / +${diff.addedCount ?? 0} Add`;
    getEl('kpi-13f-buys-sub').textContent = `QoQ accumulation signals`;

    getEl('kpi-13f-sells').textContent = `-${diff.trimmedCount ?? 0} Trim / ${diff.soldOutCount ?? 0} Exit`;
    getEl('kpi-13f-sells-sub').textContent = `${diff.unchangedCount ?? 0} unchanged positions`;

    const tbody = getEl('sec-13f-body');
    if (holdings.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:20px;">No 13F-HR holdings returned for this manager.</td></tr>';
    } else {
      tbody.innerHTML = holdings
        .map((h) => {
          const valDelta = Number(h.valueChangeUsd ?? 0);
          const valDeltaCls = valDelta > 0 ? 'pos-num' : valDelta < 0 ? 'neg-num' : '';
          const putCallBadge = h.putCall
            ? ` <span class="badge badge-x402" style="font-size:0.68rem;">${escapeHtml(h.putCall)}</span>`
            : '';
          const pctStr =
            h.shareChangePct != null && Number.isFinite(Number(h.shareChangePct))
              ? formatPct(h.shareChangePct, true)
              : '—';
          return `<tr>
            <td>
              <div style="font-weight:700;color:var(--text);">${escapeHtml(h.issuer || '—')}${putCallBadge}</div>
              <div class="mono" style="font-size:0.74rem;color:var(--text-muted);">CUSIP ${escapeHtml(h.cusip || '—')} · ${escapeHtml(h.titleOfClass || 'COM')}</div>
            </td>
            <td class="td-num" style="font-weight:700;">${formatUsdCompact(h.valueUsd)}</td>
            <td class="td-num">${formatPct(h.weightPct)}</td>
            <td class="td-num">${formatNumberCompact(h.shares)}</td>
            <td class="td-num">${formatSharePrice(h.impliedPriceUsd)}</td>
            <td><span class="signal-pill ${diffStatusClass(h.diffStatus)}">${escapeHtml(String(h.diffStatus || 'UNCHANGED').replace(/_/g, ' '))}</span></td>
            <td class="td-num ${valDeltaCls}">
              <div>${formatSignedUsdCompact(h.valueChangeUsd)}</div>
              <div style="font-size:0.74rem;color:var(--text-muted);">${pctStr} shs</div>
            </td>
          </tr>`;
        })
        .join('');
    }

    const truncEl = getEl('sec-13f-truncation');
    const truncText = getEl('sec-13f-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      const totalPos = data.fullHoldingsAvailable ?? data.totalUniquePositions ?? 41;
      truncText.innerHTML = `Showing top <strong>${holdings.length} preview rows</strong> of <strong>${Number(totalPos).toLocaleString('en-US')} holdings</strong> (41+ holdings across 30 legendary hedge funds &amp; any CIK) — Unlock all positions, sold-out exits &amp; Discord/Slack alerts.`;
    }

    getEl('raw-sec-13f-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderFinancials(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSecPayload(payload);
    const latest = data.latest || {};
    const rows = Array.isArray(data.statements) ? data.statements : [];

    const title = data.companyName
      ? `${data.ticker || state.financialsTicker} · ${data.companyName}`
      : state.financialsTicker;
    getEl('sec-fin-company-badge').textContent = isFallback ? `${title} (Fallback)` : title;

    getEl('kpi-fin-rev').textContent = formatUsdCompact(latest.revenueUsd);
    getEl('kpi-fin-rev-sub').textContent =
      latest.revenueYoYGrowthPct != null
        ? `YoY ${formatPct(latest.revenueYoYGrowthPct, true)} (${latest.fiscalPeriod || 'FY'} ${latest.periodEnd || ''})`
        : `Period end ${latest.periodEnd || '—'}`;

    getEl('kpi-fin-net').textContent = formatUsdCompact(latest.netIncomeUsd);
    getEl('kpi-fin-net-sub').textContent =
      `Net Margin ${formatPct(latest.netMarginPct)} · Op Margin ${formatPct(latest.operatingMarginPct)}`;

    getEl('kpi-fin-eps').textContent =
      latest.epsDiluted != null ? `$${Number(latest.epsDiluted).toFixed(2)}` : '—';
    getEl('kpi-fin-eps-sub').textContent =
      `OCF ${formatUsdCompact(latest.operatingCashFlowUsd)}`;

    getEl('kpi-fin-cash').textContent = formatUsdCompact(latest.cashAndEquivalentsUsd);
    getEl('kpi-fin-cash-sub').textContent =
      `Debt/Equity ${latest.debtToEquity != null ? `${Number(latest.debtToEquity).toFixed(2)}x` : '—'}`;

    const tbody = getEl('sec-fin-body');
    if (rows.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:20px;">No XBRL GAAP statements returned for this ticker.</td></tr>';
    } else {
      tbody.innerHTML = rows
        .map((s) => {
          const yoy = Number(s.revenueYoYGrowthPct);
          const yoyCls = Number.isFinite(yoy) ? (yoy >= 0 ? 'pos-num' : 'neg-num') : '';
          return `<tr>
            <td class="mono" style="white-space:nowrap;">
              <strong>${escapeHtml(s.periodEnd || '—')}</strong>
              <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(s.form || '10-K')} · ${escapeHtml(s.fiscalPeriod || 'FY')}</div>
            </td>
            <td class="td-num" style="font-weight:700;">${formatUsdCompact(s.revenueUsd)}</td>
            <td class="td-num ${yoyCls}">${formatPct(s.revenueYoYGrowthPct, true)}</td>
            <td class="td-num">${formatUsdCompact(s.operatingIncomeUsd)}</td>
            <td class="td-num pos-num">${formatUsdCompact(s.netIncomeUsd)}</td>
            <td class="td-num">${formatPct(s.netMarginPct)}</td>
            <td class="td-num">${s.epsDiluted != null ? `$${Number(s.epsDiluted).toFixed(2)}` : '—'}</td>
            <td class="td-num">${formatUsdCompact(s.operatingCashFlowUsd)}</td>
          </tr>`;
        })
        .join('');
    }

    const truncEl = getEl('sec-fin-truncation');
    const truncText = getEl('sec-fin-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      const avail = data.fullPeriodsAvailable ?? data.periodsReturned ?? rows.length;
      truncText.innerHTML = `Showing top <strong>${rows.length} fiscal years</strong> (${avail}+ multi-year annual &amp; quarterly XBRL periods available) — Unlock full historical statements &amp; ratios.`;
    }

    getEl('raw-sec-fin-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderScreener(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSecPayload(payload);
    const rows = Array.isArray(data.results) ? data.results : [];

    const totalCos = data.totalCompaniesReported != null
      ? Number(data.totalCompaniesReported).toLocaleString('en-US')
      : '4,400+';
    getEl('sec-screener-badge').textContent = isFallback
      ? `${data.metric || state.metric} · Offline Snapshot`
      : `${data.metric || state.metric} · ${data.resolvedPeriod || state.screenerPeriod} · ${totalCos} US Filers`;

    const tbody = getEl('sec-screener-body');
    if (rows.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:20px;">No XBRL screener rows returned for this metric/period.</td></tr>';
    } else {
      tbody.innerHTML = rows
        .map((r) => `<tr>
          <td class="mono" style="font-weight:700;">#${escapeHtml(r.rank ?? '—')}</td>
          <td>
            <div style="font-weight:700;color:var(--text);">${escapeHtml(r.entityName || '—')}</div>
            <div class="mono" style="font-size:0.74rem;color:var(--text-muted);">CIK ${escapeHtml(r.cik || '—')}</div>
          </td>
          <td class="td-num pos-num" style="font-weight:700;">${formatUsdCompact(r.valueUsd)}</td>
          <td class="mono">${escapeHtml(r.periodEnd || '—')}</td>
          <td class="mono">${escapeHtml(r.location || '—')}</td>
          <td class="mono" style="font-size:0.76rem;color:var(--text-secondary);">${escapeHtml(r.gaapTag || data.metric || '—')}</td>
        </tr>`)
        .join('');
    }

    const truncEl = getEl('sec-screener-truncation');
    const truncText = getEl('sec-screener-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing top <strong>${rows.length} of ${totalCos} US public companies</strong> ranked by <code>${escapeHtml(data.metric || state.metric)}</code> — Unlock top-100 ranked screens across 4,400+ SEC filers.`;
    }

    getEl('raw-sec-screener-json').textContent = JSON.stringify(payload, null, 2);
  }

  function showError(msg) {
    const box = getEl('sec-error-banner');
    const txt = getEl('sec-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('sec-error-banner');
    if (box) box.hidden = true;
  }

  async function loadInsider(ticker) {
    state.insiderTicker = String(ticker || 'TSLA').trim().toUpperCase() || 'TSLA';
    const inp = getEl('input-insider-ticker');
    if (inp) inp.value = state.insiderTicker;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-insider-search');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchSecJson('insider-trades', { ticker: state.insiderTicker });
      renderInsiderTrades(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Insider trades lookup failed for ${state.insiderTicker}: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Scan Form 4'; }
    }
  }

  async function load13F(manager) {
    state.manager = String(manager || 'berkshire').trim().toLowerCase() || 'berkshire';
    const sel = getEl('select-13f-manager');
    if (sel && [...sel.options].some((o) => o.value === state.manager)) {
      sel.value = state.manager;
    }
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-13f-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchSecJson('13f-holdings', { manager: state.manager });
      render13FHoldings(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`13F holdings lookup failed for "${state.manager}": ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Load 13F Diffs'; }
    }
  }

  async function loadFinancials(ticker) {
    state.financialsTicker = String(ticker || 'NVDA').trim().toUpperCase() || 'NVDA';
    const inp = getEl('input-fin-ticker');
    if (inp) inp.value = state.financialsTicker;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-fin-search');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchSecJson('financials', { ticker: state.financialsTicker });
      renderFinancials(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`GAAP financials lookup failed for ${state.financialsTicker}: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Load GAAP'; }
    }
  }

  async function loadScreener(metric, period) {
    state.metric = metric || state.metric || 'Revenues';
    state.screenerPeriod = period || state.screenerPeriod || 'CY2025';
    const selMetric = getEl('select-screener-metric');
    const selPeriod = getEl('select-screener-period');
    if (selMetric) selMetric.value = state.metric;
    if (selPeriod) selPeriod.value = state.screenerPeriod;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-screener-run');
    if (btn) { btn.disabled = true; btn.textContent = 'Running...'; }
    try {
      const json = await fetchSecJson('screener', {
        metric: state.metric,
        period: state.screenerPeriod,
      });
      renderScreener(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`XBRL screener failed for ${state.metric} (${state.screenerPeriod}): ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Run Screen'; }
    }
  }

  async function refreshAllSecFeeds() {
    const refreshBtn = getEl('btn-sec-refresh-all');
    if (refreshBtn) {
      refreshBtn.disabled = true;
      refreshBtn.textContent = 'Syncing SEC EDGAR...';
    }
    const modeLabel = state.apiKey ? 'Uncapped Pro Key' : 'Live Free Preview';
    setStatus('loading', 'Querying SEC EDGAR', `Fetching Form 4, 13F-HR, XBRL GAAP & Frames (${modeLabel})...`);
    const t0 = performance.now();

    try {
      const [insiderRes, f13Res, finRes, screenRes] = await Promise.all([
        fetchSecJson('insider-trades', { ticker: state.insiderTicker }),
        fetchSecJson('13f-holdings', { manager: state.manager }),
        fetchSecJson('financials', { ticker: state.financialsTicker }),
        fetchSecJson('screener', { metric: state.metric, period: state.screenerPeriod }),
      ]);
      const elapsed = Math.round(performance.now() - t0);
      renderInsiderTrades(insiderRes, false);
      render13FHoldings(f13Res, false);
      renderFinancials(finRes, false);
      renderScreener(screenRes, false);
      clearError();
      const updatedUtc = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
      setStatus(
        'live',
        state.apiKey ? 'Pro Key Active (Uncapped)' : 'Live SEC EDGAR Edge',
        `${elapsed} ms parallel RTT · 4 feeds synced · ${updatedUtc}`
      );
    } catch (err) {
      if (state.apiKey && (err.status === 401 || err.status === 402 || err.status === 403)) {
        showError(
          `X-Webin-Api-Key rejected (HTTP ${err.status}). Verify your key or subscribe via Polar ($19/mo All-Access) — click "Clear Key" to return to zero-signup preview mode.`
        );
        setStatus('error', `Key Rejected (${err.status})`, 'Check X-Webin-Api-Key or switch back to free preview');
      } else {
        renderInsiderTrades(FALLBACK_SEC_INSIDER, true);
        render13FHoldings(FALLBACK_SEC_13F, true);
        renderFinancials(FALLBACK_SEC_FINANCIALS, true);
        renderScreener(FALLBACK_SEC_SCREENER, true);
        showError(
          `Live SEC EDGAR edge fetch failed (${err.message}). Showing offline fallback snapshot — click Refresh All Feeds to retry.`
        );
        setStatus('fallback', 'Offline Fallback', 'Could not reach Cloudflare Workers edge — retry anytime');
      }
    } finally {
      if (refreshBtn) {
        refreshBtn.disabled = false;
        refreshBtn.textContent = 'Refresh All Feeds';
      }
    }
  }

  // Wire controls
  getEl('btn-sec-refresh-all')?.addEventListener('click', refreshAllSecFeeds);
  getEl('btn-sec-retry')?.addEventListener('click', refreshAllSecFeeds);

  getEl('btn-insider-search')?.addEventListener('click', () => {
    loadInsider(getEl('input-insider-ticker')?.value);
  });
  getEl('input-insider-ticker')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loadInsider(e.target.value);
  });
  document.querySelectorAll('[data-insider-ticker]').forEach((btn) => {
    btn.addEventListener('click', () => loadInsider(btn.dataset.insiderTicker));
  });

  getEl('select-13f-manager')?.addEventListener('change', (e) => {
    load13F(e.target.value);
  });
  getEl('btn-13f-load')?.addEventListener('click', () => {
    const custom = getEl('input-13f-custom')?.value?.trim();
    load13F(custom || getEl('select-13f-manager')?.value);
  });
  getEl('input-13f-custom')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) load13F(e.target.value.trim());
  });
  document.querySelectorAll('[data-manager-slug]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const custom = getEl('input-13f-custom');
      if (custom) custom.value = '';
      load13F(btn.dataset.managerSlug);
    });
  });

  getEl('btn-fin-search')?.addEventListener('click', () => {
    loadFinancials(getEl('input-fin-ticker')?.value);
  });
  getEl('input-fin-ticker')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loadFinancials(e.target.value);
  });
  document.querySelectorAll('[data-fin-ticker]').forEach((btn) => {
    btn.addEventListener('click', () => loadFinancials(btn.dataset.finTicker));
  });

  getEl('btn-screener-run')?.addEventListener('click', () => {
    loadScreener(getEl('select-screener-metric')?.value, getEl('select-screener-period')?.value);
  });
  getEl('select-screener-metric')?.addEventListener('change', (e) => {
    loadScreener(e.target.value, getEl('select-screener-period')?.value);
  });
  getEl('select-screener-period')?.addEventListener('change', (e) => {
    loadScreener(getEl('select-screener-metric')?.value, e.target.value);
  });
  document.querySelectorAll('[data-screener-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      loadScreener(btn.dataset.screenerMetric, getEl('select-screener-period')?.value);
    });
  });

  // Optional X-Webin-Api-Key drawer (in-memory only, never persisted or logged externally)
  getEl('btn-apply-sec-key')?.addEventListener('click', () => {
    const raw = getEl('input-sec-api-key')?.value?.trim() || '';
    state.apiKey = raw;
    const badge = getEl('sec-key-mode-badge');
    if (badge) {
      badge.textContent = raw ? 'Pro Key Armed (Uncapped /v1/sec/*)' : 'Free Preview Mode (Top 3 Rows)';
      badge.className = raw ? 'badge badge-mor' : 'badge badge-x402';
    }
    refreshAllSecFeeds();
  });

  getEl('btn-clear-sec-key')?.addEventListener('click', () => {
    state.apiKey = '';
    const inp = getEl('input-sec-api-key');
    if (inp) inp.value = '';
    const badge = getEl('sec-key-mode-badge');
    if (badge) {
      badge.textContent = 'Free Preview Mode (Top 3 Rows)';
      badge.className = 'badge badge-x402';
    }
    refreshAllSecFeeds();
  });

  // Code snippet tabs + copy
  document.querySelectorAll('.sec-code-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeSnippetLang = btn.dataset.lang || 'curl';
      updateSnippetPanel();
    });
  });

  getEl('btn-copy-sec-code')?.addEventListener('click', async () => {
    const snippets = getSecCodeSnippets(state);
    const text = snippets[state.activeSnippetLang] || snippets.curl;
    const btn = getEl('btn-copy-sec-code');
    try {
      await navigator.clipboard.writeText(text);
      if (btn) {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 1600);
      }
    } catch {
      if (btn) btn.textContent = 'Select & Copy';
    }
  });

  // Initial load
  syncActiveChips();
  updateSnippetPanel();
  refreshAllSecFeeds();
}
