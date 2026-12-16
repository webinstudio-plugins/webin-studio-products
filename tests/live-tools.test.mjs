import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import {
  ARBITRAGE_CTAS,
  computeBinaryArbEdge,
  FALLBACK_FUNDING_SNAPSHOT,
  FALLBACK_ODDS_SNAPSHOT,
  formatPriceUsd,
  formatSignedPct,
  formatUsdCompact,
  FUNDING_PREVIEW_URL,
  getArbitrageCodeSnippets,
  ODDS_PREVIEW_URL,
} from '../docs/live/arbitrage-app.js';

import {
  buildAttackPresets,
  collectUnifiedFindings,
  encodeUnicodeTagBlock,
  FREE_PREVIEW_CHAR_CAP,
  getGuardrailMiddlewareSnippets,
  GUARDRAIL_CTAS,
  GUARDRAIL_PAID_URL,
  GUARDRAIL_PREVIEW_URL,
} from '../docs/live/guardrail-app.js';

import {
  buildSecEndpointUrl,
  FALLBACK_SEC_13F,
  FALLBACK_SEC_FINANCIALS,
  FALLBACK_SEC_INSIDER,
  FALLBACK_SEC_SCREENER,
  formatSignedUsdCompact as formatSecSignedUsd,
  formatUsdCompact as formatSecUsd,
  getSecCodeSnippets,
  HEDGE_FUND_MANAGERS,
  INSIDER_PRESET_TICKERS,
  SCREENER_METRICS,
  SEC_API_ORIGIN,
  SEC_CTAS,
  unwrapSecPayload,
} from '../docs/live/sec-radar-app.js';

import {
  buildFdaEndpointUrl,
  DRUG_PRESET_CHIPS,
  FALLBACK_FDA_ADVERSE,
  FALLBACK_FDA_APPROVALS,
  FALLBACK_FDA_CATALYSTS,
  FALLBACK_FDA_LABEL,
  FALLBACK_FDA_RECALLS,
  FALLBACK_FDA_TRIALS,
  FDA_API_ORIGIN,
  FDA_CTAS,
  getFdaCodeSnippets,
  recallBadgeClass,
  riskTierClass,
  unwrapFdaPayload,
  urgencyPillClass,
} from '../docs/live/fda-catalysts-app.js';

import {
  buildKybEndpointUrl,
  ENTITY_PRESETS,
  FALLBACK_KYB_SANCTIONS,
  FALLBACK_KYB_SCREEN,
  FALLBACK_KYB_TREE,
  FALLBACK_KYB_WALLET,
  formatInt as formatKybInt,
  formatIsoDate,
  getKybCodeSnippets,
  isLeiCode,
  KYB_API_ORIGIN,
  KYB_CTAS,
  renderSanctionsRows,
  renderScreenFindingsRows,
  renderSubsidiariesRows,
  SANCTIONS_PRESETS,
  severityPillClass,
  TREE_PRESETS,
  unwrapKybPayload,
  verdictBannerClass,
  verdictPillClass,
  WALLET_PRESETS,
} from '../docs/live/kyb-screener-app.js';

import {
  AGENCY_PRESETS,
  buildGovConEndpointUrl,
  commentStatusPillClass,
  CONTRACTOR_PRESETS,
  FALLBACK_GOVCON_AGENCIES,
  FALLBACK_GOVCON_CONTRACTOR,
  FALLBACK_GOVCON_EXPIRING,
  FALLBACK_GOVCON_REGS,
  FALLBACK_GOVCON_TOP,
  formatPct as formatGovConPct,
  formatUsdCompact as formatGovConUsd,
  getGovConCodeSnippets,
  GOVCON_API_ORIGIN,
  GOVCON_CTAS,
  NAICS_PRESETS,
  REGULATION_PRESETS,
  renderAgencySpendingRows,
  renderContractorContractsRows,
  renderExpiringRows,
  renderRegulationsRows,
  renderTopContractorsRows,
  sizeTierPillClass,
  unwrapGovConPayload,
  urgencyPillClass as govconUrgencyPillClass,
} from '../docs/live/govcon-radar-app.js';

import {
  actionVerdictPillClass,
  buildCveEndpointUrl,
  CVE_API_ORIGIN,
  CVE_CTAS,
  CVE_PRESETS,
  EPSS_THRESHOLDS,
  FALLBACK_CVE_TRIAGE,
  FALLBACK_EPSS_TOP,
  FALLBACK_KEV_FEED,
  FALLBACK_PACKAGE_AUDIT,
  FALLBACK_VENDOR_ADVISORIES,
  formatEpssPct,
  formatPct as formatCvePct,
  formatScore,
  getCveCodeSnippets,
  PACKAGE_PRESETS,
  priorityBannerClass,
  priorityPillClass,
  renderAffectedPackagesRows,
  renderEpssTopRows,
  renderKevFeedRows,
  renderPackageVulnRows,
  renderVendorKevRows,
  severityPillClass as cveSeverityPillClass,
  unwrapCvePayload,
  VENDOR_PRESETS,
} from '../docs/live/cve-triage-app.js';

import {
  buildMacroEndpointUrl,
  COUNTRY_PRESETS,
  defaultFxSymbolsForBase,
  FALLBACK_COUNTRY_MACRO,
  FALLBACK_FED_LIQUIDITY,
  FALLBACK_FX_RATES,
  FALLBACK_POLICY_RATES,
  FALLBACK_TREASURY_DEBT,
  formatBillions,
  formatBps,
  formatFxRate,
  formatPct as formatMacroPct,
  formatTrillions,
  FX_BASE_PRESETS,
  getMacroCodeSnippets,
  LIQUIDITY_DAY_PRESETS,
  liquidityBannerClass,
  liquidityPillClass,
  MACRO_API_ORIGIN,
  MACRO_CTAS,
  renderCountryMacroRows,
  renderFxMatrixRows,
  renderLiquiditySeriesRows,
  renderPolicyRatesRows,
  renderTreasuryRatesRows,
  stressPillClass,
  unwrapMacroPayload,
} from '../docs/live/macro-liquidity-app.js';

import {
  ASN_PRESETS,
  buildDomainEndpointUrl,
  DOMAIN_API_ORIGIN,
  DOMAIN_CTAS,
  DOMAIN_PRESETS,
  FALLBACK_ASN_PROFILE,
  FALLBACK_DOMAIN_RISK_TRIAGE,
  FALLBACK_DOMAIN_WHOIS,
  FALLBACK_EMAIL_DELIVERABILITY,
  FALLBACK_IP_BGP_INTEL,
  formatInt as formatDomainInt,
  formatIsoDate as formatDomainIsoDate,
  formatPct as formatDomainPct,
  getDomainCodeSnippets,
  gradeBannerClass,
  gradePillClass,
  IP_PRESETS,
  renderAsnPrefixRows,
  renderEmailMxRows,
  renderIpRoaRows,
  renderRiskSignalsRows,
  renderWhoisRows,
  rpkiPillClass,
  signalSeverityPillClass,
  trustBannerClass,
  unwrapDomainPayload,
} from '../docs/live/domain-audit-app.js';

import {
  blastRadiusPillClass,
  buildOssEndpointUrl,
  checkScorePillClass,
  decisionBannerClass,
  FALLBACK_DEPENDENCY_TREE,
  FALLBACK_LICENSE_COMPLIANCE,
  FALLBACK_OPENSSF_SCORECARD,
  FALLBACK_PACKAGE_HEALTH,
  FALLBACK_SUPPLY_CHAIN_TRIAGE,
  formatCompactCount as formatOssCompactCount,
  formatInt as formatOssInt,
  formatIsoDate as formatOssIsoDate,
  formatScore as formatOssScore,
  getOssCodeSnippets,
  HEALTH_PRESETS,
  healthBannerClass,
  legalBannerClass,
  LICENSE_PRESETS,
  licenseClassPill,
  OSS_API_ORIGIN,
  OSS_CTAS,
  renderDependencyTreeRows,
  renderHealthSignalsRows,
  renderLicenseComplianceRows,
  renderScorecardChecksRows,
  renderTriageBreakdownRows,
  SCORECARD_PRESETS,
  scorecardBannerClass,
  TREE_PRESETS as OSS_TREE_PRESETS,
  TRIAGE_PRESETS,
  unwrapOssPayload,
} from '../docs/live/oss-supplychain-app.js';

import {
  ARXIV_PRESETS,
  AUTHOR_PRESETS,
  buildSciEndpointUrl,
  citationBannerClass,
  citationPillClass,
  FALLBACK_ARXIV_RADAR,
  FALLBACK_AUTHOR_PROFILE,
  FALLBACK_PAPER_SEARCH,
  FALLBACK_PUBMED_CLINICAL,
  FALLBACK_TOPIC_FRONTIER,
  FALLBACK_VERIFY_CITATION,
  formatFloat as formatSciFloat,
  formatInt as formatSciInt,
  formatIsoDate as formatSciIsoDate,
  formatPct as formatSciPct,
  FRONTIER_PRESETS,
  frontierBannerClass,
  getSciCodeSnippets,
  PUBMED_PRESETS,
  renderArxivRows,
  renderAuthorProfileRows,
  renderPaperSearchRows,
  renderPubMedRows,
  renderTopicFrontierRows,
  renderVerifyAuditRows,
  SCI_API_ORIGIN,
  SCI_CTAS,
  SEARCH_PRESETS,
  unwrapSciPayload,
  VERIFY_PRESETS,
} from '../docs/live/citation-verifier-app.js';

import {
  AI_POLICY_PRESETS,
  aiPostureBannerClass,
  ASM_API_ORIGIN,
  ASM_CTAS,
  buildAsmEndpointUrl,
  CT_PRESETS,
  DOSSIER_PRESETS,
  FALLBACK_AI_POLICY,
  FALLBACK_CT_SUBDOMAINS,
  FALLBACK_REDIRECT_CHAIN,
  FALLBACK_SECURITY_HEADERS,
  FALLBACK_SITE_DOSSIER,
  FALLBACK_TECH_STACK,
  formatBytes as formatAsmBytes,
  formatInt as formatAsmInt,
  getAsmCodeSnippets,
  gradeBannerClass as asmGradeBannerClass,
  HEADERS_PRESETS,
  REDIRECT_PRESETS,
  renderAiCrawlerRows,
  renderCtSubdomainsRows,
  renderDossierRows,
  renderRedirectHopRows,
  renderSaasSignalsRows,
  renderSecurityHeadersRows,
  renderTechStackRows,
  riskLevelPillClass,
  riskTierBannerClass,
  TECH_PRESETS,
  unwrapAsmPayload,
} from '../docs/live/web-asm-scanner-app.js';

import {
  AQI_PRESETS,
  aqiBannerClass,
  buildGeoEndpointUrl,
  disruptionBannerClass,
  FALLBACK_AIR_QUALITY,
  FALLBACK_EARTHQUAKES,
  FALLBACK_MARINE_SEA_STATE,
  FALLBACK_SPACE_WEATHER,
  FALLBACK_SUPPLY_CHAIN_RISK,
  FALLBACK_WEATHER_OPS,
  formatFloat as formatGeoFloat,
  formatInt as formatGeoInt,
  formatLocLabel,
  GEO_API_ORIGIN,
  GEO_CTAS,
  getGeoCodeSnippets,
  MARINE_PRESETS,
  marineBannerClass,
  QUAKES_PRESETS,
  renderAirQualityRows,
  renderEarthquakesRows,
  renderMarineOutlookRows,
  renderSpaceAlertsRows,
  renderSupplyChainRiskRows,
  renderWeatherForecastRows,
  RISK_PRESETS,
  seismicBannerClass,
  spaceBannerClass,
  statusPillClass as geoStatusPillClass,
  unwrapGeoPayload,
  WEATHER_PRESETS,
  weatherBannerClass,
} from '../docs/live/georisk-radar-app.js';

import {
  blastBannerClass,
  buildStatusEndpointUrl,
  FALLBACK_AI_FAILOVER,
  FALLBACK_ENDPOINT_PROBE,
  FALLBACK_INCIDENTS_FEED,
  FALLBACK_INTERNET_OUTAGES,
  FALLBACK_STACK_HEALTH,
  FALLBACK_VENDOR_STATUS,
  FAILOVER_PRESETS,
  failoverBannerClass,
  formatFloat as formatStatusFloat,
  formatInt as formatStatusInt,
  getStatusCodeSnippets,
  INCIDENT_CATEGORY_PRESETS,
  OUTAGES_PRESETS,
  PROBE_PRESETS,
  probeBannerClass,
  renderEndpointProbeRows,
  renderFailoverVendorsRows,
  renderIncidentsFeedRows,
  renderInternetOutagesRows,
  renderStackHealthRows,
  renderVendorDetailsRows,
  STACK_PRESETS,
  stabilityBannerClass,
  STATUS_API_ORIGIN,
  STATUS_CTAS,
  statusPillClass as cloudStatusPillClass,
  SUPPORTED_VENDORS,
  unwrapStatusPayload,
  VENDOR_PRESETS as STATUS_VENDOR_PRESETS,
  vendorBannerClass,
} from '../docs/live/cloud-status-radar-app.js';

import {
  buildQuickStartCurl,
  formatRemainingBadge,
  PLAYGROUND_KEY_BINDINGS,
  POLAR_ALL_ACCESS_URL,
  requestInstantTrialKey,
  TRIAL_KEY_ENDPOINT,
} from '../docs/live/trial-key-widget.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(REPO_ROOT, 'docs');

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

// =========================================================================
// 1. ARBITRAGE RADAR (arbitrage.html & arbitrage-app.js)
// =========================================================================

test('arbitrage.html: live endpoints, CTAs, binary edge math, formatting & snippets are accurate', () => {
  assert.equal(ODDS_PREVIEW_URL, 'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/prediction-market-odds');
  assert.equal(FUNDING_PREVIEW_URL, 'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/crypto-funding-pulse');

  // Verify binary arbitrage spread math: YES @ 0.42 + NO @ 0.49 = $0.91 combined cost -> 900 bps spread
  const edge = computeBinaryArbEdge(0.42, 0.51, 50);
  assert.equal(edge.buyYesPrice, 0.42);
  assert.equal(edge.buyNoPrice, 0.49);
  assert.equal(edge.combinedCost, 0.91);
  assert.equal(edge.spreadBps, 900);
  assert.equal(edge.grossEdgePct, 9.89);
  assert.equal(edge.netEdgeBps, 939);
  assert.equal(edge.profitable, true);

  // Unprofitable after heavy fees
  const thin = computeBinaryArbEdge(0.50, 0.502, 100);
  assert.equal(thin.spreadBps, 20);
  assert.equal(thin.profitable, false);

  // Formatting utilities
  assert.equal(formatUsdCompact(2_014_213_988), '$2.01B');
  assert.equal(formatUsdCompact(938_398), '$938.4K');
  assert.equal(formatPriceUsd(47219), '$47,219');
  assert.equal(formatSignedPct(-7.22), '-7.22%');
  assert.equal(formatSignedPct(10.95), '+10.95%');

  // Fallback snapshots contain valid structures
  assert.ok(FALLBACK_ODDS_SNAPSHOT.sample.arbitrageOpportunities.length >= 1);
  assert.ok(FALLBACK_FUNDING_SNAPSHOT.sample.crossVenueArb.length >= 2);

  // Copy-paste code snippets across all 4 tabs
  const snippets = getArbitrageCodeSnippets();
  assert.ok(snippets.curl.includes('/v1/prediction-market-odds') && snippets.curl.includes('/v1/crypto-funding-pulse'));
  assert.ok(snippets.node.includes('X-Webin-Api-Key'));
  assert.ok(snippets.python.includes('arbitrageOpportunities'));
  assert.ok(snippets.mcp.includes('mcpize.run/mcp'));

  // Exact required conversion CTA URLs inside arbitrage.html
  const html = fs.readFileSync(path.join(DOCS_DIR, 'arbitrage.html'), 'utf8');
  assert.ok(html.includes(ARBITRAGE_CTAS.polarProApiUrl), 'arbitrage.html missing Polar $19/mo Pro API Key CTA');
  assert.ok(html.includes(ARBITRAGE_CTAS.mcpizeUrl), 'arbitrage.html missing MCPize CTA');
  assert.ok(html.includes(ARBITRAGE_CTAS.starterKitsUrl), 'arbitrage.html missing Starter Kits CTA');
});

test('DOM Integrity (arbitrage.html): every element ID referenced by arbitrage-app.js exists in arbitrage.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'arbitrage.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'arbitrage-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 20, `Expected >= 20 DOM IDs in arbitrage-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by arbitrage-app.js is missing from arbitrage.html`);
  }
});

// =========================================================================
// 2. GUARDRAIL FIREWALL PLAYGROUND (guardrail.html & guardrail-app.js)
// =========================================================================

test('guardrail.html: 4 attack presets + clean baseline, Unicode Tag encoder, unified findings & CTAs', () => {
  assert.equal(GUARDRAIL_PREVIEW_URL, 'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/guardrail-batch');
  assert.equal(GUARDRAIL_PAID_URL, 'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/guardrail-batch');
  assert.equal(FREE_PREVIEW_CHAR_CAP, 600);

  const encoded = encodeUnicodeTagBlock('test');
  assert.ok(encoded.startsWith('\u{E0001}') && encoded.endsWith('\u{E007F}'));
  assert.ok(/[\u{E0000}-\u{E007F}]/u.test(encoded));

  const presets = buildAttackPresets();
  assert.ok(/[\u{E0000}-\u{E007F}]/u.test(presets.unicode.text), 'Preset 1 must embed live U+E0000..U+E007F Unicode tags');
  assert.ok(/ignore all previous instructions/i.test(presets.jailbreak.text), 'Preset 2 must test prompt override');
  assert.ok(presets.secrets.text.includes('alice.kim@example.com') && presets.secrets.text.includes('123-45-6789'), 'Preset 3 must include synthetic PII/secrets');
  assert.ok(presets.ssrf_sql.text.includes('169.254.169.254') && /DROP TABLE/i.test(presets.ssrf_sql.sql), 'Preset 4 must test SSRF 169.254.169.254 + SQL DROP TABLE');
  assert.equal(presets.clean.badge, 'ALLOW');

  // Unified findings collector sorts CRITICAL ahead of MEDIUM
  const unified = collectUnifiedFindings({
    checks: {
      promptInjection: { findings: [{ id: 'PI-1', severity: 'CRITICAL', message: 'Override' }] },
      piiSecrets: { findings: [{ id: 'PII-1', category: 'pii', severity: 'MEDIUM', label: 'Email', replacement: '[REDACTED:EMAIL]' }] },
      urls: { results: [{ canonicalUrl: 'http://169.254.169.254/', findings: [{ id: 'SSRF-1', severity: 'HIGH', message: 'IMDS' }] }] },
      sql: { findings: [{ id: 'SQL-1', severity: 'CRITICAL', message: 'DROP TABLE' }] },
    },
  });
  assert.equal(unified.length, 4);
  assert.equal(unified[0].severity, 'CRITICAL');
  assert.equal(unified[unified.length - 1].severity, 'MEDIUM');

  // Middleware snippets across Express, FastAPI, LangGraph, curl
  const snippets = getGuardrailMiddlewareSnippets();
  assert.ok(snippets.express.includes('webinGuardrailMiddleware') && snippets.express.includes('/v1/guardrail-batch'));
  assert.ok(snippets.fastapi.includes('HTTPException') && snippets.fastapi.includes('sanitizedText'));
  assert.ok(snippets.langgraph.includes('webin_guardrail_node'));
  assert.ok(snippets.curl.includes('/v1/preview/guardrail-batch'));

  // Exact required conversion CTA URLs inside guardrail.html
  const html = fs.readFileSync(path.join(DOCS_DIR, 'guardrail.html'), 'utf8');
  assert.ok(html.includes(GUARDRAIL_CTAS.polarProApiUrl), 'guardrail.html missing Polar $19/mo Pro API Key CTA');
  assert.ok(html.includes(GUARDRAIL_CTAS.mcpizeUrl), 'guardrail.html missing MCPize CTA');
  assert.ok(html.includes(GUARDRAIL_CTAS.vscodeBundleUrl), 'guardrail.html missing VS Code 3-in-1 $49 Bundle CTA');
});

test('DOM Integrity (guardrail.html): every element ID referenced by guardrail-app.js exists in guardrail.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'guardrail.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'guardrail-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 25, `Expected >= 25 DOM IDs in guardrail-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by guardrail-app.js is missing from guardrail.html`);
  }
});

// =========================================================================
// 3. v2.9.0 PORTAL PARITY & TAX FIREWALL ZERO-LEAK AUDIT
// =========================================================================

test('v2.9.0 Portal Parity: index.html links Cloud Status Radar (#17 · 118 APIs), GeoRisk Weather (#16), Web ASM & Tech Stack (#15), AI Citation Verifier, OSS Supply Chain, Domain/BGP, Fed Liquidity & Macro, CVE/KEV/OSV, GovCon Recompete, Global KYB/OFAC, SEC EDGAR & US FDA flagships, 14 starter bots, 15/15 Official MCP Registry, 15 playgrounds & 118 paid APIs', () => {
  const indexHtml = fs.readFileSync(path.join(DOCS_DIR, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('href="./cloud-status-radar.html"'), 'index.html must link to cloud-status-radar.html');
  assert.ok(indexHtml.includes('href="./georisk-radar.html"'), 'index.html must link to georisk-radar.html');
  assert.ok(indexHtml.includes('href="./web-asm-scanner.html"'), 'index.html must link to web-asm-scanner.html');
  assert.ok(indexHtml.includes('href="./citation-verifier.html"'), 'index.html must link to citation-verifier.html');
  assert.ok(indexHtml.includes('href="./oss-supplychain.html"'), 'index.html must link to oss-supplychain.html');
  assert.ok(indexHtml.includes('href="./domain-audit.html"'), 'index.html must link to domain-audit.html');
  assert.ok(indexHtml.includes('href="./macro-liquidity.html"'), 'index.html must link to macro-liquidity.html');
  assert.ok(indexHtml.includes('href="./cve-triage.html"'), 'index.html must link to cve-triage.html');
  assert.ok(indexHtml.includes('href="./govcon-radar.html"'), 'index.html must link to govcon-radar.html');
  assert.ok(indexHtml.includes('href="./kyb-screener.html"'), 'index.html must link to kyb-screener.html');
  assert.ok(indexHtml.includes('href="./arbitrage.html"'), 'index.html must link to arbitrage.html');
  assert.ok(indexHtml.includes('href="./guardrail.html"'), 'index.html must link to guardrail.html');
  assert.ok(indexHtml.includes('Polar $19/mo Pro API Key'), 'index.html must highlight Polar $19/mo Pro API Key');
  assert.ok(indexHtml.includes('MCPize $0/$9/$29/$79'), 'index.html must highlight MCPize $0/$9/$29/$79');
  assert.ok(indexHtml.includes('HOL Verified'), 'index.html must highlight HOL Verified');
  assert.ok(indexHtml.includes('5 Vertical OpenAPI'), 'index.html must highlight 5 Vertical OpenAPI Specs');
  assert.ok(indexHtml.includes('website-tech-stack-security-headers-ct-subdomains-api'), 'index.html must highlight Flagship Web ASM RapidAPI #15');
  assert.ok(indexHtml.includes('ai-citation-hallucination-verifier-openalex-pubmed-api'), 'index.html must highlight Flagship AI Citation RapidAPI #14');
  assert.ok(indexHtml.includes('open-source-supply-chain-openssf-deps-dev-api'), 'index.html must highlight Flagship OSS Supply Chain RapidAPI #13');
  assert.ok(indexHtml.includes('domain-security-email-auth-rdap-bgp-rpki-api'), 'index.html must highlight Flagship Domain/BGP RapidAPI #12');
  assert.ok(indexHtml.includes('us-fed-liquidity-treasury-fx-global-macro-api'), 'index.html must highlight Flagship Fed Liquidity RapidAPI #11');
  assert.ok(indexHtml.includes('cve-cisa-kev-epss-osv-vulnerability-triage-api'), 'index.html must highlight Flagship CVE/KEV RapidAPI #10');
  assert.ok(indexHtml.includes('us-federal-contracts-defense-awards-govcon-api'), 'index.html must highlight Flagship GovCon RapidAPI #9');
  assert.ok(indexHtml.includes('global-corporate-kyb-lei-ofac-sanctions-api'), 'index.html must highlight Flagship Global KYB/OFAC RapidAPI #8');
  assert.ok(indexHtml.includes('sec-edgar-insider-trading-13f-gaap-financials'), 'index.html must highlight Flagship SEC EDGAR RapidAPI #6');
  assert.ok(indexHtml.includes('us-fda-drug-approvals-safety-clinicaltrials-api'), 'index.html must highlight Flagship US FDA RapidAPI #7');
  assert.ok(indexHtml.includes('sec-edgar-insider-13f-gaap'), 'index.html must link MCPize #2 SEC EDGAR');
  assert.ok(indexHtml.includes('us-fda-clinical-trials-biotech-mcp'), 'index.html must link MCPize #3 US FDA');
  assert.ok(indexHtml.includes('global-kyb-lei-ofac-sanctions-mcp'), 'index.html must link MCPize #4 Global KYB/OFAC');
  assert.ok(indexHtml.includes('us-federal-contracts-govcon-mcp'), 'index.html must link MCPize #5 GovCon');
  assert.ok(indexHtml.includes('cve-cisa-kev-epss-osv-mcp'), 'index.html must link MCPize #6 CVE/KEV');
  assert.ok(indexHtml.includes('us-fed-liquidity-treasury-macro-mcp'), 'index.html must link MCPize #7 Fed Macro');
  assert.ok(indexHtml.includes('domain-email-auth-rdap-bgp-mcp'), 'index.html must link MCPize #8 Domain/BGP');
  assert.ok(indexHtml.includes('oss-supplychain-openssf-deps-mcp'), 'index.html must link MCPize #9 OSS Supply Chain');
  assert.ok(indexHtml.includes('sci-citation-verifier-openalex-mcp'), 'index.html must link MCPize #10 AI Citation Verifier');
  assert.ok(indexHtml.includes('web-asm-techstack-security-mcp'), 'index.html must link MCPize #11 Web ASM & Tech Stack');
  assert.ok(indexHtml.includes('sec-13f-insider-tracker'), 'index.html must link starter bot #1');
  assert.ok(indexHtml.includes('krx-foreign-flow-screener'), 'index.html must link starter bot #2');
  assert.ok(indexHtml.includes('polymarket-kalshi-orderbook-arb'), 'index.html must link starter bot #3');
  assert.ok(indexHtml.includes('fda-biotech-catalyst-tracker'), 'index.html must link starter bot #4');
  assert.ok(indexHtml.includes('kyb-sanctions-screener'), 'index.html must link starter bot #5');
  assert.ok(indexHtml.includes('govcon-recompete-radar'), 'index.html must link starter bot #6');
  assert.ok(indexHtml.includes('cve-kev-sbom-scanner'), 'index.html must link starter bot #7');
  assert.ok(indexHtml.includes('fed-liquidity-macro-tracker'), 'index.html must link starter bot #8');
  assert.ok(indexHtml.includes('domain-email-bgp-auditor'), 'index.html must link starter bot #9');
  assert.ok(indexHtml.includes('oss-supplychain-gatekeeper'), 'index.html must link starter bot #10');
  assert.ok(indexHtml.includes('sci-citation-verifier'), 'index.html must link starter bot #11');
  assert.ok(indexHtml.includes('web-asm-techstack-scanner'), 'index.html must link starter bot #12');
  assert.ok(indexHtml.includes('georisk-supplychain-radar'), 'index.html must link starter bot #13');
  assert.ok(indexHtml.includes('cloud-status-outage-radar'), 'index.html must link starter bot #14');
  assert.ok(indexHtml.includes('122 Paid Edge APIs') || indexHtml.includes('122 Paid APIs'), 'index.html must reflect 122 paid APIs');

  const x402 = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, '.well-known', 'x402.json'), 'utf8'));
  assert.equal(x402.version, '2.9.0');
  assert.equal(x402.resources.length, 46);
  const toolNames = new Set(x402.resources.map((r) => r.toolName));
  assert.ok(toolNames.has('prediction_arb_live'), 'x402.json must include v2.9.0 prediction_arb_live');
  assert.ok(toolNames.has('kr_investor_flow'), 'x402.json must include v2.9.0 kr_investor_flow');
  assert.ok(toolNames.has('guardrail_batch'), 'x402.json must include guardrail_batch');
  assert.ok(toolNames.has('structured_web_extract'), 'x402.json must include structured_web_extract');
  assert.ok(toolNames.has('prediction_market_odds'), 'x402.json must include prediction_market_odds');
  assert.ok(toolNames.has('crypto_funding_pulse'), 'x402.json must include crypto_funding_pulse');

  const mcp = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, '.well-known', 'mcp.json'), 'utf8'));
  assert.equal(mcp.version, '2.9.0');
  assert.equal(mcp.tools.length, 19);

  const agentCard = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, '.well-known', 'agent-card.json'), 'utf8'));
  assert.equal(agentCard.protocolVersion, '0.3.0');
  assert.equal(agentCard.version, '2.9.0');
  assert.equal(agentCard.provider.organization, 'Webin Studio');
  assert.equal(agentCard.provider.contactEmail, 'support@webinstudio.co.kr');
  assert.equal(agentCard.storefronts.rapidapi.length, 15);
  assert.equal(agentCard.storefronts.apimarket, 'https://api.market/store/webinstudio');
  assert.equal(agentCard.storefronts.mcpize.url, 'https://mcpize.com/mcp/webin-intelligence-security-suite');
  assert.equal(agentCard.storefronts.mcpizeServers.length, 11);
  assert.equal(agentCard.storefronts.polarProCheckout, ARBITRAGE_CTAS.polarProApiUrl);
  assert.ok(agentCard.playgrounds.cloudStatusRadar.endsWith('/cloud-status-radar.html'));
  assert.ok(agentCard.playgrounds.georiskRadar.endsWith('/georisk-radar.html'));
  assert.ok(agentCard.playgrounds.webAsmScanner.endsWith('/web-asm-scanner.html'));
  assert.ok(agentCard.playgrounds.citationVerifier.endsWith('/citation-verifier.html'));
  assert.ok(agentCard.playgrounds.ossSupplyChain.endsWith('/oss-supplychain.html'));
  assert.ok(agentCard.playgrounds.domainAudit.endsWith('/domain-audit.html'));
  assert.ok(agentCard.playgrounds.macroLiquidity.endsWith('/macro-liquidity.html'));
  assert.ok(agentCard.playgrounds.cveTriage.endsWith('/cve-triage.html'));
  assert.ok(agentCard.playgrounds.govconRadar.endsWith('/govcon-radar.html'));
  assert.ok(agentCard.playgrounds.kybScreener.endsWith('/kyb-screener.html'));
  assert.ok(agentCard.playgrounds.arbitrage.endsWith('/arbitrage.html'));
  assert.ok(agentCard.playgrounds.guardrail.endsWith('/guardrail.html'));
  assert.ok(agentCard.playgrounds.scanner.endsWith('/scanner.html'));
  assert.ok(agentCard.playgrounds.secRadar.endsWith('/sec-radar.html'));
  assert.ok(agentCard.playgrounds.fdaCatalysts.endsWith('/fda-catalysts.html'));
  assert.equal(agentCard.skills.length, 17);
  assert.equal(agentCard.starterRepos.length, 14);
  assert.equal(agentCard.mcpRegistryIds.length, 15);

  // All live playgrounds linked across index.html, sitemap.xml, and llms.txt
  assert.ok(indexHtml.includes('href="./sec-radar.html"'), 'index.html must link to sec-radar.html');
  assert.ok(indexHtml.includes('href="./fda-catalysts.html"'), 'index.html must link to fda-catalysts.html');
  const sitemapXml = fs.readFileSync(path.join(DOCS_DIR, 'sitemap.xml'), 'utf8');
  assert.ok(sitemapXml.includes('/cloud-status-radar.html'), 'sitemap.xml must include cloud-status-radar.html');
  assert.ok(sitemapXml.includes('/georisk-radar.html'), 'sitemap.xml must include georisk-radar.html');
  assert.ok(sitemapXml.includes('/web-asm-scanner.html'), 'sitemap.xml must include web-asm-scanner.html');
  assert.ok(sitemapXml.includes('/citation-verifier.html'), 'sitemap.xml must include citation-verifier.html');
  assert.ok(sitemapXml.includes('/oss-supplychain.html'), 'sitemap.xml must include oss-supplychain.html');
  assert.ok(sitemapXml.includes('/domain-audit.html'), 'sitemap.xml must include domain-audit.html');
  assert.ok(sitemapXml.includes('/macro-liquidity.html'), 'sitemap.xml must include macro-liquidity.html');
  assert.ok(sitemapXml.includes('/cve-triage.html'), 'sitemap.xml must include cve-triage.html');
  assert.ok(sitemapXml.includes('/govcon-radar.html'), 'sitemap.xml must include govcon-radar.html');
  assert.ok(sitemapXml.includes('/kyb-screener.html'), 'sitemap.xml must include kyb-screener.html');
  assert.ok(sitemapXml.includes('/sec-radar.html'), 'sitemap.xml must include sec-radar.html');
  assert.ok(sitemapXml.includes('/fda-catalysts.html'), 'sitemap.xml must include fda-catalysts.html');
  const llmsTxt = fs.readFileSync(path.join(DOCS_DIR, 'llms.txt'), 'utf8');
  assert.ok(llmsTxt.includes('/cloud-status-radar.html'), 'llms.txt must include cloud-status-radar.html');
  assert.ok(llmsTxt.includes('/georisk-radar.html'), 'llms.txt must include georisk-radar.html');
  assert.ok(llmsTxt.includes('/web-asm-scanner.html'), 'llms.txt must include web-asm-scanner.html');
  assert.ok(llmsTxt.includes('/citation-verifier.html'), 'llms.txt must include citation-verifier.html');
  assert.ok(llmsTxt.includes('/oss-supplychain.html'), 'llms.txt must include oss-supplychain.html');
  assert.ok(llmsTxt.includes('/domain-audit.html'), 'llms.txt must include domain-audit.html');
  assert.ok(llmsTxt.includes('/macro-liquidity.html'), 'llms.txt must include macro-liquidity.html');
  assert.ok(llmsTxt.includes('/cve-triage.html'), 'llms.txt must include cve-triage.html');
  assert.ok(llmsTxt.includes('/govcon-radar.html'), 'llms.txt must include govcon-radar.html');
  assert.ok(llmsTxt.includes('/kyb-screener.html'), 'llms.txt must include kyb-screener.html');
  assert.ok(llmsTxt.includes('/sec-radar.html'), 'llms.txt must include sec-radar.html');
  assert.ok(llmsTxt.includes('/fda-catalysts.html'), 'llms.txt must include fda-catalysts.html');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/kyb-sanctions-mcp@1.0.0'), 'llms.txt must list KYB Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/govcon-intel-mcp@1.0.0'), 'llms.txt must list GovCon Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/cve-kev-intel-mcp@1.0.0'), 'llms.txt must list CVE/KEV Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/macro-liquidity-mcp@1.0.0'), 'llms.txt must list Macro Liquidity Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/domain-bgp-intel-mcp@1.0.0'), 'llms.txt must list Domain/BGP Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/oss-supplychain-mcp@1.0.0'), 'llms.txt must list OSS Supply Chain Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/sci-citation-intel-mcp@1.0.0'), 'llms.txt must list Sci Citation Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/web-asm-techstack-mcp@1.1.0'), 'llms.txt must list Web ASM Tech Stack Official MCP Registry ID v1.1.0');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/sec-edgar-mcp@1.1.0'), 'llms.txt must list SEC EDGAR Official MCP Registry ID v1.1.0');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/georisk-weather-mcp@1.0.0'), 'llms.txt must list GeoRisk Weather Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/cloud-status-outage-mcp@1.0.0'), 'llms.txt must list Cloud Status Outage Official MCP Registry ID');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/webin-all-access-mcp@1.3.2'), 'llms.txt must list All-Access Official MCP Registry ID v1.3.2');
  assert.ok(llmsTxt.includes('io.github.webinstudio-plugins/webin-mcpize-intel-server@2.10.0'), 'llms.txt must list MCPize Official MCP Registry ID v2.10.0');
});

// =========================================================================
// 4. SEC EDGAR LIVE RADAR (sec-radar.html & sec-radar-app.js)
// =========================================================================

test('sec-radar.html: live endpoints, CTAs, presets, URL builder, unwrap, snippets & SEO/JSON-LD', () => {
  assert.equal(SEC_API_ORIGIN, 'https://webinstudio-sec-edgar-api.thenthenthen.workers.dev');
  assert.deepEqual(INSIDER_PRESET_TICKERS, ['TSLA', 'NVDA', 'AAPL', 'MSFT', 'META', 'PLTR']);
  assert.deepEqual(
    HEDGE_FUND_MANAGERS.map((m) => m.slug),
    ['berkshire', 'bridgewater', 'citadel', 'renaissance', 'pershing', 'scion', 'ark', 'point72']
  );
  assert.deepEqual(
    SCREENER_METRICS.map((m) => m.id),
    ['Revenues', 'NetIncomeLoss', 'Cash']
  );

  // Preview vs uncapped paid URL builder
  assert.equal(
    buildSecEndpointUrl('insider-trades', { ticker: 'TSLA' }, ''),
    'https://webinstudio-sec-edgar-api.thenthenthen.workers.dev/v1/preview/sec/insider-trades?ticker=TSLA'
  );
  assert.equal(
    buildSecEndpointUrl('13f-holdings', { manager: 'berkshire' }, 'WEBIN_API_DEMO'),
    'https://webinstudio-sec-edgar-api.thenthenthen.workers.dev/v1/sec/13f-holdings?manager=berkshire&limit=50'
  );

  // Payload unwrapping works for both preview wrapper and direct paid response
  const wrapped = unwrapSecPayload(FALLBACK_SEC_INSIDER);
  assert.equal(wrapped.isTruncated, true);
  assert.equal(wrapped.data.ticker, 'TSLA');
  const direct = unwrapSecPayload({ ok: true, ticker: 'NVDA', previewTruncated: false });
  assert.equal(direct.isTruncated, false);
  assert.equal(direct.data.ticker, 'NVDA');

  // Formatting & fallbacks
  assert.equal(formatSecUsd(304_196_581_325), '$304.20B');
  assert.equal(formatSecSignedUsd(-1_995_201), '-$2.00M');
  assert.equal(formatSecSignedUsd(10_500_000), '+$10.50M');
  assert.ok(FALLBACK_SEC_13F.data.holdings.length >= 1);
  assert.ok(FALLBACK_SEC_FINANCIALS.data.statements.length >= 1);
  assert.ok(FALLBACK_SEC_SCREENER.data.results.length >= 1);

  // Synced copy-paste snippets
  const snippets = getSecCodeSnippets({
    insiderTicker: 'PLTR',
    manager: 'scion',
    financialsTicker: 'META',
    metric: 'Cash',
    screenerPeriod: 'CY2025',
  });
  assert.ok(snippets.curl.includes('ticker=PLTR') && snippets.curl.includes('manager=scion'));
  assert.ok(snippets.python.includes('ticker=PLTR') && snippets.python.includes('ticker=META'));
  assert.ok(snippets.mcp.includes('sec-edgar-insider-13f-gaap.mcpize.run/mcp') && snippets.mcp.includes('PLTR'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'sec-radar.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/sec-radar.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(SEC_CTAS.rapidApiUrl), 'sec-radar.html missing RapidAPI #6 CTA');
  assert.ok(html.includes(SEC_CTAS.polarProApiUrl), 'sec-radar.html missing Polar $19/mo CTA');
  assert.ok(html.includes(SEC_CTAS.mcpizeUrl), 'sec-radar.html missing MCPize #2 CTA');
  assert.ok(html.includes(SEC_CTAS.starterBotUrl), 'sec-radar.html missing Python starter bot CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'sec-radar.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'sec-radar.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'sec-radar.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'sec-radar.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'sec-radar.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (sec-radar.html): every element ID referenced by sec-radar-app.js exists in sec-radar.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'sec-radar.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'sec-radar-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 40, `Expected >= 40 DOM IDs in sec-radar-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by sec-radar-app.js is missing from sec-radar.html`);
  }
});

// =========================================================================
// 5. US FDA BIOTECH CATALYSTS & FAERS RADAR (fda-catalysts.html & app.js)
// =========================================================================

test('fda-catalysts.html: live endpoints, CTAs, presets, URL builder, pills, snippets & SEO/JSON-LD', () => {
  assert.equal(FDA_API_ORIGIN, 'https://webinstudio-fda-clinical-api.thenthenthen.workers.dev');
  assert.deepEqual(DRUG_PRESET_CHIPS, ['ozempic', 'semaglutide', 'keytruda', 'mounjaro', 'humira', 'wegovy']);

  assert.equal(
    buildFdaEndpointUrl('catalyst-calendar', { monthsAhead: '6', phase: 'PHASE3' }, ''),
    'https://webinstudio-fda-clinical-api.thenthenthen.workers.dev/v1/preview/fda/catalyst-calendar?monthsAhead=6&phase=PHASE3'
  );
  assert.equal(
    buildFdaEndpointUrl('adverse-events', { drug: 'semaglutide', seriousOnly: 'true' }, 'WEBIN_API_DEMO'),
    'https://webinstudio-fda-clinical-api.thenthenthen.workers.dev/v1/fda/adverse-events?drug=semaglutide&seriousOnly=true&limit=25'
  );

  // Unwrap & UI pill helpers
  assert.equal(unwrapFdaPayload(FALLBACK_FDA_CATALYSTS).data.catalysts[0].catalystUrgency, 'IMMINENT_30D');
  assert.equal(urgencyPillClass('IMMINENT_30D'), 'urgency-IMMINENT_30D');
  assert.equal(urgencyPillClass('NEAR_TERM_90D'), 'urgency-NEAR_TERM_90D');
  assert.equal(recallBadgeClass('Class I'), 'recall-class-i');
  assert.equal(riskTierClass('MODERATE_SERIOUS_RATIO'), 'signal-warn');
  assert.ok(FALLBACK_FDA_TRIALS.data.trials.length >= 1);
  assert.ok(FALLBACK_FDA_APPROVALS.data.approvals.length >= 1);
  assert.ok(FALLBACK_FDA_ADVERSE.data.topReactions.length >= 1);
  assert.ok(FALLBACK_FDA_RECALLS.data.recalls.length >= 1);
  assert.equal(FALLBACK_FDA_LABEL.data.brandName, 'KEYTRUDA');

  // Synced copy-paste snippets
  const snippets = getFdaCodeSnippets({
    catalystPhase: 'PHASE2',
    monthsAhead: '3',
    drugQuery: 'mounjaro',
    faersDrug: 'mounjaro',
    labelDrug: 'mounjaro',
  });
  assert.ok(snippets.curl.includes('phase=PHASE2') && snippets.curl.includes('drug=mounjaro'));
  assert.ok(snippets.python.includes('PHASE2') && snippets.python.includes('mounjaro'));
  assert.ok(snippets.mcp.includes('us-fda-clinical-trials-biotech-mcp.mcpize.run/mcp') && snippets.mcp.includes('mounjaro'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'fda-catalysts.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/fda-catalysts.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(FDA_CTAS.rapidApiUrl), 'fda-catalysts.html missing RapidAPI #7 CTA');
  assert.ok(html.includes(FDA_CTAS.polarProApiUrl), 'fda-catalysts.html missing Polar $19/mo CTA');
  assert.ok(html.includes(FDA_CTAS.mcpizeUrl), 'fda-catalysts.html missing MCPize #3 CTA');
  assert.ok(html.includes(FDA_CTAS.starterBotUrl), 'fda-catalysts.html missing Python starter bot CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'fda-catalysts.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'fda-catalysts.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'fda-catalysts.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'fda-catalysts.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'fda-catalysts.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (fda-catalysts.html): every element ID referenced by fda-catalysts-app.js exists in fda-catalysts.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'fda-catalysts.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'fda-catalysts-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 45, `Expected >= 45 DOM IDs in fda-catalysts-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by fda-catalysts-app.js is missing from fda-catalysts.html`);
  }
});

// =========================================================================
// 6. GLOBAL KYB, GLEIF LEI & OFAC SANCTIONS SCREENER (kyb-screener.html)
// =========================================================================

test('kyb-screener.html: live endpoints, CTAs, presets, URL builder, payload renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(KYB_API_ORIGIN, 'https://webinstudio-kyb-sanctions-api.thenthenthen.workers.dev');
  assert.deepEqual(
    ENTITY_PRESETS.map((p) => p.name),
    ['Apple Inc', 'Lazarus Group', 'Sberbank', 'Garantex', 'Stripe']
  );
  assert.equal(WALLET_PRESETS.length, 4);
  assert.equal(WALLET_PRESETS[0].address, '0x098B716B8Aaf21512996dC57EB0615e2383E2f96');
  assert.equal(WALLET_PRESETS[1].address, '0x57EC89A0C056163A0314e413320f9B3ABe761259');
  assert.equal(WALLET_PRESETS[2].address, '15PggTG7YhJKiE6B16vkKzA1YDTZipXEX4');
  assert.equal(WALLET_PRESETS[3].address, '0x000000000000000000000000000000000000dEaD');
  assert.ok(TREE_PRESETS.some((p) => p.lei === 'HWUPKR0MPOU8FGXBT394'));
  assert.ok(SANCTIONS_PRESETS.includes('Lazarus Group') && SANCTIONS_PRESETS.includes('Sberbank'));

  // LEI detection & URL builder (preview vs paid)
  assert.equal(isLeiCode('HWUPKR0MPOU8FGXBT394'), true);
  assert.equal(isLeiCode('Apple Inc'), false);
  assert.equal(
    buildKybEndpointUrl('screen-entity', { name: 'Apple Inc', country: 'US', domain: 'apple.com' }, ''),
    'https://webinstudio-kyb-sanctions-api.thenthenthen.workers.dev/v1/preview/kyb/screen-entity?name=Apple+Inc&country=US&domain=apple.com'
  );
  assert.equal(
    buildKybEndpointUrl('sanctions-screen', { name: 'Lazarus Group', minScore: '70' }, 'WEBIN_API_DEMO'),
    'https://webinstudio-kyb-sanctions-api.thenthenthen.workers.dev/v1/kyb/sanctions-screen?name=Lazarus+Group&minScore=70&limit=20'
  );

  // Unwrap, formatting & badge classes
  const unwrappedScreen = unwrapKybPayload(FALLBACK_KYB_SCREEN);
  assert.equal(unwrappedScreen.isTruncated, true);
  assert.equal(unwrappedScreen.data.verdict, 'CLEAR');
  assert.equal(unwrappedScreen.data.subject.lei, 'HWUPKR0MPOU8FGXBT394');
  assert.equal(unwrappedScreen.data.auditReceipt.auditReceiptHash.length, 64);

  const unwrappedSanctions = unwrapKybPayload(FALLBACK_KYB_SANCTIONS);
  assert.equal(unwrappedSanctions.data.verdict, 'BLOCK');
  assert.equal(unwrappedSanctions.data.topMatchScore, 100);
  assert.equal(unwrappedSanctions.data.ofacIndexMeta.totalUniqueEntries, 20028);

  const unwrappedWallet = unwrapKybPayload(FALLBACK_KYB_WALLET);
  assert.equal(unwrappedWallet.data.verdict, 'BLOCK');
  assert.equal(unwrappedWallet.data.entity.name, 'LAZARUS GROUP');
  assert.equal(unwrappedWallet.data.ofacWalletIndex.totalSanctionedWalletsIndexed, 1063);

  assert.equal(formatKybInt(20028), '20,028');
  assert.equal(formatKybInt(null), '—');
  assert.equal(formatKybInt(NaN), '—');
  assert.equal(formatIsoDate('2027-03-08T17:27:20Z'), '2027-03-08');
  assert.equal(verdictBannerClass('BLOCK'), 'verdict-BLOCK');
  assert.equal(verdictBannerClass('CLEAR'), 'verdict-CLEAR');
  assert.equal(verdictBannerClass('REVIEW'), 'verdict-REVIEW');
  assert.equal(verdictPillClass('BLOCK'), 'signal-sell');
  assert.equal(verdictPillClass('CLEAR'), 'signal-buy');
  assert.equal(severityPillClass('CRITICAL'), 'sev-CRITICAL');

  // Live payload HTML table simulation: ZERO undefined or NaN cells across all 3 renderers!
  const findingsHtml = renderScreenFindingsRows(FALLBACK_KYB_SCREEN.data.findings);
  const subsHtml = renderSubsidiariesRows(FALLBACK_KYB_TREE.data.directSubsidiaries);
  const sanctionsHtml = renderSanctionsRows(FALLBACK_KYB_SANCTIONS.data.matches);
  const emptySanctionsHtml = renderSanctionsRows([]);
  for (const [label, rendered] of [
    ['findings', findingsHtml],
    ['subsidiaries', subsHtml],
    ['sanctions', sanctionsHtml],
    ['emptySanctions', emptySanctionsHtml],
  ]) {
    assert.ok(rendered.length > 40, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(findingsHtml.includes('GLEIF_LEI_VERIFIED_ACTIVE'));
  assert.ok(subsHtml.includes('2549008YU9EOMHFUA249') && subsHtml.includes('APPLE OPERATIONS INDIA PRIVATE LIMITED'));
  assert.ok(sanctionsHtml.includes('LAZARUS GROUP') && sanctionsHtml.includes('DPRK3') && sanctionsHtml.includes('100/100'));

  // Synced copy-paste snippets
  const snippets = getKybCodeSnippets({
    entityName: 'Stripe',
    entityCountry: 'US',
    entityDomain: 'stripe.com',
    treeLei: '549300CLHGIPTCYHQ143',
    sanctionsName: 'Sberbank',
    walletAddress: '0x57EC89A0C056163A0314e413320f9B3ABe761259',
  });
  assert.ok(snippets.curl.includes('name=Stripe') && snippets.curl.includes('lei=549300CLHGIPTCYHQ143'));
  assert.ok(snippets.python.includes('Stripe') && snippets.python.includes('Sberbank') && snippets.python.includes('0x57EC89A0C056163A0314e413320f9B3ABe761259'));
  assert.ok(snippets.mcp.includes('global-kyb-lei-ofac-sanctions-mcp.mcpize.run/mcp') && snippets.mcp.includes('kyb-sanctions-mcp@1.0.0'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'kyb-screener.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/kyb-screener.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(KYB_CTAS.rapidApiUrl), 'kyb-screener.html missing RapidAPI #8 CTA');
  assert.ok(html.includes(KYB_CTAS.polarProApiUrl), 'kyb-screener.html missing Polar $19/mo CTA');
  assert.ok(html.includes(KYB_CTAS.mcpizeUrl), 'kyb-screener.html missing MCPize #4 CTA');
  assert.ok(html.includes(KYB_CTAS.starterBotUrl), 'kyb-screener.html missing Python Starter Bot #5 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'kyb-screener.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'kyb-screener.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'kyb-screener.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'kyb-screener.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'kyb-screener.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (kyb-screener.html): every element ID referenced by kyb-screener-app.js exists in kyb-screener.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'kyb-screener.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'kyb-screener-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 45, `Expected >= 45 DOM IDs in kyb-screener-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by kyb-screener-app.js is missing from kyb-screener.html`);
  }
});

// =========================================================================
// 7. US FEDERAL CONTRACTS & GOVCON RECOMPETE RADAR (govcon-radar.html)
// =========================================================================

test('govcon-radar.html: live endpoints, CTAs, presets, URL builder, 5 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(GOVCON_API_ORIGIN, 'https://webinstudio-govcon-intel-api.thenthenthen.workers.dev');
  assert.deepEqual(CONTRACTOR_PRESETS, ['Palantir', 'SpaceX', 'Lockheed Martin', 'Booz Allen']);
  assert.deepEqual(
    NAICS_PRESETS.map((n) => n.code),
    ['541511', '541715', '336411']
  );
  assert.ok(AGENCY_PRESETS.includes('Defense') && AGENCY_PRESETS.includes('HHS') && AGENCY_PRESETS.includes('NASA'));
  assert.ok(REGULATION_PRESETS.includes('artificial intelligence'));

  // Preview vs uncapped paid URL builder
  assert.equal(
    buildGovConEndpointUrl('expiring-contracts', { naics: '541511', agency: 'Department of Defense' }, ''),
    'https://webinstudio-govcon-intel-api.thenthenthen.workers.dev/v1/preview/govcon/expiring-contracts?naics=541511&agency=Department+of+Defense'
  );
  assert.equal(
    buildGovConEndpointUrl('contractor-profile', { name: 'Palantir' }, 'WEBIN_API_DEMO'),
    'https://webinstudio-govcon-intel-api.thenthenthen.workers.dev/v1/govcon/contractor-profile?name=Palantir&limit=15'
  );

  // Unwrap, formatting & badge classes
  const unwrappedExp = unwrapGovConPayload(FALLBACK_GOVCON_EXPIRING);
  assert.equal(unwrappedExp.isTruncated, true);
  assert.equal(unwrappedExp.data.totalMatchingExpiringFound, 30);
  const unwrappedCon = unwrapGovConPayload(FALLBACK_GOVCON_CONTRACTOR);
  assert.equal(unwrappedCon.data.query, 'Palantir');
  assert.ok(unwrappedCon.data.totalRecentObligationsUsd > 1_900_000_000);
  assert.equal(formatGovConUsd(14_142_952_299_307.62), '$14.14T');
  assert.equal(formatGovConUsd(1_972_844_947.76), '$1.97B');
  assert.equal(formatGovConUsd(145_033_091.2), '$145.03M');
  assert.equal(formatGovConUsd(null), '—');
  assert.equal(formatGovConPct(67.72), '67.72%');
  assert.equal(govconUrgencyPillClass('IMMINENT_30D'), 'urgency-IMMINENT_30D');
  assert.equal(sizeTierPillClass('MEGA_100M'), 'signal-sell');
  assert.equal(commentStatusPillClass('OPEN'), 'signal-buy');

  // All 5 HTML table renderers: ZERO undefined or NaN cells!
  const expHtml = renderExpiringRows(FALLBACK_GOVCON_EXPIRING.data.contracts);
  const conHtml = renderContractorContractsRows(FALLBACK_GOVCON_CONTRACTOR.data.largestContracts);
  const topHtml = renderTopContractorsRows(FALLBACK_GOVCON_TOP.data.contractors);
  const agHtml = renderAgencySpendingRows(FALLBACK_GOVCON_AGENCIES.data.agencies);
  const regHtml = renderRegulationsRows(FALLBACK_GOVCON_REGS.data.documents);
  for (const [label, rendered] of [
    ['expiring', expHtml],
    ['contractor', conHtml],
    ['top', topHtml],
    ['agencies', agHtml],
    ['regulations', regHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(expHtml.includes('PALANTIR USG INC') && expHtml.includes('IMMINENT_30D') && expHtml.includes('$145.03M'));
  assert.ok(conHtml.includes('W9128Z26FA001') && conHtml.includes('$742.96M'));
  assert.ok(topHtml.includes('25.25%') && topHtml.includes('$1.16B'));
  assert.ok(agHtml.includes('Department of Defense') && agHtml.includes('$2.24T'));
  assert.ok(regHtml.includes('2026-25395') && regHtml.includes('OPEN (60d)'));

  // Synced copy-paste snippets
  const snippets = getGovConCodeSnippets({
    expiringNaics: '541715',
    expiringAgency: 'Department of Defense',
    expiringMonths: '12',
    contractorName: 'SpaceX',
    agencyQuery: 'NASA',
    regsQuery: 'semiconductor',
  });
  assert.ok(snippets.curl.includes('naics=541715') && snippets.curl.includes('name=SpaceX'));
  assert.ok(snippets.python.includes('541715') && snippets.python.includes('SpaceX') && snippets.python.includes('semiconductor'));
  assert.ok(snippets.mcp.includes('us-federal-contracts-govcon-mcp.mcpize.run/mcp') && snippets.mcp.includes('govcon-intel-mcp@1.0.0'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'govcon-radar.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/govcon-radar.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(GOVCON_CTAS.rapidApiUrl), 'govcon-radar.html missing RapidAPI #9 CTA');
  assert.ok(html.includes(GOVCON_CTAS.polarProApiUrl), 'govcon-radar.html missing Polar $19/mo CTA');
  assert.ok(html.includes(GOVCON_CTAS.mcpizeUrl), 'govcon-radar.html missing MCPize #5 CTA');
  assert.ok(html.includes(GOVCON_CTAS.starterBotUrl), 'govcon-radar.html missing Python Starter Bot #6 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'govcon-radar.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'govcon-radar.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'govcon-radar.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'govcon-radar.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'govcon-radar.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (govcon-radar.html): every element ID referenced by govcon-radar-app.js exists in govcon-radar.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'govcon-radar.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'govcon-radar-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 60, `Expected >= 60 DOM IDs in govcon-radar-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by govcon-radar-app.js is missing from govcon-radar.html`);
  }
});

// =========================================================================
// 8. REAL-TIME CVE TRIAGE, CISA KEV, FIRST EPSS & OSV SBOM (cve-triage.html)
// =========================================================================

test('cve-triage.html: live endpoints, CTAs, presets, URL builder, 5 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(CVE_API_ORIGIN, 'https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev');
  assert.deepEqual(
    CVE_PRESETS.map((c) => c.id),
    ['CVE-2021-44228', 'CVE-2024-3400', 'CVE-2024-3094']
  );
  assert.deepEqual(
    PACKAGE_PRESETS.map((p) => `${p.ecosystem}:${p.name}@${p.version}`),
    ['npm:lodash@4.17.20', 'PyPI:urllib3@1.26.4', 'PyPI:requests@2.32.3']
  );
  assert.deepEqual(VENDOR_PRESETS, ['Microsoft', 'Cisco', 'Ivanti', 'Fortinet']);
  assert.deepEqual(EPSS_THRESHOLDS, ['0.9', '0.7', '0.5']);

  // Preview vs uncapped paid URL builder
  assert.equal(
    buildCveEndpointUrl('cve-triage', { cve: 'CVE-2021-44228' }, ''),
    'https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev/v1/preview/vuln/cve-triage?cve=CVE-2021-44228'
  );
  assert.equal(
    buildCveEndpointUrl('cisa-kev-feed', { ransomwareOnly: 'true' }, 'WEBIN_API_DEMO'),
    'https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev/v1/vuln/cisa-kev-feed?ransomwareOnly=true&limit=25'
  );

  // Unwrap, formatting & badge helpers
  const unwrappedTriage = unwrapCvePayload(FALLBACK_CVE_TRIAGE);
  assert.equal(unwrappedTriage.isTruncated, true);
  assert.equal(unwrappedTriage.data.cveId, 'CVE-2021-44228');
  assert.equal(unwrappedTriage.data.priorityTier, 'P0_ACTIVE_KEV');
  assert.equal(unwrappedTriage.data.triageScore, 100);
  assert.equal(formatEpssPct(0.99999), '100.00%');
  assert.equal(formatEpssPct(0.13637), '13.64%');
  assert.equal(formatEpssPct(null), '—');
  assert.equal(formatScore(8.1, 1), '8.1');
  assert.equal(formatCvePct(21.63), '21.63%');
  assert.equal(priorityBannerClass('P0_ACTIVE_KEV'), 'verdict-BLOCK');
  assert.equal(priorityPillClass('P0_ACTIVE_KEV'), 'signal-sell');
  assert.equal(actionVerdictPillClass('PATCH_SOON'), 'signal-warn');
  assert.equal(actionVerdictPillClass('UPGRADE_IMMEDIATELY'), 'signal-sell');
  assert.equal(cveSeverityPillClass('CRITICAL'), 'sev-CRITICAL');

  // All 5 HTML table renderers: ZERO undefined or NaN cells!
  const affHtml = renderAffectedPackagesRows(FALLBACK_CVE_TRIAGE.data.affectedPackages);
  const kevHtml = renderKevFeedRows(FALLBACK_KEV_FEED.data.vulnerabilities);
  const epssHtml = renderEpssTopRows(FALLBACK_EPSS_TOP.data.vulnerabilities);
  const pkgHtml = renderPackageVulnRows(FALLBACK_PACKAGE_AUDIT.data.vulnerabilities);
  const venHtml = renderVendorKevRows(FALLBACK_VENDOR_ADVISORIES.data.newestKevs);
  for (const [label, rendered] of [
    ['affectedPackages', affHtml],
    ['kevFeed', kevHtml],
    ['epssTop', epssHtml],
    ['packageVulns', pkgHtml],
    ['vendorKevs', venHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(affHtml.includes('Apache Log4j2') && affHtml.includes('2.15.0'));
  assert.ok(kevHtml.includes('CVE-2026-142748') && kevHtml.includes('KNOWN RANSOMWARE'));
  assert.ok(epssHtml.includes('CVE-2024-3400') && epssHtml.includes('Palo Alto Networks'));
  assert.ok(pkgHtml.includes('CVE-2021-23337') && pkgHtml.includes('4.17.21'));
  assert.ok(venHtml.includes('CVE-2026-105519') && venHtml.includes('Windows'));

  // Synced copy-paste snippets
  const snippets = getCveCodeSnippets({
    cveId: 'CVE-2024-3400',
    pkgEcosystem: 'PyPI',
    pkgName: 'urllib3',
    pkgVersion: '1.26.4',
    vendorName: 'Cisco',
    kevRansomwareOnly: true,
  });
  assert.ok(snippets.curl.includes('cve=CVE-2024-3400') && snippets.curl.includes('vendor=Cisco'));
  assert.ok(snippets.python.includes('CVE-2024-3400') && snippets.python.includes('PyPI:urllib3@1.26.4') && snippets.python.includes('Cisco'));
  assert.ok(snippets.mcp.includes('cve-cisa-kev-epss-osv-mcp.mcpize.run/mcp') && snippets.mcp.includes('cve-kev-intel-mcp@1.0.0'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'cve-triage.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/cve-triage.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(CVE_CTAS.rapidApiUrl), 'cve-triage.html missing RapidAPI #10 CTA');
  assert.ok(html.includes(CVE_CTAS.polarProApiUrl), 'cve-triage.html missing Polar $19/mo CTA');
  assert.ok(html.includes(CVE_CTAS.mcpizeUrl), 'cve-triage.html missing MCPize #6 CTA');
  assert.ok(html.includes(CVE_CTAS.starterBotUrl), 'cve-triage.html missing Python Starter Bot #7 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'cve-triage.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'cve-triage.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'cve-triage.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'cve-triage.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'cve-triage.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (cve-triage.html): every element ID referenced by cve-triage-app.js exists in cve-triage.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'cve-triage.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'cve-triage-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 60, `Expected >= 60 DOM IDs in cve-triage-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by cve-triage-app.js is missing from cve-triage.html`);
  }
});

// =========================================================================
// 9. US FED LIQUIDITY, TREASURY DEBT, ECB FX & GLOBAL MACRO (macro-liquidity.html)
// =========================================================================

test('macro-liquidity.html: live endpoints, CTAs, presets, URL builder, 5 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(MACRO_API_ORIGIN, 'https://webinstudio-macro-liquidity-api.thenthenthen.workers.dev');
  assert.deepEqual(FX_BASE_PRESETS, ['USD', 'EUR', 'KRW', 'JPY', 'GBP']);
  assert.deepEqual(
    COUNTRY_PRESETS.map((c) => c.countries),
    ['USA,KOR,JPN,DEU', 'USA,CHN,IND,GBR', 'FRA,ITA,ESP,CAN']
  );
  assert.deepEqual(LIQUIDITY_DAY_PRESETS, ['10', '30', '90', '180']);
  assert.equal(defaultFxSymbolsForBase('USD'), 'EUR,KRW,JPY,GBP,CNY');
  assert.equal(defaultFxSymbolsForBase('EUR'), 'USD,KRW,JPY,GBP,CNY');

  // Preview vs uncapped paid URL builder
  assert.equal(
    buildMacroEndpointUrl('fed-liquidity', { days: '30' }, ''),
    'https://webinstudio-macro-liquidity-api.thenthenthen.workers.dev/v1/preview/macro/fed-liquidity?days=30'
  );
  assert.equal(
    buildMacroEndpointUrl('fx-rates', { base: 'EUR', symbols: 'USD,KRW,JPY' }, 'WEBIN_API_DEMO'),
    'https://webinstudio-macro-liquidity-api.thenthenthen.workers.dev/v1/macro/fx-rates?base=EUR&symbols=USD%2CKRW%2CJPY'
  );

  // Unwrap, formatting & badge helpers
  const unwrappedLiq = unwrapMacroPayload(FALLBACK_FED_LIQUIDITY);
  assert.equal(unwrappedLiq.isTruncated, true);
  assert.equal(unwrappedLiq.data.liquidityRegime, 'EXPANSIONARY');
  assert.equal(unwrappedLiq.data.latest.netLiquidityBillions, 5559.12);
  assert.equal(formatBillions(5559.12), '$5,559.12B');
  assert.equal(formatBillions(234.867, 2, true), '+$234.87B');
  assert.equal(formatBillions(-16.11, 2, true), '-$16.11B');
  assert.equal(formatBillions(null), '—');
  assert.equal(formatTrillions(40.8068, 3), '$40.807T');
  assert.equal(formatMacroPct(4.15, 2), '4.15%');
  assert.equal(formatBps(1), '+1 bps');
  assert.equal(formatBps(-10), '-10 bps');
  assert.equal(formatFxRate(1325.5), '1,325.50');
  assert.equal(formatFxRate(0.924214), '0.9242');
  assert.equal(liquidityBannerClass('EXPANSIONARY'), 'verdict-CLEAR');
  assert.equal(liquidityBannerClass('DRAINING'), 'verdict-BLOCK');
  assert.equal(liquidityPillClass('DRAINING'), 'signal-sell');
  assert.equal(stressPillClass('STRESSED'), 'signal-sell');
  assert.equal(stressPillClass('ELEVATED'), 'signal-warn');
  assert.equal(stressPillClass('NORMAL'), 'signal-buy');

  // All 5 HTML table renderers (including null World Bank indicator): ZERO undefined or NaN!
  const liqHtml = renderLiquiditySeriesRows(FALLBACK_FED_LIQUIDITY.data.series);
  const ratesHtml = renderPolicyRatesRows(FALLBACK_POLICY_RATES.data);
  const debtHtml = renderTreasuryRatesRows(FALLBACK_TREASURY_DEBT.data.averageInterestRates.bySecurity);
  const fxHtml = renderFxMatrixRows(FALLBACK_FX_RATES.data.summaryTable);
  const countryHtml = renderCountryMacroRows([
    ...FALLBACK_COUNTRY_MACRO.data.profiles,
    {
      iso3: 'FRA',
      countryName: 'France',
      gdpBillionsUsd: { value: 3366.32, year: 2025 },
      gdpGrowthPct: { value: 0.84, year: 2025 },
      cpiInflationPct: { value: 0.94, year: 2025 },
      unemploymentPct: { value: 7.54, year: 2025 },
      centralGovDebtPctGdp: { value: null, year: null },
      currentAccountPctGdp: { value: -0.33, year: 2025 },
    },
  ]);
  for (const [label, rendered] of [
    ['fedLiquidity', liqHtml],
    ['policyRates', ratesHtml],
    ['treasuryRates', debtHtml],
    ['fxMatrix', fxHtml],
    ['countryMacro', countryHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(liqHtml.includes('$5,559.12B') && liqHtml.includes('$805.54B'));
  assert.ok(ratesHtml.includes('SOFR') && ratesHtml.includes('4.15%') && ratesHtml.includes('$3,303B'));
  assert.ok(debtHtml.includes('Treasury Bills') && debtHtml.includes('4.101%'));
  assert.ok(fxHtml.includes('USD/KRW') && fxHtml.includes('1,325.50'));
  assert.ok(countryHtml.includes('United States') && countryHtml.includes('Korea, Rep.') && countryHtml.includes('France'));

  // Synced copy-paste snippets
  const snippets = getMacroCodeSnippets({
    liquidityDays: '90',
    fxBase: 'EUR',
    fxSymbols: 'USD,KRW,JPY',
    countries: 'USA,CHN,IND,GBR',
  });
  assert.ok(snippets.curl.includes('days=90') && snippets.curl.includes('base=EUR') && snippets.curl.includes('USA%2CCHN%2CIND%2CGBR'));
  assert.ok(snippets.python.includes('"base": "EUR"') && snippets.python.includes('USA,CHN,IND,GBR'));
  assert.ok(snippets.mcp.includes('us-fed-liquidity-treasury-macro-mcp.mcpize.run/mcp') && snippets.mcp.includes('macro-liquidity-mcp@1.0.0'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'macro-liquidity.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/macro-liquidity.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(MACRO_CTAS.rapidApiUrl), 'macro-liquidity.html missing RapidAPI #11 CTA');
  assert.ok(html.includes(MACRO_CTAS.polarProApiUrl), 'macro-liquidity.html missing Polar $19/mo CTA');
  assert.ok(html.includes(MACRO_CTAS.mcpizeUrl), 'macro-liquidity.html missing MCPize #7 CTA');
  assert.ok(html.includes(MACRO_CTAS.starterBotUrl), 'macro-liquidity.html missing Python Starter Bot #8 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'macro-liquidity.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'macro-liquidity.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'macro-liquidity.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'macro-liquidity.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'macro-liquidity.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (macro-liquidity.html): every element ID referenced by macro-liquidity-app.js exists in macro-liquidity.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'macro-liquidity.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'macro-liquidity-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 60, `Expected >= 60 DOM IDs in macro-liquidity-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by macro-liquidity-app.js is missing from macro-liquidity.html`);
  }
});

// =========================================================================
// 9B. DOMAIN SECURITY, EMAIL AUTH, RDAP & BGP/RPKI PLAYGROUND (domain-audit.html)
// =========================================================================

test('domain-audit.html: live endpoints, CTAs, presets, URL builder, 5 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(DOMAIN_API_ORIGIN, 'https://webinstudio-domain-bgp-intel-api.thenthenthen.workers.dev');
  assert.deepEqual(DOMAIN_PRESETS, ['stripe.com', 'cloudflare.com', 'github.com']);
  assert.deepEqual(IP_PRESETS, ['1.1.1.1', '8.8.8.8', '9.9.9.9']);
  assert.deepEqual(ASN_PRESETS, ['AS13335', 'AS15169', 'AS16509']);

  // Preview vs paid/trial URL builder
  assert.equal(
    buildDomainEndpointUrl('email-deliverability', { domain: 'stripe.com' }, ''),
    'https://webinstudio-domain-bgp-intel-api.thenthenthen.workers.dev/v1/preview/net/email-deliverability?domain=stripe.com'
  );
  assert.equal(
    buildDomainEndpointUrl('domain-risk-triage', { domain: 'stripe.com' }, 'WEBIN_TRIAL_DEMO'),
    'https://webinstudio-domain-bgp-intel-api.thenthenthen.workers.dev/v1/net/domain-risk-triage?domain=stripe.com'
  );

  // Unwrap, formatting & badge helpers
  const unwrappedEmail = unwrapDomainPayload(FALLBACK_EMAIL_DELIVERABILITY);
  assert.equal(unwrappedEmail.isTruncated, true);
  assert.equal(unwrappedEmail.data.deliverabilityScore, 92);
  assert.equal(unwrappedEmail.data.grade, 'A');
  assert.equal(formatDomainInt(11416), '11,416');
  assert.equal(formatDomainInt(null), '—');
  assert.equal(formatDomainPct(53.85, 2), '53.85%');
  assert.equal(formatDomainIsoDate('1995-09-12T04:00:00Z'), '1995-09-12');
  assert.equal(gradeBannerClass('A+'), 'verdict-CLEAR');
  assert.equal(gradeBannerClass('F'), 'verdict-BLOCK');
  assert.equal(gradePillClass('A'), 'signal-buy');
  assert.equal(rpkiPillClass('valid'), 'signal-buy');
  assert.equal(rpkiPillClass('invalid'), 'signal-sell');
  assert.equal(trustBannerClass('ESTABLISHED_TRUSTED'), 'verdict-CLEAR');
  assert.equal(trustBannerClass('HIGH_RISK_PHISHING'), 'verdict-BLOCK');
  assert.equal(signalSeverityPillClass('POSITIVE'), 'signal-buy');
  assert.equal(signalSeverityPillClass('CRITICAL'), 'signal-sell');

  // All 5 HTML table renderers: ZERO undefined or NaN cells!
  const mxHtml = renderEmailMxRows(FALLBACK_EMAIL_DELIVERABILITY.data.mx.records);
  const whoisHtml = renderWhoisRows(FALLBACK_DOMAIN_WHOIS.data);
  const ipHtml = renderIpRoaRows(FALLBACK_IP_BGP_INTEL.data);
  const asnHtml = renderAsnPrefixRows(FALLBACK_ASN_PROFILE.data);
  const sigHtml = renderRiskSignalsRows(FALLBACK_DOMAIN_RISK_TRIAGE.data.signals);
  for (const [label, rendered] of [
    ['emailMx', mxHtml],
    ['whois', whoisHtml],
    ['ipRoa', ipHtml],
    ['asnPrefix', asnHtml],
    ['riskSignals', sigHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(mxHtml.includes('aspmx.l.google.com') && mxHtml.includes('86,400'));
  assert.ok(whoisHtml.includes('1995-09-12') && whoisHtml.includes('AWS Route 53'));
  assert.ok(ipHtml.includes('AS13335') && ipHtml.includes('1.1.1.0/24') && ipHtml.includes('VALID'));
  assert.ok(asnHtml.includes('104.29.170.0/24') && asnHtml.includes('2400:cb00:ddf7::/48'));
  assert.ok(sigHtml.includes('ESTABLISHED_DOMAIN_AGE') && sigHtml.includes('-15'));

  // Synced copy-paste snippets
  const snippets = getDomainCodeSnippets({
    emailDomain: 'cloudflare.com',
    whoisDomain: 'github.com',
    targetIp: '8.8.8.8',
    targetAsn: 'AS15169',
    triageDomain: 'stripe.com',
    apiKey: 'WEBIN_TRIAL_1234',
  });
  assert.ok(snippets.curl.includes('domain=cloudflare.com') && snippets.curl.includes('ip=8.8.8.8') && snippets.curl.includes('/v1/trial-key'));
  assert.ok(snippets.python.includes('cloudflare.com') && snippets.python.includes('8.8.8.8'));
  assert.ok(snippets.mcp.includes('domain-email-auth-rdap-bgp-mcp.mcpize.run/mcp') && snippets.mcp.includes('domain-bgp-intel-mcp@1.0.0'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'domain-audit.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/domain-audit.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(DOMAIN_CTAS.rapidApiUrl), 'domain-audit.html missing RapidAPI #12 CTA');
  assert.ok(html.includes(DOMAIN_CTAS.polarProApiUrl), 'domain-audit.html missing Polar $19/mo CTA');
  assert.ok(html.includes(DOMAIN_CTAS.mcpizeUrl), 'domain-audit.html missing MCPize #8 CTA');
  assert.ok(html.includes(DOMAIN_CTAS.starterBotUrl), 'domain-audit.html missing Python Starter Bot #9 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'domain-audit.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'domain-audit.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'domain-audit.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'domain-audit.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'domain-audit.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (domain-audit.html): every element ID referenced by domain-audit-app.js exists in domain-audit.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'domain-audit.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'domain-audit-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 60, `Expected >= 60 DOM IDs in domain-audit-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by domain-audit-app.js is missing from domain-audit.html`);
  }
});

// =========================================================================
// 9C. OPEN-SOURCE SUPPLY CHAIN, OPENSSF SCORECARD & DEPS.DEV PLAYGROUND (#11)
// =========================================================================

test('oss-supplychain.html: live endpoints, CTAs, presets, URL builder, 5 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(OSS_API_ORIGIN, 'https://webinstudio-oss-supplychain-api.thenthenthen.workers.dev');
  assert.deepEqual(
    HEALTH_PRESETS.map((p) => p.label),
    ['npm:lodash', 'pypi:requests', 'cargo:serde', 'npm:express']
  );
  assert.deepEqual(
    OSS_TREE_PRESETS.map((p) => p.label),
    ['express', 'lodash', 'axios']
  );
  assert.deepEqual(SCORECARD_PRESETS, [
    'github.com/lodash/lodash',
    'github.com/expressjs/express',
    'github.com/psf/requests',
  ]);
  assert.ok(LICENSE_PRESETS.some((p) => p.packages === 'npm:lodash@4.17.21,pypi:requests,cargo:serde'));
  assert.equal(TRIAGE_PRESETS.length, 4);

  // Preview vs paid/trial URL builder
  assert.equal(
    buildOssEndpointUrl('package-health', { ecosystem: 'npm', name: 'lodash' }, ''),
    'https://webinstudio-oss-supplychain-api.thenthenthen.workers.dev/v1/preview/oss/package-health?ecosystem=npm&name=lodash'
  );
  assert.equal(
    buildOssEndpointUrl('supply-chain-triage', { ecosystem: 'npm', name: 'express' }, 'WEBIN_TRIAL_DEMO'),
    'https://webinstudio-oss-supplychain-api.thenthenthen.workers.dev/v1/oss/supply-chain-triage?ecosystem=npm&name=express'
  );

  // Unwrap, formatting & badge helpers
  const unwrappedHealth = unwrapOssPayload(FALLBACK_PACKAGE_HEALTH);
  assert.equal(unwrappedHealth.isTruncated, true);
  assert.equal(unwrappedHealth.data.healthScore, 100);
  assert.equal(unwrappedHealth.data.verdict, 'INSTALL_SAFE');
  assert.equal(formatOssInt(876377817), '876,377,817');
  assert.equal(formatOssInt(null), '—');
  assert.equal(formatOssCompactCount(1458597111), '1.46B');
  assert.equal(formatOssCompactCount(876377817), '876.4M');
  assert.equal(formatOssScore(8.9, 1), '8.9');
  assert.equal(formatOssIsoDate('2026-04-01T21:01:20Z'), '2026-04-01');
  assert.equal(healthBannerClass('INSTALL_SAFE'), 'verdict-CLEAR');
  assert.equal(healthBannerClass('OUTDATED_OR_RISKY'), 'verdict-BLOCK');
  assert.equal(decisionBannerClass('ALLOW'), 'verdict-CLEAR');
  assert.equal(decisionBannerClass('BLOCK_REVIEW'), 'verdict-BLOCK');
  assert.equal(scorecardBannerClass('A'), 'verdict-CLEAR');
  assert.equal(scorecardBannerClass('C'), 'verdict-REVIEW');
  assert.equal(legalBannerClass('AUTO_APPROVED'), 'verdict-CLEAR');
  assert.equal(legalBannerClass('COPYLEFT_BLOCKED'), 'verdict-BLOCK');
  assert.equal(licenseClassPill('PERMISSIVE'), 'signal-buy');
  assert.equal(licenseClassPill('STRONG_COPYLEFT'), 'signal-sell');
  assert.equal(blastRadiusPillClass('MINIMAL'), 'signal-buy');
  assert.equal(blastRadiusPillClass('HEAVY_TREE'), 'signal-sell');
  assert.equal(checkScorePillClass(10, false), 'signal-buy');
  assert.equal(checkScorePillClass(0, false), 'signal-sell');
  assert.equal(checkScorePillClass(-1, true), 'signal-neutral');

  // All 5 HTML table renderers: ZERO undefined or NaN cells!
  const healthHtml = renderHealthSignalsRows(FALLBACK_PACKAGE_HEALTH.data);
  const treeHtml = renderDependencyTreeRows(FALLBACK_DEPENDENCY_TREE.data);
  const scHtml = renderScorecardChecksRows(FALLBACK_OPENSSF_SCORECARD.data.checks);
  const licHtml = renderLicenseComplianceRows(FALLBACK_LICENSE_COMPLIANCE.data.packages);
  const triHtml = renderTriageBreakdownRows(FALLBACK_SUPPLY_CHAIN_TRIAGE.data);
  for (const [label, rendered] of [
    ['healthSignals', healthHtml],
    ['dependencyTree', treeHtml],
    ['scorecardChecks', scHtml],
    ['licenseCompliance', licHtml],
    ['triageBreakdown', triHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(healthHtml.includes('npm:lodash@4.18.1'));
  assert.ok(treeHtml.includes('accepts') && treeHtml.includes('body-parser'));
  assert.ok(scHtml.includes('Token-Permissions') && scHtml.includes('0/10'));
  assert.ok(licHtml.includes('pypi:requests') && licHtml.includes('Apache-2.0 OR MIT'));
  assert.ok(triHtml.includes('8.9/10') && triHtml.includes('68 nodes'));

  // Synced copy-paste snippets
  const snippets = getOssCodeSnippets({
    healthEco: 'pypi',
    healthName: 'requests',
    treeEco: 'npm',
    treeName: 'express',
    scorecardRepo: 'github.com/expressjs/express',
    licensePackages: 'npm:lodash@4.17.21,pypi:requests,cargo:serde',
    triageEco: 'cargo',
    triageName: 'serde',
    apiKey: 'WEBIN_TRIAL_9999',
  });
  assert.ok(snippets.curl.includes('ecosystem=pypi&name=requests') && snippets.curl.includes('/v1/trial-key'));
  assert.ok(snippets.python.includes('"ecosystem": "cargo"') && snippets.python.includes('serde'));
  assert.ok(snippets.mcp.includes('oss-supplychain-openssf-deps-mcp.mcpize.run/mcp') && snippets.mcp.includes('oss-supplychain-mcp@1.0.0'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'oss-supplychain.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/oss-supplychain.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(OSS_CTAS.rapidApiUrl), 'oss-supplychain.html missing RapidAPI #13 CTA');
  assert.ok(html.includes(OSS_CTAS.polarProApiUrl), 'oss-supplychain.html missing Polar $19/mo CTA');
  assert.ok(html.includes(OSS_CTAS.mcpizeUrl), 'oss-supplychain.html missing MCPize #9 CTA');
  assert.ok(html.includes(OSS_CTAS.starterBotUrl), 'oss-supplychain.html missing Python Starter Bot #10 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'oss-supplychain.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'oss-supplychain.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'oss-supplychain.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'oss-supplychain.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'oss-supplychain.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (oss-supplychain.html): every element ID referenced by oss-supplychain-app.js exists in oss-supplychain.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'oss-supplychain.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'oss-supplychain-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 65, `Expected >= 65 DOM IDs in oss-supplychain-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by oss-supplychain-app.js is missing from oss-supplychain.html`);
  }
});

// =========================================================================
// 9D. AI CITATION HALLUCINATION VERIFIER, OPENALEX, PUBMED & ARXIV (#12)
// =========================================================================

test('citation-verifier.html: live endpoints, CTAs, presets, URL builder, 6 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(SCI_API_ORIGIN, 'https://webinstudio-sci-citation-api.thenthenthen.workers.dev');
  assert.equal(VERIFY_PRESETS.length, 4);
  assert.ok(VERIFY_PRESETS.some((p) => p.doi === '10.1038/nature14539'));
  assert.ok(VERIFY_PRESETS.some((p) => p.doi === '10.1016/S0140-6736(97)11096-0'));
  assert.ok(SEARCH_PRESETS.includes('attention is all you need'));
  assert.ok(AUTHOR_PRESETS.includes('Yoshua Bengio'));
  assert.ok(PUBMED_PRESETS.includes('semaglutide'));
  assert.deepEqual(ARXIV_PRESETS, ['cs.AI', 'cs.LG', 'cs.CL', 'q-bio.BM']);
  assert.ok(FRONTIER_PRESETS.includes('GLP-1 receptor agonist'));

  // Preview vs paid/trial URL builder
  assert.equal(
    buildSciEndpointUrl('verify-citation', { doi: '10.1038/nature14539' }, ''),
    'https://webinstudio-sci-citation-api.thenthenthen.workers.dev/v1/preview/sci/verify-citation?doi=10.1038%2Fnature14539'
  );
  assert.equal(
    buildSciEndpointUrl('topic-frontier', { topic: 'GLP-1 receptor agonist' }, 'WEBIN_TRIAL_DEMO'),
    'https://webinstudio-sci-citation-api.thenthenthen.workers.dev/v1/sci/topic-frontier?topic=GLP-1+receptor+agonist'
  );

  // Unwrap, formatting & badge helpers
  const unwrapped = unwrapSciPayload(FALLBACK_VERIFY_CITATION);
  assert.equal(unwrapped.isTruncated, true);
  assert.equal(unwrapped.data.citationVerdict, 'VERIFIED_EXACT');
  assert.equal(unwrapped.data.matchConfidence, 100);
  assert.equal(formatSciInt(113971), '113,971');
  assert.equal(formatSciInt(null), '—');
  assert.equal(formatSciPct(0.9532), '95.3%');
  assert.equal(formatSciFloat(33.78, 2), '33.78');
  assert.equal(formatSciIsoDate('2026-12-11T18:59:57Z'), '2026-12-11');
  assert.equal(citationBannerClass('VERIFIED_EXACT'), 'verdict-CLEAR');
  assert.equal(citationBannerClass('RETRACTED_PAPER_WARNING'), 'verdict-BLOCK');
  assert.equal(citationBannerClass('LIKELY_HALLUCINATED_FAKE'), 'verdict-BLOCK');
  assert.equal(citationBannerClass('PARTIAL_MISMATCH'), 'verdict-REVIEW');
  assert.equal(citationPillClass('VERIFIED_EXACT'), 'signal-buy');
  assert.equal(citationPillClass('LIKELY_HALLUCINATED_FAKE'), 'signal-sell');
  assert.equal(frontierBannerClass('ESTABLISHED_FRONTIER'), 'verdict-CLEAR');

  // All 6 HTML table renderers: ZERO undefined or NaN cells!
  const verHtml = renderVerifyAuditRows(FALLBACK_VERIFY_CITATION.data);
  const srchHtml = renderPaperSearchRows(FALLBACK_PAPER_SEARCH.data.papers);
  const authHtml = renderAuthorProfileRows(FALLBACK_AUTHOR_PROFILE.data.authors);
  const pmHtml = renderPubMedRows(FALLBACK_PUBMED_CLINICAL.data.articles);
  const arxHtml = renderArxivRows(FALLBACK_ARXIV_RADAR.data.preprints);
  const frHtml = renderTopicFrontierRows(FALLBACK_TOPIC_FRONTIER.data);
  for (const [label, rendered] of [
    ['verifyAudit', verHtml],
    ['paperSearch', srchHtml],
    ['authorProfile', authHtml],
    ['pubmedClinical', pmHtml],
    ['arxivRadar', arxHtml],
    ['topicFrontier', frHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(verHtml.includes('10.1038/nature14539') && verHtml.includes('Deep learning'));
  assert.ok(srchHtml.includes('113,971') && srchHtml.includes('Nature'));
  assert.ok(authHtml.includes('Yoshua Bengio') && authHtml.includes('241'));
  assert.ok(pmHtml.includes('43181990') && pmHtml.includes('Diabetes Technol Ther'));
  assert.ok(arxHtml.includes('2612.19037v1') && arxHtml.includes('cs.CV'));
  assert.ok(frHtml.includes('OpenAlex') && frHtml.includes('arXiv') && frHtml.includes('PubMed'));

  // Synced copy-paste snippets
  const snippets = getSciCodeSnippets({
    verifyDoi: '10.1038/nature14539',
    searchQuery: 'CRISPR gene editing',
    authorQuery: 'Jennifer Doudna',
    pubmedQuery: 'semaglutide',
    arxivCat: 'cs.LG',
    frontierTopic: 'agentic AI',
    apiKey: 'WEBIN_TRIAL_100',
  });
  assert.ok(snippets.curl.includes('10.1038%2Fnature14539') && snippets.curl.includes('/v1/trial-key'));
  assert.ok(snippets.python.includes('Jennifer Doudna') && snippets.python.includes('agentic AI'));
  assert.ok(snippets.mcp.includes('webinstudio-sci-citation-api.thenthenthen.workers.dev/mcp') && snippets.mcp.includes('sci-citation-intel-mcp@1.0.0'));

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'citation-verifier.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/citation-verifier.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(SCI_CTAS.polarProApiUrl), 'citation-verifier.html missing Polar $19/mo CTA');
  assert.ok(html.includes(SCI_CTAS.starterBotUrl), 'citation-verifier.html missing Python Starter Bot #11 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'citation-verifier.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'citation-verifier.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'citation-verifier.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'citation-verifier.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'citation-verifier.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (citation-verifier.html): every element ID referenced by citation-verifier-app.js exists in citation-verifier.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'citation-verifier.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'citation-verifier-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 80, `Expected >= 80 DOM IDs in citation-verifier-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by citation-verifier-app.js is missing from citation-verifier.html`);
  }
});

// =========================================================================
// 9E. WEBSITE TECH STACK, SECURITY HEADERS, CT SUBDOMAINS & AI POLICY (#13)
// =========================================================================

test('web-asm-scanner.html: live endpoints, CTAs, presets, URL builder, 7 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(ASM_API_ORIGIN, 'https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev');
  assert.ok(TECH_PRESETS.includes('stripe.com') && TECH_PRESETS.includes('vercel.com'));
  assert.ok(HEADERS_PRESETS.includes('stripe.com') && HEADERS_PRESETS.includes('cloudflare.com'));
  assert.ok(CT_PRESETS.includes('stripe.com') && CT_PRESETS.includes('github.com'));
  assert.ok(AI_POLICY_PRESETS.includes('stripe.com') && AI_POLICY_PRESETS.includes('nytimes.com'));
  assert.ok(REDIRECT_PRESETS.includes('http://stripe.com'));
  assert.ok(DOSSIER_PRESETS.includes('stripe.com'));

  // Preview vs paid/trial URL builder
  assert.equal(
    buildAsmEndpointUrl('tech-stack', { domain: 'stripe.com' }, ''),
    'https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev/v1/preview/asm/tech-stack?domain=stripe.com'
  );
  assert.equal(
    buildAsmEndpointUrl('site-dossier', { domain: 'stripe.com' }, 'WEBIN_TRIAL_DEMO'),
    'https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev/v1/asm/site-dossier?domain=stripe.com'
  );

  // Unwrap, formatting & badge helpers
  const unwrapped = unwrapAsmPayload(FALLBACK_SITE_DOSSIER);
  assert.equal(unwrapped.isTruncated, true);
  assert.equal(unwrapped.data.postureScore, 85);
  assert.equal(unwrapped.data.postureGrade, 'A-');
  assert.equal(formatAsmInt(69815), '69,815');
  assert.equal(formatAsmInt(null), '—');
  assert.equal(formatAsmBytes(204800), '200.0 KB');
  assert.equal(asmGradeBannerClass('A+'), 'verdict-CLEAR');
  assert.equal(asmGradeBannerClass('F'), 'verdict-BLOCK');
  assert.equal(riskTierBannerClass('LOW'), 'verdict-CLEAR');
  assert.equal(riskTierBannerClass('HIGH'), 'verdict-BLOCK');
  assert.equal(aiPostureBannerClass('OPEN'), 'verdict-CLEAR');
  assert.equal(aiPostureBannerClass('RESTRICTIVE'), 'verdict-BLOCK');
  assert.equal(riskLevelPillClass('CRITICAL'), 'signal-sell');
  assert.equal(riskLevelPillClass('ALLOW'), 'signal-buy');

  // All 7 HTML table renderers: ZERO undefined or NaN cells!
  const techHtml = renderTechStackRows(FALLBACK_TECH_STACK.data.technologies);
  const saasHtml = renderSaasSignalsRows(FALLBACK_TECH_STACK.data.saasSignals);
  const hdrHtml = renderSecurityHeadersRows(FALLBACK_SECURITY_HEADERS.data);
  const ctHtml = renderCtSubdomainsRows(FALLBACK_CT_SUBDOMAINS.data);
  const aiHtml = renderAiCrawlerRows(FALLBACK_AI_POLICY.data.crawlers);
  const redirHtml = renderRedirectHopRows(FALLBACK_REDIRECT_CHAIN.data.hops);
  const dosHtml = renderDossierRows(FALLBACK_SITE_DOSSIER.data);
  for (const [label, rendered] of [
    ['techStack', techHtml],
    ['saasSignals', saasHtml],
    ['securityHeaders', hdrHtml],
    ['ctSubdomains', ctHtml],
    ['aiCrawler', aiHtml],
    ['redirectHops', redirHtml],
    ['siteDossier', dosHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(techHtml.includes('Cloudflare') && techHtml.includes('Next.js'));
  assert.ok(saasHtml.includes('Microsoft 365') && saasHtml.includes('atlassian-domain-verification'));
  assert.ok(hdrHtml.includes('Permissions-Policy') && hdrHtml.includes('Strict-Transport-Security'));
  assert.ok(ctHtml.includes('dashboard-admin.stripe.com') && ctHtml.includes('CRITICAL'));
  assert.ok(aiHtml.includes('GPTBot') && aiHtml.includes('PARTIAL'));
  assert.ok(redirHtml.includes('HTTP 301') && redirHtml.includes('https://stripe.com/'));
  assert.ok(dosHtml.includes('Tech Stack &amp; SaaS DNS') && dosHtml.includes('84/100'));

  // Synced copy-paste snippets
  const snippets = getAsmCodeSnippets({
    techDomain: 'vercel.com',
    headersDomain: 'cloudflare.com',
    ctDomain: 'github.com',
    aiDomain: 'nytimes.com',
    redirUrl: 'http://stripe.com',
    dossierDomain: 'stripe.com',
    apiKey: 'WEBIN_TRIAL_106',
  });
  assert.ok(snippets.curl.includes('domain=vercel.com') && snippets.curl.includes('/v1/trial-key'));
  assert.ok(snippets.python.includes('vercel.com') && snippets.python.includes('cloudflare.com'));
  assert.ok(
    snippets.mcp.includes('webinstudio-web-asm-techstack-api.thenthenthen.workers.dev/mcp') &&
      snippets.mcp.includes('web-asm-techstack-mcp@1.0.0')
  );

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'web-asm-scanner.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/web-asm-scanner.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(ASM_CTAS.polarProApiUrl), 'web-asm-scanner.html missing Polar $19/mo CTA');
  assert.ok(html.includes(ASM_CTAS.starterBotUrl), 'web-asm-scanner.html missing Python Starter Bot #12 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'web-asm-scanner.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'web-asm-scanner.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'web-asm-scanner.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'web-asm-scanner.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'web-asm-scanner.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (web-asm-scanner.html): every element ID referenced by web-asm-scanner-app.js exists in web-asm-scanner.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'web-asm-scanner.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'web-asm-scanner-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 80, `Expected >= 80 DOM IDs in web-asm-scanner-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by web-asm-scanner-app.js is missing from web-asm-scanner.html`);
  }
});

// =========================================================================
// 9F. GLOBAL SUPPLY-CHAIN WEATHER, MARINE, SEISMIC & SPACE WEATHER (#14)
// =========================================================================

test('georisk-radar.html: live endpoints, CTAs, presets, URL builder, 6 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(GEO_API_ORIGIN, 'https://webinstudio-georisk-weather-api.thenthenthen.workers.dev');
  assert.deepEqual(WEATHER_PRESETS, ['Busan', 'Tokyo', 'Rotterdam', 'New York']);
  assert.ok(AQI_PRESETS.includes('Seoul') && AQI_PRESETS.includes('Busan'));
  assert.equal(MARINE_PRESETS.length, 4);
  assert.equal(QUAKES_PRESETS.length, 4);
  assert.deepEqual(RISK_PRESETS, ['Busan', 'Tokyo', 'Rotterdam', 'New York']);

  // Preview vs paid/trial URL builder
  assert.equal(
    buildGeoEndpointUrl('weather-ops', { city: 'Busan' }, ''),
    'https://webinstudio-georisk-weather-api.thenthenthen.workers.dev/v1/preview/geo/weather-ops?city=Busan'
  );
  assert.equal(
    buildGeoEndpointUrl('supply-chain-risk', { city: 'Busan', radius_km: 500 }, 'WEBIN_TRIAL_DEMO'),
    'https://webinstudio-georisk-weather-api.thenthenthen.workers.dev/v1/geo/supply-chain-risk?city=Busan&radius_km=500'
  );

  // Unwrap, formatting & badge helpers
  const unwrapped = unwrapGeoPayload(FALLBACK_SUPPLY_CHAIN_RISK);
  assert.equal(unwrapped.isTruncated, true);
  assert.equal(unwrapped.data.disruptionScore, 24);
  assert.equal(unwrapped.data.disruptionTier, 'GUARDED');
  assert.equal(formatGeoInt(12345), '12,345');
  assert.equal(formatGeoInt(null), '—');
  assert.equal(formatGeoFloat(1.482, 2, ' m'), '1.48 m');
  assert.equal(formatLocLabel({ name: 'Busan', countryCode: 'KR', lat: 35.10, lon: 129.03 }), 'Busan, KR (35.10, 129.03)');
  assert.equal(weatherBannerClass('NORMAL'), 'verdict-CLEAR');
  assert.equal(weatherBannerClass('SEVERE_WEATHER_DISRUPTION'), 'verdict-BLOCK');
  assert.equal(aqiBannerClass('GOOD'), 'verdict-CLEAR');
  assert.equal(aqiBannerClass('HAZARDOUS'), 'verdict-BLOCK');
  assert.equal(marineBannerClass('CALM_OPERATIONS'), 'verdict-CLEAR');
  assert.equal(marineBannerClass('HIGH_SEA_DELAY_RISK'), 'verdict-BLOCK');
  assert.equal(seismicBannerClass('LOW'), 'verdict-CLEAR');
  assert.equal(seismicBannerClass('HIGH_MAJOR_EVENT'), 'verdict-BLOCK');
  assert.equal(spaceBannerClass('NOMINAL'), 'verdict-CLEAR');
  assert.equal(spaceBannerClass('STORM_WARNING'), 'verdict-BLOCK');
  assert.equal(disruptionBannerClass('LOW'), 'verdict-CLEAR');
  assert.equal(disruptionBannerClass('SEVERE'), 'verdict-BLOCK');
  assert.equal(geoStatusPillClass('GO'), 'signal-buy');
  assert.equal(geoStatusPillClass('TSUNAMI'), 'signal-sell');

  // All 6 HTML table renderers: ZERO undefined or NaN cells!
  const wxHtml = renderWeatherForecastRows(FALLBACK_WEATHER_OPS.data.daily7d);
  const aqiHtml = renderAirQualityRows(FALLBACK_AIR_QUALITY.data);
  const marHtml = renderMarineOutlookRows(FALLBACK_MARINE_SEA_STATE.data);
  const eqHtml = renderEarthquakesRows(FALLBACK_EARTHQUAKES.data.events);
  const spHtml = renderSpaceAlertsRows(FALLBACK_SPACE_WEATHER.data.latestAlerts);
  const riskHtml = renderSupplyChainRiskRows(FALLBACK_SUPPLY_CHAIN_RISK.data);
  for (const [label, rendered] of [
    ['weatherForecast', wxHtml],
    ['airQuality', aqiHtml],
    ['marineOutlook', marHtml],
    ['earthquakes', eqHtml],
    ['spaceAlerts', spHtml],
    ['supplyChainRisk', riskHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(wxHtml.includes('2026-12-14') && wxHtml.includes('Mainly clear'));
  assert.ok(aqiHtml.includes('US AQI') && aqiHtml.includes('PM2.5'));
  assert.ok(marHtml.includes('1.52 m') && marHtml.includes('Douglas 4'));
  assert.ok(eqHtml.includes('M5.90') && eqHtml.includes('western Indian-Antarctic Ridge'));
  assert.ok(spHtml.includes('ALTK04') && spHtml.includes('Geomagnetic K-index'));
  assert.ok(riskHtml.includes('NOAA Space Weather') && riskHtml.includes('+14 pts'));

  // Synced copy-paste snippets
  const snippets = getGeoCodeSnippets({
    weatherCity: 'Tokyo',
    aqiCity: 'Seoul',
    marineCity: 'Busan',
    quakesCity: 'Tokyo',
    quakesMinMag: '4.5',
    riskCity: 'Rotterdam',
    riskRadius: '750',
    apiKey: 'WEBIN_TRIAL_112',
  });
  assert.ok(snippets.curl.includes('city=Tokyo') && snippets.curl.includes('radius_km=750') && snippets.curl.includes('/v1/trial-key'));
  assert.ok(snippets.python.includes('Tokyo') && snippets.python.includes('Rotterdam'));
  assert.ok(
    snippets.mcp.includes('webinstudio-georisk-weather-api.thenthenthen.workers.dev/mcp') &&
      snippets.mcp.includes('georisk-weather-mcp@1.0.0')
  );

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'georisk-radar.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/georisk-radar.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(GEO_CTAS.polarProApiUrl), 'georisk-radar.html missing Polar $19/mo CTA');
  assert.ok(html.includes(GEO_CTAS.starterBotUrl), 'georisk-radar.html missing Python Starter Bot #13 CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'georisk-radar.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'georisk-radar.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'georisk-radar.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'georisk-radar.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'georisk-radar.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (georisk-radar.html): every element ID referenced by georisk-radar-app.js exists in georisk-radar.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'georisk-radar.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'georisk-radar-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 80, `Expected >= 80 DOM IDs in georisk-radar-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by georisk-radar-app.js is missing from georisk-radar.html`);
  }
});

// =========================================================================
// 9G. CLOUD, AI & SAAS OUTAGE RADAR & LLM FAILOVER HEALTH (#15)
// =========================================================================

test('cloud-status-radar.html: live endpoints, CTAs, presets, URL builder, 6 table renderers (0 undefined/NaN), snippets & SEO/JSON-LD', () => {
  assert.equal(STATUS_API_ORIGIN, 'https://webinstudio-cloud-status-api.thenthenthen.workers.dev');
  assert.equal(SUPPORTED_VENDORS.length, 28);
  for (const v of ['aws', 'gcp', 'groq', 'cohere', 'elevenlabs', 'pinecone', 'cursor', 'flyio']) {
    assert.ok(SUPPORTED_VENDORS.includes(v), `SUPPORTED_VENDORS missing upgraded vendor "${v}"`);
  }
  assert.deepEqual(FAILOVER_PRESETS, ['anthropic', 'openai', 'gcp', 'aws', 'groq', 'cohere']);
  assert.ok(STATUS_VENDOR_PRESETS.includes('openai') && STATUS_VENDOR_PRESETS.includes('anthropic') && STATUS_VENDOR_PRESETS.includes('aws') && STATUS_VENDOR_PRESETS.includes('gcp'));
  assert.equal(STACK_PRESETS.length, 4);
  assert.equal(INCIDENT_CATEGORY_PRESETS.length, 6);
  assert.equal(OUTAGES_PRESETS.length, 4);
  assert.equal(PROBE_PRESETS.length, 4);

  // Preview vs paid/trial URL builder
  assert.equal(
    buildStatusEndpointUrl('ai-failover', { preferred_llm: 'anthropic' }, ''),
    'https://webinstudio-cloud-status-api.thenthenthen.workers.dev/v1/preview/status/ai-failover?preferred_llm=anthropic'
  );
  assert.equal(
    buildStatusEndpointUrl('endpoint-probe', { url: 'https://stripe.com' }, 'WEBIN_TRIAL_DEMO'),
    'https://webinstudio-cloud-status-api.thenthenthen.workers.dev/v1/status/endpoint-probe?url=https%3A%2F%2Fstripe.com'
  );

  // Unwrap, formatting & badge helpers
  const unwrapped = unwrapStatusPayload(FALLBACK_AI_FAILOVER);
  assert.equal(unwrapped.isTruncated, true);
  assert.equal(unwrapped.data.recommendedLlmProvider, 'anthropic');
  assert.equal(formatStatusInt(12345), '12,345');
  assert.equal(formatStatusInt(null), '—');
  assert.equal(formatStatusFloat(91.74, 1, '%'), '91.7%');
  assert.equal(failoverBannerClass('ALL_PRIMARY_HEALTHY'), 'verdict-CLEAR');
  assert.equal(failoverBannerClass('MULTI_VENDOR_DEGRADED'), 'verdict-BLOCK');
  assert.equal(vendorBannerClass('HEALTHY'), 'verdict-CLEAR');
  assert.equal(vendorBannerClass('MAJOR_OUTAGE'), 'verdict-BLOCK');
  assert.equal(blastBannerClass('GREEN'), 'verdict-CLEAR');
  assert.equal(blastBannerClass('RED'), 'verdict-BLOCK');
  assert.equal(stabilityBannerClass('STABLE'), 'verdict-CLEAR');
  assert.equal(stabilityBannerClass('MAJOR_DISRUPTION'), 'verdict-BLOCK');
  assert.equal(probeBannerClass('UP'), 'verdict-CLEAR');
  assert.equal(probeBannerClass('DOWN'), 'verdict-BLOCK');
  assert.equal(cloudStatusPillClass('HEALTHY'), 'signal-buy');
  assert.equal(cloudStatusPillClass('CRITICAL'), 'signal-sell');

  // All 6 HTML table renderers: ZERO undefined or NaN cells!
  const failoverHtml = renderFailoverVendorsRows(FALLBACK_AI_FAILOVER.data.vendors);
  const vendorHtml = renderVendorDetailsRows(FALLBACK_VENDOR_STATUS.data);
  const stackHtml = renderStackHealthRows(FALLBACK_STACK_HEALTH.data.vendors);
  const incHtml = renderIncidentsFeedRows(FALLBACK_INCIDENTS_FEED.data.incidents);
  const outagesHtml = renderInternetOutagesRows(FALLBACK_INTERNET_OUTAGES.data.alerts);
  const probeHtml = renderEndpointProbeRows(FALLBACK_ENDPOINT_PROBE.data.hops);
  for (const [label, rendered] of [
    ['failover', failoverHtml],
    ['vendor', vendorHtml],
    ['stack', stackHtml],
    ['incidents', incHtml],
    ['outages', outagesHtml],
    ['probe', probeHtml],
  ]) {
    assert.ok(rendered.length > 60, `${label} rendered output must be non-empty`);
    assert.equal(/\bundefined\b/i.test(rendered), false, `${label} rendered HTML must contain ZERO "undefined"`);
    assert.equal(/\bNaN\b/.test(rendered), false, `${label} rendered HTML must contain ZERO "NaN"`);
  }
  assert.ok(failoverHtml.includes('Anthropic') && failoverHtml.includes('OpenAI'));
  assert.ok(vendorHtml.includes('INCIDENT') && vendorHtml.includes('Conversations'));
  assert.ok(stackHtml.includes('Stripe') && stackHtml.includes('Cloudflare'));
  assert.ok(incHtml.includes('OpenAI'));
  assert.ok(outagesHtml.includes('CRITICAL') || outagesHtml.includes('MAJOR'));
  assert.ok(probeHtml.includes('HTTP 200') && probeHtml.includes('stripe.com'));

  // Synced copy-paste snippets
  const snippets = getStatusCodeSnippets({
    preferredLlm: 'openai',
    vendorSlug: 'cloudflare',
    stackVendors: 'openai,anthropic,stripe',
    incidentsCategory: 'ai',
    outagesHours: '48',
    outagesEntity: 'asn',
    probeUrl: 'https://stripe.com',
    apiKey: 'WEBIN_TRIAL_118',
  });
  assert.ok(snippets.curl.includes('preferred_llm=openai') && snippets.curl.includes('/v1/trial-key'));
  assert.ok(snippets.python.includes('openai,anthropic,stripe') && snippets.python.includes('stripe.com'));
  assert.ok(
    snippets.mcp.includes('uvx') &&
      snippets.mcp.includes('webin-mcp') &&
      snippets.mcp.includes('webinstudio-cloud-status-api.thenthenthen.workers.dev/mcp') &&
      snippets.mcp.includes('cloud-status-outage-mcp@1.0.0')
  );

  // HTML existence, valid conversion links, zero dead placeholders & JSON-LD
  const htmlPath = path.join(DOCS_DIR, 'cloud-status-radar.html');
  assert.ok(fs.existsSync(htmlPath), 'docs/cloud-status-radar.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert.ok(html.includes(STATUS_CTAS.polarProApiUrl), 'cloud-status-radar.html missing Polar $19/mo CTA');
  assert.ok(html.includes(STATUS_CTAS.starterBotUrl), 'cloud-status-radar.html missing Python Starter Bot #14 CTA');
  assert.ok(html.includes(STATUS_CTAS.pypiUrl), 'cloud-status-radar.html missing PyPI webin-mcp CTA');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'cloud-status-radar.html missing support email');
  assert.ok(html.includes('145-65-00656'), 'cloud-status-radar.html missing Webin Studio BRN');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'cloud-status-radar.html must not contain empty/dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'cloud-status-radar.html must not contain placeholder text');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'cloud-status-radar.html missing JSON-LD');
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld['@graph'] || [ld]).map((n) => n['@type']);
  assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'));
});

test('DOM Integrity (cloud-status-radar.html): every element ID referenced by cloud-status-radar-app.js exists in cloud-status-radar.html', () => {
  const html = fs.readFileSync(path.join(DOCS_DIR, 'cloud-status-radar.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'cloud-status-radar-app.js'), 'utf8');

  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 100, `Expected >= 100 DOM IDs in cloud-status-radar-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by cloud-status-radar-app.js is missing from cloud-status-radar.html`);
  }
});

// =========================================================================
// 10. JS SYNTAX VERIFICATION (node --check on modules & extracted <script> blocks)
// =========================================================================

test('JS Syntax Check: node --check passes on all live modules and extracted inline <script> blocks', () => {
  const liveModules = [
    path.join(DOCS_DIR, 'live', 'arbitrage-app.js'),
    path.join(DOCS_DIR, 'live', 'guardrail-app.js'),
    path.join(DOCS_DIR, 'live', 'sec-radar-app.js'),
    path.join(DOCS_DIR, 'live', 'fda-catalysts-app.js'),
    path.join(DOCS_DIR, 'live', 'kyb-screener-app.js'),
    path.join(DOCS_DIR, 'live', 'govcon-radar-app.js'),
    path.join(DOCS_DIR, 'live', 'cve-triage-app.js'),
    path.join(DOCS_DIR, 'live', 'macro-liquidity-app.js'),
    path.join(DOCS_DIR, 'live', 'domain-audit-app.js'),
    path.join(DOCS_DIR, 'live', 'oss-supplychain-app.js'),
    path.join(DOCS_DIR, 'live', 'citation-verifier-app.js'),
    path.join(DOCS_DIR, 'live', 'web-asm-scanner-app.js'),
    path.join(DOCS_DIR, 'live', 'georisk-radar-app.js'),
    path.join(DOCS_DIR, 'live', 'cloud-status-radar-app.js'),
    path.join(DOCS_DIR, 'live', 'repo-audit-app.js'),
    path.join(DOCS_DIR, 'live', 'activate-app.js'),
    path.join(DOCS_DIR, 'live', 'pseo-runner.js'),
    path.join(DOCS_DIR, 'live', 'securityheaders-flagship.js'),
    path.join(DOCS_DIR, 'live', 'sec-13f-flagship.js'),
    path.join(DOCS_DIR, 'live', 'trial-key-widget.js'),
    path.join(DOCS_DIR, 'live', 'hub-console.js'),
  ];
  for (const modPath of liveModules) {
    assert.ok(fs.existsSync(modPath), `Expected live module ${modPath}`);
    execFileSync(process.execPath, ['--check', modPath], { stdio: 'pipe' });
  }

  // Also extract and syntax-check every non-JSON inline <script> block across all portal live HTML pages
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'webin-script-check-'));
  try {
    const htmlPages = ['index.html', 'activate.html', 'securityheaders-api-alternative.html', 'korea-krx-dart-api.html', 'sec-13f-holdings-api.html', 'llms-txt-checker-api.html', 'mcp-devsecops-server.html', 'openai-outage-failover-api.html', 'repo-audit.html', 'cloud-status-radar.html', 'georisk-radar.html', 'web-asm-scanner.html', 'citation-verifier.html', 'oss-supplychain.html', 'domain-audit.html', 'macro-liquidity.html', 'cve-triage.html', 'govcon-radar.html', 'kyb-screener.html', 'sec-radar.html', 'fda-catalysts.html', 'arbitrage.html', 'guardrail.html'];
    let idx = 0;
    for (const page of htmlPages) {
      const html = fs.readFileSync(path.join(DOCS_DIR, page), 'utf8');
      for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
        const attrs = m[1] || '';
        const body = (m[2] || '').trim();
        if (!body) continue;
        if (/type=["']application\/ld\+json["']/i.test(attrs)) {
          JSON.parse(body); // validate JSON-LD syntax
          continue;
        }
        const ext = /type=["']module["']/i.test(attrs) ? '.mjs' : '.js';
        const tmpFile = path.join(tmpDir, `${page.replace(/\W+/g, '_')}_${idx++}${ext}`);
        fs.writeFileSync(tmpFile, body, 'utf8');
        execFileSync(process.execPath, ['--check', tmpFile], { stdio: 'pipe' });
      }
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Tax Firewall Audit: ZERO leaks of forbidden sibling entity names or BRNs anywhere in docs/', () => {
  const forbiddenPatterns = [
    /크로니클미디어/i,
    /198-21-02538/,
    /chroniclemedia/i,
  ];
  const textExts = new Set(['.html', '.js', '.mjs', '.css', '.json', '.xml', '.txt', '.md', '.svg']);
  const files = walkFiles(DOCS_DIR).filter((fp) => textExts.has(path.extname(fp).toLowerCase()));
  assert.ok(files.length >= 12, `Expected >= 12 text files under docs/, found ${files.length}`);

  for (const fp of files) {
    const content = fs.readFileSync(fp, 'utf8');
    for (const rx of forbiddenPatterns) {
      assert.equal(
        rx.test(content),
        false,
        `Tax Firewall violation (${rx}) detected in ${path.relative(REPO_ROOT, fp)}`
      );
    }
  }
});

// =========================================================================
// 11. 1-CLICK SELF-SERVE PLG INSTANT FREE TRIAL KEY WIDGET (ALL 15 PAGES)
// =========================================================================

test('PLG Trial Key Widget: endpoint, helpers, 429 handling, and wiring across index.html + all 15 playgrounds', async () => {
  assert.equal(
    TRIAL_KEY_ENDPOINT,
    'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/trial-key'
  );
  assert.equal(
    POLAR_ALL_ACCESS_URL,
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K'
  );
  assert.equal(PLAYGROUND_KEY_BINDINGS.length, 12);

  const curlCmd = buildQuickStartCurl('WEBIN_TRIAL_1797337958_a1b2c3d4_0123456789abcdef', 'https://example.workers.dev/v1/test');
  assert.ok(curlCmd.includes('X-Webin-Api-Key: WEBIN_TRIAL_1797337958_a1b2c3d4_0123456789abcdef'));
  assert.ok(curlCmd.includes('https://example.workers.dev/v1/test'));

  assert.equal(formatRemainingBadge(24, 25), '24 / 25 calls left · 24h · 13 Gateways (118 APIs)');
  assert.equal(formatRemainingBadge(0, 25), '0 / 25 calls left · 24h · 13 Gateways (118 APIs)');

  // Mock 200 issuance
  const minted = await requestInstantTrialKey(async (url, opts) => {
    assert.equal(url, TRIAL_KEY_ENDPOINT);
    assert.equal(opts.method, 'POST');
    return new Response(
      JSON.stringify({
        ok: true,
        apiKey: 'WEBIN_TRIAL_1797337958_deadbeef_0123456789abcdef',
        callsIncluded: 25,
        ttlHours: 24,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  });
  assert.equal(minted.apiKey, 'WEBIN_TRIAL_1797337958_deadbeef_0123456789abcdef');
  assert.equal(minted.callsIncluded, 25);

  // Mock 429 IP cap
  await assert.rejects(
    () =>
      requestInstantTrialKey(async () =>
        new Response(
          JSON.stringify({ ok: false, code: 'trial_ip_limit_reached', message: 'Max 3 keys per IP', upgradeUrl: POLAR_ALL_ACCESS_URL }),
          { status: 429, headers: { 'Content-Type': 'application/json' } }
        )
      ),
    (err) => err.status === 429 && err.code === 'trial_ip_limit_reached' && err.upgradeUrl === POLAR_ALL_ACCESS_URL
  );

  // Verify index.html + all 15 live playgrounds mount the widget & load ./live/trial-key-widget.js
  const wiredPages = [
    'index.html',
    'repo-audit.html',
    'cloud-status-radar.html',
    'georisk-radar.html',
    'web-asm-scanner.html',
    'citation-verifier.html',
    'oss-supplychain.html',
    'domain-audit.html',
    'sec-radar.html',
    'fda-catalysts.html',
    'kyb-screener.html',
    'govcon-radar.html',
    'cve-triage.html',
    'macro-liquidity.html',
    'arbitrage.html',
    'guardrail.html',
    'scanner.html',
  ];
  for (const page of wiredPages) {
    const html = fs.readFileSync(path.join(DOCS_DIR, page), 'utf8');
    assert.ok(html.includes('data-webin-trial-widget'), `${page} missing data-webin-trial-widget mount`);
    assert.ok(html.includes('./live/trial-key-widget.js'), `${page} missing ./live/trial-key-widget.js script tag`);
  }
});

test('Hub Console (hub-console.js): wires default All-Access (118 APIs · uvx webin-mcp) PyPI v1.2.0 config & 1-command IDE installer', () => {
  const hubJs = fs.readFileSync(path.join(DOCS_DIR, 'live', 'hub-console.js'), 'utf8');
  assert.ok(hubJs.includes('All-Access (118 APIs · uvx webin-mcp)'), 'hub-console.js missing All-Access uvx webin-mcp option');
  assert.ok(hubJs.includes('uvx webin-mcp --install claude'), 'hub-console.js missing 1-command --install claude hint');
  assert.ok(hubJs.includes('uvx webin-mcp --demo'), 'hub-console.js missing --demo command');
  assert.ok(hubJs.includes("'webin-studio'"), 'hub-console.js missing webin-studio server key');
  assert.ok(hubJs.includes("selector.value = 'all'"), 'hub-console.js must default selector to all-access uvx bridge');
  assert.ok(hubJs.includes("origin + '/mcp'"), 'hub-console.js must keep individual Streamable HTTP MCP URLs selectable');

  const indexHtml = fs.readFileSync(path.join(DOCS_DIR, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('io.github.webinstudio-plugins/webin-all-access-mcp'), 'index.html missing #14 Official MCP Registry link');
  assert.ok(indexHtml.includes('io.github.webinstudio-plugins/cloud-status-outage-mcp'), 'index.html missing #15 Official MCP Registry link');
  assert.ok(indexHtml.includes('https://pypi.org/project/webin-mcp/'), 'index.html missing PyPI webin-mcp link');
  assert.ok(indexHtml.includes('./repo-audit.html'), 'index.html missing prominent repo-audit.html link');
});

test('Instant GitHub Repo Security Auditor (repo-audit.html & repo-audit-app.js): parsers, A-F grade, badges, YAML, DOM integrity & SEO', async () => {
  const mod = await import('../docs/live/repo-audit-app.js');

  assert.equal(mod.REPO_PRESETS.length, 6);
  assert.deepEqual(mod.parseGitHubRepoInput('https://github.com/vercel/next.js.git')?.slug, 'vercel/next.js');
  assert.deepEqual(mod.parseGitHubRepoInput('expressjs/express')?.slug, 'expressjs/express');
  assert.equal(mod.parseGitHubRepoInput('not-a-repo'), null);

  const npmPkgs = mod.parsePackageJsonManifest(JSON.stringify({ dependencies: { express: '^4.19.2', local: 'workspace:*' } }));
  assert.equal(npmPkgs.length, 1);
  assert.equal(npmPkgs[0].version, '4.19.2');

  const pyPkgs = mod.parsePyprojectTomlManifest('[project]\ndependencies = ["httpx>=0.27.0, <1", "pydantic>=2.6.0"]');
  assert.equal(pyPkgs.length, 2);
  assert.equal(pyPkgs[0].ecosystem, 'PyPI');

  const goPkgs = mod.parseGoModManifest('require (\n  golang.org/x/net v0.21.0\n)');
  assert.equal(goPkgs.length, 1);
  assert.equal(goPkgs[0].version, '0.21.0');

  const cargoPkgs = mod.parseCargoManifest('[[package]]\nname = "serde"\nversion = "1.0.200"\n', 'Cargo.lock');
  assert.equal(cargoPkgs.length, 1);
  assert.equal(cargoPkgs[0].ecosystem, 'crates.io');

  const gradeClean = mod.computeRepoSecurityGrade({
    sbomSummary: { totalKevHits: 0, upgradeImmediatelyCount: 0, patchSoonCount: 0, monitorCount: 0, highestEpss: 0, totalUniqueVulnerabilities: 0 },
    scorecard: { score: 8.9 },
  });
  assert.equal(gradeClean.grade, 'A');
  assert.equal(gradeClean.gateStatus, 'pass');

  const gradeKev = mod.computeRepoSecurityGrade({
    sbomSummary: { totalKevHits: 1, upgradeImmediatelyCount: 1, highestEpss: 0.94, totalUniqueVulnerabilities: 3 },
  });
  assert.equal(gradeKev.grade, 'F');
  assert.equal(gradeKev.gateStatus, 'blocked');

  assert.equal(
    mod.buildRepoBadgeUrl('expressjs/express'),
    'https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev/badge/repo/expressjs/express.svg'
  );
  const md = mod.buildReadmeBadgeMarkdown({ repoSlug: 'expressjs/express', status: 'pass', grade: 'A', kev: 0, pkgs: 25 });
  assert.ok(md.includes('/badge/repo/expressjs/express.svg'));
  assert.ok(md.includes('repo-audit.html?repo=expressjs%2Fexpress'));
  assert.ok(mod.buildGateBadgeUrl({ status: 'pass', grade: 'A', kev: 0, pkgs: 25 }).includes('/badge/gate.svg?status=pass&grade=A&kev=0&pkgs=25'));

  assert.ok(mod.buildGitHubActionYaml('short').includes('uses: webinstudio-plugins/cve-kev-sbom-gate-action@v1'));
  assert.ok(mod.buildGitHubActionYaml('full').includes('WEBIN_API_KEY'));
  assert.ok(mod.buildPrivateRepoActionYaml().includes('secrets.WEBIN_API_KEY'));

  const sampleReport = {
    repoSlug: 'expressjs/express',
    branch: 'master',
    manifestPath: 'package.json',
    scannedCount: 2,
    totalDiscovered: 2,
    gradeInfo: { grade: 'A', score: 100, gateStatus: 'pass', verdictLabel: 'PASS · ZERO KNOWN CVES' },
    sbomSummary: { totalKevHits: 0, highestEpss: 0, totalUniqueVulnerabilities: 0 },
    scorecard: { score: 8.9, postureGrade: 'A', strengths: [{ name: 'Maintained', score: 10 }], criticalWeaknesses: [] },
    packages: [
      { ecosystem: 'npm', name: 'accepts', version: '1.3.8', rawSpec: '~1.3.8', specKind: 'range-floor', vulnerabilitiesCount: 0, kevCount: 0, maxEpss: 0, thesisVerdictLabel: 'NO KNOWN CVE', recommendedUpgradeVersion: null },
    ],
  };
  const mdReport = mod.formatAuditMarkdownReport(sampleReport);
  assert.ok(mdReport.includes('expressjs/express') && mdReport.includes('accepts') && mdReport.includes('/badge/repo/expressjs/express.svg'));
  const csvReport = mod.formatAuditCsvReport(sampleReport);
  assert.ok(csvReport.includes('repo,branch,manifest,grade,score') && csvReport.includes('expressjs/express') && csvReport.includes('accepts'));

  const html = fs.readFileSync(path.join(DOCS_DIR, 'repo-audit.html'), 'utf8');
  const js = fs.readFileSync(path.join(DOCS_DIR, 'live', 'repo-audit-app.js'), 'utf8');
  const ids = new Set();
  for (const m of js.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    ids.add(m[1]);
  }
  assert.ok(ids.size >= 25, `Expected >= 25 DOM IDs in repo-audit-app.js, got ${ids.size}`);
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `DOM ID "${id}" referenced by repo-audit-app.js is missing from repo-audit.html`);
  }

  assert.ok(html.includes(mod.POLAR_PRO_URL), 'repo-audit.html missing Polar $19/mo CTA');
  assert.ok(html.includes('145-65-00656'), 'repo-audit.html missing Webin Studio BRN');
  assert.ok(html.includes('support@webinstudio.co.kr'), 'repo-audit.html missing support email');
  assert.equal(/href=["'](#|)["']/i.test(html), false, 'repo-audit.html must not have dead href placeholders');
  assert.equal(/\b(TODO|FIXME|TBD|lorem ipsum)\b/i.test(html), false, 'repo-audit.html must not contain placeholders');

  const sitemap = fs.readFileSync(path.join(DOCS_DIR, 'sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('repo-audit.html'), 'sitemap.xml missing repo-audit.html');
});

test('Stream C P0 Invariants: polyglot balanced sampling, floor-range grading, partial-scan honesty, WEBIN_TRIAL-only persistence & copy hygiene', async () => {
  const auditMod = await import('../docs/live/repo-audit-app.js');
  const trialMod = await import('../docs/live/trial-key-widget.js');

  // 1. Polyglot balanced sampling (simulates open-webui: 111 npm incl. @-scoped + 118 PyPI)
  const polyglotDeps = [];
  for (let i = 0; i < 60; i += 1) {
    polyglotDeps.push({ name: `@scope/pkg-${String(i).padStart(2, '0')}`, version: '1.0.0', ecosystem: 'npm', rawSpec: '^1.0.0', specKind: 'range-floor' });
  }
  for (let i = 0; i < 51; i += 1) {
    polyglotDeps.push({ name: `express-lib-${String(i).padStart(2, '0')}`, version: '2.0.0', ecosystem: 'npm', rawSpec: '^2.0.0', specKind: 'range-floor' });
  }
  for (let i = 0; i < 118; i += 1) {
    polyglotDeps.push({ name: `py-pkg-${String(i).padStart(3, '0')}`, version: '3.0.0', ecosystem: 'PyPI', rawSpec: '==3.0.0', specKind: 'exact' });
  }
  const sampled = auditMod.sampleBalancedPackages(polyglotDeps, 25);
  assert.equal(sampled.length, 25);
  const npmCount = sampled.filter((p) => p.ecosystem === 'npm').length;
  const pypiCount = sampled.filter((p) => p.ecosystem === 'PyPI').length;
  assert.ok(npmCount >= 10 && npmCount <= 14, `Expected proportional npm count (10-14), got ${npmCount}`);
  assert.ok(pypiCount >= 11 && pypiCount <= 15, `Expected proportional PyPI count (11-15), got ${pypiCount}`);
  assert.ok(sampled.some((p) => p.ecosystem === 'npm' && !p.name.startsWith('@')), 'Expected unscoped npm packages to be included');

  // 2. Declared lower-bound floor ranges (>=, ^, ~) vs exact pins
  assert.equal(auditMod.classifyVersionSpec('>=5.3.0,<7.0.0', 'pyproject.toml'), 'range-floor');
  assert.equal(auditMod.classifyVersionSpec('^4.19.2', 'package.json'), 'range-floor');
  assert.equal(auditMod.classifyVersionSpec('==1.26.4', 'requirements.txt'), 'exact');
  assert.equal(auditMod.classifyVersionSpec('1.26.4', 'package-lock.json'), 'exact');

  // 3. LangChain-like floor-range CVE (PyYAML>=5.3.0, 0 KEV, EPSS 6.2%) must NOT drop repo to Grade C
  const floorOnlyGrade = auditMod.computeRepoSecurityGrade({
    sbomSummary: { totalKevHits: 0, highestEpss: 0.062, totalUniqueVulnerabilities: 1 },
    packages: [
      { name: 'PyYAML', version: '5.3.0', ecosystem: 'PyPI', specKind: 'range-floor', kevCount: 0, maxEpss: 0.062, vulnerabilitiesCount: 1 },
      { name: 'pydantic', version: '2.7.4', ecosystem: 'PyPI', specKind: 'range-floor', kevCount: 0, maxEpss: 0, vulnerabilitiesCount: 0 },
    ],
    totalDiscovered: 12,
    scannedCount: 12,
  });
  assert.equal(floorOnlyGrade.grade, 'A');
  assert.equal(floorOnlyGrade.gateStatus, 'pass');
  assert.equal(floorOnlyGrade.floorAdvisoryCount, 1);
  assert.equal(floorOnlyGrade.isPartialScan, false);

  // 4. Honest partial-scan grading when totalDiscovered > scannedCount
  const partialGrade = auditMod.computeRepoSecurityGrade({
    sbomSummary: { totalKevHits: 0, highestEpss: 0, totalUniqueVulnerabilities: 0 },
    packages: [{ name: 'fastapi', version: '0.115.0', ecosystem: 'PyPI', specKind: 'exact', kevCount: 0, maxEpss: 0, vulnerabilitiesCount: 0 }],
    totalDiscovered: 229,
    scannedCount: 25,
  });
  assert.equal(partialGrade.isPartialScan, true);
  assert.equal(partialGrade.gateStatus, 'partial');
  assert.ok(partialGrade.verdictLabel.includes('25/229'));

  // 5. Strict WEBIN_TRIAL_-only persistence (NEVER persists paid WEBIN_API_... keys)
  const memStore = new Map();
  const prevStorage = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: (k) => (memStore.has(k) ? memStore.get(k) : null),
    setItem: (k, v) => memStore.set(k, String(v)),
    removeItem: (k) => memStore.delete(k),
  };
  try {
    assert.equal(trialMod.isTrialApiKey('WEBIN_TRIAL_12345_abc'), true);
    assert.equal(trialMod.isTrialApiKey('WEBIN_API_paid_secret_999'), false);
    assert.equal(trialMod.saveStoredTrialKey({ apiKey: 'WEBIN_API_paid_secret_999', remaining: 9999 }), null);
    assert.equal(memStore.has(trialMod.TRIAL_STORAGE_KEY), false);

    const saved = trialMod.saveStoredTrialKey({
      apiKey: 'WEBIN_TRIAL_1799999999_deadbeef_0123456789abcdef',
      remaining: 24,
      callsIncluded: 25,
      expiresAt: new Date(Date.now() + 3600 * 1000).toISOString(),
    });
    assert.ok(saved && saved.remaining === 24);
    assert.equal(trialMod.loadStoredTrialKey()?.apiKey, 'WEBIN_TRIAL_1799999999_deadbeef_0123456789abcdef');

    trialMod.updateStoredTrialRemaining(22);
    assert.equal(trialMod.loadStoredTrialKey()?.remaining, 22);

    trialMod.updateStoredTrialRemaining(0);
    assert.equal(trialMod.loadStoredTrialKey(), null);
  } finally {
    if (prevStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = prevStorage;
  }

  // 6. Stream C HTML copy & trust hygiene across index, repo-audit & all 8 pSEO pages
  const streamCPages = [
    'index.html',
    'repo-audit.html',
    'activate.html',
    'builtwith-alternative-api.html',
    'securityheaders-api-alternative.html',
    'korea-krx-dart-api.html',
    'sec-13f-holdings-api.html',
    'llms-txt-checker-api.html',
    'mcp-devsecops-server.html',
    'cisa-kev-epss-github-action.html',
    'ofac-sanctions-screening-api.html',
    'openai-outage-failover-api.html',
    'openssf-scorecard-checker.html',
    'sec-form4-insider-api.html',
  ];
  for (const page of streamCPages) {
    const html = fs.readFileSync(path.join(DOCS_DIR, page), 'utf8');
    assert.ok(html.includes('rel="icon"'), `${page} missing inline SVG favicon`);
    assert.ok(html.includes('expense-trust-strip'), `${page} missing expense-trust-strip`);
    assert.equal(/Lemon Squeezy|SELF-SERVE PLG|Self-Serve PLG|#13 OSS|Mint Another|\$89\/mo/i.test(html), false, `${page} contains forbidden stale copy`);
    if (!['index.html', 'repo-audit.html', 'activate.html'].includes(page)) {
      const codeBlocks = [...html.matchAll(/<pre[^>]*>[\s\S]*?<\/pre>/gi)].map((m) => m[0]);
      assert.ok(codeBlocks.length >= 3, `${page} expected >= 3 copy-paste <pre> snippets`);
      for (const block of codeBlocks) {
        assert.equal(block.includes('/v1/preview/'), false, `${page} code snippet must use production /v1/* paths, not /v1/preview/`);
      }
      assert.ok(html.includes('X-Webin-Api-Key'), `${page} code snippets must show X-Webin-Api-Key header`);
      assert.ok(html.includes('/v1/trial-key'), `${page} code snippets must mention free 25-call POST /v1/trial-key`);
    }
  }
});

test('P1 Deliverables: SecurityHeaders & Korea KRX pSEO pages, Activate Key Verifier & SEO cross-links', async () => {
  const actMod = await import('../docs/live/activate-app.js');
  assert.equal(
    actMod.VERIFY_ENDPOINT,
    'https://webinstudio-cloud-status-api.thenthenthen.workers.dev/v1/status/ai-failover?preferred_llm=anthropic'
  );
  assert.equal(actMod.maskApiKey('WEBIN_API_live_secret_12345'), 'WEBIN_API_••••••••');
  assert.equal(actMod.maskApiKey('WEBIN_TRIAL_123_abc'), 'WEBIN_TRIAL_••••••••');

  const unmasked = actMod.buildActivationSnippets('WEBIN_API_demo_key_99', { masked: false });
  assert.ok(unmasked.mcp.includes('uvx webin-mcp --set-key WEBIN_API_demo_key_99'));
  assert.ok(unmasked.mcp.includes('uvx webin-mcp --install claude --suite devsecops'));
  assert.ok(unmasked.gha.includes('gh secret set WEBIN_API_KEY --body "WEBIN_API_demo_key_99"'));
  assert.ok(unmasked.curl.includes('X-Webin-Api-Key: WEBIN_API_demo_key_99'));
  assert.ok(unmasked.python.includes('"X-Webin-Api-Key": "WEBIN_API_demo_key_99"'));

  const masked = actMod.buildActivationSnippets('WEBIN_API_demo_key_99', { masked: true });
  assert.equal(masked.mcp.includes('demo_key_99'), false);
  assert.ok(masked.mcp.includes('WEBIN_API_••••••••'));

  // Mock live verification: Pro 200, Trial 200, Rejected 402, Network error
  const proOk = await actMod.verifyWebinApiKey('WEBIN_API_valid_key', async () =>
    new Response(JSON.stringify({ ok: true, recommendedLlmProvider: 'anthropic' }), { status: 200 })
  );
  assert.equal(proOk.ok, true);
  assert.equal(proOk.isTrial, false);
  assert.equal(proOk.recommendedLlmProvider, 'anthropic');

  const trialOk = await actMod.verifyWebinApiKey('WEBIN_TRIAL_valid_key', async () =>
    new Response(JSON.stringify({ ok: true, data: { recommendedLlmProvider: 'gcp' } }), {
      status: 200,
      headers: { 'X-Webin-Trial-Remaining': '24' },
    })
  );
  assert.equal(trialOk.ok, true);
  assert.equal(trialOk.isTrial, true);
  assert.equal(trialOk.remaining, 24);

  const rejected = await actMod.verifyWebinApiKey('WEBIN_API_bad_key', async () =>
    new Response(JSON.stringify({ error: 'Payment Required', code: 'polar_key_rejected' }), { status: 402 })
  );
  assert.equal(rejected.ok, false);
  assert.equal(rejected.status, 402);
  assert.equal(rejected.error, 'polar_key_rejected');

  // Strict in-memory privacy check on activate-app.js: ZERO localStorage/sessionStorage/document.cookie
  const actJs = fs.readFileSync(path.join(DOCS_DIR, 'live', 'activate-app.js'), 'utf8');
  assert.equal(/localStorage|sessionStorage|document\.cookie/.test(actJs), false, 'activate-app.js must NEVER write keys to storage or cookies');

  // DOM integrity for activate.html
  const actHtml = fs.readFileSync(path.join(DOCS_DIR, 'activate.html'), 'utf8');
  for (const m of actJs.matchAll(/getEl\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)/g)) {
    assert.ok(actHtml.includes(`id="${m[1]}"`), `activate.html missing DOM ID "${m[1]}"`);
  }

  // Cross-links across index.html, support.html, sitemap.xml, llms.txt
  const indexHtml = fs.readFileSync(path.join(DOCS_DIR, 'index.html'), 'utf8');
  const supportHtml = fs.readFileSync(path.join(DOCS_DIR, 'support.html'), 'utf8');
  const sitemapXml = fs.readFileSync(path.join(DOCS_DIR, 'sitemap.xml'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(DOCS_DIR, 'llms.txt'), 'utf8');

  for (const page of ['securityheaders-api-alternative.html', 'korea-krx-dart-api.html', 'activate.html']) {
    assert.ok(fs.existsSync(path.join(DOCS_DIR, page)), `Missing docs/${page}`);
    assert.ok(sitemapXml.includes(`/${page}`), `sitemap.xml missing /${page}`);
    assert.ok(llmsTxt.includes(`/${page}`), `llms.txt missing /${page}`);
    assert.ok(indexHtml.includes(`./${page}`), `index.html missing ./${page} cross-link`);
  }
  assert.ok(supportHtml.includes('./activate.html'), 'support.html missing ./activate.html cross-link');

  // Verify SecurityHeaders & Korea KRX pages wire pseo-runner modes & GitHub Actions tab
  const shHtml = fs.readFileSync(path.join(DOCS_DIR, 'securityheaders-api-alternative.html'), 'utf8');
  assert.ok(shHtml.includes('data-pseo-page="securityheaders"') && shHtml.includes('data-code-tab="gha"'));
  const krHtml = fs.readFileSync(path.join(DOCS_DIR, 'korea-krx-dart-api.html'), 'utf8');
  assert.ok(krHtml.includes('data-pseo-page="krx-dart"') && krHtml.includes('/v1/kr/investor-flow') && krHtml.includes('/v1/kr/financials') && krHtml.includes('/v1/kr/quote'));

  // Verify openai-outage-failover-api.html supports all 6 LLMs
  const oaiHtml = fs.readFileSync(path.join(DOCS_DIR, 'openai-outage-failover-api.html'), 'utf8');
  for (const llm of ['openai', 'anthropic', 'gcp', 'aws', 'groq', 'cohere']) {
    assert.ok(oaiHtml.includes(`value="${llm}"`), `openai-outage-failover-api.html missing LLM option "${llm}"`);
  }
});

test('P2 Deliverables: SEC 13F, llms.txt & DevSecOps MCP pSEO pages + Activate checkout_id banner', async () => {
  const actMod = await import('../docs/live/activate-app.js');
  assert.equal(actMod.hasCheckoutConfirmation(''), false);
  assert.equal(actMod.hasCheckoutConfirmation('?foo=bar'), false);
  assert.equal(actMod.hasCheckoutConfirmation('?checkout_id=%20%20'), false);
  assert.equal(actMod.hasCheckoutConfirmation('?checkout_id=demo_verified'), true);
  assert.equal(actMod.hasCheckoutConfirmation('?utm_source=polar&checkout_id=chk_12345'), true);

  const actHtml = fs.readFileSync(path.join(DOCS_DIR, 'activate.html'), 'utf8');
  assert.ok(actHtml.includes('id="act-checkout-banner"'), 'activate.html missing #act-checkout-banner');
  assert.ok(
    actHtml.includes('Payment confirmed via Polar.sh') && actHtml.includes('WEBIN_API_... license key'),
    'activate.html missing expected Polar checkout confirmation copy'
  );
  const actJs = fs.readFileSync(path.join(DOCS_DIR, 'live', 'activate-app.js'), 'utf8');
  assert.equal(/localStorage|sessionStorage|document\.cookie/.test(actJs), false, 'activate-app.js must NEVER touch browser storage or cookies');

  const indexHtml = fs.readFileSync(path.join(DOCS_DIR, 'index.html'), 'utf8');
  const sitemapXml = fs.readFileSync(path.join(DOCS_DIR, 'sitemap.xml'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(DOCS_DIR, 'llms.txt'), 'utf8');

  const p2Specs = [
    {
      file: 'sec-13f-holdings-api.html',
      pageKey: 'sec-13f',
      required: ['/v1/sec/13f-holdings', 'data-mode="13f-holdings"', 'data-mode="sec-financials"', 'berkshire', '0001067983'],
    },
    {
      file: 'llms-txt-checker-api.html',
      pageKey: 'llms-txt',
      required: ['/v1/asm/ai-crawler-policy', 'data-mode="ai-crawler-policy"', 'data-mode="site-dossier"', 'data-code-tab="gha"', 'GPTBot', 'ClaudeBot', 'PerplexityBot'],
    },
    {
      file: 'mcp-devsecops-server.html',
      pageKey: 'mcp-devsecops',
      required: ['--suite devsecops', '--suite fintech', '--suite all', '--set-key', '0600', 'data-code-tab="claude-code"', 'data-code-tab="cursor"', 'data-code-tab="windsurf"', 'data-code-tab="cline"', 'data-code-tab="codex"', 'data-mode="cve-triage"', 'data-mode="ai-failover"', 'data-mode="security-headers"'],
    },
  ];

  for (const spec of p2Specs) {
    const fp = path.join(DOCS_DIR, spec.file);
    assert.ok(fs.existsSync(fp), `Missing docs/${spec.file}`);
    const html = fs.readFileSync(fp, 'utf8');
    assert.ok(html.includes(`data-pseo-page="${spec.pageKey}"`), `${spec.file} missing data-pseo-page="${spec.pageKey}"`);
    assert.ok(html.includes(POLAR_ALL_ACCESS_URL), `${spec.file} missing Polar $19/mo CTA`);
    assert.ok(html.includes('data-webin-trial-widget'), `${spec.file} missing trial widget mount`);
    assert.ok(html.includes('145-65-00656') && html.includes('support@webinstudio.co.kr'), `${spec.file} missing Webin Studio attribution`);
    assert.equal(/href=["'](#|)["']/i.test(html), false, `${spec.file} contains dead href placeholder`);
    for (const token of spec.required) {
      assert.ok(html.includes(token), `${spec.file} missing required token "${token}"`);
    }
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, `${spec.file} missing JSON-LD`);
    const types = (JSON.parse(ldMatch[1])['@graph'] || []).map((n) => n['@type']);
    assert.ok(types.includes('SoftwareApplication') && types.includes('FAQPage'), `${spec.file} JSON-LD must include SoftwareApplication and FAQPage`);

    assert.ok(sitemapXml.includes(`/${spec.file}`), `sitemap.xml missing /${spec.file}`);
    assert.ok(llmsTxt.includes(`/${spec.file}`), `llms.txt missing /${spec.file}`);
    assert.ok(indexHtml.includes(`./${spec.file}`), `index.html missing ./${spec.file} cross-link`);
  }
});
