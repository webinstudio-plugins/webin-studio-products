/**
 * Webin Studio — Bilingual (EN/KO) E-Commerce Margin & Break-Even ROAS UI Controller
 * 100% browser-local execution · Zero network activity · Pure ES Module.
 */

import {
  calculateUnitEconomics,
  CURRENCIES,
  formatMarginMarkdownReport,
  formatMoney,
  formatPct,
  formatRoas,
  FREE_BATCH_PREVIEW_LIMIT,
  getPreset,
  MARKETPLACE_PRESETS,
  parseCsvBatch,
  SAMPLE_CSV_KRW,
  SAMPLE_CSV_USD,
  SAMPLE_SCENARIOS,
} from './margin-engine.js';

const I18N = {
  en: {
    pageTitle: 'Free E-Commerce Net Margin & Break-Even ROAS Auditor (EN/KR) — Webin Studio',
    navCatalog: 'Catalog',
    navScanner: 'AI Security Scanner',
    navMargin: 'Free Margin Auditor',
    navPrivacy: 'Privacy',
    navSupport: 'Support',
    heroTitleHtml: 'E-Commerce Net Margin &amp; <span class="hero-accent">Break-Even ROAS Auditor</span>',
    heroLead:
      'Calculate true net profit per order, Break-Even ROAS, Max Profitable CPA, and multi-SKU profit leakage across Shopify, Amazon FBA, Coupang Wing, Naver SmartStore, and WooCommerce.',
    privacyTitle: '100% Browser-Local — Zero bytes sent over the network',
    privacySub: 'Pure static ES modules · Zero external requests · Verify in DevTools Network tab',
    tabSingleTitle: 'Single SKU Simulator',
    tabSingleSub: 'Real marketplace fee presets, VAT inclusive/exclusive toggle, profit waterfall & Break-Even ROAS',
    tabBatchTitle: 'Batch SKU CSV Leak Auditor',
    tabBatchSub: 'Paste or drop a multi-SKU CSV to expose cash-bleeding SKUs & total monthly profit leakage',
    inputPanelTitle: 'Unit Economics & Marketplace Fees',
    btnResetPreset: 'Reset Preset',
    sampleStripLabel: '1-Click Real-World Samples',
    lblPresetSection: 'Marketplace Fee Preset',
    lblRevSection: 'Revenue & Target Volume',
    lblSku: 'Product / SKU Label',
    lblCurrency: 'Currency',
    lblPrice: 'Selling Price (Gross)',
    lblMonthlyOrders: 'Monthly Orders',
    lblCostSection: 'Direct Unit Costs & Ad Spend',
    lblCogs: 'Product COGS',
    lblShipping: 'Shipping & Packaging',
    lblFulfillment: 'Fulfillment / FBA Fee',
    lblAdCpa: 'Ad Spend / CPA',
    lblFeesSection: 'Marketplace, PG, FX & Tax Rules',
    btnFxToggle: '+1.5% FX Fee',
    lblPlatformFee: 'Platform / Referral',
    lblPaymentFee: 'Payment / PG Fee',
    lblFixedFee: 'Fixed PG Fee',
    lblFxFee: 'FX Conversion Fee',
    lblReturnRate: 'Returns / Refunds',
    lblVatPct: 'VAT / GST Rate',
    lblVatMode: 'VAT / GST Pricing Basis',
    vatInclusive: 'VAT Inclusive (Deducted from Price)',
    vatExclusive: 'VAT Exclusive (Added at Checkout)',
    copyMdSingle: 'Copy Markdown / Slack Report',
    singleToolbarNote: '100% local · Slack / Notion / PR ready',
    lblKpiProfit: 'Net Profit / Order',
    lblKpiMargin: 'Net Margin %',
    lblKpiRoas: 'Break-Even ROAS',
    lblKpiCpa: 'Max Profitable CPA',
    lblKpiMonthly: 'Monthly Net Profit',
    lblWaterfallTitle: 'Live Profit Waterfall (% of Selling Price)',
    lblBreakdownTitle: 'Per-Order P&L Breakdown',
    batchInputTitle: 'Paste or Drop Multi-SKU CSV (100% Local)',
    btnCsvSampleUsd: 'Load 6-SKU US DTC Sample',
    btnCsvSampleKrw: 'Coupang/Store 6-SKU KR Sample',
    btnCsvClear: 'Clear',
    batchPresetLabel: 'Active Marketplace Fee Rules Applied to All SKUs',
    lblCsvUpload: 'Drop or open local CSV (FileReader API)',
    lblBkpiSkus: 'SKUs Audited',
    lblBkpiBleeding: 'Bleeding SKUs',
    lblBkpiLeakage: 'Monthly Profit Leakage',
    lblBkpiNet: 'Portfolio Monthly Net',
    batchTableTitle: 'Audited SKU Breakdown',
    copyMdBatch: 'Copy Batch Markdown Report',
    thSku: 'SKU',
    thPrice: 'Price',
    thProfit: 'Net Profit / Order',
    thMargin: 'Net Margin',
    thRoas: 'BE-ROAS',
    thOrders: 'Orders / Mo',
    thMonthly: 'Monthly Net',
    thStatus: 'Verdict',
    ctaBadge: 'CHROME MV3 EXTENSION · POLAR.SH MOR',
    ctaTitle: 'Audit live Shopify, Amazon, Coupang & SmartStore pages in 1 click',
    ctaDescHtml:
      'Stop copying numbers into spreadsheets. <strong>Webin Margin Auditor Pro</strong> overlays real-time net profit, Break-Even ROAS, and reverse target-margin pricing directly on supplier, product, and checkout pages — 100% locally inside Chrome with zero page-data uploads.',
    ctaFeat1: '1-click live price & multi-tier HTML table extraction on any product page',
    ctaFeat2: 'Unlimited multi-SKU CSV (UTF-8 BOM Excel-ready) & JSON exports',
    ctaFeat3: 'Reverse Target-Margin Price Solver + 5 global & Korea marketplace presets',
    ctaFeat4Html: 'Zero <code>&lt;all_urls&gt;</code> tracking · Offline 7-day license cache · 3 machines',
    ctaPlanName: 'Webin Margin Auditor Pro',
    ctaOncePill: 'One-Time Lifetime License · Zero Subscription',
    ctaPolarMain: 'Buy Lifetime Pro ($29 once)',
    ctaDetailsLink: 'Inspect Product & Permissions',
    ctaMetaNote: 'Instant license key delivery via Polar.sh Merchant of Record · Global VAT invoices included.',
    crossLinkText: 'Also built by Webin Studio — 100% browser-local developer & commerce tools:',
    crossLinkScanner: 'Free AI Config Security Scanner',
    crossLinkPortal: 'Webin Studio Product Portal',
    btnGatePolar: 'Unlock Margin Auditor Pro — $29 Lifetime',
    copied: 'Copied!',
    toastMdCopied: 'Markdown report copied to clipboard.',
    toastFileLoaded: 'Loaded local CSV via FileReader (0 bytes uploaded).',
    toastPresetReset: 'Reset fees to preset defaults.',
    statusLabels: {
      healthy: 'HEALTHY',
      thin: 'THIN MARGIN',
      bleeding: 'BLEEDING CASH',
    },
    breakdown: {
      grossPrice: 'Selling Price (Gross)',
      vatLineIncl: (pct) => `VAT / GST Deducted (${pct}% inclusive)`,
      vatLineExcl: (pct) => `VAT / GST Collected on Top (${pct}% pass-through)`,
      netRev: 'Net Seller Revenue (Ex-VAT)',
      platformFee: (pct) => `Platform / Referral Fee (${pct}%)`,
      paymentFee: (pct, fixed) => `Payment / PG Fee (${pct}% + ${fixed})`,
      fxFee: (pct) => `Cross-Border FX Fee (${pct}%)`,
      cogs: 'Product COGS',
      shipping: 'Shipping, Packaging & Fulfillment',
      returns: (pct) => `Return / Refund Allowance (${pct}%)`,
      profitBeforeAds: 'Contribution Profit Before Ads (Max CPA)',
      adSpend: 'Ad Spend (CPA)',
      netProfit: 'Net Profit / Order',
    },
  },
  ko: {
    pageTitle: '무료 이커머스 순마진 & 손익분기 ROAS 계산기 (쿠팡·스마트스토어·쇼피파이·아마존) — 웹인스튜디오',
    navCatalog: '전체 제품',
    navScanner: 'AI 설정 보안 스캐너',
    navMargin: '무료 마진·ROAS 감사기',
    navPrivacy: '개인정보처리방침',
    navSupport: '고객지원',
    heroTitleHtml: '이커머스 순마진 &amp; <span class="hero-accent">손익분기 ROAS 정밀 진단기</span>',
    heroLead:
      '쿠팡 윙, 네이버 스마트스토어, 쇼피파이, 아마존 FBA, 자사몰의 실제 건당 순이익, 손익분기 ROAS, 최대 허용 광고비(CPA), 다중 SKU 적자 누수액을 1초 만에 계산하세요.',
    privacyTitle: '100% 브라우저 로컬 계산 — 서버 전송 0바이트',
    privacySub: '순수 정적 ES 모듈 · 외부 API 호출 0건 · 개발자도구 Network 탭에서 직접 확인 가능',
    tabSingleTitle: '단일 SKU 마진·ROAS 시뮬레이터',
    tabSingleSub: '실제 마켓 수수료 프리셋, 부가세 포함/별도 전환, 수익 구조 워터폴 & 손익분기 ROAS',
    tabBatchTitle: '다중 SKU CSV 적자 누수 일괄 진단',
    tabBatchSub: '상품 목록 CSV를 붙여넣거나 드롭해 적자 SKU와 월간 총 손실 누수액을 즉시 탐지',
    inputPanelTitle: '단위 경제성 및 마켓 수수료 입력',
    btnResetPreset: '프리셋 초기화',
    sampleStripLabel: '1클릭 실전 판매 샘플',
    lblPresetSection: '마켓플레이스 수수료 프리셋',
    lblRevSection: '판매가 및 월 목표 판매량',
    lblSku: '상품명 / SKU 메모',
    lblCurrency: '통화',
    lblPrice: '판매가 (소비자가)',
    lblMonthlyOrders: '월 목표 주문수',
    lblCostSection: '직접 원가 및 광고비(CPA)',
    lblCogs: '상품 매입 원가 (COGS)',
    lblShipping: '배송비 · 포장비',
    lblFulfillment: '풀필먼트 / FBA 수수료',
    lblAdCpa: '건당 광고비 (CPA)',
    lblFeesSection: '마켓·PG·환전 수수료 및 세금',
    btnFxToggle: '환전 +1.5%',
    lblPlatformFee: '마켓 판매수수료',
    lblPaymentFee: 'PG / 결제수수료',
    lblFixedFee: '건당 고정 수수료',
    lblFxFee: '해외 환전 수수료',
    lblReturnRate: '반품 · 환불 충당률',
    lblVatPct: '부가세(VAT) 세율',
    lblVatMode: '부가세(VAT) 계산 기준',
    vatInclusive: '부가세 포함 (판매가 내 차감)',
    vatExclusive: '부가세 별도 (결제 시 고객 추가 부담)',
    copyMdSingle: 'Markdown / 슬랙 리포트 복사',
    singleToolbarNote: '100% 로컬 처리 · 슬랙 · 노션 · 보고서 즉시 붙여넣기',
    lblKpiProfit: '건당 순이익',
    lblKpiMargin: '순마진율 (%)',
    lblKpiRoas: '손익분기 ROAS',
    lblKpiCpa: '최대 허용 CPA (광고 상한)',
    lblKpiMonthly: '월 예상 순이익',
    lblWaterfallTitle: '실시간 수익 구조 워터폴 (판매가 대비 비중)',
    lblBreakdownTitle: '주문 1건당 상세 손익 명세 (P&L)',
    batchInputTitle: '다중 SKU CSV 붙여넣기 또는 파일 드롭 (100% 로컬)',
    btnCsvSampleUsd: '미국 Shopify 6-SKU 샘플',
    btnCsvSampleKrw: '쿠팡/스마트스토어 6-SKU 샘플',
    btnCsvClear: '비우기',
    batchPresetLabel: '전체 SKU에 일괄 적용할 마켓 수수료 기준',
    lblCsvUpload: '로컬 CSV 파일 열기/드롭 (FileReader API)',
    lblBkpiSkus: '분석 완료 SKU',
    lblBkpiBleeding: '적자 누수 SKU',
    lblBkpiLeakage: '월간 적자 누수 총액',
    lblBkpiNet: '포트폴리오 월 순이익',
    batchTableTitle: 'SKU별 수익성 진단표',
    copyMdBatch: '일괄 진단 Markdown 리포트 복사',
    thSku: 'SKU / 상품명',
    thPrice: '판매가',
    thProfit: '건당 순이익',
    thMargin: '순마진율',
    thRoas: '손익분기 ROAS',
    thOrders: '월 주문수',
    thMonthly: '월 순이익',
    thStatus: '진단 상태',
    ctaBadge: '크롬 MV3 확장프로그램 · POLAR.SH 공식 결제',
    ctaTitle: '쿠팡·스마트스토어·쇼피파이·아마존 상품 페이지 위에서 1클릭 실시간 마진 오버레이',
    ctaDescHtml:
      '더 이상 엑셀에 복사·붙여넣기 하지 마세요. <strong>Webin Margin Auditor Pro</strong>는 도매처·경쟁사 상품 및 주문 페이지에서 판매가와 가격표를 1클릭 자동 추출하고, 실시간 순마진·손익분기 ROAS·목표 마진 역산 가격을 브라우저 안에서 100% 로컬로 계산합니다.',
    ctaFeat1: '상품/주문 페이지에서 가격·옵션 가격표 1클릭 자동 추출 및 실시간 오버레이',
    ctaFeat2: '무제한 SKU 엑셀 호환 UTF-8 BOM CSV 및 JSON 즉시 내보내기',
    ctaFeat3: '목표 순마진율 역산 판매가 솔버 + 글로벌·한국 5대 마켓 프리셋 내장',
    ctaFeat4Html: '<code>&lt;all_urls&gt;</code> 추적 권한 없음 · 오프라인 7일 라이선스 캐시 · 3대 기기 인증',
    ctaPlanName: 'Webin Margin Auditor Pro',
    ctaOncePill: '1회 결제 평생 라이선스 · 월 구독료 없음',
    ctaPolarMain: '평생 Pro 라이선스 구매 ($29 1회)',
    ctaDetailsLink: '제품 상세 및 권한 안내 보기',
    ctaMetaNote: 'Polar.sh 글로벌 공식 결제(MoR)로 라이선스 키 즉시 발급 · 해외카드/세금 영수증 자동 발행.',
    crossLinkText: '웹인스튜디오의 100% 브라우저 로컬 무료 도구:',
    crossLinkScanner: '무료 AI 설정 보안 스캐너',
    crossLinkPortal: '웹인스튜디오 전체 제품 포털',
    btnGatePolar: 'Margin Auditor Pro 잠금 해제 — $29 평생',
    copied: '복사 완료!',
    toastMdCopied: 'Markdown 리포트가 클립보드에 복사되었습니다.',
    toastFileLoaded: '로컬 CSV 파일을 읽었습니다 (서버 전송 0바이트).',
    toastPresetReset: '마켓 프리셋 기본 수수료로 초기화되었습니다.',
    statusLabels: {
      healthy: '건강 (HEALTHY)',
      thin: '박리 주의 (THIN)',
      bleeding: '적자 누수 (BLEEDING)',
    },
    breakdown: {
      grossPrice: '판매가 (소비자가)',
      vatLineIncl: (pct) => `부가세(VAT) 차감 (${pct}% 포함 기준)`,
      vatLineExcl: (pct) => `부가세(VAT) 별도 징수 (${pct}% 대납)`,
      netRev: '순매출액 (부가세 제외 공급가)',
      platformFee: (pct) => `마켓 판매/추천 수수료 (${pct}%)`,
      paymentFee: (pct, fixed) => `PG / 결제 수수료 (${pct}% + ${fixed})`,
      fxFee: (pct) => `해외 환전 수수료 (${pct}%)`,
      cogs: '상품 매입 원가 (COGS)',
      shipping: '배송비 · 포장비 · 풀필먼트',
      returns: (pct) => `반품 · 환불 충당금 (${pct}%)`,
      profitBeforeAds: '광고 전 공헌이익 (최대 허용 CPA)',
      adSpend: '건당 광고비 (CPA)',
      netProfit: '건당 최종 순이익',
    },
  },
};

const state = {
  lang: 'en',
  mode: 'single',
  presetId: 'shopify',
  activeSampleId: 'shopify_dtc',
  sku: SAMPLE_SCENARIOS.shopify_dtc.sku,
  currency: SAMPLE_SCENARIOS.shopify_dtc.currency,
  sellingPrice: SAMPLE_SCENARIOS.shopify_dtc.sellingPrice,
  monthlyOrders: SAMPLE_SCENARIOS.shopify_dtc.monthlyOrders,
  cogs: SAMPLE_SCENARIOS.shopify_dtc.cogs,
  shippingCost: SAMPLE_SCENARIOS.shopify_dtc.shippingCost,
  fulfillmentFee: SAMPLE_SCENARIOS.shopify_dtc.fulfillmentFee,
  adSpend: SAMPLE_SCENARIOS.shopify_dtc.adSpend,
  platformFeePct: SAMPLE_SCENARIOS.shopify_dtc.platformFeePct,
  paymentFeePct: SAMPLE_SCENARIOS.shopify_dtc.paymentFeePct,
  paymentFixedFee: SAMPLE_SCENARIOS.shopify_dtc.paymentFixedFee,
  fxFeePct: SAMPLE_SCENARIOS.shopify_dtc.fxFeePct,
  returnRatePct: SAMPLE_SCENARIOS.shopify_dtc.returnRatePct,
  vatPct: SAMPLE_SCENARIOS.shopify_dtc.vatPct,
  vatMode: SAMPLE_SCENARIOS.shopify_dtc.vatMode,
  csvText: SAMPLE_CSV_USD,
  lastSingleResult: null,
  lastBatchResult: null,
};

function getEl(id) {
  return document.getElementById(id);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function t() {
  return I18N[state.lang] || I18N.en;
}

let toastTimer = null;
function showToast(message) {
  const el = getEl('toast-banner');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove('is-visible');
  }, 2600);
}

const copiedTimers = new WeakMap();
function flashCopied(btn, labelEl) {
  if (!btn) return;
  const target = labelEl || btn;
  const original = target.textContent;
  target.textContent = t().copied;
  btn.classList.add('is-copied');
  const prev = copiedTimers.get(btn);
  if (prev) window.clearTimeout(prev);
  const timer = window.setTimeout(() => {
    btn.classList.remove('is-copied');
    applyTranslations();
    copiedTimers.delete(btn);
  }, 1800);
  copiedTimers.set(btn, timer);
  return original;
}

async function copyText(text, btn, labelEl) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
  flashCopied(btn, labelEl);
  showToast(t().toastMdCopied);
}

function setText(id, value) {
  const el = getEl(id);
  if (el) el.textContent = value;
}

function setHtml(id, value) {
  const el = getEl(id);
  if (el) el.innerHTML = value;
}

function syncCurrencyAffixes() {
  const sym = (CURRENCIES[state.currency] || CURRENCIES.USD).symbol;
  for (const id of [
    'affix-price',
    'affix-cogs',
    'affix-shipping',
    'affix-fulfillment',
    'affix-ad-cpa',
    'affix-fixed-fee',
  ]) {
    setText(id, sym);
  }
}

function syncFormFromState() {
  const map = {
    'inp-sku': state.sku,
    'inp-currency': state.currency,
    'inp-price': state.sellingPrice,
    'inp-monthly-orders': state.monthlyOrders,
    'inp-cogs': state.cogs,
    'inp-shipping': state.shippingCost,
    'inp-fulfillment': state.fulfillmentFee,
    'inp-ad-cpa': state.adSpend,
    'inp-platform-fee': state.platformFeePct,
    'inp-payment-fee': state.paymentFeePct,
    'inp-fixed-fee': state.paymentFixedFee,
    'inp-fx-fee': state.fxFeePct,
    'inp-return-rate': state.returnRatePct,
    'inp-vat-pct': state.vatPct,
  };
  for (const [id, val] of Object.entries(map)) {
    const el = getEl(id);
    if (el) el.value = String(val);
  }

  getEl('btn-vat-inclusive')?.setAttribute('aria-pressed', String(state.vatMode === 'inclusive'));
  getEl('btn-vat-exclusive')?.setAttribute('aria-pressed', String(state.vatMode === 'exclusive'));
  getEl('btn-fx-toggle')?.setAttribute('aria-pressed', String(Number(state.fxFeePct) > 0));

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.preset === state.presetId));
  });
  document.querySelectorAll('[data-batch-preset]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.batchPreset === state.presetId));
  });
  document.querySelectorAll('[data-sample]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.sample === state.activeSampleId);
  });

  syncCurrencyAffixes();
  updatePresetNote();
}

function updatePresetNote() {
  const preset = getPreset(state.presetId);
  setText('preset-note', state.lang === 'ko' ? preset.noteKo : preset.noteEn);
}

function applyTranslations() {
  const dict = t();
  document.documentElement.lang = state.lang;
  document.title = dict.pageTitle;

  getEl('btn-lang-en')?.setAttribute('aria-pressed', String(state.lang === 'en'));
  getEl('btn-lang-ko')?.setAttribute('aria-pressed', String(state.lang === 'ko'));

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) el.textContent = dict[key];
  });

  setHtml('hero-title', dict.heroTitleHtml);
  setText('hero-lead', dict.heroLead);
  setText('privacy-title', dict.privacyTitle);
  setText('privacy-sub', dict.privacySub);
  setText('tab-single-title', dict.tabSingleTitle);
  setText('tab-single-sub', dict.tabSingleSub);
  setText('tab-batch-title', dict.tabBatchTitle);
  setText('tab-batch-sub', dict.tabBatchSub);
  setText('input-panel-title', dict.inputPanelTitle);
  setText('btn-reset-preset', dict.btnResetPreset);
  setText('sample-strip-label', dict.sampleStripLabel);
  setText('lbl-preset-section', dict.lblPresetSection);
  setText('lbl-rev-section', dict.lblRevSection);
  setText('lbl-sku', dict.lblSku);
  setText('lbl-currency', dict.lblCurrency);
  setText('lbl-price', dict.lblPrice);
  setText('lbl-monthly-orders', dict.lblMonthlyOrders);
  setText('lbl-cost-section', dict.lblCostSection);
  setText('lbl-cogs', dict.lblCogs);
  setText('lbl-shipping', dict.lblShipping);
  setText('lbl-fulfillment', dict.lblFulfillment);
  setText('lbl-ad-cpa', dict.lblAdCpa);
  setText('lbl-fees-section', dict.lblFeesSection);
  setText('btn-fx-toggle', dict.btnFxToggle);
  setText('lbl-platform-fee', dict.lblPlatformFee);
  setText('lbl-payment-fee', dict.lblPaymentFee);
  setText('lbl-fixed-fee', dict.lblFixedFee);
  setText('lbl-fx-fee', dict.lblFxFee);
  setText('lbl-return-rate', dict.lblReturnRate);
  setText('lbl-vat-pct', dict.lblVatPct);
  setText('lbl-vat-mode', dict.lblVatMode);
  setText('btn-vat-inclusive', dict.vatInclusive);
  setText('btn-vat-exclusive', dict.vatExclusive);
  setText('btn-copy-md-single-label', dict.copyMdSingle);
  setText('single-toolbar-note', dict.singleToolbarNote);
  setText('lbl-kpi-profit', dict.lblKpiProfit);
  setText('lbl-kpi-margin', dict.lblKpiMargin);
  setText('lbl-kpi-roas', dict.lblKpiRoas);
  setText('lbl-kpi-cpa', dict.lblKpiCpa);
  setText('lbl-kpi-monthly', dict.lblKpiMonthly);
  setText('lbl-waterfall-title', dict.lblWaterfallTitle);
  setText('lbl-breakdown-title', dict.lblBreakdownTitle);

  setText('batch-input-title', dict.batchInputTitle);
  setText('btn-csv-sample-usd', dict.btnCsvSampleUsd);
  setText('btn-csv-sample-krw', dict.btnCsvSampleKrw);
  setText('btn-csv-clear', dict.btnCsvClear);
  setText('batch-preset-label', dict.batchPresetLabel);
  setText('lbl-csv-upload', dict.lblCsvUpload);
  setText('lbl-bkpi-skus', dict.lblBkpiSkus);
  setText('lbl-bkpi-bleeding', dict.lblBkpiBleeding);
  setText('lbl-bkpi-leakage', dict.lblBkpiLeakage);
  setText('lbl-bkpi-net', dict.lblBkpiNet);
  setText('batch-table-title', dict.batchTableTitle);
  setText('btn-copy-md-batch-label', dict.copyMdBatch);
  setText('th-sku', dict.thSku);
  setText('th-price', dict.thPrice);
  setText('th-profit', dict.thProfit);
  setText('th-margin', dict.thMargin);
  setText('th-roas', dict.thRoas);
  setText('th-orders', dict.thOrders);
  setText('th-monthly', dict.thMonthly);
  setText('th-status', dict.thStatus);

  setText('cta-badge', dict.ctaBadge);
  setText('cta-title', dict.ctaTitle);
  setHtml('cta-desc', dict.ctaDescHtml);
  setText('cta-feat-1', dict.ctaFeat1);
  setText('cta-feat-2', dict.ctaFeat2);
  setText('cta-feat-3', dict.ctaFeat3);
  setHtml('cta-feat-4', dict.ctaFeat4Html);
  setText('cta-plan-name', dict.ctaPlanName);
  setText('cta-once-pill', dict.ctaOncePill);
  setText('cta-polar-main', dict.ctaPolarMain);
  setText('cta-details-link', dict.ctaDetailsLink);
  setText('cta-meta-note', dict.ctaMetaNote);
  setText('cross-link-text', dict.crossLinkText);
  setText('cross-link-scanner', dict.crossLinkScanner);
  setText('cross-link-portal', dict.crossLinkPortal);
  setText('btn-gate-polar', dict.btnGatePolar);

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    const p = MARKETPLACE_PRESETS[btn.dataset.preset];
    if (p) btn.textContent = state.lang === 'ko' ? p.shortKo : p.shortEn;
  });
  document.querySelectorAll('[data-batch-preset]').forEach((btn) => {
    const p = MARKETPLACE_PRESETS[btn.dataset.batchPreset];
    if (p) btn.textContent = state.lang === 'ko' ? p.shortKo : p.shortEn;
  });

  updatePresetNote();
}

function buildVerdictInsight(res) {
  const cur = res.currency;
  const isKo = state.lang === 'ko';
  if (res.sellingPrice <= 0) {
    return isKo
      ? '판매가를 입력하면 실시간 순이익과 손익분기 ROAS가 계산됩니다.'
      : 'Enter a selling price above 0 to compute unit economics and Break-Even ROAS.';
  }
  if (res.statusCode === 'bleeding') {
    if (res.profitBeforeAds <= 0) {
      return isKo
        ? `광고비 없이도 건당 ${formatMoney(Math.abs(res.profitBeforeAds), cur)} 적자입니다. 판매가 인상 또는 원가·수수료 절감이 시급합니다.`
        : `Losing ${formatMoney(Math.abs(res.profitBeforeAds), cur)}/order even before ads. Raise price or reduce COGS/fees immediately.`;
    }
    const overCpa = res.adSpend - res.breakEvenCpa;
    return isKo
      ? `건당 ${formatMoney(Math.abs(res.netProfit), cur)} 적자 누수 중! 광고비(CPA)가 손익분기 상한보다 ${formatMoney(overCpa, cur)} 초과했습니다 (최소 필요 ROAS ${formatRoas(res.breakEvenRoas)}).`
      : `Losing ${formatMoney(Math.abs(res.netProfit), cur)} per order — Ad CPA exceeds max break-even ceiling by ${formatMoney(overCpa, cur)} (need >= ${formatRoas(res.breakEvenRoas)} ROAS).`;
  }
  if (res.statusCode === 'thin') {
    return isKo
      ? `순마진 ${formatPct(res.netMarginPct)}로 박리 구간입니다. 반품률이나 CPC가 조금만 올라도 적자 전환 위험이 큽니다 (손익분기 ROAS ${formatRoas(res.breakEvenRoas)}).`
      : `Thin ${formatPct(res.netMarginPct)} net margin — a small CPC spike or return wave can flip this SKU negative (Break-Even ROAS: ${formatRoas(res.breakEvenRoas)}).`;
  }
  return isKo
    ? `건당 ${formatMoney(res.netProfit, cur)} (${formatPct(res.netMarginPct)})의 건강한 순마진입니다. 광고비 상한 ${formatMoney(res.breakEvenCpa, cur)} 이내에서 확장 가능합니다.`
    : `Healthy ${formatPct(res.netMarginPct)} net margin (${formatMoney(res.netProfit, cur)}/order). Scale ad spend safely while staying under ${formatMoney(res.breakEvenCpa, cur)} CPA.`;
}

function renderSingleResults() {
  const res = calculateUnitEconomics({
    sku: state.sku,
    presetId: state.presetId,
    currency: state.currency,
    sellingPrice: state.sellingPrice,
    monthlyOrders: state.monthlyOrders,
    cogs: state.cogs,
    shippingCost: state.shippingCost,
    fulfillmentFee: state.fulfillmentFee,
    adSpend: state.adSpend,
    platformFeePct: state.platformFeePct,
    paymentFeePct: state.paymentFeePct,
    paymentFixedFee: state.paymentFixedFee,
    fxFeePct: state.fxFeePct,
    returnRatePct: state.returnRatePct,
    vatPct: state.vatPct,
    vatMode: state.vatMode,
  });

  state.lastSingleResult = res;
  const cur = res.currency;
  const isKo = state.lang === 'ko';
  const dict = t();

  // Verdict card
  const verdictCard = getEl('verdict-card');
  if (verdictCard) {
    verdictCard.className = `verdict-card status-${res.statusCode}`;
  }
  setText('verdict-pill', dict.statusLabels[res.statusCode] || res.status);
  setText('verdict-message', buildVerdictInsight(res));

  // Big KPI cards
  const valClass = `val-${res.statusCode}`;
  const elProfit = getEl('kpi-net-profit');
  if (elProfit) {
    elProfit.textContent = formatMoney(res.netProfit, cur);
    elProfit.className = `kpi-value ${valClass}`;
  }
  setText(
    'kpi-net-profit-sub',
    isKo
      ? `광고 전 이익: ${formatMoney(res.profitBeforeAds, cur)}`
      : `Profit before ads: ${formatMoney(res.profitBeforeAds, cur)}`
  );

  const elMargin = getEl('kpi-net-margin');
  if (elMargin) {
    elMargin.textContent = formatPct(res.netMarginPct);
    elMargin.className = `kpi-value ${valClass}`;
  }
  setText(
    'kpi-net-margin-sub',
    isKo ? `투하자본 ROI: ${formatPct(res.roiPct)}` : `Capital ROI: ${formatPct(res.roiPct)}`
  );

  const elRoas = getEl('kpi-be-roas');
  if (elRoas) {
    elRoas.textContent =
      res.breakEvenRoas !== null ? formatRoas(res.breakEvenRoas) : isKo ? '산출불가' : 'Unprofitable';
    elRoas.className = `kpi-value ${res.breakEvenRoas === null ? 'val-bleeding' : ''}`;
  }
  const curRoasLabel =
    res.currentRoas !== null
      ? formatRoas(res.currentRoas)
      : isKo
        ? '유기농(광고 0원)'
        : 'Organic ($0 ads)';
  setText(
    'kpi-be-roas-sub',
    isKo ? `현재 ROAS: ${curRoasLabel}` : `Current ROAS: ${curRoasLabel}`
  );

  const elCpa = getEl('kpi-be-cpa');
  if (elCpa) {
    elCpa.textContent = formatMoney(res.breakEvenCpa, cur);
    elCpa.className = `kpi-value ${res.profitBeforeAds <= 0 ? 'val-bleeding' : ''}`;
  }
  const headroom = res.profitBeforeAds - res.adSpend;
  setText(
    'kpi-be-cpa-sub',
    isKo
      ? `CPA 여유분: ${headroom >= 0 ? '+' : ''}${formatMoney(headroom, cur)}`
      : `CPA headroom: ${headroom >= 0 ? '+' : ''}${formatMoney(headroom, cur)}`
  );

  const elMonthly = getEl('kpi-monthly-profit');
  if (elMonthly) {
    elMonthly.textContent = formatMoney(res.monthlyNetProfit, cur);
    elMonthly.className = `kpi-value ${valClass}`;
  }
  setText(
    'kpi-monthly-orders-sub',
    isKo
      ? `월 ${res.monthlyOrders.toLocaleString('en-US')}건 판매 기준`
      : `At ${res.monthlyOrders.toLocaleString('en-US')} orders / month`
  );
  setText(
    'kpi-monthly-rev',
    isKo
      ? `월 총매출: ${formatMoney(res.monthlyRevenue, cur)}`
      : `Monthly Revenue: ${formatMoney(res.monthlyRevenue, cur)}`
  );
  setText(
    'kpi-be-price',
    isKo
      ? `손익분기 판매가: ${res.breakEvenPrice !== null ? formatMoney(res.breakEvenPrice, cur) : '산출불가'}`
      : `Break-Even Price: ${res.breakEvenPrice !== null ? formatMoney(res.breakEvenPrice, cur) : 'N/A'}`
  );

  // Waterfall bar
  setText('waterfall-price-pill', formatMoney(res.sellingPrice, cur));
  const barEl = getEl('waterfall-bar');
  const overflowEl = getEl('waterfall-overflow');
  const legendEl = getEl('waterfall-legend');

  if (barEl && legendEl) {
    const positiveSegs = res.waterfall.filter((s) => s.amount > 0);
    const totalVisual = positiveSegs.reduce((acc, s) => acc + s.amount, 0) || 1;
    barEl.innerHTML = positiveSegs
      .map((s) => {
        const widthPct = Math.max(0.8, (s.amount / totalVisual) * 100);
        const label = isKo ? s.labelKo : s.labelEn;
        return `<div class="waterfall-seg" style="width:${widthPct.toFixed(2)}%;background:${s.color};" title="${escapeHtml(label)}: ${escapeHtml(formatMoney(s.amount, cur))} (${formatPct(s.pct)})"></div>`;
      })
      .join('');

    if (overflowEl) {
      if (res.netProfit < 0 && res.sellingPrice > 0) {
        const overPct = ((res.totalCost / res.sellingPrice) - 1) * 100;
        overflowEl.hidden = false;
        overflowEl.textContent = isKo
          ? `경고: 총비용이 판매가의 ${(100 + overPct).toFixed(1)}%에 달해 주문 1건당 ${formatMoney(Math.abs(res.netProfit), cur)} 손실이 발생합니다.`
          : `Cash Bleed Alert: Total unit costs consume ${(100 + overPct).toFixed(1)}% of revenue (${formatMoney(res.netProfit, cur)} loss per order).`;
      } else {
        overflowEl.hidden = true;
      }
    }

    legendEl.innerHTML = res.waterfall
      .filter((s) => s.key === 'profit' || s.amount > 0)
      .map((s) => {
        const label = isKo ? s.labelKo : s.labelEn;
        return `<div class="legend-item">
          <span class="legend-left">
            <span class="legend-swatch" style="background:${s.color};"></span>
            <span>${escapeHtml(label)}</span>
          </span>
          <span class="legend-vals">${escapeHtml(formatMoney(s.amount, cur))} (${formatPct(s.pct)})</span>
        </div>`;
      })
      .join('');
  }

  // Line-item breakdown table
  setText(
    'breakdown-vat-tag',
    res.vatMode === 'inclusive'
      ? isKo
        ? `부가세 ${res.vatPct}% 포함`
        : `VAT ${res.vatPct}% Inclusive`
      : isKo
        ? `부가세 ${res.vatPct}% 별도`
        : `VAT ${res.vatPct}% Exclusive`
  );

  const bd = dict.breakdown;
  const rows = [
    [bd.grossPrice, formatMoney(res.sellingPrice, cur), ''],
    [
      res.vatMode === 'inclusive' ? bd.vatLineIncl(res.vatPct) : bd.vatLineExcl(res.vatPct),
      res.vatMode === 'inclusive'
        ? `-${formatMoney(res.vatAmount, cur)}`
        : `+${formatMoney(res.vatAmount, cur)} (0)`,
      '',
    ],
    [bd.netRev, formatMoney(res.netRevenueExVat, cur), 'row-subtotal'],
    [bd.platformFee(res.platformFeePct), `-${formatMoney(res.platformFee, cur)}`, ''],
    [
      bd.paymentFee(res.paymentFeePct, formatMoney(res.paymentFixedFee, cur)),
      `-${formatMoney(res.paymentFee, cur)}`,
      '',
    ],
    [bd.fxFee(res.fxFeePct), `-${formatMoney(res.fxFee, cur)}`, ''],
    [bd.cogs, `-${formatMoney(res.cogs, cur)}`, ''],
    [bd.shipping, `-${formatMoney(res.shippingAndFulfillment, cur)}`, ''],
    [bd.returns(res.returnRatePct), `-${formatMoney(res.returnAllowance, cur)}`, ''],
    [bd.profitBeforeAds, formatMoney(res.profitBeforeAds, cur), 'row-subtotal'],
    [bd.adSpend, `-${formatMoney(res.adSpend, cur)}`, ''],
    [
      bd.netProfit,
      `${formatMoney(res.netProfit, cur)} (${formatPct(res.netMarginPct)})`,
      'row-net',
    ],
  ];

  const tbody = getEl('breakdown-tbody');
  if (tbody) {
    tbody.innerHTML = rows
      .map(
        ([label, val, cls]) =>
          `<tr class="${cls}"><td>${escapeHtml(label)}</td><td class="num">${escapeHtml(val)}</td></tr>`
      )
      .join('');
  }
}

function renderBatchResults() {
  const batchRes = parseCsvBatch(state.csvText, {
    presetId: state.presetId,
    currency: state.currency,
    platformFeePct: state.platformFeePct,
    paymentFeePct: state.paymentFeePct,
    paymentFixedFee: state.paymentFixedFee,
    fxFeePct: state.fxFeePct,
    fulfillmentFee: state.fulfillmentFee,
    shippingCost: state.shippingCost,
    returnRatePct: state.returnRatePct,
    vatPct: state.vatPct,
    vatMode: state.vatMode,
  });

  state.lastBatchResult = batchRes;
  const cur = batchRes.currency;
  const isKo = state.lang === 'ko';
  const dict = t();

  setText(
    'csv-stats',
    isKo
      ? `${batchRes.totalSkus}개 SKU 분석 완료 · 컬럼: sku,price,cogs,shipping,ad_cpa,monthly_orders`
      : `${batchRes.totalSkus} SKUs parsed · Columns: sku,price,cogs,shipping,ad_cpa,monthly_orders`
  );

  setText('batch-kpi-skus', String(batchRes.totalSkus));
  setText(
    'batch-kpi-skus-sub',
    isKo
      ? `건강 ${batchRes.healthyCount} · 박리 ${batchRes.thinCount}`
      : `${batchRes.healthyCount} healthy · ${batchRes.thinCount} thin`
  );
  setText('batch-kpi-bleeding', String(batchRes.bleedingCount));
  setText(
    'batch-kpi-bleeding-sub',
    isKo ? '주문당 순손실 발생 SKU' : 'Negative net profit SKUs'
  );
  setText(
    'batch-kpi-leakage',
    batchRes.totalMonthlyLeakage > 0
      ? `-${formatMoney(batchRes.totalMonthlyLeakage, cur)}`
      : formatMoney(0, cur)
  );
  setText(
    'batch-kpi-leakage-sub',
    isKo ? '적자 SKU에서 매달 새는 현금' : 'Monthly cash lost on bleeding SKUs'
  );

  const elNet = getEl('batch-kpi-net');
  if (elNet) {
    elNet.textContent = formatMoney(batchRes.totalMonthlyNetProfit, cur);
    elNet.className = `kpi-value ${batchRes.totalMonthlyNetProfit >= 0 ? 'val-healthy' : 'val-bleeding'}`;
  }
  setText(
    'batch-kpi-net-sub',
    isKo
      ? `월 총매출: ${formatMoney(batchRes.totalMonthlyRevenue, cur)}`
      : `Total monthly revenue: ${formatMoney(batchRes.totalMonthlyRevenue, cur)}`
  );

  const callout = getEl('batch-bleeding-callout');
  if (callout) {
    if (batchRes.topBleedingSku) {
      const top = batchRes.topBleedingSku;
      callout.hidden = false;
      callout.textContent = isKo
        ? `최대 적자 누수 SKU 탐지: "${top.sku}" — 건당 ${formatMoney(top.netProfit, cur)} 손실, 매월 ${formatMoney(Math.abs(top.monthlyNetProfit), cur)} 현금 유출 중! (적자 SKU ${batchRes.bleedingCount}개 총 누수: -${formatMoney(batchRes.totalMonthlyLeakage, cur)}/월)`
        : `Top Profit Leak Detected: "${top.sku}" bleeds ${formatMoney(Math.abs(top.netProfit), cur)}/order (${formatMoney(Math.abs(top.monthlyNetProfit), cur)}/mo loss). Total leakage across ${batchRes.bleedingCount} bleeding SKU(s): -${formatMoney(batchRes.totalMonthlyLeakage, cur)}/mo.`;
    } else {
      callout.hidden = true;
    }
  }

  const tbody = getEl('batch-tbody');
  const gate = getEl('batch-pro-gate');
  if (tbody) {
    if (batchRes.rows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:24px;">${escapeHtml(
        isKo
          ? '위 입력창에 CSV 데이터를 붙여넣거나 샘플 버튼을 클릭하세요.'
          : 'Paste CSV rows above or click a sample button to audit SKUs locally.'
      )}</td></tr>`;
    } else {
      tbody.innerHTML = batchRes.rows
        .map((row, idx) => {
          const isLocked = idx >= FREE_BATCH_PREVIEW_LIMIT;
          const rowClasses = [
            row.statusCode === 'bleeding' ? 'is-bleeding' : '',
            isLocked ? 'is-locked-row' : '',
          ]
            .filter(Boolean)
            .join(' ');
          const statusLabel = dict.statusLabels[row.statusCode] || row.status;
          return `<tr class="${rowClasses}">
            <td><strong>${escapeHtml(row.sku)}</strong></td>
            <td class="num">${escapeHtml(formatMoney(row.sellingPrice, row.currency))}</td>
            <td class="num">${escapeHtml(formatMoney(row.netProfit, row.currency))}</td>
            <td class="num">${escapeHtml(formatPct(row.netMarginPct))}</td>
            <td class="num">${escapeHtml(formatRoas(row.breakEvenRoas))}</td>
            <td class="num">${row.monthlyOrders.toLocaleString('en-US')}</td>
            <td class="num">${escapeHtml(formatMoney(row.monthlyNetProfit, row.currency))}</td>
            <td><span class="status-chip ${row.statusCode}">${escapeHtml(statusLabel)}</span></td>
          </tr>`;
        })
        .join('');
    }
  }

  if (gate) {
    const hiddenCount = Math.max(0, batchRes.totalSkus - FREE_BATCH_PREVIEW_LIMIT);
    if (hiddenCount > 0) {
      gate.hidden = false;
      setText(
        'batch-gate-title',
        isKo
          ? `전체 ${batchRes.totalSkus}개 중 상위 ${FREE_BATCH_PREVIEW_LIMIT}개 SKU 무료 표시 (+${hiddenCount}개 Pro 전용)`
          : `Showing ${FREE_BATCH_PREVIEW_LIMIT} of ${batchRes.totalSkus} SKUs (Free Browser Preview · +${hiddenCount} more in Pro)`
      );
      setText(
        'batch-gate-desc',
        isKo
          ? 'Webin Margin Auditor Pro ($29 평생 라이선스)로 무제한 SKU 엑셀 UTF-8 BOM CSV/JSON 내보내기, 목표 마진 역산 가격, 쿠팡·스마트스토어·쇼피파이·아마존 상품/주문 페이지 실시간 자동 오버레이를 잠금 해제하세요.'
          : 'Unlock unlimited multi-store SKU audits, Excel UTF-8 BOM CSV/JSON exports, reverse target-margin pricing, and 1-click live checkout & product-page auto-overlay in Chrome with Webin Margin Auditor Pro ($29 Lifetime).'
      );
    } else {
      gate.hidden = true;
    }
  }
}

function renderAll() {
  renderSingleResults();
  renderBatchResults();
}

function applyPreset(presetId, { forceResetCosts = false } = {}) {
  const preset = getPreset(presetId);
  const prevCurrency = state.currency;
  state.presetId = preset.id;
  state.activeSampleId = '';
  state.currency = preset.currency;
  state.platformFeePct = preset.platformFeePct;
  state.paymentFeePct = preset.paymentFeePct;
  state.paymentFixedFee = preset.paymentFixedFee;
  state.fxFeePct = preset.fxFeePct;
  state.fulfillmentFee = preset.fulfillmentFee;
  state.shippingCost = preset.shippingCost;
  state.returnRatePct = preset.returnRatePct;
  state.vatPct = preset.vatPct;
  state.vatMode = preset.vatMode;

  const switchingScale =
    forceResetCosts ||
    (prevCurrency !== 'KRW' && preset.currency === 'KRW' && state.sellingPrice < 1000) ||
    (prevCurrency === 'KRW' && preset.currency !== 'KRW' && state.sellingPrice > 2000);

  if (switchingScale) {
    if (preset.id === 'coupang') {
      Object.assign(state, {
        sku: SAMPLE_SCENARIOS.coupang_kr.sku,
        sellingPrice: SAMPLE_SCENARIOS.coupang_kr.sellingPrice,
        cogs: SAMPLE_SCENARIOS.coupang_kr.cogs,
        adSpend: SAMPLE_SCENARIOS.coupang_kr.adSpend,
        monthlyOrders: SAMPLE_SCENARIOS.coupang_kr.monthlyOrders,
      });
    } else if (preset.id === 'smartstore') {
      Object.assign(state, {
        sku: SAMPLE_SCENARIOS.smartstore_kr.sku,
        sellingPrice: SAMPLE_SCENARIOS.smartstore_kr.sellingPrice,
        cogs: SAMPLE_SCENARIOS.smartstore_kr.cogs,
        adSpend: SAMPLE_SCENARIOS.smartstore_kr.adSpend,
        monthlyOrders: SAMPLE_SCENARIOS.smartstore_kr.monthlyOrders,
      });
    } else if (preset.id === 'amazon_fba') {
      Object.assign(state, {
        sku: SAMPLE_SCENARIOS.amazon_fba.sku,
        sellingPrice: SAMPLE_SCENARIOS.amazon_fba.sellingPrice,
        cogs: SAMPLE_SCENARIOS.amazon_fba.cogs,
        adSpend: SAMPLE_SCENARIOS.amazon_fba.adSpend,
        monthlyOrders: SAMPLE_SCENARIOS.amazon_fba.monthlyOrders,
      });
    } else {
      Object.assign(state, {
        sku: SAMPLE_SCENARIOS.shopify_dtc.sku,
        sellingPrice: SAMPLE_SCENARIOS.shopify_dtc.sellingPrice,
        cogs: SAMPLE_SCENARIOS.shopify_dtc.cogs,
        adSpend: SAMPLE_SCENARIOS.shopify_dtc.adSpend,
        monthlyOrders: SAMPLE_SCENARIOS.shopify_dtc.monthlyOrders,
      });
    }
  }

  syncFormFromState();
  renderAll();
}

function loadSampleScenario(sampleId) {
  const sample = SAMPLE_SCENARIOS[sampleId];
  if (!sample) return;
  state.activeSampleId = sample.id;
  state.presetId = sample.presetId;
  state.sku = sample.sku;
  state.currency = sample.currency;
  state.sellingPrice = sample.sellingPrice;
  state.cogs = sample.cogs;
  state.shippingCost = sample.shippingCost;
  state.fulfillmentFee = sample.fulfillmentFee;
  state.adSpend = sample.adSpend;
  state.platformFeePct = sample.platformFeePct;
  state.paymentFeePct = sample.paymentFeePct;
  state.paymentFixedFee = sample.paymentFixedFee;
  state.fxFeePct = sample.fxFeePct;
  state.returnRatePct = sample.returnRatePct;
  state.vatPct = sample.vatPct;
  state.vatMode = sample.vatMode;
  state.monthlyOrders = sample.monthlyOrders;

  syncFormFromState();
  renderAll();
}

function switchMode(mode) {
  state.mode = mode === 'batch' ? 'batch' : 'single';
  const isBatch = state.mode === 'batch';
  getEl('tab-single')?.setAttribute('aria-selected', String(!isBatch));
  getEl('tab-batch')?.setAttribute('aria-selected', String(isBatch));
  const pSingle = getEl('panel-single');
  const pBatch = getEl('panel-batch');
  if (pSingle) pSingle.hidden = isBatch;
  if (pBatch) pBatch.hidden = !isBatch;
  renderAll();
}

function switchLang(lang) {
  state.lang = lang === 'ko' ? 'ko' : 'en';
  applyTranslations();
  renderAll();
}

function handleCsvFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const content = typeof reader.result === 'string' ? reader.result : '';
    state.csvText = content;
    const ta = getEl('csv-input');
    if (ta) ta.value = content;
    renderBatchResults();
    showToast(t().toastFileLoaded);
  };
  reader.readAsText(file, 'utf-8');
}

function wireEvents() {
  // Language switcher
  getEl('btn-lang-en')?.addEventListener('click', () => switchLang('en'));
  getEl('btn-lang-ko')?.addEventListener('click', () => switchLang('ko'));

  // Mode tabs
  getEl('tab-single')?.addEventListener('click', () => switchMode('single'));
  getEl('tab-batch')?.addEventListener('click', () => switchMode('batch'));

  // Sample buttons
  document.querySelectorAll('[data-sample]').forEach((btn) => {
    btn.addEventListener('click', () => loadSampleScenario(btn.dataset.sample));
  });

  // Marketplace presets (both Single & Batch tabs)
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  });
  document.querySelectorAll('[data-batch-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.batchPreset));
  });

  // Reset preset button
  getEl('btn-reset-preset')?.addEventListener('click', () => {
    applyPreset(state.presetId, { forceResetCosts: false });
    showToast(t().toastPresetReset);
  });

  // Direct numeric & text bindings
  const numericBindings = [
    ['inp-price', 'sellingPrice'],
    ['inp-monthly-orders', 'monthlyOrders'],
    ['inp-cogs', 'cogs'],
    ['inp-shipping', 'shippingCost'],
    ['inp-fulfillment', 'fulfillmentFee'],
    ['inp-ad-cpa', 'adSpend'],
    ['inp-platform-fee', 'platformFeePct'],
    ['inp-payment-fee', 'paymentFeePct'],
    ['inp-fixed-fee', 'paymentFixedFee'],
    ['inp-fx-fee', 'fxFeePct'],
    ['inp-return-rate', 'returnRatePct'],
    ['inp-vat-pct', 'vatPct'],
  ];

  for (const [elId, prop] of numericBindings) {
    getEl(elId)?.addEventListener('input', (e) => {
      const val = Number.parseFloat(e.target.value);
      state[prop] = Number.isFinite(val) ? Math.max(0, val) : 0;
      state.activeSampleId = '';
      if (prop === 'fxFeePct') {
        getEl('btn-fx-toggle')?.setAttribute('aria-pressed', String(state.fxFeePct > 0));
      }
      renderAll();
    });
  }

  getEl('inp-sku')?.addEventListener('input', (e) => {
    state.sku = e.target.value;
    renderSingleResults();
  });

  getEl('inp-currency')?.addEventListener('change', (e) => {
    state.currency = e.target.value;
    syncCurrencyAffixes();
    renderAll();
  });

  // 1-click +1.5% FX fee toggle
  getEl('btn-fx-toggle')?.addEventListener('click', () => {
    state.fxFeePct = Number(state.fxFeePct) > 0 ? 0 : 1.5;
    syncFormFromState();
    renderAll();
  });

  // VAT Inclusive / Exclusive segmented toggle
  getEl('btn-vat-inclusive')?.addEventListener('click', () => {
    state.vatMode = 'inclusive';
    syncFormFromState();
    renderAll();
  });
  getEl('btn-vat-exclusive')?.addEventListener('click', () => {
    state.vatMode = 'exclusive';
    syncFormFromState();
    renderAll();
  });

  // Markdown copy buttons
  getEl('btn-copy-md-single')?.addEventListener('click', () => {
    const md = formatMarginMarkdownReport(state.lastSingleResult, { lang: state.lang });
    copyText(md, getEl('btn-copy-md-single'), getEl('btn-copy-md-single-label'));
  });
  getEl('btn-copy-md-batch')?.addEventListener('click', () => {
    const md = formatMarginMarkdownReport(state.lastBatchResult, { lang: state.lang });
    copyText(md, getEl('btn-copy-md-batch'), getEl('btn-copy-md-batch-label'));
  });

  // Batch CSV input & sample buttons
  const csvTa = getEl('csv-input');
  if (csvTa) {
    csvTa.value = state.csvText;
    csvTa.addEventListener('input', (e) => {
      state.csvText = e.target.value;
      renderBatchResults();
    });
  }

  getEl('btn-csv-sample-usd')?.addEventListener('click', () => {
    state.csvText = SAMPLE_CSV_USD;
    if (csvTa) csvTa.value = SAMPLE_CSV_USD;
    applyPreset('shopify');
  });

  getEl('btn-csv-sample-krw')?.addEventListener('click', () => {
    state.csvText = SAMPLE_CSV_KRW;
    if (csvTa) csvTa.value = SAMPLE_CSV_KRW;
    applyPreset('coupang');
  });

  getEl('btn-csv-clear')?.addEventListener('click', () => {
    state.csvText = '';
    if (csvTa) csvTa.value = '';
    renderBatchResults();
  });

  // Local CSV file open & drag-and-drop
  getEl('csv-file-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) handleCsvFile(file);
    e.target.value = '';
  });

  const dropzone = getEl('csv-dropzone');
  if (dropzone) {
    ['dragenter', 'dragover'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleCsvFile(file);
    });
  }
}

function init() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'ko') {
    state.lang = 'ko';
  }
  if (window.location.hash === '#batch') {
    state.mode = 'batch';
  }

  wireEvents();
  syncFormFromState();
  applyTranslations();
  switchMode(state.mode);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
