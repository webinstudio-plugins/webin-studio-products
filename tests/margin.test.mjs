import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  calculateUnitEconomics,
  formatMarginMarkdownReport,
  formatMoney,
  FREE_BATCH_PREVIEW_LIMIT,
  getPreset,
  MARGIN_ATTRIBUTION_FOOTER,
  MARGIN_AUDITOR_URL,
  MARGIN_PRO_POLAR_URL,
  MARKETPLACE_PRESETS,
  parseCsvBatch,
  SAMPLE_CSV_KRW,
  SAMPLE_CSV_USD,
  SAMPLE_SCENARIOS,
} from '../docs/js/margin-engine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(REPO_ROOT, 'docs');

// =========================================================================
// 1. MARKETPLACE PRESETS (5 REAL MARKETPLACES + CUSTOM)
// =========================================================================

test('Marketplace presets define exact built-in fee structures for all 5 platforms + custom', () => {
  const shopify = getPreset('shopify');
  assert.equal(shopify.platformFeePct, 0);
  assert.equal(shopify.paymentFeePct, 2.9);
  assert.equal(shopify.paymentFixedFee, 0.3);
  assert.equal(shopify.optionalFxFeePct, 1.5);
  assert.equal(shopify.currency, 'USD');

  const amazon = getPreset('amazon_fba');
  assert.equal(amazon.platformFeePct, 15.0);
  assert.ok(amazon.fulfillmentFee > 0, 'Amazon FBA must include fulfillment fee');
  assert.ok(amazon.shippingCost > 0, 'Amazon FBA must include inbound/storage cost');
  assert.ok(amazon.returnRatePct > 0, 'Amazon FBA must include return allowance');

  const coupang = getPreset('coupang');
  assert.equal(coupang.platformFeePct, 10.8);
  assert.equal(coupang.vatPct, 10.0);
  assert.equal(coupang.vatMode, 'inclusive');
  assert.equal(coupang.currency, 'KRW');
  assert.ok(coupang.shippingCost >= 2500);

  const smartstore = getPreset('smartstore');
  assert.equal(smartstore.platformFeePct + smartstore.paymentFeePct, 5.5);
  assert.equal(smartstore.vatPct, 10.0);
  assert.equal(smartstore.vatMode, 'inclusive');
  assert.equal(smartstore.currency, 'KRW');

  const woo = getPreset('woocommerce');
  assert.equal(woo.platformFeePct, 0);
  assert.equal(woo.paymentFeePct, 3.2);
  assert.ok(woo.shippingCost > 0);

  const custom = getPreset('custom');
  assert.equal(custom.id, 'custom');
  assert.ok(Object.keys(MARKETPLACE_PRESETS).length >= 6);
});

// =========================================================================
// 2. UNIT ECONOMICS, VAT INCLUSIVE VS EXCLUSIVE, BREAK-EVEN ROAS & CPA
// =========================================================================

test('VAT inclusive vs exclusive math computes exact net revenue, VAT, and net profit delta', () => {
  const base = {
    sellingPrice: 100,
    cogs: 30,
    shippingCost: 5,
    adSpend: 10,
    platformFeePct: 10,
    paymentFeePct: 0,
    paymentFixedFee: 0,
    fxFeePct: 0,
    returnRatePct: 0,
    vatPct: 10,
    monthlyOrders: 100,
    currency: 'USD',
  };

  // VAT Inclusive: 100 / 1.1 = 90.91 net revenue, 9.09 VAT deducted from seller proceeds
  const incl = calculateUnitEconomics({ ...base, vatMode: 'inclusive' });
  assert.equal(incl.netRevenueExVat, 90.91);
  assert.equal(incl.vatAmount, 9.09);
  assert.equal(incl.vatDeduction, 9.09);
  assert.equal(incl.customerTotal, 100);
  assert.equal(incl.platformFee, 10);
  // Profit before ads = 90.91 - 10 - 30 - 5 = 45.91
  assert.equal(incl.profitBeforeAds, 45.91);
  assert.equal(incl.netProfit, 35.91);
  assert.equal(incl.netMarginPct, 35.91);

  // VAT Exclusive: buyer pays 110 (10 pass-through), seller keeps full 100 ex-VAT revenue
  const excl = calculateUnitEconomics({ ...base, vatMode: 'exclusive' });
  assert.equal(excl.netRevenueExVat, 100);
  assert.equal(excl.vatAmount, 10);
  assert.equal(excl.vatDeduction, 0);
  assert.equal(excl.customerTotal, 110);
  assert.equal(excl.profitBeforeAds, 55);
  assert.equal(excl.netProfit, 45);
  assert.equal(excl.netMarginPct, 45);

  // Exclusive yields strictly higher profit than inclusive at the same listed price
  assert.ok(excl.netProfit > incl.netProfit);
});

test('Shopify + Stripe with optional 1.5% FX fee, Break-Even ROAS, Max CPA, and Break-Even Price', () => {
  const res = calculateUnitEconomics({
    ...getPreset('shopify'),
    sellingPrice: 50,
    cogs: 10,
    shippingCost: 5,
    adSpend: 12,
    fxFeePct: 1.5,
    returnRatePct: 2,
    monthlyOrders: 200,
  });

  // Payment fee = 50 * 0.029 + 0.30 = 1.75; FX = 50 * 0.015 = 0.75; Returns = 1.00
  assert.equal(res.paymentFee, 1.75);
  assert.equal(res.fxFee, 0.75);
  assert.equal(res.totalFees, 2.5);
  assert.equal(res.returnAllowance, 1.0);
  // Profit before ads = 50 - 10 - 5 - 2.5 - 1.0 = 31.50
  assert.equal(res.profitBeforeAds, 31.5);
  assert.equal(res.breakEvenCpa, 31.5);
  // Break-Even ROAS = 50 / 31.50 = 1.5873 -> 1.59
  assert.equal(res.breakEvenRoas, 1.59);
  assert.equal(res.netProfit, 19.5);
  assert.equal(res.netMarginPct, 39);
  assert.equal(res.monthlyNetProfit, 3900);
  assert.equal(res.status, 'HEALTHY');

  // Verify closed-form Break-Even Selling Price yields ~0 net profit when plugged back in
  assert.ok(res.breakEvenPrice !== null && res.breakEvenPrice < 50);
  const atBreakEven = calculateUnitEconomics({
    ...getPreset('shopify'),
    sellingPrice: res.breakEvenPrice,
    cogs: 10,
    shippingCost: 5,
    adSpend: 12,
    fxFeePct: 1.5,
    returnRatePct: 2,
  });
  assert.ok(Math.abs(atBreakEven.netProfit) <= 0.02, `Expected ~0 net profit at break-even price, got ${atBreakEven.netProfit}`);
});

test('Verdict detection: HEALTHY, THIN MARGIN, and BLEEDING CASH (including negative profit before ads)', () => {
  // Sample 1: Shopify $49 DTC -> HEALTHY
  const s1 = calculateUnitEconomics(SAMPLE_SCENARIOS.shopify_dtc);
  assert.equal(s1.status, 'HEALTHY');
  assert.ok(s1.netMarginPct >= 15);
  assert.ok(s1.breakEvenRoas > 1 && s1.breakEvenRoas < 2.5);

  // Sample 2: Amazon $39 FBA -> THIN MARGIN
  const s2 = calculateUnitEconomics(SAMPLE_SCENARIOS.amazon_fba);
  assert.equal(s2.status, 'THIN MARGIN');
  assert.ok(s2.netMarginPct > 0 && s2.netMarginPct < 15);

  // Sample 3: Coupang 29,900원 -> BLEEDING CASH (classic ROAS illusion)
  const s3 = calculateUnitEconomics(SAMPLE_SCENARIOS.coupang_kr);
  assert.equal(s3.status, 'BLEEDING CASH');
  assert.equal(s3.isProfitable, false);
  assert.ok(s3.netProfit < 0);
  assert.ok(s3.monthlyNetProfit < 0);
  assert.ok(s3.breakEvenRoas > s3.currentRoas, 'Break-even ROAS must exceed current ROAS when bleeding on ads');

  // Sample 4: SmartStore 35,000원 -> HEALTHY
  const s4 = calculateUnitEconomics(SAMPLE_SCENARIOS.smartstore_kr);
  assert.equal(s4.status, 'HEALTHY');
  assert.ok(s4.netProfit > 0);
  assert.equal(s4.currency, 'KRW');

  // Extreme bleeding: COGS + fees alone exceed selling price (profitBeforeAds < 0)
  const severe = calculateUnitEconomics({
    sellingPrice: 20,
    cogs: 18,
    shippingCost: 5,
    platformFeePct: 15,
    adSpend: 5,
  });
  assert.equal(severe.status, 'BLEEDING CASH');
  assert.ok(severe.profitBeforeAds < 0);
  assert.equal(severe.breakEvenRoas, null, 'Break-Even ROAS must be null when unprofitable before ads');
  assert.equal(severe.breakEvenCpa, 0, 'Max Profitable CPA must floor at 0');
});

// =========================================================================
// 3. MULTI-SKU CSV BATCH LEAK AUDITOR
// =========================================================================

test('parseCsvBatch audits USD and KRW multi-SKU CSVs, detects bleeding SKUs, and totals monthly leakage', () => {
  const usdBatch = parseCsvBatch(SAMPLE_CSV_USD, getPreset('shopify'));
  assert.equal(usdBatch.mode, 'batch');
  assert.equal(usdBatch.totalSkus, 6);
  assert.equal(usdBatch.freePreviewLimit, FREE_BATCH_PREVIEW_LIMIT);
  assert.ok(usdBatch.bleedingCount >= 2, `Expected >= 2 bleeding SKUs in USD sample, got ${usdBatch.bleedingCount}`);
  assert.ok(usdBatch.totalMonthlyLeakage > 0, 'Must compute positive total monthly leakage cash figure');
  assert.ok(usdBatch.topBleedingSku !== null);
  assert.equal(usdBatch.topBleedingSku.sku, usdBatch.bleedingSkus[0].sku);

  // Verify bleeding SKUs sorted worst monthly loss first
  for (let i = 1; i < usdBatch.bleedingSkus.length; i += 1) {
    assert.ok(usdBatch.bleedingSkus[i - 1].monthlyNetProfit <= usdBatch.bleedingSkus[i].monthlyNetProfit);
  }

  // Verify KRW Coupang batch
  const krwBatch = parseCsvBatch(SAMPLE_CSV_KRW, getPreset('coupang'));
  assert.equal(krwBatch.totalSkus, 6);
  assert.equal(krwBatch.currency, 'KRW');
  assert.ok(krwBatch.bleedingCount >= 2, `Expected >= 2 bleeding SKUs in Coupang sample, got ${krwBatch.bleedingCount}`);
  assert.ok(krwBatch.totalMonthlyLeakage > 1_000_000, 'Expected > ₩1,000,000 monthly leakage in KRW sample');

  // Verify Korean headers, quoted currency strings, TSV, and empty input resilience
  const koTsv = [
    '상품명\t판매가\t원가\t배송비\t광고비\t월주문수',
    '테스트상품A\t30,000원\t10,000\t3,000\t5,000\t200',
    '적자상품B\t15,000원\t9,000\t3,000\t6,000\t300',
  ].join('\n');
  const tsvBatch = parseCsvBatch(koTsv, getPreset('smartstore'));
  assert.equal(tsvBatch.totalSkus, 2);
  assert.equal(tsvBatch.bleedingCount, 1);
  assert.equal(tsvBatch.topBleedingSku.sku, '적자상품B');

  const emptyBatch = parseCsvBatch('', getPreset('shopify'));
  assert.equal(emptyBatch.totalSkus, 0);
  assert.equal(emptyBatch.totalMonthlyLeakage, 0);
});

// =========================================================================
// 4. MARKDOWN REPORT & OFFICIAL ATTRIBUTION FOOTER
// =========================================================================

test('formatMarginMarkdownReport outputs EN/KO reports for single & batch results with official attribution footer', () => {
  const expectedFooter =
    '> Audited 100% locally in-browser (zero uploads) with [Webin E-Commerce Margin Auditor](https://webinstudio-plugins.github.io/webin-studio-products/margin-auditor.html)';
  assert.equal(MARGIN_ATTRIBUTION_FOOTER, expectedFooter);
  assert.equal(MARGIN_AUDITOR_URL, 'https://webinstudio-plugins.github.io/webin-studio-products/margin-auditor.html');

  const singleRes = calculateUnitEconomics(SAMPLE_SCENARIOS.shopify_dtc);
  const mdEn = formatMarginMarkdownReport(singleRes, { lang: 'en' });
  assert.ok(mdEn.includes('Break-Even ROAS'));
  assert.ok(mdEn.includes('HEALTHY'));
  assert.ok(mdEn.endsWith(expectedFooter));

  const singleKoRes = calculateUnitEconomics(SAMPLE_SCENARIOS.coupang_kr);
  const mdKo = formatMarginMarkdownReport(singleKoRes, { lang: 'ko' });
  assert.ok(mdKo.includes('손익분기 ROAS'));
  assert.ok(mdKo.includes('BLEEDING CASH'));
  assert.ok(mdKo.endsWith(expectedFooter));

  const batchRes = parseCsvBatch(SAMPLE_CSV_USD, getPreset('shopify'));
  const mdBatch = formatMarginMarkdownReport(batchRes, { lang: 'en' });
  assert.ok(mdBatch.includes('Monthly Profit Leakage'));
  assert.ok(mdBatch.includes('`DTC-LAMP-PRO`'));
  assert.ok(mdBatch.endsWith(expectedFooter));

  // Verify currency formatting
  assert.equal(formatMoney(49.5, 'USD'), '$49.50');
  assert.equal(formatMoney(-29900, 'KRW'), '-₩29,900');
});

// =========================================================================
// 5. ZERO-UPLOAD PRIVACY, POLAR CHECKOUT, BILINGUAL UI & DOM INTEGRITY
// =========================================================================

test('Zero-Upload Privacy Guarantee: ZERO network APIs or external CDN scripts/links in margin-auditor.html & margin-*.js', () => {
  const marginHtmlPath = path.join(DOCS_DIR, 'margin-auditor.html');
  const marginEnginePath = path.join(DOCS_DIR, 'js', 'margin-engine.js');
  const marginUiPath = path.join(DOCS_DIR, 'js', 'margin-ui.js');

  const files = [marginHtmlPath, marginEnginePath, marginUiPath];
  const forbiddenNetworkPatterns = [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\bsendBeacon\b/,
    /\bnew\s+WebSocket\s*\(/,
    /\bnew\s+EventSource\s*\(/,
  ];

  for (const fp of files) {
    const src = fs.readFileSync(fp, 'utf8');
    for (const rx of forbiddenNetworkPatterns) {
      assert.equal(
        rx.test(src),
        false,
        `Forbidden network API (${rx}) found in ${path.basename(fp)}`
      );
    }
  }

  const html = fs.readFileSync(marginHtmlPath, 'utf8');
  assert.equal(
    /<script[^>]+src=["']https?:\/\//i.test(html),
    false,
    'margin-auditor.html must never load external CDN scripts'
  );
  // Allow only passive <link rel="canonical" ...>; forbid any external CDN stylesheet/font/preconnect/preload link
  const externalLinks = [...html.matchAll(/<link\b[^>]*href=["']https?:\/\/[^"']+["'][^>]*>/gi)].map((m) => m[0]);
  const nonCanonicalExternalLinks = externalLinks.filter((tag) => !/\brel=["']canonical["']/i.test(tag));
  assert.equal(
    nonCanonicalExternalLinks.length,
    0,
    `margin-auditor.html must never load external CDN stylesheets/fonts: ${nonCanonicalExternalLinks.join(', ')}`
  );
});

test('SEO, OpenGraph (1200x630 PNG), robots.txt, sitemap.xml, JSON-LD & v2.8.0 portal metadata integrity', () => {
  const robots = fs.readFileSync(path.join(DOCS_DIR, 'robots.txt'), 'utf8');
  const sitemap = fs.readFileSync(path.join(DOCS_DIR, 'sitemap.xml'), 'utf8');
  assert.ok(robots.includes('Sitemap: https://webinstudio-plugins.github.io/webin-studio-products/sitemap.xml'));
  assert.ok(sitemap.includes('<lastmod>2026-12-14</lastmod>'), 'sitemap.xml must have updated lastmod 2026-12-14');

  for (const loc of [
    'index.html',
    'arbitrage.html',
    'guardrail.html',
    'scanner.html',
    'margin-auditor.html',
    'privacy.html',
    'terms.html',
    'support.html',
    '.well-known/x402.json',
    '.well-known/mcp.json',
  ]) {
    assert.ok(sitemap.includes(`https://webinstudio-plugins.github.io/webin-studio-products/${loc}`), `sitemap.xml missing ${loc}`);
  }

  for (const [pageFile, ogImg] of [
    ['index.html', 'og-portal.png'],
    ['arbitrage.html', 'og-portal.png'],
    ['guardrail.html', 'og-scanner.png'],
    ['scanner.html', 'og-scanner.png'],
    ['margin-auditor.html', 'og-margin-auditor.png'],
  ]) {
    const html = fs.readFileSync(path.join(DOCS_DIR, pageFile), 'utf8');
    assert.ok(html.includes('<link rel="canonical" href="https://webinstudio-plugins.github.io/webin-studio-products/'), `${pageFile} missing canonical`);
    assert.ok(html.includes(`content="https://webinstudio-plugins.github.io/webin-studio-products/assets/${ogImg}"`), `${pageFile} missing og:image ${ogImg}`);
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), `${pageFile} missing twitter summary_large_image`);
    assert.ok(html.includes('type="application/ld+json"'), `${pageFile} missing JSON-LD`);
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, `${pageFile} JSON-LD parseable block missing`);
    const ld = JSON.parse(ldMatch[1]);
    const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
    assert.ok(types.includes('SoftwareApplication'), `${pageFile} JSON-LD missing SoftwareApplication`);
    assert.ok(types.includes('FAQPage'), `${pageFile} JSON-LD missing FAQPage`);

    // Verify PNG header magic + exact 1200x630 dimensions
    const pngBuf = fs.readFileSync(path.join(DOCS_DIR, 'assets', ogImg));
    assert.equal(pngBuf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${ogImg} must be valid PNG`);
    assert.equal(pngBuf.readUInt32BE(16), 1200, `${ogImg} width must be 1200`);
    assert.equal(pngBuf.readUInt32BE(20), 630, `${ogImg} height must be 630`);
  }

  // Ensure index.html & well-known manifests reflect v2.9.0 (46 gateway paid APIs + 6 SEC EDGAR, 5 Vertical OpenAPI Specs, 19 MCP tools, HOL Verified)
  const indexHtml = fs.readFileSync(path.join(DOCS_DIR, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('v2.9.0'), 'index.html must reference x402 v2.9.0');
  assert.ok(indexHtml.includes('46 paid') || indexHtml.includes('46 Gateway') || indexHtml.includes('46 APIs'), 'index.html must reference 46 gateway paid routes');
  assert.ok(indexHtml.includes('46 Free') || indexHtml.includes('46 Previews') || indexHtml.includes('52 free'), 'index.html must reference 46+ free previews');
  assert.ok(indexHtml.includes('19 Grade-A MCP tools') || indexHtml.includes('19 Grade-A MCP Tools') || indexHtml.includes('19 MCP Tools'), 'index.html must reference 19 MCP tools');
  assert.ok(indexHtml.includes('5 Vertical OpenAPI'), 'index.html must reference 5 Vertical OpenAPI Specs');
  assert.ok(indexHtml.includes('HOL Verified'), 'index.html must reference HOL Verified');
  assert.ok(indexHtml.includes('136/136 x402scan'), 'index.html must reference 136/136 x402scan');
  assert.ok(/live Base Mainnet USDC verified/i.test(indexHtml), 'index.html must highlight live Base Mainnet USDC verification');
  assert.ok(indexHtml.includes('Bazaar Draft 2020-12'), 'index.html must reference Coinbase Bazaar Draft 2020-12');
  assert.ok(indexHtml.includes('https://buy.polar.sh/polar_cl_wFPg8AlTCi75rNNyMqmluSwyBOwpLeiTmMN6o0oCPlp'), 'index.html must feature $49 3-in-1 bundle checkout');
  assert.equal(/\b(?:v2\.2\.0|v2\.3\.0|v2\.4\.0|v2\.5\.0|v2\.6\.0|v2\.6\.1|8 routes|9 tools|10 paid|10 routes|12 MCP tools|29 paid|29 APIs|29 free|39 paid|39 APIs|39 free|17 Grade-A|17 MCP|106\/106)\b/i.test(indexHtml), false, 'index.html must not contain stale v2.2-v2.6 route, tool, or x402scan metrics');

  for (const route of [
    '/v1/sec/insider-trades',
    '/v1/sec/13f-holdings',
    '/v1/prediction-arb-live',
    '/v1/kr/investor-flow',
    '/v1/guardrail-batch',
    '/v1/structured-web-extract',
    '/v1/web-batch-extract',
    '/v1/prediction-market-odds',
    '/v1/defi-yield-tvl',
    '/v1/solana-wallet-intel',
    '/v1/tech-research-search',
    '/v1/osv-vuln-lookup',
    '/v1/ip-asn-threat-intel',
    '/v1/ens-basename-resolve',
    '/v1/evm-tx-receipt-decode',
    '/v1/github-release-pulse',
    '/v1/token-risk-verdict',
    '/v1/email-verify',
    '/v1/evm-wallet-gas-intel',
    '/v1/crypto-funding-pulse',
    '/v1/crypto-news-digest',
    '/v1/weather-alerts',
    '/v1/fx-stablecoin-rates',
    '/v1/domain-whois-rdap',
    '/v1/sec-ofac-compliance',
  ]) {
    assert.ok(indexHtml.includes(route), `index.html missing live route ${route}`);
  }

  const x402Manifest = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, '.well-known', 'x402.json'), 'utf8'));
  assert.equal(x402Manifest.version, '2.9.0', 'x402.json version must be 2.9.0');
  assert.equal(x402Manifest.resources.length, 46, 'x402.json must declare 46 paid resources');

  const mcpManifest = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, '.well-known', 'mcp.json'), 'utf8'));
  assert.equal(mcpManifest.version, '2.9.0', 'mcp.json version must be 2.9.0');
  assert.equal(mcpManifest.tools.length, 19, 'mcp.json must declare 19 MCP tools');
});

test('Polar.sh $29 Lifetime CTA, bilingual controls, 4 sample buttons, and portal cross-links are intact', () => {
  const expectedPolarUrl = 'https://buy.polar.sh/polar_cl_Sy0oduKiBI0uABFL0tc7uFMutfrALLs1fTFoT1apujZ';
  assert.equal(MARGIN_PRO_POLAR_URL, expectedPolarUrl);

  const marginHtml = fs.readFileSync(path.join(DOCS_DIR, 'margin-auditor.html'), 'utf8');
  const indexHtml = fs.readFileSync(path.join(DOCS_DIR, 'index.html'), 'utf8');

  // Polar checkout URL & privacy guarantee
  assert.ok(marginHtml.includes(expectedPolarUrl), 'margin-auditor.html must contain the exact Polar.sh $29 Lifetime URL');
  assert.ok(marginHtml.includes('100% Browser-Local — Zero bytes sent over the network'));

  // Bilingual EN/한국어 toggle
  assert.ok(marginHtml.includes('id="btn-lang-en"') && marginHtml.includes('id="btn-lang-ko"'));
  assert.ok(marginHtml.includes('한국어'));

  // All 4 1-click sample buttons
  assert.ok(marginHtml.includes('Shopify $49 DTC'));
  assert.ok(marginHtml.includes('Amazon $39 FBA'));
  assert.ok(marginHtml.includes('쿠팡 29,900원 로켓/윙'));
  assert.ok(marginHtml.includes('네이버 스마트스토어 35,000원'));

  // Cross-links from margin-auditor.html to scanner.html & index.html
  assert.ok(marginHtml.includes('href="./scanner.html"'));
  assert.ok(marginHtml.includes('href="./index.html"'));

  // index.html top nav + Margin Auditor card link to margin-auditor.html
  assert.ok(indexHtml.includes('href="./margin-auditor.html"'));
  assert.ok(indexHtml.includes('Try Free Live Margin Calculator'));
});

test('DOM Integrity: every element ID referenced via getEl() or setText()/setHtml() in margin-ui.js exists in margin-auditor.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'margin-auditor.html'), 'utf8');
  const uiJs = fs.readFileSync(path.join(DOCS_DIR, 'js', 'margin-ui.js'), 'utf8');

  const referencedIds = new Set();
  const idRegex = /\b(?:getEl|setText|setHtml)\(\s*['"]([a-zA-Z0-9_-]+)['"]/g;
  let match;
  while ((match = idRegex.exec(uiJs)) !== null) {
    referencedIds.add(match[1]);
  }

  assert.ok(referencedIds.size >= 40, `Expected >= 40 DOM IDs wired in margin-ui.js, found ${referencedIds.size}`);
  for (const id of referencedIds) {
    assert.ok(
      html.includes(`id="${id}"`),
      `DOM ID "${id}" referenced by margin-ui.js is missing from margin-auditor.html`
    );
  }
});
