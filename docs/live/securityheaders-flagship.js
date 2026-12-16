import {
  clearStoredTrialKey, isTrialApiKey, loadStoredTrialKey, requestInstantTrialKey,
  saveStoredTrialKey, updateStoredTrialRemaining,
} from './trial-key-widget.js';

const base = 'https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev/v1';
const byId = id => document.getElementById(id);
const target = byId('target');
const presets = document.querySelectorAll('.preset-row button');
const drawer = document.querySelector('.key-drawer');
const mint = byId('mint');
const status = byId('pseo-status');
const arc = byId('arc');
const dial = document.querySelector('.dial');
const saved = loadStoredTrialKey();
let apiKey = saved?.apiKey || '';
let remaining = saved?.remaining ?? 0;
let currentRequest;
let report;
let platform = 'nginx';

function escapeHtml(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
    .replaceAll('\r', '&#13;');
}

function showText(id, value) {
  byId(id).innerHTML = escapeHtml(value);
}

function normalize(value) {
  const input = value.trim();
  if (!input || /[\s\\]/.test(input)) return null;
  const candidate = /^https:\/\//i.test(input) ? input : 'https://' + input;
  if (!/^https:\/\/[^/?#:]+(?::\d+)?(?:[/?#]|$)/i.test(candidate)) return null;
  try {
    const url = new URL(candidate);
    const labels = url.hostname.split('.');
    if (url.username || url.password || labels.length < 2 || url.hostname.length > 253 ||
        labels.some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))) return null;
    url.hash = '';
    // Keep bare origins in the same form as the public preview example.
    return url.pathname === '/' && !url.search ? url.origin : url.href;
  } catch {
    return null;
  }
}

function badge(state, label) {
  const [color, path] = state === 'pass' ? ['ok', 'M4 12l5 5L20 6']
    : state === 'warn' ? ['high', 'M12 5v9m0 4v1'] : ['critical', 'M6 6l12 12M18 6 6 18'];
  return `<span class="sev-pill sev-${color}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${escapeHtml(label)}</span>`;
}

function observed(value) {
  const code = `<code>${escapeHtml(value ?? 'Not set')}</code>`;
  return String(value).length > 65 ? `<details><summary>${code}</summary></details>` : code;
}

function canonicalCard(item) {
  return `<article>
    <div class="bar">${badge(item.status, item.status)}
      <span class="mono">${escapeHtml(item.score)}/${escapeHtml(item.maxScore)}</span>
    </div>
    <h3>${escapeHtml(item.header)}</h3>
    ${observed(item.value)}
    <p>${escapeHtml(item.message)}</p>
  </article>`;
}

function bonusCard(item) {
  const state = item.leakDetected ? 'fail' : item.status;
  const label = item.leakDetected ? 'Leak Detected' : state === 'pass' ? 'Clean' : 'Review';
  return `<article>
    <div class="bar"><h3>${escapeHtml(item.header)}</h3>${badge(state, label)}</div>
    ${observed(item.value)}
    <p>${escapeHtml(item.message)}</p>
  </article>`;
}

function generateConfig(headers) {
  const fixes = headers.filter(item => item.status !== 'pass')
    .map(({ header, recommendedValue }) => ({ key: header, value: recommendedValue }));
  const rules = fixes.length ? [{ source: '/:path*', headers: fixes }] : [];
  if (platform === 'vercel') return JSON.stringify({ headers: rules }, null, 2);
  const formatted = JSON.stringify(rules, null, 2).replaceAll('\n', '\n    ');
  return `module.exports = {
  async headers() {
    return ${formatted};
  },
};`;
}

function renderPatch() {
  const files = { nginx: 'nginx.conf', cloudflareWorkers: 'worker.js', vercel: 'vercel.json', nextjs: 'next.config.js' };
  const snippet = report.remediationSnippets[platform];
  const generated = ['vercel', 'nextjs'].includes(platform) && typeof snippet === 'string' &&
    snippet.startsWith('Authenticate for full');
  const patch = generated ? generateConfig(report.canonicalHeaders) : snippet;
  showText('filename', files[platform]);
  showText('patch', patch || 'No patch returned for this platform.');
  byId('generated').hidden = !generated;
  document.querySelector('[data-copy="patch"]').disabled = !patch;
  byId('patch').scrollTop = 0;
}

function updateSummary(data) {
  const summary = data?.summary;
  const grade = data?.grade;
  const color = { 'A+': '--mint', A: '--mint', B: '--sky', C: '--amber', D: '--red', F: '--red' }[grade];
  dial.style.setProperty('--grade', color ? `var(${color})` : 'var(--muted)');
  showText('grade', grade ?? '—');
  showText('score', data?.score ?? '—');
  showText('present', summary?.canonicalPresentCount ?? '—');
  showText('total', '/' + (summary?.canonicalTotal ?? 6));
  showText('passed', summary?.passedCount ?? '—');
  showText('warnings', summary?.warnCount ?? '—');
  showText('failed', summary?.failCount ?? '—');
  if (!data) {
    arc.style.transition = 'none';
    arc.style.strokeDashoffset = '100';
    return;
  }
  arc.getBoundingClientRect();
  arc.style.removeProperty('transition');
  arc.style.strokeDashoffset = String(100 - Math.max(0, Math.min(data.score, 100)));
}

function renderReport(data, payload) {
  report = data;
  updateSummary(data);
  showText('resolved', `${data.finalUrl} · HTTP ${data.httpStatus}`);
  showText('coverage', `${data.summary.canonicalPresentCount} of ${data.summary.canonicalTotal} present`);
  byId('canonical').innerHTML = data.canonicalHeaders.map(canonicalCard).join('');
  byId('bonus').innerHTML = data.bonusChecks.map(bonusCard).join('');
  showText('json', JSON.stringify(payload, null, 2));
  renderPatch();
  byId('report').hidden = false;
  document.querySelector('.scan-links').hidden = false;
  byId('raw').hidden = byId('raw-toggle').getAttribute('aria-expanded') !== 'true';
}

function updateKeyUI() {
  const trial = isTrialApiKey(apiKey);
  showText('pseo-key-mode', trial ? `Trial Key Active (${remaining} left)` : apiKey ? 'Pro Key Active' : 'Zero-Signup Preview');
  mint.querySelector('span').textContent = trial ? 'Copy Trial Key' : 'Mint Free 25-Call Key';
  mint.hidden = Boolean(apiKey && !trial);
}

function syncRemaining(value) {
  remaining = value;
  updateStoredTrialRemaining(value);
  // The shared widget also uses this event to release its in-memory key on Clear.
  window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: value } }));
  if (value === 0) {
    apiKey = '';
    document.querySelector('[data-wt-result]').hidden = true;
  }
  updateKeyUI();
}

function notice(message) {
  showText('scan-notice', message);
  byId('scan-notice').hidden = !message;
}

function markPreset(url) {
  for (const chip of presets) chip.setAttribute('aria-pressed', String(url === 'https://' + chip.textContent));
}

async function scan() {
  const url = normalize(target.value);
  currentRequest?.abort();
  const controller = new AbortController();
  currentRequest = controller;
  notice('');
  updateSummary(null);
  byId('report').hidden = true;
  byId('raw').hidden = true;
  document.querySelector('.scan-links').hidden = true;
  byId('run').disabled = false;
  document.querySelector('#latency span').textContent = '— ms';
  showText('resolved', 'Request details');
  markPreset(url);
  target.setAttribute('aria-invalid', String(!url));
  if (!url) {
    status.dataset.state = 'error';
    status.textContent = 'Invalid URL';
    showText('pseo-endpoint', 'No request sent');
    notice('Enter a public HTTPS URL or domain, such as stripe.com.');
    target.focus();
    return;
  }

  target.value = url;
  const endpoint = `${base}${apiKey ? '' : '/preview'}/security-headers-compat?url=${encodeURIComponent(url)}`;
  showText('pseo-endpoint', endpoint);
  byId('run').disabled = true;
  status.dataset.state = 'loading';
  status.textContent = 'Scanning…';
  const started = performance.now();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let response;
  let received;
  try {
    response = await fetch(endpoint, {
      signal: controller.signal, redirect: 'error',
      headers: apiKey ? { 'X-Webin-Api-Key': apiKey } : {},
    });
    if (currentRequest !== controller) return;
    const payload = await response.json().catch(() => null);
    received = performance.now();
    if (currentRequest !== controller) return;
    const left = response.headers.get('X-Webin-Trial-Remaining');
    const trial = isTrialApiKey(apiKey);
    if (trial && left !== null && /^\d+$/.test(left)) syncRemaining(Number(left));
    const data = payload?.data ?? payload;
    if (!response.ok || !data?.ok || !data.summary || !Array.isArray(data.canonicalHeaders) ||
        !Array.isArray(data.bonusChecks) || !data.remediationSnippets || !Number.isFinite(data.score)) {
      throw new Error(data?.message || payload?.message || 'The API did not return a complete report. Try again.');
    }
    renderReport(data, payload);
    status.dataset.state = 'success';
    status.textContent = `${response.status} OK`;
    if (trial && !apiKey) notice('Last trial call used. The next scan will use the free preview.');
  } catch (error) {
    if (currentRequest !== controller) return;
    status.dataset.state = 'error';
    status.textContent = response && !response.ok ? `HTTP ${response.status}` : 'Scan failed';
    if (controller.signal.aborted) notice('The scan timed out. Please retry.');
    else if (!response) notice('Could not reach the scanner. Check your connection and retry.');
    else if ([401, 403].includes(response.status) && apiKey) notice('Check your API key or clear it to return to the free preview.');
    else if (response.status === 429) notice('Request limit reached. Please wait before retrying or switch to Pro.');
    else notice(error.message);
  } finally {
    clearTimeout(timeout);
    if (currentRequest === controller) {
      document.querySelector('#latency span').textContent = Math.round((received ?? performance.now()) - started) + ' ms';
      byId('run').disabled = false;
    }
  }
}

function applyKey(key, count) {
  apiKey = key;
  remaining = count;
  byId('key').value = '';
  byId('mint-notice').hidden = true;
  drawer.open = false;
  updateKeyUI();
  scan();
}

function publishTrial(record) {
  const { apiKey, callsIncluded, remaining } = record;
  window.dispatchEvent(new CustomEvent('webin:trial-key-applied', {
    detail: { apiKey, callsIncluded, remaining },
  }));
}

// One listener drives both entry points, including widget events with only a key.
window.addEventListener('webin:trial-key-applied', event => {
  const detail = event.detail;
  if (!isTrialApiKey(detail?.apiKey)) return;
  const stored = loadStoredTrialKey();
  const record = stored?.apiKey === detail.apiKey ? stored : saveStoredTrialKey(detail);
  applyKey(record.apiKey, detail.remaining ?? record.remaining);
});

mint.addEventListener('click', async () => {
  if (isTrialApiKey(apiKey)) return copyText(apiKey);
  const noticeBox = byId('mint-notice');
  const widgetButton = document.querySelector('[data-wt-mint]');
  if (widgetButton.disabled) return;
  noticeBox.hidden = true;
  widgetButton.disabled = mint.disabled = true;
  mint.querySelector('span').textContent = 'Minting…';
  try {
    const record = saveStoredTrialKey(await requestInstantTrialKey());
    if (!record) throw new Error('Invalid trial key');
    publishTrial(record);
  } catch (error) {
    noticeBox.querySelector('span').textContent = error.status === 429
      ? 'Today’s free key limit has been reached. Keep using the preview or try again tomorrow.'
      : 'Could not issue a key. Try again in a moment or continue in preview.';
    noticeBox.hidden = false;
  } finally {
    widgetButton.disabled = mint.disabled = false;
    updateKeyUI();
  }
});

drawer.addEventListener('toggle', () => {
  byId('keys').hidden = !drawer.open;
  if (drawer.open) byId('key').focus();
});
byId('keys').addEventListener('submit', event => {
  event.preventDefault();
  const key = byId('key').value.trim();
  if (!/^[\x21-\x7e]+$/.test(key)) {
    notice('Enter a trial or Pro key without spaces.');
    byId('key').focus();
    return;
  }
  if (isTrialApiKey(key)) {
    const stored = loadStoredTrialKey();
    publishTrial(stored?.apiKey === key ? stored : saveStoredTrialKey({ apiKey: key }));
  } else {
    applyKey(key, 0);
  }
});
byId('clear').addEventListener('click', () => {
  clearStoredTrialKey();
  syncRemaining(0);
  applyKey('', 0);
});
byId('scan').addEventListener('submit', event => {
  event.preventDefault();
  scan();
});
target.addEventListener('input', () => markPreset(normalize(target.value)));
for (const chip of presets) {
  chip.addEventListener('click', () => {
    target.value = chip.textContent;
    scan();
  });
}

byId('raw-toggle').addEventListener('click', event => {
  byId('raw').hidden = !byId('raw').hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!byId('raw').hidden));
});

let toastTimer;
async function copyText(text) {
  const toast = document.querySelector('.pseo-toast');
  try {
    await navigator.clipboard.writeText(text);
    toast.textContent = 'Copied to clipboard';
  } catch {
    toast.textContent = 'Clipboard unavailable. Select the text and copy manually.';
  }
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', () => {
    const source = button.dataset.copy === 'example'
      ? document.querySelector('#batch pre:not([hidden])') : byId(button.dataset.copy);
    copyText(source.textContent);
  });
}

for (const list of document.querySelectorAll('[role="tablist"]')) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  for (const [index, tab] of tabs.entries()) {
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.addEventListener('click', () => {
      for (const item of tabs) {
        item.tabIndex = item === tab ? 0 : -1;
        item.setAttribute('aria-selected', String(item === tab));
        if (item.dataset.codeTab) byId(item.getAttribute('aria-controls')).hidden = item !== tab;
      }
      if (tab.dataset.fix) {
        platform = tab.dataset.fix;
        renderPatch();
      }
    });
    tab.addEventListener('keydown', event => {
      const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const button = tabs[(next + tabs.length) % tabs.length];
      button.focus();
      button.click();
    });
  }
}

const menuButton = byId('nav-menu-btn');
const nav = byId('site-nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
nav.querySelector('[href="#batch"]').addEventListener('click', () => byId('tab-batch').click());
if (location.hash === '#batch') byId('tab-batch').click();

updateKeyUI();
scan();
