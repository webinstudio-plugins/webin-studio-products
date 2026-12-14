import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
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

test('v2.9.0 Portal Parity: index.html links SEC EDGAR & US FDA flagships, 4 starter bots, 4/4 Official MCP Registry & 58 paid APIs', () => {
  const indexHtml = fs.readFileSync(path.join(DOCS_DIR, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('href="./arbitrage.html"'), 'index.html must link to arbitrage.html');
  assert.ok(indexHtml.includes('href="./guardrail.html"'), 'index.html must link to guardrail.html');
  assert.ok(indexHtml.includes('Polar $19/mo Pro API Key'), 'index.html must highlight Polar $19/mo Pro API Key');
  assert.ok(indexHtml.includes('MCPize $0/$9/$29/$79'), 'index.html must highlight MCPize $0/$9/$29/$79');
  assert.ok(indexHtml.includes('HOL Verified'), 'index.html must highlight HOL Verified');
  assert.ok(indexHtml.includes('5 Vertical OpenAPI'), 'index.html must highlight 5 Vertical OpenAPI Specs');
  assert.ok(indexHtml.includes('sec-edgar-insider-trading-13f-gaap-financials'), 'index.html must highlight Flagship SEC EDGAR RapidAPI #6');
  assert.ok(indexHtml.includes('us-fda-drug-approvals-safety-clinicaltrials-api'), 'index.html must highlight Flagship US FDA RapidAPI #7');
  assert.ok(indexHtml.includes('sec-edgar-insider-13f-gaap'), 'index.html must link MCPize #2 SEC EDGAR');
  assert.ok(indexHtml.includes('us-fda-clinical-trials-biotech-mcp'), 'index.html must link MCPize #3 US FDA');
  assert.ok(indexHtml.includes('sec-13f-insider-tracker'), 'index.html must link starter bot #1');
  assert.ok(indexHtml.includes('krx-foreign-flow-screener'), 'index.html must link starter bot #2');
  assert.ok(indexHtml.includes('polymarket-kalshi-orderbook-arb'), 'index.html must link starter bot #3');
  assert.ok(indexHtml.includes('fda-biotech-catalyst-tracker'), 'index.html must link starter bot #4');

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
  assert.equal(agentCard.storefronts.rapidapi.length, 7);
  assert.equal(agentCard.storefronts.apimarket, 'https://api.market/store/webinstudio');
  assert.equal(agentCard.storefronts.mcpize.url, 'https://mcpize.com/mcp/webin-intelligence-security-suite');
  assert.equal(agentCard.storefronts.mcpizeServers.length, 3);
  assert.equal(agentCard.storefronts.polarProCheckout, ARBITRAGE_CTAS.polarProApiUrl);
  assert.ok(agentCard.playgrounds.arbitrage.endsWith('/arbitrage.html'));
  assert.ok(agentCard.playgrounds.guardrail.endsWith('/guardrail.html'));
  assert.ok(agentCard.playgrounds.scanner.endsWith('/scanner.html'));
  assert.equal(agentCard.skills.length, 7);
  assert.equal(agentCard.starterRepos.length, 4);
  assert.equal(agentCard.mcpRegistryIds.length, 4);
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
