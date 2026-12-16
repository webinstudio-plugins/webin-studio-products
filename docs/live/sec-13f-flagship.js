import {
  clearStoredTrialKey, isTrialApiKey, loadStoredTrialKey, requestInstantTrialKey,
  saveStoredTrialKey, updateStoredTrialRemaining, POLAR_ALL_ACCESS_URL,
} from './trial-key-widget.js';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const api = 'https://webinstudio-sec-edgar-api.thenthenthen.workers.dev';
const lookup = $('#lookup');
const results = $('#results');
const fields = lookup.elements;
const stored = loadStoredTrialKey();
let key = stored?.apiKey || '';
let remaining = stored?.remaining;
let mode = '13f-holdings';
let pending;

function escapeHtml(value) {
  return String(value ?? '—').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function secLink(url, label) {
  if (!/^https:\/\/(www\.)?sec\.gov\//i.test(url)) return '';
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${label} ↗</a>`;
}

const number = (value, digits = 0) => Number.isFinite(value)
  ? value.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
  : '—';
const sign = n => n > 0 ? '+' : '';
const color = n => n > 0 ? 'positive' : n < 0 ? 'negative' : '';
const pct = (n, signed = false, digits = 2) =>
  Number.isFinite(n) ? (signed ? sign(n) : '') + number(n, digits) + '%' : '—';

function usd(n, compact = false, signed = false, digits = 0) {
  if (!Number.isFinite(n)) return '—';
  const value = Math.abs(n);
  const [unit, suffix] = compact && value >= 1e9 ? [1e9, 'B']
    : compact && value >= 1e6 ? [1e6, 'M'] : [1, ''];
  return (n < 0 ? '−' : signed ? sign(n) : '') + '$' + number(value / unit, suffix ? 2 : digits) + suffix;
}

function banner(title, detail, cache, link = '') {
  return `<div class="row identity">
    <h3>${escapeHtml(title)}</h3>
    <small>${escapeHtml(detail)}</small>
    ${cache ? `<span class="sev-pill sev-ok">D1 ${escapeHtml(cache)}</span>` : ''}
    ${link}
  </div>`;
}

function stats(items) {
  return '<dl class="stats">' + items.map(([label, value, style = '']) =>
    `<div><dt>${label}</dt><dd class="${style}">${value}</dd></div>`).join('') + '</dl>';
}

function table(style, title, headers, rows) {
  if (!rows.length) return '<p class="message">No matching records in this response.</p>';
  return `<table class="data ${style}" aria-label="${title}">
    <thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map((cell, i) =>
      `<td data-label="${headers[i]}">${cell}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;
}

const buckets = [
  ['newPositions', 'New Buys', 'NEW BUY', 'ok'],
  ['increasedPositions', 'Increased', 'ADDED', 'ok'],
  ['decreasedPositions', 'Trimmed', 'TRIMMED', 'high'],
  ['exitedPositions', 'Exited', 'SOLD OUT', 'critical'],
];

function diffRow(position, status, tone) {
  const p = position;
  const merged = p.subManagerEntries > 1
    ? ` <span class="sev-pill sev-info">${number(p.subManagerEntries)} sub-manager entries merged</span>` : '';
  return [
    `<span class="sev-pill sev-${tone}">${status}</span>`,
    `<strong>${escapeHtml(p.issuer)}</strong><br><small>${escapeHtml(p.titleOfClass)}
      ${p.putCall ? escapeHtml(p.putCall) : ''} · ${escapeHtml(p.cusip)}</small>${merged}`,
    `${number(p.currentShares)}<br><span class="${color(p.sharesDelta)}">${sign(p.sharesDelta)}${number(p.sharesDelta)}</span>`,
    `<span class="${color(p.pctChange)}">${pct(p.pctChange, true)}</span>`,
    `${usd(p.currentValueUsd)}<br><span class="${color(p.valueDeltaUsd)}">${usd(p.valueDeltaUsd, false, true)}</span>`,
    pct(p.weightPct, false, 4),
  ];
}

function renderDiff(data) {
  const { currentQuarter: current, priorQuarter: prior, summary } = data;
  const groups = buckets.map(([field, label, status, tone]) => {
    const rows = (data[field] ?? []).map(p => diffRow(p, status, tone));
    return { label, rows, count: summary[field + 'Count'] ?? rows.length };
  });
  const filters = ['All Changes', ...groups.map(g => `${g.label} (${number(g.count)})`)];
  const total = groups.reduce((sum, group) => sum + group.count, 0);
  results.innerHTML = banner(data.managerName, data.notablePrincipal || data.cik, data.d1CacheStatus,
    secLink(current.secInfoTableUrl || data.edgarBrowseUrl, 'SEC EDGAR filing')) +
    stats([
      ['Report dates', `${escapeHtml(current.reportDate)} <small>vs ${escapeHtml(prior.reportDate)}</small>`, 'dates'],
      ['Total portfolio', usd(current.totalPortfolioValueUsd ?? summary.totalPortfolioValueUsd, true)],
      ['QoQ change', `${usd(summary.portfolioValueDeltaUsd, true, true)} <small>(${pct(summary.portfolioValuePctChange, true)})</small>`, color(summary.portfolioValueDeltaUsd)],
      ['Unique positions', number(current.uniquePositionsCount)],
    ]) +
    `<div class="buckets" role="group" aria-label="Position changes">
      ${filters.map((label, i) => `<button aria-pressed="${i === 0}">${label}</button>`).join('')}
      <span id="row-count"></span>
    </div><div id="positions" aria-live="polite"></div>`;

  const buttons = all('.buckets button');
  function filter(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
    const rows = index ? groups[index - 1].rows : groups.flatMap(g => g.rows);
    const count = index ? groups[index - 1].count : total;
    $('#row-count').textContent = `Showing ${number(rows.length)} of ${number(count)} changes`;
    $('#positions').innerHTML = table('diff', 'Quarterly position changes',
      ['Status', 'Issuer &amp; Class', 'Current Shares / Δ Shares', 'QoQ %', 'Current Value / Δ Value', 'Weight %'], rows);
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => filter(i)));
  filter(0);
}

function renderBuys({ summary, signals, minUsd, storageBackend, tickerFilter }) {
  const rows = signals.map(s => [
    `<strong>${escapeHtml(s.ticker)}</strong><br><small>${escapeHtml(s.companyName)}</small>`,
    `${escapeHtml(s.insiderName)}<br><small>${escapeHtml(s.officerTitle)}</small>`,
    escapeHtml(s.transactionDate),
    `${number(s.shares)}<br><small>@ ${usd(s.pricePerShare, false, false, 4)}</small>`,
    `<span class="positive">${usd(s.totalValueUsd, false, false, 2)}</span>`,
    `${s.is10b51Plan === false ? '<span class="sev-pill sev-ok">Non-10b5-1</span>'
      : s.is10b51Plan ? '10b5-1 plan' : 'Plan unknown'}<br>${secLink(s.secUrl, 'SEC XML')}`,
  ]);
  results.innerHTML = banner('Form 4 open-market buys', usd(minUsd) + '+ · ' + (tickerFilter || 'All tickers'),
    storageBackend === 'cloudflare-d1' ? 'INDEX' : '') +
    stats([
      ['Signals', number(summary.signalCount)], ['Total buy value', usd(summary.totalBuyValueUsd)],
      ['Largest buy', usd(summary.largestBuyUsd)], ['Distinct insiders', number(summary.distinctInsiders)],
    ]) + table('signal', 'Insider purchases',
      ['Ticker', 'Insider / Title', 'Trade date', 'Shares @ Price', 'Total USD value', 'Plan / Filing'], rows);
}

function renderFinancials({ companyName, ticker, latest, statements }) {
  const rows = statements.map(s => [
    `${escapeHtml(s.periodEnd)}<br><small>${escapeHtml(s.form)}</small>`,
    usd(s.revenueUsd, true), usd(s.operatingIncomeUsd, true), usd(s.netIncomeUsd, true),
    usd(s.epsDiluted, false, false, 2), usd(s.operatingCashFlowUsd, true),
    usd(s.cashAndEquivalentsUsd, true), number(s.debtToEquity, 2),
  ]);
  results.innerHTML = banner(companyName, [ticker, latest.form, latest.periodEnd].join(' · ')) +
    stats([
      ['Revenue', usd(latest.revenueUsd, true)], ['Net income', usd(latest.netIncomeUsd, true)],
      ['Net margin', pct(latest.netMarginPct)], ['YoY growth', pct(latest.revenueYoYGrowthPct, true), color(latest.revenueYoYGrowthPct)],
    ]) + table('financial', 'GAAP statements',
      ['Period end', 'Revenue', 'Operating income', 'Net income', 'Diluted EPS', 'Operating cash flow', 'Cash &amp; equivalents', 'Debt / equity'], rows);
}

const modes = {
  '13f-holdings': {
    path: '13f-qoq-diff', limit: 50, render: renderDiff,
    params: () => ({ cik: fields.cik.value.trim().toLowerCase() }),
    preview: 'Preview shows the top 3 per bucket. A free key removes the preview cap and requests limit=50.',
  },
  'form4-buys': {
    path: 'form4-insider-buys-feed', limit: 25, render: renderBuys,
    params: () => {
      const ticker = fields.filter.value.trim().toUpperCase();
      return { minUsd: fields.minUsd.value, ...(ticker && { ticker }) };
    },
    preview: 'Preview shows up to 3 purchases. A free key requests up to 25.',
  },
  'sec-financials': {
    path: 'financials', render: renderFinancials,
    params: () => ({ ticker: fields.ticker.value.trim().toUpperCase() }),
    preview: 'Previewing GAAP statements. Use a free trial key for production requests.',
  },
};
const upgrade = `<a href="${POLAR_ALL_ACCESS_URL}">Go Pro · $19/mo ↗</a>`;
const exhausted = `Call limit reached. Try again later or upgrade through Polar. ${upgrade}`;

function syncAccess() {
  if (key) $('#mint-error').hidden = true;
  $('#access-label').textContent = !key ? 'Free preview'
    : isTrialApiKey(key) ? `Trial · ${number(remaining)} calls left` : 'Key applied';
  $('.pitch [data-mint] span').textContent = !key ? 'Mint Free 25-Call Key'
    : isTrialApiKey(key) ? 'Copy Trial Key' : 'Manage API Key';
  $('#preview').hidden = Boolean(key);
}

function setRemaining(value) {
  remaining = value;
  updateStoredTrialRemaining(value);
  window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: value } }));
  if (value === 0) {
    clearStoredTrialKey();
    key = '';
    $('#key').value = '';
    $('[data-wt-result]').hidden = true;
    $('[data-wt-key]').textContent = '';
  }
  syncAccess();
}

function status(label, state) {
  $('#pseo-status').textContent = label;
  $('#pseo-status').dataset.state = state;
}

async function run() {
  pending?.abort();
  const request = new AbortController();
  pending = request;
  const config = modes[mode];
  const params = new URLSearchParams(config.params());
  const activeKey = key;
  if (activeKey && config.limit) params.set('limit', config.limit);
  const url = `${api}/v1/${activeKey ? '' : 'preview/'}sec/${config.path}?${params}`;
  const headers = { Accept: 'application/json' };
  if (activeKey) headers['X-Webin-Api-Key'] = activeKey;

  $('#pseo-endpoint').textContent = url;
  $('#latency').textContent = '';
  $('#json').textContent = '';
  $('.raw').hidden = true;
  $('#preview p').textContent = config.preview;
  syncAccess();
  results.setAttribute('aria-busy', 'true');
  results.innerHTML = '<p class="loading-hint">Fetching SEC data…</p>';
  status('Loading', 'warning');
  const started = performance.now();
  const timeout = setTimeout(() => request.abort(), 25000);
  try {
    const response = await fetch(url, { headers, signal: request.signal, cache: 'no-store', redirect: 'error' });
    const payload = await response.json().catch(() => null);
    if (pending !== request) return;
    const data = payload?.data ?? payload;
    const success = response.ok && data && data.ok !== false && payload.ok !== false;
    status(`${response.status} ${success ? 'OK' : 'Error'}`, success ? 'success' : 'error');
    if (payload) {
      $('#json').innerHTML = escapeHtml(JSON.stringify(payload, null, 2));
      $('.raw').hidden = false;
    }
    if (isTrialApiKey(activeKey)) {
      const left = response.headers.get('X-Webin-Trial-Remaining');
      if (response.status === 401) setRemaining(0);
      else if (left !== null && /^\d+$/.test(left)) setRemaining(Number(left));
      else if (success) setRemaining(Math.max(0, remaining - 1));
    }
    if (!success) {
      const message = response.status === 429 ? exhausted
        : [401, 403].includes(response.status) ? 'Check your API key or clear it to use the public preview.'
        : escapeHtml(data?.message || payload?.message || 'No usable response. Check the query and run again.');
      results.innerHTML = `<p class="message" role="alert">${message}</p>`;
      $('#preview').hidden = true;
      return;
    }
    config.render(data);
    if (isTrialApiKey(activeKey) && remaining === 0) {
      $('#preview').hidden = true;
      results.insertAdjacentHTML('beforeend', `<p class="message">Last trial call used. Your next query will use preview mode. ${upgrade}</p>`);
    }
  } catch {
    if (pending !== request) return;
    const reason = request.signal.aborted ? 'Request timed out' : 'Unable to load SEC data';
    status(reason, 'error');
    results.innerHTML = `<p role="alert" class="message">${reason}. Check your connection and press Run to retry.</p>`;
    $('#preview').hidden = true;
  } finally {
    clearTimeout(timeout);
    if (pending === request) {
      $('#latency').textContent = Math.round(performance.now() - started) + ' ms';
      results.setAttribute('aria-busy', 'false');
    }
  }
}

function showDrawer(open) {
  $('#drawer').hidden = !open;
  $('#drawer-toggle').setAttribute('aria-expanded', open);
  if (open) $('#key').focus();
}

$('#drawer-toggle').addEventListener('click', () => showDrawer($('#drawer').hidden));
$('#drawer').addEventListener('submit', event => {
  event.preventDefault();
  const value = $('#key').value.trim();
  if (!value) return;
  if (isTrialApiKey(value)) {
    const saved = loadStoredTrialKey();
    const trial = saved?.apiKey === value ? saved : saveStoredTrialKey({ apiKey: value });
    window.dispatchEvent(new CustomEvent('webin:trial-key-applied', { detail: trial }));
  } else {
    key = value;
    $('#key').value = '';
    showDrawer(false);
    lookup.requestSubmit();
    syncAccess();
  }
});

$('#clear').addEventListener('click', () => {
  setRemaining(0);
  showDrawer(false);
  lookup.requestSubmit();
});

window.addEventListener('webin:trial-key-applied', ({ detail }) => {
  if (!isTrialApiKey(detail?.apiKey)) return;
  key = detail.apiKey;
  remaining = detail.remaining ?? loadStoredTrialKey()?.remaining ?? 25;
  $('#key').value = '';
  showDrawer(false);
  syncAccess();
  lookup.requestSubmit();
});

async function mint() {
  if (isTrialApiKey(key)) return copy(key, 'Trial key');
  if (key) return showDrawer(true);
  const buttons = all('[data-mint], [data-wt-mint]');
  if (buttons.some(button => button.disabled)) return;
  buttons.forEach(button => { button.disabled = true; });
  $('#mint-error').hidden = true;
  const bottom = document.activeElement?.closest('#preview');
  try {
    const trial = saveStoredTrialKey(await requestInstantTrialKey());
    if (!trial) throw new Error('No trial key returned');
    window.dispatchEvent(new CustomEvent('webin:trial-key-applied', { detail: trial }));
    toast('Trial key applied to the explorer');
  } catch (error) {
    const message = error.status === 429 ? exhausted : 'Could not mint a trial key. Please try again.';
    $('#mint-error').innerHTML = message;
    $('#mint-error').hidden = false;
    if (bottom) $('#preview p').innerHTML = message;
  } finally {
    buttons.forEach(button => { button.disabled = false; });
  }
}
all('[data-mint]').forEach(button => button.addEventListener('click', mint));

function updatePresets() {
  const value = mode === '13f-holdings' ? fields.cik.value : fields.ticker.value.toUpperCase();
  all('[data-preset]').forEach(button => button.setAttribute('aria-pressed', button.dataset.preset === value));
}

lookup.addEventListener('input', updatePresets);
lookup.addEventListener('submit', event => {
  event.preventDefault();
  updatePresets();
  run();
});
all('[data-preset]').forEach(button => button.addEventListener('click', () => {
  const input = mode === '13f-holdings' ? fields.cik : fields.ticker;
  input.value = button.dataset.preset;
  lookup.requestSubmit();
}));

function selectTab(button) {
  if (button.getAttribute('aria-selected') === 'true') return;
  for (const tab of button.parentElement.children) {
    tab.setAttribute('aria-selected', tab === button);
    tab.tabIndex = tab === button ? 0 : -1;
  }
  if (!button.dataset.mode) {
    all('.code-workbench pre').forEach(pre => { pre.hidden = pre.id !== button.getAttribute('aria-controls'); });
    return;
  }
  mode = button.dataset.mode;
  $('#workbench').setAttribute('aria-labelledby', button.id);
  all('[data-for]').forEach(group => {
    group.hidden = group.dataset.for !== mode;
    group.querySelectorAll('input, select').forEach(input => { input.disabled = group.hidden; });
  });
  const invalid = lookup.querySelector(':invalid');
  if (invalid) invalid.value = invalid.defaultValue;
  lookup.requestSubmit();
}

all('[role="tablist"]').forEach(list => {
  const tabs = [...list.children];
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = tabs[(next + tabs.length) % tabs.length];
      target.focus();
      if (!target.dataset.mode) selectTab(target);
    });
  });
});

let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  const box = $('.pseo-toast');
  box.textContent = message;
  box.hidden = false;
  toastTimer = setTimeout(() => { box.hidden = true; }, 2500);
}

async function copy(text, name) {
  try {
    await navigator.clipboard.writeText(text);
    toast(name + ' copied');
  } catch {
    toast('Clipboard access unavailable. Select and copy the text manually.');
  }
}

all('[data-copy]').forEach(button => button.addEventListener('click', () => {
  const type = button.dataset.copy;
  if (type === 'atom') copy(button.closest('.atom').querySelector('a').href, 'Feed URL');
  if (type === 'json') copy($('#json').textContent, 'JSON');
  if (type === 'code') copy($('.code-workbench pre:not([hidden])').textContent, 'Code');
}));

function savings() {
  const competitor = $('#competitor');
  const months = Number($('.switch [aria-pressed="true"]').dataset.months);
  const calls = Number($('#calls').value);
  const price = Number(competitor.value);
  $('#volume').textContent = number(calls);
  $('#saved').textContent = 'Save ' + usd((price - 19) * months) + (months === 12 ? '/yr' : '/mo');
  $('#percent').textContent = Math.round((1 - 19 / price) * 100) + '% cheaper than ' + competitor.selectedOptions[0].textContent;
  $('#unit').textContent = 'Pro costs ' + usd(19000 / calls, false, false, 2) + ' per 1,000 calls at this volume.';
}
all('[data-months]').forEach(button => button.addEventListener('click', () => {
  all('[data-months]').forEach(b => b.setAttribute('aria-pressed', b === button));
  savings();
}));
$('#calls').addEventListener('input', savings);
$('#competitor').addEventListener('change', savings);

const menu = $('#nav-menu-btn');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  $('#site-nav').classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

lookup.requestSubmit();
