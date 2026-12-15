// Webin Studio — 1-Click Self-Serve PLG Instant Free Trial Key Widget
// Calls POST https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/trial-key ONLY on user click
// (zero network calls on page load), displays the WEBIN_TRIAL_... key with remaining-calls badge,
// auto-applies it in memory to the active playground's X-Webin-Api-Key input (never localStorage/cookies),
// and surfaces crisp Polar $19/mo All-Access / RapidAPI / MCPize upgrade CTAs.

export const TRIAL_KEY_ENDPOINT =
  'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/trial-key';

export const POLAR_ALL_ACCESS_URL =
  'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K';

export const RAPIDAPI_HUB_URL =
  'https://rapidapi.com/organization/webinstudio-plugins';

export const MCPIZE_URL = 'https://mcpize.com/marketplace';

export const DEFAULT_QUICK_ENDPOINT =
  'https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev/v1/vuln/cve-triage?cve=CVE-2021-44228';

export const PLAYGROUND_KEY_BINDINGS = [
  { inputId: 'input-sec-api-key', applyBtnId: 'btn-apply-sec-key', label: 'SEC EDGAR /v1/sec/*' },
  { inputId: 'input-fda-api-key', applyBtnId: 'btn-apply-fda-key', label: 'US FDA /v1/fda/*' },
  { inputId: 'input-kyb-api-key', applyBtnId: 'btn-apply-kyb-key', label: 'KYB & OFAC /v1/kyb/*' },
  { inputId: 'input-govcon-api-key', applyBtnId: 'btn-apply-govcon-key', label: 'GovCon /v1/govcon/*' },
  { inputId: 'input-cve-api-key', applyBtnId: 'btn-apply-cve-key', label: 'CVE & KEV /v1/vuln/*' },
  { inputId: 'input-macro-api-key', applyBtnId: 'btn-apply-macro-key', label: 'Fed Macro /v1/macro/*' },
  { inputId: 'input-domain-api-key', applyBtnId: 'btn-apply-domain-key', label: 'Domain & BGP /v1/net/*' },
  { inputId: 'input-oss-api-key', applyBtnId: 'btn-apply-oss-key', label: 'OSS Supply Chain /v1/oss/*' },
  { inputId: 'input-sci-api-key', applyBtnId: 'btn-apply-sci-key', label: 'AI Citation & Research /v1/sci/*' },
  { inputId: 'input-asm-api-key', applyBtnId: 'btn-apply-asm-key', label: 'Web ASM & Tech Stack /v1/asm/*' },
  { inputId: 'input-geo-api-key', applyBtnId: 'btn-apply-geo-key', label: 'GeoRisk & Weather /v1/geo/*' },
  { inputId: 'input-cs-api-key', applyBtnId: 'btn-apply-cs-key', label: 'Cloud & AI Status /v1/status/*' },
];

export function buildQuickStartCurl(apiKey, endpointUrl = DEFAULT_QUICK_ENDPOINT) {
  const safeKey = String(apiKey || 'WEBIN_TRIAL_YOUR_KEY').trim();
  const safeUrl = String(endpointUrl || DEFAULT_QUICK_ENDPOINT).trim();
  return `curl -H "X-Webin-Api-Key: ${safeKey}" "${safeUrl}"`;
}

export function formatRemainingBadge(remaining, callsIncluded = 25) {
  const rem = Number.isFinite(Number(remaining)) ? Math.max(0, Number(remaining)) : callsIncluded;
  const total = Number.isFinite(Number(callsIncluded)) && Number(callsIncluded) > 0 ? Number(callsIncluded) : 25;
  return `${rem} / ${total} calls left · 24h · 13 Gateways (118 APIs)`;
}

export async function requestInstantTrialKey(fetchImpl = fetch) {
  const resp = await fetchImpl(TRIAL_KEY_ENDPOINT, {
    method: 'POST',
    headers: { Accept: 'application/json' },
  });
  let data = null;
  try {
    data = await resp.json();
  } catch {
    data = null;
  }
  if (!resp.ok || !data?.ok || !data?.apiKey) {
    const code = data?.code || `http_${resp.status}`;
    const message =
      data?.message ||
      (resp.status === 429
        ? 'Daily free trial limit (3 keys / 24h per IP) reached. Upgrade to Polar $19/mo All-Access for unlimited calls.'
        : `Trial key server returned HTTP ${resp.status}.`);
    const err = new Error(message);
    err.status = resp.status;
    err.code = code;
    err.upgradeUrl = data?.upgradeUrl || POLAR_ALL_ACCESS_URL;
    throw err;
  }
  return data;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function injectWidgetStyles() {
  if (typeof document === 'undefined' || document.getElementById('webin-trial-widget-styles')) return;
  const style = document.createElement('style');
  style.id = 'webin-trial-widget-styles';
  style.textContent = `
.wt-banner {
  margin-top: 16px;
  padding: 15px 18px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.11), rgba(15, 23, 42, 0.94) 55%, rgba(245, 158, 11, 0.08));
  border: 1px solid rgba(34, 197, 139, 0.38);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.wt-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.wt-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 240px;
  flex: 1 1 320px;
}
.wt-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #6ee7b7;
  font-family: "JetBrains Mono", ui-monospace, monospace;
}
.wt-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #22c58b;
  box-shadow: 0 0 8px rgba(34, 197, 139, 0.85);
  flex-shrink: 0;
}
.wt-title {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 700;
  color: #f8fafc;
  line-height: 1.3;
}
.wt-sub {
  margin: 0;
  font-size: 0.82rem;
  color: #94a3b8;
  line-height: 1.45;
}
.wt-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.wt-btn-mint {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 9px;
  border: 1px solid rgba(52, 211, 153, 0.65);
  background: linear-gradient(135deg, #10b981, #059669);
  color: #03150e;
  font-weight: 800;
  font-size: 0.84rem;
  cursor: pointer;
  transition: transform 0.14s ease, filter 0.14s ease;
  font-family: inherit;
}
.wt-btn-mint:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}
.wt-btn-mint:disabled {
  opacity: 0.65;
  cursor: wait;
}
.wt-btn-upgrade {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 13px;
  border-radius: 9px;
  border: 1px solid rgba(245, 158, 11, 0.55);
  background: rgba(245, 158, 11, 0.14);
  color: #fde68a;
  font-weight: 700;
  font-size: 0.81rem;
  text-decoration: none;
  white-space: nowrap;
}
.wt-btn-upgrade:hover {
  background: rgba(245, 158, 11, 0.24);
  color: #fffbeb;
}
.wt-result {
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(7, 12, 24, 0.88);
  border: 1px solid rgba(52, 211, 153, 0.35);
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.wt-result[hidden] {
  display: none !important;
}
.wt-key-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.wt-key-code {
  flex: 1 1 280px;
  padding: 7px 11px;
  border-radius: 7px;
  background: #020617;
  border: 1px solid rgba(148, 163, 184, 0.28);
  color: #6ee7b7;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 0.8rem;
  word-break: break-all;
  user-select: all;
}
.wt-btn-mini {
  padding: 6px 11px;
  border-radius: 7px;
  border: 1px solid rgba(148, 163, 184, 0.35);
  background: rgba(30, 41, 59, 0.75);
  color: #e2e8f0;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}
.wt-btn-mini:hover {
  border-color: #34d399;
  color: #ffffff;
}
.wt-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.78rem;
  color: #cbd5e1;
}
.wt-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 0.74rem;
  font-weight: 700;
  background: rgba(34, 197, 139, 0.16);
  border: 1px solid rgba(34, 197, 139, 0.45);
  color: #86efac;
}
.wt-pill-applied {
  background: rgba(56, 189, 248, 0.16);
  border-color: rgba(56, 189, 248, 0.45);
  color: #bae6fd;
}
.wt-error {
  padding: 10px 13px;
  border-radius: 9px;
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.45);
  color: #fef3c7;
  font-size: 0.82rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.wt-error[hidden] {
  display: none !important;
}
.wt-links {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.78rem;
}
.wt-links a {
  color: #fde68a;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
`;
  document.head.appendChild(style);
}

function autoApplyToPlayground(apiKey) {
  if (typeof window !== 'undefined') {
    window.__webinTrialApiKey = apiKey;
  }

  let appliedLabel = null;
  for (const binding of PLAYGROUND_KEY_BINDINGS) {
    const input = document.getElementById(binding.inputId);
    const applyBtn = document.getElementById(binding.applyBtnId);
    if (input) {
      input.value = apiKey;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const drawer = input.closest('details');
      if (drawer) drawer.open = true;
      if (applyBtn) {
        applyBtn.click();
      }
      appliedLabel = binding.label;
      break;
    }
  }

  if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('webin:trial-key-applied', {
        detail: { apiKey, appliedLabel },
      })
    );
  }

  return appliedLabel;
}

function mountTrialWidget(container) {
  if (!container || container.dataset.wtMounted === '1') return;
  container.dataset.wtMounted = '1';

  const quickEndpoint = container.dataset.quickEndpoint || DEFAULT_QUICK_ENDPOINT;
  const variant = container.dataset.variant || 'playground';
  const isOfflineScanner = variant === 'scanner';

  const subtitle = isOfflineScanner
    ? 'Scanner above stays 100% browser-local. Click to mint an optional 25-call / 24h key for Webin Studio\'s 118 live REST & MCP APIs across 13 gateways (zero credit card, never uploads scanned files).'
    : 'Zero credit card · Instant 25 full-power paid calls / 24h across all 13 gateways (118 paid APIs + MCP). Auto-fills this playground in memory to switch from trimmed preview to full live data.';

  container.innerHTML = `
    <div class="wt-banner" role="region" aria-label="Instant Free 25-Call API Key">
      <div class="wt-top">
        <div class="wt-copy">
          <span class="wt-eyebrow"><span class="wt-dot" aria-hidden="true"></span>Self-Serve PLG · Zero Credit Card · 25 Free Paid Calls / 24h</span>
          <p class="wt-title">Try All 118 Paid APIs &amp; 13 Live Gateways Instantly</p>
          <p class="wt-sub">${escapeHtml(subtitle)}</p>
        </div>
        <div class="wt-actions">
          <button type="button" class="wt-btn-mint" data-wt-mint>
            &#9889; Get Instant Free 25-Call API Key (No Signup)
          </button>
          <a class="wt-btn-upgrade" href="${POLAR_ALL_ACCESS_URL}" target="_blank" rel="noopener">
            Polar $19/mo All-Access &mdash; Unlocks 118 APIs
          </a>
        </div>
      </div>

      <div class="wt-result" data-wt-result hidden>
        <div class="wt-key-row">
          <code class="wt-key-code" data-wt-key></code>
          <button type="button" class="wt-btn-mini" data-wt-copy-key>Copy Key</button>
          <button type="button" class="wt-btn-mini" data-wt-copy-curl>Copy curl</button>
        </div>
        <div class="wt-meta-row">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="wt-pill" data-wt-remaining>25 / 25 calls left · 24h · 13 Gateways (118 APIs)</span>
            <span class="wt-pill wt-pill-applied" data-wt-applied hidden>Auto-Applied to Live Playground</span>
          </div>
          <div class="wt-links">
            <span>Need unlimited calls?</span>
            <a href="${POLAR_ALL_ACCESS_URL}" target="_blank" rel="noopener">Polar $19/mo All-Access (118 APIs)</a>
            <span>&middot;</span>
            <a href="${RAPIDAPI_HUB_URL}" target="_blank" rel="noopener">RapidAPI</a>
            <span>&middot;</span>
            <a href="${MCPIZE_URL}" target="_blank" rel="noopener">MCPize</a>
          </div>
        </div>
      </div>

      <div class="wt-error" data-wt-error hidden role="alert">
        <span data-wt-error-text></span>
        <a class="wt-btn-upgrade" href="${POLAR_ALL_ACCESS_URL}" target="_blank" rel="noopener">Upgrade to Polar $19/mo All-Access &rarr;</a>
      </div>
    </div>
  `;

  const mintBtn = container.querySelector('[data-wt-mint]');
  const resultBox = container.querySelector('[data-wt-result]');
  const keyCodeEl = container.querySelector('[data-wt-key]');
  const copyKeyBtn = container.querySelector('[data-wt-copy-key]');
  const copyCurlBtn = container.querySelector('[data-wt-copy-curl]');
  const remainingEl = container.querySelector('[data-wt-remaining]');
  const appliedEl = container.querySelector('[data-wt-applied]');
  const errorBox = container.querySelector('[data-wt-error]');
  const errorTextEl = container.querySelector('[data-wt-error-text]');

  let currentKey = '';
  let currentCallsIncluded = 25;

  window.addEventListener('webin:trial-remaining', (ev) => {
    const rem = ev?.detail?.remaining;
    if (remainingEl && rem !== undefined && rem !== null) {
      remainingEl.textContent = formatRemainingBadge(rem, currentCallsIncluded);
    }
  });

  mintBtn?.addEventListener('click', async () => {
    if (mintBtn.disabled) return;
    mintBtn.disabled = true;
    const origText = mintBtn.innerHTML;
    mintBtn.textContent = 'Minting WEBIN_TRIAL_ key...';
    if (errorBox) errorBox.hidden = true;

    try {
      const data = await requestInstantTrialKey();
      currentKey = data.apiKey;
      currentCallsIncluded = data.callsIncluded || 25;

      if (keyCodeEl) keyCodeEl.textContent = currentKey;
      if (remainingEl) {
        remainingEl.textContent = formatRemainingBadge(currentCallsIncluded, currentCallsIncluded);
      }
      if (resultBox) resultBox.hidden = false;

      const appliedLabel = autoApplyToPlayground(currentKey);
      if (appliedEl) {
        if (appliedLabel) {
          appliedEl.textContent = `Auto-Applied -> Full Paid ${appliedLabel}`;
          appliedEl.hidden = false;
        } else if (variant === 'guardrail' || variant === 'arbitrage') {
          appliedEl.textContent = 'Auto-Applied -> Full Paid Gateway Mode Active';
          appliedEl.hidden = false;
        } else {
          appliedEl.hidden = true;
        }
      }

      mintBtn.textContent = 'Trial Key Active (Mint Another)';
    } catch (err) {
      if (errorBox && errorTextEl) {
        errorTextEl.textContent = err?.message || 'Unable to mint trial key right now. Please try again.';
        errorBox.hidden = false;
      }
      mintBtn.innerHTML = origText;
    } finally {
      mintBtn.disabled = false;
    }
  });

  copyKeyBtn?.addEventListener('click', async () => {
    if (!currentKey) return;
    try {
      await navigator.clipboard.writeText(currentKey);
      copyKeyBtn.textContent = 'Copied!';
      setTimeout(() => { copyKeyBtn.textContent = 'Copy Key'; }, 1500);
    } catch {
      copyKeyBtn.textContent = 'Select Key';
    }
  });

  copyCurlBtn?.addEventListener('click', async () => {
    if (!currentKey) return;
    const cmd = buildQuickStartCurl(currentKey, quickEndpoint);
    try {
      await navigator.clipboard.writeText(cmd);
      copyCurlBtn.textContent = 'Copied curl!';
      setTimeout(() => { copyCurlBtn.textContent = 'Copy curl'; }, 1500);
    } catch {
      copyCurlBtn.textContent = 'Copy failed';
    }
  });
}

if (typeof document !== 'undefined') {
  const boot = () => {
    injectWidgetStyles();
    document.querySelectorAll('[data-webin-trial-widget]').forEach((el) => mountTrialWidget(el));
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}
