// Webin Studio — Live Polymarket × Kalshi × Manifold Arbitrage & Perp Funding Radar
// Connects directly to Cloudflare Workers /v1/preview/* edge endpoints (zero signup, zero API key).

export const GATEWAY_ORIGIN = 'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev';
export const ODDS_PREVIEW_URL = `${GATEWAY_ORIGIN}/v1/preview/prediction-market-odds`;
export const FUNDING_PREVIEW_URL = `${GATEWAY_ORIGIN}/v1/preview/crypto-funding-pulse`;

export const ARBITRAGE_CTAS = {
  polarProApiUrl: 'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/mcp/webin-intelligence-security-suite',
  starterKitsUrl: 'https://github.com/webinstudio-plugins/webin-mcp-starter-kits',
};

export const FALLBACK_ODDS_SNAPSHOT = {
  preview: true,
  free: true,
  dataset: 'prediction-market-odds',
  cache: { status: 'FALLBACK', ttlSeconds: 300 },
  sample: {
    ok: true,
    generatedAt: '2026-12-14T00:00:00.000Z',
    latencyMs: 0,
    query: 'bitcoin',
    marketCount: 3,
    consensus: {
      simpleMeanProbability: 0.4433,
      simpleMeanPct: 44.33,
      weightedMeanProbability: 0.4612,
      weightedMeanPct: 46.12,
      minProbability: 0.41,
      maxProbability: 0.49,
      spreadPct: 8.0,
      venuesWithMatches: ['polymarket', 'kalshi', 'manifold'],
    },
    arbitrageSummary: {
      opportunityCount: 1,
      realMoneyPairCount: 1,
      bestSpreadBps: 800,
      bestSpreadPct: 8.0,
      bestGrossEdgeBps: 870,
      bestPair: {
        buyYesOn: 'polymarket',
        buyNoOn: 'kalshi',
        spreadBps: 800,
        grossEdgePct: 8.7,
        executionGrade: 'REAL_MONEY_PAIR',
      },
    },
    arbitrageOpportunities: [
      {
        pairId: 'polymarket:demo-yes__kalshi:demo-no',
        executionGrade: 'REAL_MONEY_PAIR',
        matchConfidence: 0.89,
        buyYesOn: 'polymarket',
        buyNoOn: 'kalshi',
        buyYesPrice: 0.41,
        buyNoPrice: 0.51,
        impliedCombinedCost: 0.92,
        spreadPct: 8.0,
        spreadBps: 800,
        grossEdgePct: 8.7,
        grossEdgeBps: 870,
        buyYesMarket: {
          venue: 'polymarket',
          title: 'Illustrative cached fallback: Bitcoin above threshold by month-end (offline mode)',
          yesProbability: 0.41,
          liquidityUsd: 425000,
          url: 'https://polymarket.com',
        },
        buyNoMarket: {
          venue: 'kalshi',
          title: 'Illustrative cached fallback: Bitcoin above threshold by month-end (offline mode)',
          yesProbability: 0.49,
          noProbability: 0.51,
          liquidityUsd: 185000,
          url: 'https://kalshi.com',
        },
      },
    ],
    markets: [
      {
        venue: 'polymarket',
        id: 'offline-poly',
        title: 'Offline fallback snapshot — click Refresh Live Feed when online',
        yesProbability: 0.41,
        yesProbabilityPct: 41.0,
        volumeUsd: 938000,
        liquidityUsd: 425000,
        closeTime: '2026-12-31T23:59:00Z',
        url: 'https://polymarket.com',
      },
      {
        venue: 'kalshi',
        id: 'offline-kalshi',
        title: 'Offline fallback snapshot — click Refresh Live Feed when online',
        yesProbability: 0.49,
        yesProbabilityPct: 49.0,
        volumeUsd: 310000,
        liquidityUsd: 185000,
        closeTime: '2026-12-31T23:59:00Z',
        url: 'https://kalshi.com',
      },
      {
        venue: 'manifold',
        id: 'offline-manifold',
        title: 'Offline fallback snapshot — click Refresh Live Feed when online',
        yesProbability: 0.43,
        yesProbabilityPct: 43.0,
        volumeUsd: 120000,
        liquidityUsd: 14500,
        closeTime: '2026-12-31T23:59:00Z',
        url: 'https://manifold.markets',
      },
    ],
    sources: {
      polymarket: { ok: false, status: 0 },
      kalshi: { ok: false, status: 0 },
      manifold: { ok: false, status: 0 },
      metaculus: { ok: false, status: 0 },
    },
  },
};

export const FALLBACK_FUNDING_SNAPSHOT = {
  preview: true,
  free: true,
  dataset: 'crypto-funding-pulse',
  cache: { status: 'FALLBACK', ttlSeconds: 300 },
  sample: {
    ok: true,
    generatedAt: '2026-12-14T00:00:00.000Z',
    latencyMs: 0,
    totalPerpsTracked: 235,
    sentiment: {
      index: 'Crypto Fear & Greed Index',
      value: 28,
      classification: 'Fear (Offline Snapshot)',
      updatedAt: '2026-12-14T00:00:00.000Z',
    },
    crossVenueArb: [
      {
        symbol: 'BTC',
        markPriceUsd: 88400,
        openInterestUsd: 2010000000,
        hyperliquidHourlyPct: -0.0017,
        hyperliquidAprPct: -14.89,
        okx8hPct: -0.0072,
        okxAprPct: -7.88,
        annualizedSpreadPct: -7.01,
        arbBias: 'LONG_HL_SHORT_OKX',
      },
      {
        symbol: 'ETH',
        markPriceUsd: 3120,
        openInterestUsd: 1120000000,
        hyperliquidHourlyPct: -0.0008,
        hyperliquidAprPct: -7.01,
        okx8hPct: -0.0018,
        okxAprPct: -1.97,
        annualizedSpreadPct: -5.04,
        arbBias: 'LONG_HL_SHORT_OKX',
      },
    ],
    topPositiveFunding: [
      { symbol: 'OP', markPriceUsd: 1.42, fundingHourlyPct: 0.00125, annualizedAprPct: 10.95, openInterestUsd: 1269852, volume24hUsd: 353493, maxLeverage: 5 },
    ],
    topNegativeFunding: [
      { symbol: 'UMA', markPriceUsd: 2.15, fundingHourlyPct: -0.0271, annualizedAprPct: -237.4, openInterestUsd: 341952, volume24hUsd: 382595, maxLeverage: 3 },
    ],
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

export function formatUsdCompact(num) {
  const n = Number(num);
  if (!Number.isFinite(n) || n === 0) return '$0';
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${sign}$${(abs / 1e3).toFixed(1)}K`;
  return `${sign}$${abs.toFixed(abs >= 100 ? 0 : 2)}`;
}

export function formatPriceUsd(num) {
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  if (n >= 1000) return `$${n.toLocaleString('en-US', { maximumFractionDigits: 1 })}`;
  if (n >= 1) return `$${n.toFixed(3)}`;
  return `$${n.toFixed(5)}`;
}

export function formatSignedPct(num, digits = 2) {
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  const sign = n > 0 ? '+' : '';
  return `${sign}${n.toFixed(digits)}%`;
}

export function computeBinaryArbEdge(yesPriceA, yesPriceB, feeBps = 50) {
  const a = Math.min(0.999, Math.max(0.001, Number(yesPriceA) || 0.42));
  const b = Math.min(0.999, Math.max(0.001, Number(yesPriceB) || 0.50));
  const buyYes = Math.min(a, b);
  const sellYes = Math.max(a, b);
  const buyNo = Number((1 - sellYes).toFixed(4));
  const combinedCost = Number((buyYes + buyNo).toFixed(4));
  const spreadProb = Number((sellYes - buyYes).toFixed(4));
  const spreadBps = Math.round(spreadProb * 10000);
  const grossEdgePct = combinedCost > 0 ? Number(((spreadProb / combinedCost) * 100).toFixed(2)) : 0;
  const grossEdgeBps = Math.round(grossEdgePct * 100);
  const netEdgeBps = grossEdgeBps - Math.max(0, Number(feeBps) || 0);
  return {
    buyYesPrice: buyYes,
    buyNoPrice: buyNo,
    combinedCost,
    spreadProb,
    spreadPct: Number((spreadProb * 100).toFixed(2)),
    spreadBps,
    grossEdgePct,
    grossEdgeBps,
    netEdgeBps,
    profitable: netEdgeBps > 0,
  };
}

export function getArbitrageCodeSnippets() {
  return {
    curl: `# 1. Free Live Preview (zero signup, zero API key)
curl -sS "${ODDS_PREVIEW_URL}"
curl -sS "${FUNDING_PREVIEW_URL}"

# 2. Full Pro API (25+ markets, arbitrary topics, full arbitrageOpportunities[])
# Get a $19/mo Pro API Key (Credit Card) or pay $0.005/call with Base USDC x402
curl -sS -X POST "${GATEWAY_ORIGIN}/v1/prediction-market-odds" \\
  -H "Content-Type: application/json" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY" \\
  -d '{"query":"fed rate cut 2026","limit":25}'

curl -sS -X POST "${GATEWAY_ORIGIN}/v1/crypto-funding-pulse" \\
  -H "Content-Type: application/json" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY" \\
  -d '{"symbol":"SOL","limit":25}'`,
    node: `// Node.js 20+ — Poll Polymarket × Kalshi × Manifold arbitrage + Hyperliquid/OKX funding
const API_KEY = process.env.WEBIN_API_KEY; // $19/mo Polar Pro (all 112 APIs)
const BASE = "${GATEWAY_ORIGIN}";

async function scanArbitrage(query = "fed rate") {
  const [oddsRes, fundingRes] = await Promise.all([
    fetch(\`\${BASE}/v1/prediction-market-odds\`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Webin-Api-Key": API_KEY,
      },
      body: JSON.stringify({ query, limit: 25 }),
    }),
    fetch(\`\${BASE}/v1/crypto-funding-pulse\`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Webin-Api-Key": API_KEY,
      },
      body: JSON.stringify({ symbol: "BTC", limit: 20 }),
    }),
  ]);

  const odds = await oddsRes.json();
  const funding = await fundingRes.json();

  for (const opp of odds.arbitrageOpportunities ?? []) {
    console.log(
      \`[ARB] +\${opp.spreadBps} bps | Buy YES on \${opp.buyYesOn} (\${opp.buyYesPrice}) + NO on \${opp.buyNoOn} (\${opp.buyNoPrice})\`
    );
  }
  console.log("Top Hyperliquid/OKX spread:", funding.crossVenueArb?.[0]);
}

scanArbitrage();`,
    python: `# Python 3.10+ (pip install requests)
import os, requests

BASE = "${GATEWAY_ORIGIN}"
HEADERS = {
    "Content-Type": "application/json",
    "X-Webin-Api-Key": os.environ["WEBIN_API_KEY"],  # $19/mo Polar Pro
}

odds = requests.post(
    f"{BASE}/v1/prediction-market-odds",
    headers=HEADERS,
    json={"query": "bitcoin 100k", "limit": 25},
    timeout=15,
).json()

print("Consensus YES:", odds["consensus"]["weightedMeanPct"], "%")
for opp in odds.get("arbitrageOpportunities", []):
    print(
        f"{opp['executionGrade']} | {opp['spreadBps']} bps | "
        f"YES@{opp['buyYesOn']} ({opp['buyYesPrice']}) + NO@{opp['buyNoOn']} ({opp['buyNoPrice']})"
    )

funding = requests.post(
    f"{BASE}/v1/crypto-funding-pulse",
    headers=HEADERS,
    json={"symbol": "ETH", "limit": 25},
    timeout=15,
).json()
print("Fear & Greed:", funding["sentiment"])`,
    mcp: `// Claude Desktop / Cursor / Windsurf (.cursor/mcp.json or claude_desktop_config.json)
// Connects 19 Grade-A MCP tools including webin_defi_prediction_intel & realtime_market_onchain_intel
{
  "mcpServers": {
    "webin-intelligence-suite": {
      "type": "streamable-http",
      "url": "https://webin-intelligence-security-suite.mcpize.run/mcp"
    },
    "webin-x402-direct": {
      "type": "streamable-http",
      "url": "${GATEWAY_ORIGIN}/mcp"
    }
  }
}`,
  };
}

function marketTitle({ url, title }) {
  const label = escapeHtml(title);
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) return label;
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${label}</a>`;
}

function venueClass(venue) {
  const v = String(venue || '').toLowerCase();
  if (v === 'polymarket') return 'venue-polymarket';
  if (v === 'kalshi') return 'venue-kalshi';
  if (v === 'manifold') return 'venue-manifold';
  return 'venue-metaculus';
}

function formatDateShort(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime()) || d.getUTCFullYear() > 2100) return 'Open / Perpetual';
  return d.toISOString().slice(0, 10);
}

// Browser Controller
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);
  const snippets = getArbitrageCodeSnippets();
  let activeSnippetLang = 'curl';
  let autoRefreshTimer = null;

  function setStatus(state, label, detail) {
    const pill = getEl('live-status-pill');
    const sub = getEl('live-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${state}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function renderOdds(payload, isFallback = false) {
    const sample = payload?.sample || payload || {};
    const consensus = sample.consensus || {};
    const arbSummary = sample.arbitrageSummary || {};
    const opps = Array.isArray(sample.arbitrageOpportunities) ? sample.arbitrageOpportunities : [];
    const markets = Array.isArray(sample.markets) ? sample.markets : [];

    getEl('kpi-weighted-yes').textContent =
      consensus.weightedMeanPct != null ? `${consensus.weightedMeanPct.toFixed(2)}%` : '—';
    getEl('kpi-weighted-sub').textContent =
      consensus.simpleMeanPct != null
        ? `Simple mean: ${consensus.simpleMeanPct.toFixed(2)}%`
        : 'Waiting for feed';

    const spreadPct = consensus.spreadPct;
    getEl('kpi-spread-pct').textContent =
      spreadPct != null ? `${spreadPct.toFixed(2)}%` : '—';
    getEl('kpi-spread-sub').textContent =
      spreadPct != null ? `${Math.round(spreadPct * 100).toLocaleString()} bps min-max range` : 'Cross-venue range';

    getEl('kpi-arb-count').textContent = String(arbSummary.opportunityCount ?? opps.length);
    getEl('kpi-arb-sub').textContent =
      arbSummary.bestSpreadBps > 0
        ? `Best: +${arbSummary.bestSpreadBps} bps (${arbSummary.realMoneyPairCount} real-money)`
        : 'Preview slice capped at 3 contracts';

    const venues = Array.isArray(consensus.venuesWithMatches) ? consensus.venuesWithMatches : [];
    getEl('kpi-venues-count').textContent = `${venues.length} ${isFallback ? 'in snapshot' : 'live'}`;
    getEl('kpi-venues-sub').textContent = venues.length ? venues.join(' · ') : 'Polymarket · Kalshi · Manifold';

    // Source health pills
    const sourcesEl = getEl('odds-source-pills');
    const sources = sample.sources || {};
    if (sourcesEl) {
      sourcesEl.innerHTML = Object.entries(sources)
        .map(([name, info]) => {
          const ok = Boolean(info?.ok);
          const cls = ok ? 'badge-mor' : 'badge-x402';
          const text = ok ? `${name} ${info.status || 200}` : `${name} offline`;
          return `<span class="badge ${cls}">${escapeHtml(text)}</span>`;
        })
        .join('');
    }

    // Arbitrage pairs table or smart empty-state
    const arbBody = getEl('arb-opportunities-body');
    const arbEmpty = getEl('arb-empty-notice');
    if (arbBody && arbEmpty) {
      if (opps.length > 0) {
        arbEmpty.hidden = true;
        arbBody.innerHTML = opps
          .map((opp) => {
            const yesLiq = opp.buyYesMarket?.liquidityUsd ?? 0;
            const noLiq = opp.buyNoMarket?.liquidityUsd ?? 0;
            const minLiq = Math.min(yesLiq, noLiq);
            const gradeCls = opp.executionGrade === 'REAL_MONEY_PAIR' ? 'badge-mor' : 'badge-x402';
            const gradeLabel = opp.executionGrade === 'REAL_MONEY_PAIR' ? 'REAL MONEY' : 'SIGNAL';
            return `<tr>
              <td><span class="badge ${gradeCls}">${gradeLabel}</span>${isFallback ? ' <span class="badge badge-x402">Fallback</span>' : ''}</td>
              <td>
                <div><span class="venue-tag ${venueClass(opp.buyYesOn)}">Buy YES · ${escapeHtml(opp.buyYesOn)}</span> <span class="mono">@ ${(Number(opp.buyYesPrice) * 100).toFixed(1)}¢</span></div>
                <div style="margin-top:4px;"><span class="venue-tag ${venueClass(opp.buyNoOn)}">Buy NO · ${escapeHtml(opp.buyNoOn)}</span> <span class="mono">@ ${(Number(opp.buyNoPrice) * 100).toFixed(1)}¢</span></div>
              </td>
              <td class="td-num pos-num">+${Number(opp.spreadBps || 0).toLocaleString()} bps</td>
              <td class="td-num pos-num">+${Number(opp.grossEdgePct || 0).toFixed(2)}%</td>
              <td class="td-num">${Number(opp.impliedCombinedCost || 0).toFixed(4)}</td>
              <td class="td-num">${formatUsdCompact(minLiq)}</td>
            </tr>`;
          })
          .join('');
      } else {
        arbEmpty.hidden = false;
        arbBody.innerHTML = '';
      }
    }

    // Live markets table
    const marketsBody = getEl('prediction-markets-body');
    if (marketsBody) {
      marketsBody.innerHTML = markets
        .map((m) => {
          const yesPct = Number(m.yesProbabilityPct ?? (Number(m.yesProbability || 0) * 100));
          const noPct = Math.max(0, 100 - yesPct);
          const barW = Math.min(100, Math.max(2, yesPct));
          return `<tr>
            <td><span class="venue-tag ${venueClass(m.venue)}">${escapeHtml(m.venue)}</span></td>
            <td>
              ${marketTitle(m)}
              <div class="mono" style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;">ID: ${escapeHtml(m.id)} · Closes ${escapeHtml(formatDateShort(m.closeTime))}</div>
            </td>
            <td>
              <div class="prob-bar-wrap">
                <span class="mono" style="min-width:52px;font-weight:700;">${yesPct.toFixed(1)}%</span>
                <div class="prob-bar-track" aria-hidden="true"><div class="prob-bar-fill" style="width:${barW}%"></div></div>
              </div>
            </td>
            <td class="td-num">${noPct.toFixed(1)}%</td>
            <td class="td-num">${formatUsdCompact(m.volumeUsd)}</td>
            <td class="td-num">${formatUsdCompact(m.liquidityUsd)}</td>
          </tr>`;
        })
        .join('');
    }

    // Raw JSON inspector
    const rawOdds = getEl('raw-odds-json');
    if (rawOdds) rawOdds.textContent = JSON.stringify(payload, null, 2);
  }

  function renderFunding(payload) {
    const sample = payload?.sample || payload || {};
    const sentiment = sample.sentiment || {};
    const arbRows = Array.isArray(sample.crossVenueArb) ? sample.crossVenueArb : [];
    const posRows = Array.isArray(sample.topPositiveFunding) ? sample.topPositiveFunding : [];
    const negRows = Array.isArray(sample.topNegativeFunding) ? sample.topNegativeFunding : [];

    getEl('kpi-fear-greed').textContent = sentiment.value != null ? `${sentiment.value} / 100` : '—';
    getEl('kpi-fear-greed-sub').textContent = sentiment.classification || 'Crypto Fear & Greed';

    getEl('kpi-perps-tracked').textContent = sample.totalPerpsTracked != null ? String(sample.totalPerpsTracked) : '—';
    getEl('kpi-perps-sub').textContent = 'Hyperliquid + OKX live contracts';

    const btc = sample.symbolDetail || arbRows[0];
    getEl('kpi-btc-mark').textContent = btc ? formatPriceUsd(btc.markPriceUsd) : '—';
    getEl('kpi-btc-sub').textContent = btc ? `OI ${formatUsdCompact(btc.openInterestUsd)}` : 'BTC-PERP';

    getEl('kpi-btc-spread').textContent = btc ? formatSignedPct(btc.annualizedSpreadPct, 2) : '—';
    getEl('kpi-btc-bias').textContent = btc?.arbBias ? btc.arbBias.replace(/_/g, ' ') : 'Cross-venue APR delta';

    const crossBody = getEl('funding-arb-body');
    if (crossBody) {
      crossBody.innerHTML = arbRows
        .map((r) => {
          const spreadCls = Number(r.annualizedSpreadPct) >= 0 ? 'pos-num' : 'neg-num';
          const hlCls = Number(r.hyperliquidAprPct) >= 0 ? 'pos-num' : 'neg-num';
          const okxCls = Number(r.okxAprPct) >= 0 ? 'pos-num' : 'neg-num';
          return `<tr>
            <td class="mono" style="font-weight:700;">${escapeHtml(r.symbol)}-PERP</td>
            <td class="td-num">${formatPriceUsd(r.markPriceUsd)}</td>
            <td class="td-num">${formatUsdCompact(r.openInterestUsd)}</td>
            <td class="td-num ${hlCls}">${formatSignedPct(r.hyperliquidAprPct)} <span style="color:var(--text-muted);font-weight:400;">(${formatSignedPct(r.hyperliquidHourlyPct, 4)}/h)</span></td>
            <td class="td-num ${okxCls}">${formatSignedPct(r.okxAprPct)} <span style="color:var(--text-muted);font-weight:400;">(${formatSignedPct(r.okx8hPct, 4)}/8h)</span></td>
            <td class="td-num ${spreadCls}">${formatSignedPct(r.annualizedSpreadPct)}</td>
            <td><span class="badge badge-platform">${escapeHtml(String(r.arbBias || '').replace(/_/g, ' '))}</span></td>
          </tr>`;
        })
        .join('');
    }

    const renderPerpTable = (rows, targetId, isPositive) => {
      const el = getEl(targetId);
      if (!el) return;
      el.innerHTML = rows
        .map((r) => `<tr>
          <td class="mono" style="font-weight:700;">${escapeHtml(r.symbol)} <span style="color:var(--text-muted);font-weight:400;">${r.maxLeverage ? `${r.maxLeverage}x` : ''}</span></td>
          <td class="td-num">${formatPriceUsd(r.markPriceUsd)}</td>
          <td class="td-num ${isPositive ? 'pos-num' : 'neg-num'}">${formatSignedPct(r.annualizedAprPct)}</td>
          <td class="td-num">${formatSignedPct(r.fundingHourlyPct, 4)}</td>
          <td class="td-num">${formatUsdCompact(r.openInterestUsd)}</td>
        </tr>`)
        .join('');
    };

    renderPerpTable(posRows, 'funding-pos-body', true);
    renderPerpTable(negRows, 'funding-neg-body', false);

    const rawFunding = getEl('raw-funding-json');
    if (rawFunding) rawFunding.textContent = JSON.stringify(payload, null, 2);
  }

  async function refreshLiveData(forceFresh = false) {
    const btn = getEl('btn-refresh-live');
    const banner = getEl('offline-banner');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Fetching Edge Feed...';
    }
    setStatus('loading', 'Syncing Edge', 'Querying Polymarket, Kalshi v2, Manifold, Hyperliquid & OKX...');
    const qs = forceFresh ? '?fresh=1' : '';
    const activeTrialKey = typeof window !== 'undefined' ? String(window.__webinTrialApiKey || '').trim() : '';
    const oddsUrl = activeTrialKey
      ? `${GATEWAY_ORIGIN}/v1/prediction-market-odds?q=bitcoin&limit=15`
      : `${ODDS_PREVIEW_URL}${qs}`;
    const fundingUrl = activeTrialKey
      ? `${GATEWAY_ORIGIN}/v1/crypto-funding-pulse?limit=15`
      : `${FUNDING_PREVIEW_URL}${qs}`;
    const reqHeaders = { Accept: 'application/json' };
    if (activeTrialKey) reqHeaders['X-Webin-Api-Key'] = activeTrialKey;
    const t0 = performance.now();

    try {
      const [oddsResp, fundingResp] = await Promise.all([
        fetch(oddsUrl, { headers: reqHeaders }),
        fetch(fundingUrl, { headers: reqHeaders }),
      ]);

      if (!oddsResp.ok || !fundingResp.ok) {
        throw new Error(`Edge returned HTTP ${oddsResp.status} / ${fundingResp.status}`);
      }

      const remHeader = fundingResp.headers.get('X-Webin-Trial-Remaining') ?? oddsResp.headers.get('X-Webin-Trial-Remaining');
      if (remHeader !== null && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') {
        window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: Number(remHeader) } }));
      }

      const [oddsData, fundingData] = await Promise.all([oddsResp.json(), fundingResp.json()]);
      const elapsed = Math.round(performance.now() - t0);
      renderOdds(oddsData, false);
      renderFunding(fundingData);
      if (banner) banner.hidden = true;

      const updatedUtc = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
      const cacheTag = activeTrialKey
        ? 'FULL PAID /v1/*'
        : `${oddsData?.cache?.status || 'LIVE'} / ${fundingData?.cache?.status || 'LIVE'}`;
      setStatus(
        'live',
        activeTrialKey ? 'Trial Key Active (Full Paid)' : 'Live Edge Connected',
        `${elapsed} ms RTT · ${cacheTag} · ${updatedUtc}`
      );
    } catch (err) {
      renderOdds(FALLBACK_ODDS_SNAPSHOT, true);
      renderFunding(FALLBACK_FUNDING_SNAPSHOT);
      if (banner) {
        banner.hidden = false;
        const msgEl = getEl('offline-banner-msg');
        if (msgEl) {
          msgEl.textContent = `Live edge fetch failed (${err?.message || 'network unreachable'}). Showing clearly labeled offline fallback snapshot — click Refresh Live Feed to retry.`;
        }
      }
      setStatus('fallback', 'Offline Fallback', 'Could not reach Cloudflare Workers edge — retry anytime');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Refresh Live Feed';
      }
    }
  }

  function updateSimulator() {
    const yesA = Number(getEl('sim-yes-a')?.value || 42) / 100;
    const yesB = Number(getEl('sim-yes-b')?.value || 51) / 100;
    const feeBps = Number(getEl('sim-fee-bps')?.value || 50);
    const out = computeBinaryArbEdge(yesA, yesB, feeBps);

    getEl('sim-out-spread').textContent = `+${out.spreadBps} bps (${out.spreadPct.toFixed(2)}%)`;
    getEl('sim-out-cost').textContent = `$${out.combinedCost.toFixed(4)} / $1.00 payout`;
    getEl('sim-out-gross').textContent = `+${out.grossEdgePct.toFixed(2)}% (+${out.grossEdgeBps} bps)`;
    const netEl = getEl('sim-out-net');
    if (netEl) {
      netEl.textContent = `${out.netEdgeBps >= 0 ? '+' : ''}${out.netEdgeBps} bps (${out.profitable ? 'PROFITABLE' : 'BELOW FEES'})`;
      netEl.className = `telemetry-val ${out.profitable ? 'pos-num' : 'neg-num'}`;
    }
  }

  function renderCodeTab(lang) {
    activeSnippetLang = lang;
    const pre = getEl('arb-code-pre');
    if (pre) pre.textContent = snippets[lang] || snippets.curl;
    document.querySelectorAll('.arb-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === lang));
    });
  }

  // Wire controls
  getEl('btn-refresh-live')?.addEventListener('click', () => refreshLiveData(true));
  getEl('btn-retry-offline')?.addEventListener('click', () => refreshLiveData(true));

  getEl('toggle-auto-refresh')?.addEventListener('change', (e) => {
    if (autoRefreshTimer) {
      clearInterval(autoRefreshTimer);
      autoRefreshTimer = null;
    }
    if (e.target.checked) {
      autoRefreshTimer = setInterval(() => refreshLiveData(false), 60_000);
    }
  });

  ['sim-yes-a', 'sim-yes-b', 'sim-fee-bps'].forEach((id) => {
    getEl(id)?.addEventListener('input', updateSimulator);
  });

  document.querySelectorAll('.arb-code-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderCodeTab(btn.dataset.lang));
  });

  getEl('btn-copy-arb-code')?.addEventListener('click', async () => {
    const text = snippets[activeSnippetLang] || '';
    const btn = getEl('btn-copy-arb-code');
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

  window.addEventListener('webin:trial-key-applied', () => {
    refreshLiveData(true);
  });

  // Initial render
  renderCodeTab('curl');
  updateSimulator();
  refreshLiveData(false);
}
