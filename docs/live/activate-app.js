export const VERIFY_ENDPOINT = 'https://webinstudio-cloud-status-api.thenthenthen.workers.dev/v1/status/ai-failover?preferred_llm=anthropic';
const ASM_ENDPOINT = 'https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev/v1/asm/security-headers?domain=stripe.com';
const CVE_ENDPOINT = 'https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev/v1/vuln/cve-triage?cve=CVE-2021-44228';
const PLACEHOLDER = 'YOUR_WEBIN_API_KEY';

export function hasCheckoutConfirmation(search = '') {
  const value = new URLSearchParams(String(search ?? '')).get('checkout_id');
  return Boolean(value && value.trim());
}

export function maskApiKey(rawKey) {
  const key = String(rawKey ?? '').trim();
  if (!key) return PLACEHOLDER;
  const prefix = key.match(/^WEBIN_(?:TRIAL|API)_/)?.[0] ?? '';
  return prefix + '••••••••';
}

// Only interpolate single, shell-safe tokens into runnable commands.
function snippetKey(rawKey, masked) {
  const key = String(rawKey ?? '').trim();
  if (masked) return maskApiKey(key);
  return /^[A-Za-z0-9_][A-Za-z0-9_.=+/-]*$/.test(key) ? key : PLACEHOLDER;
}

export function buildActivationSnippets(rawKey, { masked = false } = {}) {
  const key = snippetKey(rawKey, masked);
  return {
    mcp: `# 1. Save your key locally for the unified Webin MCP bridge (PyPI webin-mcp)
uvx webin-mcp --set-key ${key}

# 2. Install into Claude Desktop, Cursor, Cline, Windsurf, or VS Code
uvx webin-mcp --install claude --suite devsecops
# Swap "claude" for: cursor | windsurf | cline | vscode
# Or install all 118 APIs across 13 gateways: uvx webin-mcp --install claude`,

    gha: `# 1. Add your Pro key as a repository secret (covers unlimited private repos)
gh secret set WEBIN_API_KEY --body "${key}"

# 2. Add this step after checkout in your GitHub Actions workflow
- uses: webinstudio-plugins/cve-kev-sbom-gate-action@v1
  with:
    fail-on-kev: 'true'
    epss-threshold: '0.5'
    webin-api-key: \${{ secrets.WEBIN_API_KEY }}`,

    curl: `# Cloud / LLM Failover
curl -sS "${VERIFY_ENDPOINT}" \\
  -H "X-Webin-Api-Key: ${key}"

# SecurityHeaders
curl -sS "${ASM_ENDPOINT}" \\
  -H "X-Webin-Api-Key: ${key}"

# CVE / KEV Triage
curl -sS "${CVE_ENDPOINT}" \\
  -H "X-Webin-Api-Key: ${key}"`,

    python: `import json
import urllib.request

request = urllib.request.Request(
    "${VERIFY_ENDPOINT}",
    headers={"Accept": "application/json", "X-Webin-Api-Key": "${key}"},
)
with urllib.request.urlopen(request, timeout=30) as response:
    payload = json.load(response)

data = payload.get("data", payload)
print("recommendedLlmProvider", data.get("recommendedLlmProvider"))
print("rankedLlmProviders", data.get("rankedLlmProviders"))
print("routingVerdict", data.get("routingVerdict"))`,
  };
}

export async function verifyWebinApiKey(apiKey, fetchImpl = fetch) {
  const key = String(apiKey ?? '').trim();
  if (!key) return { ok: false, status: 0, error: 'missing_key' };

  const start = performance.now();
  let response;
  try {
    response = await fetchImpl(VERIFY_ENDPOINT, {
      method: 'GET',
      headers: { Accept: 'application/json', 'X-Webin-Api-Key': key },
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
  } catch {
    return { ok: false, status: 0, error: 'network_error' };
  }

  const { status } = response;
  let body;
  try {
    body = await response.json();
  } catch {
    // Preserve the HTTP status even when the service returns a non-JSON error.
  }
  const latencyMs = Math.round(performance.now() - start);
  const valid = body && typeof body === 'object' && !Array.isArray(body);
  if (status !== 200 || !valid || body.ok === false) {
    const code = body?.error?.code ?? body?.code ?? body?.errorCode ?? body?.error;
    const error = typeof code === 'string' && /^[\w.-]+$/.test(code) && !code.includes(key)
      ? code : valid ? 'verification_failed' : 'invalid_json';
    return { ok: false, status, error, latencyMs };
  }

  const isTrial = key.startsWith('WEBIN_TRIAL_');
  const provider = body.data?.recommendedLlmProvider ?? body.recommendedLlmProvider;
  const remaining = isTrial ? response.headers?.get?.('X-Webin-Trial-Remaining') : null;
  return {
    ok: true, status, latencyMs, isTrial,
    recommendedLlmProvider: typeof provider === 'string' && !provider.includes(key) ? provider : null,
    remaining: /^\d+$/.test(remaining) ? Number(remaining) : null,
  };
}

// Keep syntax decoration separate from the exact text used for copying.
function renderSnippet(container, source, key) {
  const fragment = document.createDocumentFragment();
  source.split('\n').forEach((text, index, lines) => {
    const line = document.createElement('span');
    line.className = text.startsWith('#') ? 'line comment' : 'line';
    line.dataset.line = index + 1;
    const command = text.match(/^(uvx|curl|gh|import|with|print)\b/)?.[0];
    if (command) {
      const label = document.createElement('span');
      label.className = 'cmd';
      label.textContent = command;
      line.append(label);
      text = text.slice(command.length);
    }
    // Keep long keys intact and permit URL breaks only at delimiters.
    const parts = text.split(key);
    parts.forEach((part, i) => {
      if (i) {
        const token = document.createElement('span');
        token.className = 'token';
        token.textContent = key;
        line.append(token);
      }
      part.split(/(?<=[./?=&])/).forEach((piece, j) => {
        if (j) line.append(document.createElement('wbr'));
        line.append(piece);
      });
    });
    if (index < lines.length - 1) line.append('\n');
    fragment.append(line);
  });
  container.replaceChildren(fragment);
}

function initActivation() {
  const getEl = id => document.getElementById(id);
  const checkoutBanner = getEl('act-checkout-banner');
  if (checkoutBanner && hasCheckoutConfirmation(window.location.search)) {
    checkoutBanner.hidden = false;
  }
  const form = getEl('act-verify-form');
  const input = getEl('act-key-input');
  const show = getEl('act-show-btn');
  const verify = getEl('act-verify-btn');
  const clear = getEl('act-clear-btn');
  const card = getEl('act-result-card');
  const title = getEl('act-result-title');
  const detail = getEl('act-result-detail');
  const help = getEl('act-help');
  const mask = getEl('act-mask');
  const panel = getEl('act-panel');
  const code = getEl('act-code');
  const copy = getEl('act-copy-btn');
  const toast = getEl('act-toast');
  const tabs = [...document.querySelectorAll('#setup [role="tab"]')];
  let active = 'mcp';
  let revision = 0;
  let toastTimer;

  function currentSnippet() {
    return buildActivationSnippets(input.value, { masked: mask.checked })[active];
  }

  function refresh() {
    renderSnippet(code, currentSnippet(), snippetKey(input.value, mask.checked));
    toast.hidden = true;
  }

  function setVisible(visible) {
    input.type = visible ? 'text' : 'password';
    show.querySelector('span').textContent = visible ? 'Hide' : 'Show';
  }

  function resetResult() {
    revision++;
    verify.disabled = false;
    card.hidden = true;
    card.removeAttribute('data-state');
    title.textContent = '';
    detail.textContent = '';
    refresh();
  }

  function clearKey() {
    input.value = '';
    setVisible(false);
    resetResult();
  }

  input.addEventListener('input', resetResult);
  show.addEventListener('click', () => setVisible(input.type === 'password'));
  clear.addEventListener('click', () => {
    clearKey();
    input.focus();
  });
  window.addEventListener('pagehide', clearKey);
  mask.addEventListener('change', () => {
    if (mask.checked) setVisible(false);
    refresh();
  });

  function result(state, heading, ...messages) {
    card.dataset.state = state;
    title.textContent = heading;
    detail.replaceChildren(...messages.map(message => {
      const item = document.createElement('span');
      item.textContent = message;
      return item;
    }));
    help.hidden = state !== 'error';
    card.hidden = false;
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!input.value.trim()) {
      result('warning', 'Enter your key', 'Paste the API key from your Polar.sh receipt.');
      input.focus();
      return;
    }
    const request = ++revision;
    verify.disabled = true;
    result('busy', 'Verifying key…', 'Checking the live LLM failover endpoint.');
    const probe = await verifyWebinApiKey(input.value);
    if (request !== revision) return;
    verify.disabled = false;

    if (!probe.ok) {
      const status = probe.status ? `HTTP ${probe.status}` : 'Network error';
      const message = !probe.status ? 'Check your connection and retry.'
        : [401, 402, 403].includes(probe.status) ? 'The service rejected this key.'
        : 'We couldn’t confirm access. Try again in a moment.';
      result('error', `${status} · ${probe.error}`, message);
      return;
    }

    const metrics = [
      `${probe.latencyMs} ms`,
      `Recommended LLM provider · ${probe.recommendedLlmProvider || 'Unavailable'}`,
    ];
    if (probe.isTrial) {
      if (probe.remaining !== null) metrics.unshift(`${probe.remaining} calls remaining`);
      result('trial', 'TRIAL KEY VERIFIED · All 13 Gateways Active', ...metrics);
    } else {
      metrics.push('6 LLM Providers / 118 Paid Edge APIs Unlocked');
      result('pro', 'PRO KEY VERIFIED · All 13 Gateways Active', ...metrics);
    }
  });

  function selectTab(tab) {
    active = tab.dataset.tab;
    for (const item of tabs) {
      item.setAttribute('aria-selected', String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
    }
    panel.setAttribute('aria-labelledby', tab.id);
    refresh();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0, End: tabs.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    });
  });

  copy.addEventListener('click', async () => {
    const masked = mask.checked && input.value.trim() !== '';
    try {
      await navigator.clipboard.writeText(currentSnippet());
      toast.textContent = masked ? 'Masked snippet copied' : 'Snippet copied to clipboard';
      toast.removeAttribute('data-state');
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      toast.dataset.state = 'error';
      toast.textContent = 'Clipboard unavailable. Use your device’s Copy command on the selected text.';
    }
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
  });

  clearKey();
}

if (typeof document !== 'undefined') {
  initActivation();
}
