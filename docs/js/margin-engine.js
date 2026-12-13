/**
 * Webin Studio — 100% Browser-Local E-Commerce Net Margin & Break-Even ROAS Engine
 * Pure ES module · Zero dependencies · Zero network I/O.
 */

export const MARGIN_PRO_POLAR_URL =
  'https://buy.polar.sh/polar_cl_Sy0oduKiBI0uABFL0tc7uFMutfrALLs1fTFoT1apujZ';

export const MARGIN_AUDITOR_URL =
  'https://webinstudio-plugins.github.io/webin-studio-products/margin-auditor.html';

export const MARGIN_ATTRIBUTION_FOOTER =
  `> Audited 100% locally in-browser (zero uploads) with [Webin E-Commerce Margin Auditor](${MARGIN_AUDITOR_URL})`;

export const FREE_BATCH_PREVIEW_LIMIT = 3;

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', decimals: 2, locale: 'en-US' },
  KRW: { code: 'KRW', symbol: '₩', decimals: 0, locale: 'ko-KR' },
  EUR: { code: 'EUR', symbol: '€', decimals: 2, locale: 'en-US' },
  GBP: { code: 'GBP', symbol: '£', decimals: 2, locale: 'en-US' },
  JPY: { code: 'JPY', symbol: '¥', decimals: 0, locale: 'ja-JP' },
};

export const MARKETPLACE_PRESETS = {
  shopify: {
    id: 'shopify',
    nameEn: 'Shopify + Stripe (US/Global)',
    nameKo: '쇼피파이 + Stripe (글로벌)',
    shortEn: 'Shopify + Stripe',
    shortKo: 'Shopify + Stripe',
    currency: 'USD',
    platformFeePct: 0.0,
    paymentFeePct: 2.9,
    paymentFixedFee: 0.3,
    fxFeePct: 0.0,
    optionalFxFeePct: 1.5,
    fulfillmentFee: 0.0,
    shippingCost: 5.5,
    returnRatePct: 3.0,
    vatPct: 0.0,
    vatMode: 'exclusive',
    noteEn: '2.9% + $0.30 Stripe/Shopify Payments fee + 0% platform fee. Toggle +1.5% FX for cross-border payouts.',
    noteKo: '결제수수료 2.9% + $0.30, 플랫폼 수수료 0%. 해외 결제·정산 시 환전 수수료 +1.5%를 원클릭 적용하세요.',
  },
  amazon_fba: {
    id: 'amazon_fba',
    nameEn: 'Amazon FBA (US)',
    nameKo: '아마존 FBA (미국)',
    shortEn: 'Amazon FBA',
    shortKo: 'Amazon FBA',
    currency: 'USD',
    platformFeePct: 15.0,
    paymentFeePct: 0.0,
    paymentFixedFee: 0.0,
    fxFeePct: 0.0,
    optionalFxFeePct: 1.5,
    fulfillmentFee: 4.75,
    shippingCost: 1.25,
    returnRatePct: 5.0,
    vatPct: 0.0,
    vatMode: 'exclusive',
    noteEn: '15.0% referral fee + $4.75 FBA pick & pack + $1.25 inbound/storage + 5.0% return allowance.',
    noteKo: '추천수수료 15.0% + FBA 풀필먼트 $4.75 + 입고/보관 $1.25 + 반품 충당 5.0% 기준입니다.',
  },
  coupang: {
    id: 'coupang',
    nameEn: 'Coupang Wing (KR)',
    nameKo: '쿠팡 윙 / 마켓플레이스 (한국)',
    shortEn: 'Coupang Wing',
    shortKo: '쿠팡 윙',
    currency: 'KRW',
    platformFeePct: 10.8,
    paymentFeePct: 0.0,
    paymentFixedFee: 0.0,
    fxFeePct: 0.0,
    optionalFxFeePct: 0.0,
    fulfillmentFee: 0.0,
    shippingCost: 3000,
    returnRatePct: 3.0,
    vatPct: 10.0,
    vatMode: 'inclusive',
    noteEn: '10.8% Coupang category fee + ₩3,000 shipping subsidy + 10% KR VAT (inclusive) + 3.0% returns.',
    noteKo: '카테고리 판매수수료 10.8% + 판매자 부담 배송비 ₩3,000 + 부가세 10%(판매가 포함) + 반품 3.0% 기준입니다.',
  },
  smartstore: {
    id: 'smartstore',
    nameEn: 'Naver SmartStore (KR)',
    nameKo: '네이버 스마트스토어 (한국)',
    shortEn: 'SmartStore',
    shortKo: '스마트스토어',
    currency: 'KRW',
    platformFeePct: 0.0,
    paymentFeePct: 5.5,
    paymentFixedFee: 0.0,
    fxFeePct: 0.0,
    optionalFxFeePct: 0.0,
    fulfillmentFee: 0.0,
    shippingCost: 3000,
    returnRatePct: 2.0,
    vatPct: 10.0,
    vatMode: 'inclusive',
    noteEn: '5.5% integrated Naver Shopping + NaverPay order fee + ₩3,000 parcel + 10% KR VAT (inclusive).',
    noteKo: '네이버페이·쇼핑연동 통합수수료 5.5% + 택배비 ₩3,000 + 부가세 10%(판매가 포함) + 반품 2.0% 기준입니다.',
  },
  woocommerce: {
    id: 'woocommerce',
    nameEn: 'WooCommerce + Toss / Stripe',
    nameKo: '자사몰 (WooCommerce + 토스/Stripe)',
    shortEn: 'WooCommerce + PG',
    shortKo: '자사몰 + PG',
    currency: 'USD',
    platformFeePct: 0.0,
    paymentFeePct: 3.2,
    paymentFixedFee: 0.0,
    fxFeePct: 0.0,
    optionalFxFeePct: 1.5,
    fulfillmentFee: 0.0,
    shippingCost: 4.5,
    returnRatePct: 2.5,
    vatPct: 0.0,
    vatMode: 'exclusive',
    noteEn: '0% platform fee + 3.2% PG/card processing (Toss Payments / Stripe) + direct shipping.',
    noteKo: '플랫폼 수수료 0% + PG 결제수수료 3.2%(토스페이먼츠/Stripe) + 자체 배송비 기준입니다.',
  },
  custom: {
    id: 'custom',
    nameEn: 'Custom Marketplace / B2B',
    nameKo: '사용자 지정 / B2B 도매',
    shortEn: 'Custom',
    shortKo: '직접 설정',
    currency: 'USD',
    platformFeePct: 5.0,
    paymentFeePct: 2.5,
    paymentFixedFee: 0.0,
    fxFeePct: 0.0,
    optionalFxFeePct: 1.5,
    fulfillmentFee: 0.0,
    shippingCost: 3.0,
    returnRatePct: 2.0,
    vatPct: 0.0,
    vatMode: 'exclusive',
    noteEn: 'Fully editable fee model for custom marketplaces, wholesale, or direct-to-consumer bundles.',
    noteKo: '자체 마켓플레이스, 11번가/지마켓, B2B 도매 단가 등 모든 수수료율을 자유롭게 조정하세요.',
  },
};

export const SAMPLE_SCENARIOS = {
  shopify_dtc: {
    id: 'shopify_dtc',
    labelEn: 'Shopify $49 DTC',
    labelKo: 'Shopify $49 DTC',
    presetId: 'shopify',
    sku: 'Ergonomic Desk Lamp (DTC)',
    currency: 'USD',
    sellingPrice: 49,
    cogs: 12,
    shippingCost: 5.5,
    fulfillmentFee: 0,
    adSpend: 14,
    platformFeePct: 0,
    paymentFeePct: 2.9,
    paymentFixedFee: 0.3,
    fxFeePct: 0,
    returnRatePct: 3.0,
    vatPct: 0,
    vatMode: 'exclusive',
    monthlyOrders: 400,
  },
  amazon_fba: {
    id: 'amazon_fba',
    labelEn: 'Amazon $39 FBA',
    labelKo: 'Amazon $39 FBA',
    presetId: 'amazon_fba',
    sku: 'Insulated Travel Tumbler 32oz',
    currency: 'USD',
    sellingPrice: 39,
    cogs: 9.5,
    shippingCost: 1.25,
    fulfillmentFee: 4.75,
    adSpend: 12.5,
    platformFeePct: 15.0,
    paymentFeePct: 0,
    paymentFixedFee: 0,
    fxFeePct: 0,
    returnRatePct: 5.0,
    vatPct: 0,
    vatMode: 'exclusive',
    monthlyOrders: 500,
  },
  coupang_kr: {
    id: 'coupang_kr',
    labelEn: '쿠팡 29,900원 로켓/윙',
    labelKo: '쿠팡 29,900원 로켓/윙',
    presetId: 'coupang',
    sku: '프리미엄 무선 핸디 청소기',
    currency: 'KRW',
    sellingPrice: 29900,
    cogs: 11500,
    shippingCost: 3000,
    fulfillmentFee: 0,
    adSpend: 9500,
    platformFeePct: 10.8,
    paymentFeePct: 0,
    paymentFixedFee: 0,
    fxFeePct: 0,
    returnRatePct: 3.0,
    vatPct: 10.0,
    vatMode: 'inclusive',
    monthlyOrders: 600,
  },
  smartstore_kr: {
    id: 'smartstore_kr',
    labelEn: '네이버 스마트스토어 35,000원',
    labelKo: '네이버 스마트스토어 35,000원',
    presetId: 'smartstore',
    sku: '저자극 시카 수분 진정 크림 100ml',
    currency: 'KRW',
    sellingPrice: 35000,
    cogs: 12000,
    shippingCost: 3000,
    fulfillmentFee: 0,
    adSpend: 6500,
    platformFeePct: 0,
    paymentFeePct: 5.5,
    paymentFixedFee: 0,
    fxFeePct: 0,
    returnRatePct: 2.0,
    vatPct: 10.0,
    vatMode: 'inclusive',
    monthlyOrders: 450,
  },
};

export const SAMPLE_CSV_USD = [
  'sku,price,cogs,shipping,ad_cpa,monthly_orders',
  'DTC-LAMP-PRO,49.00,12.00,5.50,14.00,400',
  'MINI-TRIPOD-BLK,24.90,8.50,5.80,12.50,620',
  'MAGSAFE-WALLET,32.00,9.00,4.50,11.00,350',
  'TRAVEL-MUG-32OZ,39.00,13.50,6.20,19.50,510',
  'DESK-MAT-WOOL,58.00,14.00,6.50,15.00,280',
  'USB-C-HUB-7IN1,29.00,11.80,4.90,14.20,440',
].join('\n');

export const SAMPLE_CSV_KRW = [
  'sku,price,cogs,shipping,ad_cpa,monthly_orders',
  '무선-핸디-청소기,29900,11500,3000,9500,600',
  '시카-진정-크림-100ml,35000,10500,3000,6500,450',
  '초경량-접이식-우산,16900,6800,3000,5900,820',
  '스테인리스-텀블러-900ml,24900,9200,3000,8400,540',
  '프리미엄-요가매트-10mm,42000,13000,3500,8000,310',
  '차량용-맥세이프-거치대,19800,7400,3000,7200,490',
].join('\n');

export function round2(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function safeNum(value, fallback = 0) {
  if (value === null || value === undefined || value === '') return fallback;
  if (typeof value === 'string') {
    const cleaned = value.replace(/[₩$€£¥원,\s]/g, '');
    const parsed = Number.parseFloat(cleaned);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function getPreset(id) {
  return MARKETPLACE_PRESETS[id] || MARKETPLACE_PRESETS.shopify;
}

export function formatMoney(amount, currencyCode = 'USD') {
  const cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const safe = Number.isFinite(amount) ? amount : 0;
  const sign = safe < 0 ? '-' : '';
  const abs = Math.abs(safe);
  const formatted = abs.toLocaleString('en-US', {
    minimumFractionDigits: cur.decimals,
    maximumFractionDigits: cur.decimals,
  });
  return `${sign}${cur.symbol}${formatted}`;
}

export function formatPct(pct, decimals = 1) {
  const safe = Number.isFinite(pct) ? pct : 0;
  return `${safe.toFixed(decimals)}%`;
}

export function formatRoas(roas) {
  if (roas === null || roas === undefined || !Number.isFinite(roas) || roas <= 0) {
    return 'N/A';
  }
  return `${roas.toFixed(2)}x`;
}

/**
 * Computes complete e-commerce unit economics, Break-Even ROAS, Max Profitable CPA,
 * monthly P&L projection, profit waterfall shares, and health verdict.
 */
export function calculateUnitEconomics(input = {}) {
  const sellingPrice = Math.max(0, safeNum(input.sellingPrice ?? input.price, 0));
  const cogs = Math.max(0, safeNum(input.cogs, 0));
  const shippingCost = Math.max(0, safeNum(input.shippingCost ?? input.shipping, 0));
  const fulfillmentFee = Math.max(0, safeNum(input.fulfillmentFee, 0));
  const adSpend = Math.max(0, safeNum(input.adSpend ?? input.adCpa ?? input.ad_cpa, 0));
  const platformFeePct = Math.max(0, safeNum(input.platformFeePct ?? input.referralFeePct, 0));
  const paymentFeePct = Math.max(0, safeNum(input.paymentFeePct, 0));
  const paymentFixedFee = Math.max(0, safeNum(input.paymentFixedFee ?? input.fixedFee, 0));
  const fxFeePct = Math.max(0, safeNum(input.fxFeePct, 0));
  const returnRatePct = Math.min(100, Math.max(0, safeNum(input.returnRatePct, 0)));
  const vatPct = Math.max(0, safeNum(input.vatPct, 0));
  const monthlyOrders = Math.max(0, Math.round(safeNum(input.monthlyOrders ?? input.monthly_orders, 100)));
  const currency = CURRENCIES[input.currency] ? input.currency : 'USD';

  const vatMode =
    input.vatMode === 'inclusive' || input.vatMode === 'exclusive'
      ? input.vatMode
      : input.vatIncludedInPrice
        ? 'inclusive'
        : 'exclusive';

  const vatRate = vatPct / 100;
  let customerTotal = sellingPrice;
  let netRevenueExVat = sellingPrice;
  let vatAmount = 0;
  let vatDeduction = 0;

  if (vatRate > 0) {
    if (vatMode === 'inclusive') {
      customerTotal = sellingPrice;
      netRevenueExVat = sellingPrice / (1 + vatRate);
      vatAmount = sellingPrice - netRevenueExVat;
      vatDeduction = vatAmount;
    } else {
      // Exclusive: VAT is charged on top to buyer & remitted as pass-through.
      vatAmount = sellingPrice * vatRate;
      customerTotal = sellingPrice + vatAmount;
      netRevenueExVat = sellingPrice;
      vatDeduction = 0;
    }
  }

  const platformFee = sellingPrice * (platformFeePct / 100);
  const paymentPercentFee = customerTotal * (paymentFeePct / 100);
  const paymentFee = paymentPercentFee + paymentFixedFee;
  const fxFee = customerTotal * (fxFeePct / 100);
  const totalFees = platformFee + paymentFee + fxFee;
  const shippingAndFulfillment = shippingCost + fulfillmentFee;
  const returnAllowance = sellingPrice * (returnRatePct / 100);

  const totalCostBeforeAds =
    cogs + shippingAndFulfillment + totalFees + returnAllowance + vatDeduction;
  const totalCost = totalCostBeforeAds + adSpend;

  const profitBeforeAds = sellingPrice - totalCostBeforeAds;
  const netProfit = profitBeforeAds - adSpend;
  const netMarginPct = sellingPrice > 0 ? (netProfit / sellingPrice) * 100 : 0;
  const marginBeforeAdsPct = sellingPrice > 0 ? (profitBeforeAds / sellingPrice) * 100 : 0;

  // Break-Even ROAS = Gross Revenue / Profit before Ads
  const breakEvenRoas =
    sellingPrice > 0 && profitBeforeAds > 0.0001
      ? sellingPrice / profitBeforeAds
      : null;

  // Max profitable ad spend per order (Break-Even CPA)
  const breakEvenCpa = Math.max(0, profitBeforeAds);

  // Actual ROAS at current ad CPA
  const currentRoas =
    sellingPrice > 0 && adSpend > 0 ? sellingPrice / adSpend : null;

  const capitalAtRisk = cogs + shippingAndFulfillment + adSpend;
  const roiPct = capitalAtRisk > 0 ? (netProfit / capitalAtRisk) * 100 : 0;

  // Closed-form Break-Even Selling Price (where netProfit = 0)
  const vatKeepFactor = vatMode === 'inclusive' ? 1 / (1 + vatRate) : 1;
  const grossMultiplier = vatMode === 'exclusive' ? 1 + vatRate : 1;
  const varRate =
    (platformFeePct + returnRatePct) / 100 +
    grossMultiplier * ((paymentFeePct + fxFeePct) / 100);
  const revenueKeepFactor = vatKeepFactor - varRate;
  const fixedUnitCosts = cogs + shippingAndFulfillment + adSpend + paymentFixedFee;
  const breakEvenPrice =
    revenueKeepFactor > 0.001 ? fixedUnitCosts / revenueKeepFactor : null;

  const monthlyRevenue = sellingPrice * monthlyOrders;
  const monthlyAdSpend = adSpend * monthlyOrders;
  const monthlyFees = totalFees * monthlyOrders;
  const monthlyNetProfit = netProfit * monthlyOrders;

  // Verdict thresholds:
  // <= 0% or netProfit < 0 => BLEEDING CASH
  // > 0% and < 15%         => THIN MARGIN
  // >= 15%                 => HEALTHY
  let statusCode = 'healthy';
  let status = 'HEALTHY';
  if (netProfit < 0 || sellingPrice <= 0) {
    statusCode = 'bleeding';
    status = 'BLEEDING CASH';
  } else if (netMarginPct < 15) {
    statusCode = 'thin';
    status = 'THIN MARGIN';
  }

  const shareBase = sellingPrice > 0 ? sellingPrice : 1;
  const waterfall = [
    {
      key: 'cogs',
      labelEn: 'COGS',
      labelKo: '매입 원가',
      amount: round2(cogs),
      pct: round2((cogs / shareBase) * 100),
      color: '#6366f1',
    },
    {
      key: 'shipping',
      labelEn: 'Shipping & FBA',
      labelKo: '배송·풀필먼트',
      amount: round2(shippingAndFulfillment),
      pct: round2((shippingAndFulfillment / shareBase) * 100),
      color: '#38bdf8',
    },
    {
      key: 'fees',
      labelEn: 'Platform · PG · FX',
      labelKo: '마켓·PG·환전수수료',
      amount: round2(totalFees),
      pct: round2((totalFees / shareBase) * 100),
      color: '#f59e0b',
    },
    {
      key: 'returns',
      labelEn: 'Returns',
      labelKo: '반품 충당',
      amount: round2(returnAllowance),
      pct: round2((returnAllowance / shareBase) * 100),
      color: '#fb7185',
    },
    {
      key: 'vat',
      labelEn: vatMode === 'inclusive' ? 'VAT (Incl.)' : 'VAT (Pass-through)',
      labelKo: vatMode === 'inclusive' ? '부가세(포함차감)' : '부가세(별도대납)',
      amount: round2(vatDeduction),
      pct: round2((vatDeduction / shareBase) * 100),
      color: '#a78bfa',
    },
    {
      key: 'ads',
      labelEn: 'Ad Spend (CPA)',
      labelKo: '광고비(CPA)',
      amount: round2(adSpend),
      pct: round2((adSpend / shareBase) * 100),
      color: '#f97316',
    },
    {
      key: 'profit',
      labelEn: netProfit >= 0 ? 'Net Profit' : 'Net Loss',
      labelKo: netProfit >= 0 ? '순이익' : '순손실',
      amount: round2(netProfit),
      pct: round2((netProfit / shareBase) * 100),
      color: netProfit >= 0 ? '#22c58b' : '#ef4444',
    },
  ];

  return {
    mode: 'single',
    sku: input.sku || '',
    presetId: input.presetId || 'custom',
    currency,
    vatMode,
    vatPct: round2(vatPct),
    grossRevenue: round2(sellingPrice),
    sellingPrice: round2(sellingPrice),
    customerTotal: round2(customerTotal),
    netRevenueExVat: round2(netRevenueExVat),
    vatAmount: round2(vatAmount),
    vatDeduction: round2(vatDeduction),
    platformFeePct: round2(platformFeePct),
    paymentFeePct: round2(paymentFeePct),
    paymentFixedFee: round2(paymentFixedFee),
    fxFeePct: round2(fxFeePct),
    returnRatePct: round2(returnRatePct),
    platformFee: round2(platformFee),
    paymentPercentFee: round2(paymentPercentFee),
    paymentFee: round2(paymentFee),
    fxFee: round2(fxFee),
    totalFees: round2(totalFees),
    cogs: round2(cogs),
    shippingCost: round2(shippingCost),
    fulfillmentFee: round2(fulfillmentFee),
    shippingAndFulfillment: round2(shippingAndFulfillment),
    returnAllowance: round2(returnAllowance),
    adSpend: round2(adSpend),
    totalCostBeforeAds: round2(totalCostBeforeAds),
    totalCost: round2(totalCost),
    profitBeforeAds: round2(profitBeforeAds),
    marginBeforeAdsPct: round2(marginBeforeAdsPct),
    netProfit: round2(netProfit),
    netMarginPct: round2(netMarginPct),
    breakEvenRoas: breakEvenRoas !== null ? round2(breakEvenRoas) : null,
    breakEvenCpa: round2(breakEvenCpa),
    currentRoas: currentRoas !== null ? round2(currentRoas) : null,
    breakEvenPrice: breakEvenPrice !== null ? round2(breakEvenPrice) : null,
    roiPct: round2(roiPct),
    monthlyOrders,
    monthlyRevenue: round2(monthlyRevenue),
    monthlyAdSpend: round2(monthlyAdSpend),
    monthlyFees: round2(monthlyFees),
    monthlyNetProfit: round2(monthlyNetProfit),
    status,
    statusCode,
    isProfitable: netProfit > 0,
    waterfall,
  };
}

/**
 * Splits a single CSV/TSV line while respecting double-quoted values.
 */
function splitDelimitedLine(line, delimiter) {
  const cells = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

const HEADER_ALIASES = {
  sku: ['sku', 'product', 'item', 'name', 'title', '상품명', '품목', '옵션명'],
  price: ['price', 'selling_price', 'sellingprice', 'revenue', 'retail', '판매가', '가격'],
  cogs: ['cogs', 'cost', 'unit_cost', 'landed_cost', '원가', '매입가', '도매가'],
  shipping: ['shipping', 'shipping_cost', 'delivery', 'freight', '배송비', '택배비'],
  ad_cpa: ['ad_cpa', 'cpa', 'ad_spend', 'adspend', 'ads', 'marketing', '광고비'],
  monthly_orders: ['monthly_orders', 'orders', 'volume', 'monthly_volume', 'qty', '월주문수', '주문수', '판매량'],
};

function mapHeaderColumns(rawHeaders) {
  const normalized = rawHeaders.map((h) => h.trim().toLowerCase().replace(/[\s-]+/g, '_'));
  const mapping = {};
  let matchCount = 0;

  for (const [field, aliases] of Object.entries(HEADER_ALIASES)) {
    const idx = normalized.findIndex((h) => aliases.includes(h));
    if (idx !== -1) {
      mapping[field] = idx;
      matchCount += 1;
    }
  }
  return matchCount >= 2 ? mapping : null;
}

/**
 * Parses and audits a multi-SKU CSV/TSV batch locally using the provided preset / fee overrides.
 * Expected default columns: sku,price,cogs,shipping,ad_cpa,monthly_orders
 */
export function parseCsvBatch(csvText, presetOrOverrides = {}) {
  const basePreset =
    typeof presetOrOverrides === 'string'
      ? getPreset(presetOrOverrides)
      : {
          ...getPreset(presetOrOverrides.presetId || presetOrOverrides.id || 'shopify'),
          ...presetOrOverrides,
        };

  const cleaned = String(csvText || '').replace(/^\uFEFF/, '').trim();
  if (!cleaned) {
    return {
      mode: 'batch',
      presetId: basePreset.id || basePreset.presetId || 'shopify',
      currency: basePreset.currency || 'USD',
      freePreviewLimit: FREE_BATCH_PREVIEW_LIMIT,
      totalSkus: 0,
      healthyCount: 0,
      thinCount: 0,
      bleedingCount: 0,
      totalMonthlyRevenue: 0,
      totalMonthlyNetProfit: 0,
      totalMonthlyLeakage: 0,
      rows: [],
      bleedingSkus: [],
      topBleedingSku: null,
      skippedLines: 0,
    };
  }

  const rawLines = cleaned
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'));

  const firstLine = rawLines[0] || '';
  const delimiter = firstLine.includes('\t') && !firstLine.includes(',') ? '\t' : ',';
  const firstCells = splitDelimitedLine(firstLine, delimiter);
  const headerMap = mapHeaderColumns(firstCells);

  const startIndex = headerMap ? 1 : 0;
  const colIdx = headerMap || {
    sku: 0,
    price: 1,
    cogs: 2,
    shipping: 3,
    ad_cpa: 4,
    monthly_orders: 5,
  };

  const rows = [];
  let skippedLines = 0;

  for (let i = startIndex; i < rawLines.length; i += 1) {
    const cells = splitDelimitedLine(rawLines[i], delimiter);
    const skuName = (cells[colIdx.sku] || '').trim() || `SKU-${rows.length + 1}`;
    const priceVal = safeNum(cells[colIdx.price], Number.NaN);

    if (!Number.isFinite(priceVal) || priceVal <= 0) {
      skippedLines += 1;
      continue;
    }

    const cogsVal = colIdx.cogs !== undefined ? safeNum(cells[colIdx.cogs], 0) : 0;
    const shippingVal =
      colIdx.shipping !== undefined && cells[colIdx.shipping] !== undefined && cells[colIdx.shipping] !== ''
        ? safeNum(cells[colIdx.shipping], basePreset.shippingCost ?? 0)
        : (basePreset.shippingCost ?? 0);
    const adCpaVal = colIdx.ad_cpa !== undefined ? safeNum(cells[colIdx.ad_cpa], 0) : 0;
    const ordersVal =
      colIdx.monthly_orders !== undefined && cells[colIdx.monthly_orders] !== undefined && cells[colIdx.monthly_orders] !== ''
        ? safeNum(cells[colIdx.monthly_orders], 100)
        : 100;

    const metrics = calculateUnitEconomics({
      ...basePreset,
      presetId: basePreset.id || basePreset.presetId || 'custom',
      sku: skuName,
      sellingPrice: priceVal,
      cogs: cogsVal,
      shippingCost: shippingVal,
      adSpend: adCpaVal,
      monthlyOrders: ordersVal,
    });

    rows.push(metrics);
  }

  let healthyCount = 0;
  let thinCount = 0;
  let bleedingCount = 0;
  let totalMonthlyRevenue = 0;
  let totalMonthlyNetProfit = 0;
  let totalMonthlyLeakage = 0;

  for (const row of rows) {
    totalMonthlyRevenue += row.monthlyRevenue;
    totalMonthlyNetProfit += row.monthlyNetProfit;
    if (row.statusCode === 'bleeding') {
      bleedingCount += 1;
      if (row.monthlyNetProfit < 0) {
        totalMonthlyLeakage += Math.abs(row.monthlyNetProfit);
      }
    } else if (row.statusCode === 'thin') {
      thinCount += 1;
    } else {
      healthyCount += 1;
    }
  }

  const bleedingSkus = rows
    .filter((r) => r.statusCode === 'bleeding')
    .sort((a, b) => a.monthlyNetProfit - b.monthlyNetProfit);

  return {
    mode: 'batch',
    presetId: basePreset.id || basePreset.presetId || 'custom',
    currency: basePreset.currency || 'USD',
    freePreviewLimit: FREE_BATCH_PREVIEW_LIMIT,
    totalSkus: rows.length,
    healthyCount,
    thinCount,
    bleedingCount,
    totalMonthlyRevenue: round2(totalMonthlyRevenue),
    totalMonthlyNetProfit: round2(totalMonthlyNetProfit),
    totalMonthlyLeakage: round2(totalMonthlyLeakage),
    rows,
    bleedingSkus,
    topBleedingSku: bleedingSkus[0] || null,
    skippedLines,
  };
}

/**
 * Generates a clean PR / Slack / Notion-ready Markdown report for either a single SKU
 * or a multi-SKU CSV batch audit, always ending with the official attribution footer.
 */
export function formatMarginMarkdownReport(result, options = {}) {
  const lang = options.lang === 'ko' ? 'ko' : 'en';
  if (!result) {
    return MARGIN_ATTRIBUTION_FOOTER;
  }

  const isBatch = result.mode === 'batch' || Array.isArray(result.rows);
  const preset = getPreset(result.presetId || 'custom');
  const presetLabel = lang === 'ko' ? preset.nameKo : preset.nameEn;

  if (isBatch) {
    const cur = result.currency || 'USD';
    const lines = [];
    if (lang === 'ko') {
      lines.push(`### 이커머스 다중 SKU 마진 누수 진단 리포트 (${presetLabel})`);
      lines.push('');
      lines.push('| 분석 SKU 수 | 정상(HEALTHY) | 박리(THIN) | 적자 누수(BLEEDING) | 월 순손실 누수액 | 포트폴리오 월 순이익 |');
      lines.push('| ---: | ---: | ---: | ---: | ---: | ---: |');
      lines.push(
        `| ${result.totalSkus} | ${result.healthyCount} | ${result.thinCount} | **${result.bleedingCount}** | **-${formatMoney(result.totalMonthlyLeakage, cur)}** | **${formatMoney(result.totalMonthlyNetProfit, cur)}** |`
      );
      lines.push('');
      if (result.rows.length > 0) {
        lines.push('| SKU | 판매가 | 건당 순이익 | 순마진율 | 손익분기 ROAS | 월 순이익 | 상태 |');
        lines.push('| :--- | ---: | ---: | ---: | ---: | ---: | :--- |');
        for (const r of result.rows) {
          lines.push(
            `| \`${r.sku}\` | ${formatMoney(r.sellingPrice, r.currency)} | ${formatMoney(r.netProfit, r.currency)} | ${formatPct(r.netMarginPct)} | ${formatRoas(r.breakEvenRoas)} | ${formatMoney(r.monthlyNetProfit, r.currency)} | **${r.status}** |`
          );
        }
        lines.push('');
      }
    } else {
      lines.push(`### E-Commerce Multi-SKU Margin Leak Audit (${presetLabel})`);
      lines.push('');
      lines.push('| SKUs Audited | Healthy | Thin Margin | Bleeding Cash | Monthly Profit Leakage | Portfolio Monthly Net |');
      lines.push('| ---: | ---: | ---: | ---: | ---: | ---: |');
      lines.push(
        `| ${result.totalSkus} | ${result.healthyCount} | ${result.thinCount} | **${result.bleedingCount}** | **-${formatMoney(result.totalMonthlyLeakage, cur)}** | **${formatMoney(result.totalMonthlyNetProfit, cur)}** |`
      );
      lines.push('');
      if (result.rows.length > 0) {
        lines.push('| SKU | Price | Net Profit / Order | Net Margin | Break-Even ROAS | Monthly Net | Verdict |');
        lines.push('| :--- | ---: | ---: | ---: | ---: | ---: | :--- |');
        for (const r of result.rows) {
          lines.push(
            `| \`${r.sku}\` | ${formatMoney(r.sellingPrice, r.currency)} | ${formatMoney(r.netProfit, r.currency)} | ${formatPct(r.netMarginPct)} | ${formatRoas(r.breakEvenRoas)} | ${formatMoney(r.monthlyNetProfit, r.currency)} | **${r.status}** |`
          );
        }
        lines.push('');
      }
    }
    lines.push(MARGIN_ATTRIBUTION_FOOTER);
    return lines.join('\n');
  }

  // Single SKU report
  const cur = result.currency || 'USD';
  const titleSuffix = result.sku ? ` — ${result.sku}` : '';
  const lines = [];

  if (lang === 'ko') {
    lines.push(`### 이커머스 순마진 & 손익분기 ROAS 리포트 (${presetLabel}${titleSuffix})`);
    lines.push('');
    lines.push('| 진단 결과 | 건당 순이익 | 순마진율 | 손익분기 ROAS | 최대 허용 CPA | 월 예상 순이익 |');
    lines.push('| :--- | ---: | ---: | ---: | ---: | ---: |');
    lines.push(
      `| **${result.status}** | **${formatMoney(result.netProfit, cur)}** | **${formatPct(result.netMarginPct)}** | **${formatRoas(result.breakEvenRoas)}** | ${formatMoney(result.breakEvenCpa, cur)} | **${formatMoney(result.monthlyNetProfit, cur)}** (${result.monthlyOrders.toLocaleString('en-US')}건) |`
    );
    lines.push('');
    lines.push(`- **판매가:** ${formatMoney(result.sellingPrice, cur)} (부가세 ${result.vatPct}% · ${result.vatMode === 'inclusive' ? '포함 차감' : '별도 대납'} ${formatMoney(result.vatAmount, cur)})`);
    lines.push(`- **원가 + 배송/풀필먼트:** ${formatMoney(result.cogs, cur)} + ${formatMoney(result.shippingAndFulfillment, cur)}`);
    lines.push(`- **수수료 합계 (플랫폼/PG/환전):** ${formatMoney(result.totalFees, cur)} · **반품 충당(${result.returnRatePct}%):** ${formatMoney(result.returnAllowance, cur)}`);
    lines.push(`- **광고 전 이익:** ${formatMoney(result.profitBeforeAds, cur)} · **현재 광고비(CPA):** ${formatMoney(result.adSpend, cur)} (현재 ROAS ${formatRoas(result.currentRoas)})`);
    lines.push('');
  } else {
    lines.push(`### E-Commerce Net Margin & Break-Even ROAS Audit (${presetLabel}${titleSuffix})`);
    lines.push('');
    lines.push('| Verdict | Net Profit / Order | Net Margin | Break-Even ROAS | Max Profitable CPA | Monthly Net Profit |');
    lines.push('| :--- | ---: | ---: | ---: | ---: | ---: |');
    lines.push(
      `| **${result.status}** | **${formatMoney(result.netProfit, cur)}** | **${formatPct(result.netMarginPct)}** | **${formatRoas(result.breakEvenRoas)}** | ${formatMoney(result.breakEvenCpa, cur)} | **${formatMoney(result.monthlyNetProfit, cur)}** (${result.monthlyOrders.toLocaleString('en-US')} orders) |`
    );
    lines.push('');
    lines.push(`- **Selling Price:** ${formatMoney(result.sellingPrice, cur)} (VAT ${result.vatPct}% ${result.vatMode} · ${formatMoney(result.vatAmount, cur)})`);
    lines.push(`- **COGS + Shipping/Fulfillment:** ${formatMoney(result.cogs, cur)} + ${formatMoney(result.shippingAndFulfillment, cur)}`);
    lines.push(`- **Fees (Platform/PG/FX):** ${formatMoney(result.totalFees, cur)} · **Return Allowance (${result.returnRatePct}%):** ${formatMoney(result.returnAllowance, cur)}`);
    lines.push(`- **Profit Before Ads:** ${formatMoney(result.profitBeforeAds, cur)} · **Current Ad CPA:** ${formatMoney(result.adSpend, cur)} (Current ROAS ${formatRoas(result.currentRoas)})`);
    lines.push('');
  }

  lines.push(MARGIN_ATTRIBUTION_FOOTER);
  return lines.join('\n');
}
