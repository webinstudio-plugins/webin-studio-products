import {
  requestInstantTrialKey,
  buildQuickStartCurl,
  formatRemainingBadge,
  loadStoredTrialKey,
  saveStoredTrialKey,
  updateStoredTrialRemaining,
  clearStoredTrialKey,
  isTrialApiKey,
} from './trial-key-widget.js';

const CUSTOM_API_ORIGIN = 'https://api.webinstudio.co.kr';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const motion = () => reduced.matches ? undefined : window.gsap;

function transition(element) {
  motion()?.from(element, { y: 4, opacity: .68, duration: .22, overwrite: 'auto', immediateRender: false, clearProps: 'transform,opacity' });
}

function press(buttons, selected) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button === selected));
}

// REST shares one origin. Streamable HTTP stays on the individual gateway.
function restRoutes(sample) {
  return {
    sample,
    paidUrl: CUSTOM_API_ORIGIN + sample,
    previewUrl: CUSTOM_API_ORIGIN + sample.replace('/v1/', '/v1/preview/'),
  };
}

// The static reference is also the directory's search index and config source.
const gateways = new Map();
const selector = $('#gateway');
selector.add(new Option('All-Access (118 APIs · uvx webin-mcp)', 'all'));
for (const row of $$('[data-gateway]')) {
  const { gateway: id, sample, category } = row.dataset;
  const link = row.querySelector('h3 a');
  const reference = $('#routes-' + id);
  const mcpAnchor = reference?.querySelector('a[href$="/mcp"]');
  const origin = mcpAnchor ? mcpAnchor.origin : CUSTOM_API_ORIGIN;
  const routes = Array.from(reference.querySelectorAll('.routes a'));
  const routeMatch = document.createElement('a');
  routeMatch.className = 'route-match';
  routeMatch.hidden = true;
  row.firstElementChild.append(routeMatch);
  const tags = category.split(' ').map(tag => $('[data-filter="' + tag + '"]').textContent);
  const index = [id, sample, row.textContent, reference.textContent, ...tags,
    ...Array.from(row.querySelectorAll('a'), a => a.getAttribute('href')),
    id === 'x402' ? $('#verticals').textContent + ' ' + $$('#verticals a').map(a => a.href).join(' ') : ''
  ].join(' ').toLowerCase();
  gateways.set(id, {
    id, row, category, index, routes, routeMatch,
    playground: row.querySelector('.demo').href,
    ...restRoutes(sample),
    mcp: origin + '/mcp',
  });
  selector.add(new Option(link.textContent.trim() + (id === 'x402' ? ' · 46 APIs' : ''), id));
}

const samples = {
  headers: JSON.parse($('#json').textContent),
  sec: {
    ok: true, storageBackend: 'cloudflare-d1', minUsd: 100000,
    filterCriteria: 'SEC Form 4 Open-Market Purchases (Code P) ONLY',
    summary: { signalCount: 10, totalBuyValueUsd: 7722596.65 },
  },
  kyb: { name: 'Apple Inc', country: 'US', verdict: 'PASS', lei: 'HWUPKR0MPOU8FGXBT394', sanctions: { matches: 0, source: 'OFAC' }, domain: 'apple.com' },
  vuln: {
    ok: true, epssDate: '2026-12-17',
    summary: {
      totalPackages: 2, totalUniqueVulnerabilities: 15, totalKevHits: 0,
      highestEpss: 0.2061, highestCvss: 8.1, overallRiskVerdict: 'HIGH_PRIORITY_PATCH',
    },
  },
  asm: { domain: 'stripe.com', https: true, postureScore: 89, headers: { hsts: true, csp: true }, aiCrawlerPolicy: 'MIXED' },
  sci: { doi: '10.1038/nature14539', title: 'Deep learning', journal: 'Nature', year: 2015, verified: true, retracted: false, source: 'Crossref' },
  geo: { city: 'Busan', radius_km: 500, disruptionScore: 21, disruptionTier: 'LOW', weather: { waveHeightM: 0.8, windKmh: 14 }, alerts: 0 },
  status: {
    ok: true, routingVerdict: 'ALL_PRIMARY_HEALTHY', preferredLlm: 'anthropic',
    recommendedLlmProvider: 'anthropic', fallbackLlmProvider: 'openai',
    rankedLlmProviders: ['anthropic', 'openai', 'gcp', 'aws', 'groq', 'cohere'],
  },
  macro: { currency: 'USD', unit: 'billions', soma: 6320, tga: 659, onRrp: 102, netLiquidity: 5559, change5d: 12.4 },
  fda: { phase: 'PHASE3', monthsAhead: 6, trialCount: 42, nextReadout: { condition: 'Obesity', daysUntil: 12, enrollment: 640 } },
};

// Never interpret response content or key material as markup.
function highlight(target, text, numbered = false) {
  const fragment = document.createDocumentFragment();
  const tokens = /"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null/g;
  for (const [i, line] of text.split('\n').entries()) {
    const node = document.createElement('span');
    if (numbered) node.className = 'line';
    else if (i) fragment.append('\n');
    let offset = 0;
    for (const match of line.matchAll(tokens)) {
      const value = match[0];
      const token = document.createElement('span');
      token.className = value.startsWith('"') ? (line[match.index + value.length] === ':' ? 'prop' : 'string')
        : /[-0-9]/.test(value[0]) ? 'number' : 'literal';
      token.textContent = value;
      node.append(line.slice(offset, match.index), token);
      offset = match.index + value.length;
    }
    node.append(line.slice(offset));
    fragment.append(node);
  }
  target.replaceChildren(fragment);
  target.scrollTop = target.scrollLeft = 0;
}

let jsonText = '';
function showJSON(value, sample = false) {
  jsonText = JSON.stringify(value, null, 2);
  $('#globe').hidden = !sample || active.id !== 'headers';
  // Limit syntax-highlight DOM work for large filings. Copy always uses the full JSON.
  if (jsonText.length > 250000) {
    $('#json').textContent = jsonText;
    $('#json').scrollTop = $('#json').scrollLeft = 0;
  } else highlight($('#json'), jsonText, true);
}

let client = 'Claude Desktop';
let configCopyText = '';
function renderConfig() {
  const mintedKey = window.__webinTrialApiKey || '';
  const key = mintedKey || 'WEBIN_TRIAL_YOUR_KEY';
  const headers = { 'X-Webin-Api-Key': key };
  const isAllAccess = selector.value === 'all';
  const config = $('#config');

  if (isAllAccess) {
    const installTargets = {
      'Claude Desktop': 'claude',
      Cursor: 'cursor',
      Windsurf: 'windsurf',
      'VS Code': 'vscode',
    };
    const allDestinations = {
      'Claude Desktop': 'claude_desktop_config.json · 1-cmd: uvx webin-mcp --install claude',
      Cursor: '~/.cursor/mcp.json · 1-cmd: uvx webin-mcp --install cursor',
      Windsurf: '~/.codeium/windsurf/mcp_config.json · 1-cmd: uvx webin-mcp --install windsurf',
      'VS Code': '.vscode/mcp.json · 1-cmd: uvx webin-mcp --install vscode',
      'Claude Code': 'Terminal · PyPI webin-mcp (13 gateways · 118 APIs)',
      cURL: 'Terminal · 3s Live Edge Demo & REST Quickstart',
      Python: 'Python 3 · PyPI webin-mcp & requests',
    };
    const keyNotice = mintedKey && client !== 'VS Code' ? ' · Includes your key. Keep private.' : '';
    $('#destination').textContent = allDestinations[client] + keyNotice;

    if (client === 'Claude Code') {
      const envFlag = mintedKey ? ` -e WEBIN_API_KEY=${mintedKey}` : '';
      configCopyText = [
        '# 1-command All-Access MCP bridge (13 gateways · 118 APIs · auto 25-call free trial)',
        `claude mcp add${envFlag} webin-studio -- uvx webin-mcp`,
        '',
        '# Or auto-install into Claude Desktop / Cursor / Windsurf / VS Code & run 3s live demo:',
        'uvx webin-mcp --install claude',
        'uvx webin-mcp --demo',
      ].join('\n');
      config.textContent = configCopyText;
    } else if (client === 'cURL') {
      const sampleUrl = active.paidUrl;
      configCopyText = [
        '# Instant multi-gateway live demo (Cloud Status, SEC EDGAR, Web ASM, GeoRisk) via PyPI webin-mcp:',
        'uvx webin-mcp --demo',
        '',
        '# Or call the selected REST endpoint directly:',
        buildQuickStartCurl(key, sampleUrl),
      ].join('\n');
      config.textContent = configCopyText;
    } else if (client === 'Python') {
      const sampleUrl = active.paidUrl;
      configCopyText = [
        '# PyPI 1-command IDE install: uvx webin-mcp --install claude | 3s demo: uvx webin-mcp --demo',
        'import requests',
        '',
        'headers = ' + JSON.stringify(headers),
        `response = requests.get("${sampleUrl}", headers=headers, timeout=30)`,
        'response.raise_for_status()',
        'print(response.json())',
      ].join('\n');
      config.textContent = configCopyText;
    } else {
      const target = installTargets[client] || 'claude';
      const entry = client === 'VS Code'
        ? { type: 'stdio', command: 'uvx', args: ['webin-mcp'] }
        : { command: 'uvx', args: ['webin-mcp'] };
      if (mintedKey && client !== 'VS Code') entry.env = { WEBIN_API_KEY: mintedKey };
      const rootKey = client === 'VS Code' ? 'servers' : 'mcpServers';
      const jsonBlock = JSON.stringify({ [rootKey]: { 'webin-studio': entry } }, null, 2);
      configCopyText = jsonBlock;
      highlight(config, `// 1-command auto-install: uvx webin-mcp --install ${target}\n${jsonBlock}`);
    }
    config.scrollTop = 0;
    return;
  }

  const selected = [gateways.get(selector.value)];
  const commands = [];
  const servers = {};
  const destinations = {
    'Claude Desktop': 'claude_desktop_config.json · requires Node.js',
    Cursor: '.cursor/mcp.json', Windsurf: '~/.codeium/windsurf/mcp_config.json',
    'VS Code': '.vscode/mcp.json', 'Claude Code': 'Terminal', cURL: 'Terminal', Python: 'Python 3 · requests',
  };
  for (const { id, paidUrl, mcp: url } of selected) {
    const name = 'webin-' + id;
    switch (client) {
      case 'cURL':
        commands.push(buildQuickStartCurl(key, paidUrl));
        break;
      case 'Python':
        commands.push(`response = requests.get("${paidUrl}", headers=headers, timeout=30)
response.raise_for_status()
print(response.json())`);
        break;
      case 'Claude Code':
        commands.push(`claude mcp add --transport http --header "X-Webin-Api-Key: ${key}" ${name} ${url}`);
        break;
      case 'Claude Desktop':
        servers[name] = { command: 'npx', args: ['-y', 'mcp-remote', url, '--header', 'X-Webin-Api-Key:' + key] };
        break;
      case 'VS Code': servers[name] = { type: 'http', url, headers }; break;
      case 'Windsurf': servers[name] = { serverUrl: url, headers }; break;
      default: servers[name] = { url, headers };
    }
  }
  if (client === 'Python') commands.unshift('import requests\n\nheaders = ' + JSON.stringify(headers));
  $('#destination').textContent = destinations[client] + (mintedKey ? ' · Includes your key. Keep private.' : '');
  if (commands.length) {
    configCopyText = commands.join('\n\n');
    config.textContent = configCopyText;
  } else {
    configCopyText = JSON.stringify({ [client === 'VS Code' ? 'servers' : 'mcpServers']: servers }, null, 2);
    highlight(config, configCopyText);
  }
  config.scrollTop = 0;
}

const tabs = $$('.tabs button');
for (const tab of tabs) tab.onclick = () => {
  client = tab.textContent;
  press(tabs, tab);
  renderConfig();
  transition($('#config'));
};

const presets = $$('[data-preset]');
// The compatibility route has no separate MCP gateway or directory row.
const consoleRoutes = new Map(gateways);
consoleRoutes.set('headers', {
  id: 'headers', playground: './securityheaders-api-alternative.html',
  ...restRoutes('/v1/security-headers-compat?url=https://stripe.com'),
});
consoleRoutes.set('sec', { ...gateways.get('sec'), playground: './sec-form4-insider-api.html' });
consoleRoutes.set('status', { ...gateways.get('status'), playground: './openai-outage-failover-api.html' });

let active;
function selectPreset(button) {
  press(presets, button);
  active = consoleRoutes.get(button.dataset.preset);
  $('#playground').href = active.playground;
  $('#route').textContent = active.sample;
  $('#route').title = active.paidUrl;
  $('#metrics').className = '';
  $('#metrics').textContent = 'Snapshot';
  $('.notice').hidden = true;
  showJSON(samples[active.id], true);
  renderConfig();
  transition($('.output'));
}
presets.forEach(button => button.onclick = () => selectPreset(button));
// Keep client configuration independent of the console. All-Access REST follows the active tab.
selector.onchange = () => {
  renderConfig();
  transition($('#config'));
};
selector.value = 'all';
selectPreset(presets[0]);

function wireCopy(button, getText) {
  const label = button.querySelector('span') || button;
  const original = label.textContent;
  let timer;
  button.addEventListener('click', async event => {
    event.stopImmediatePropagation();
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(getText());
      label.textContent = 'Copied!';
    } catch {
      label.textContent = 'Copy unavailable';
    }
    timer = setTimeout(() => { label.textContent = original; }, 1600);
  }, true);
}

for (const button of $$('[data-copy]')) {
  const id = button.dataset.copy;
  wireCopy(button, () => {
    if (id === 'base') return CUSTOM_API_ORIGIN;
    if (id === 'curl') return buildQuickStartCurl(window.__webinTrialApiKey, active.paidUrl);
    if (id === 'json') return jsonText;
    if (id === 'config') return configCopyText;
    return $('#' + id).textContent;
  });
}

// The shared widget owns its own key closure. Use the shared in-memory value
// for both of its copy actions, including when the console minted first.
const widget = $('[data-webin-trial-widget]');
const widgetMint = $('[data-wt-mint]');
wireCopy($('[data-wt-copy-key]'), () => window.__webinTrialApiKey);
wireCopy($('[data-wt-copy-curl]'), () => buildQuickStartCurl(window.__webinTrialApiKey, widget.dataset.quickEndpoint));

let allowance = 25;
function updateQuota(remaining) {
  $('#quota').textContent = remaining + ' / ' + allowance + ' calls left · 24h';
  if ($('[data-wt-remaining]')) $('[data-wt-remaining]').textContent = formatRemainingBadge(remaining, allowance);
  updateStoredTrialRemaining(remaining);
  if (remaining === 0) {
    clearStoredTrialKey();
    $('.key-row').hidden = true;
    $('[data-wt-result]').hidden = true;
    renderConfig();
  }
}
function applyKey({ apiKey, callsIncluded = 25, remaining = callsIncluded, expiresAt = null }) {
  if (!apiKey) return;
  window.__webinTrialApiKey = apiKey;
  if (isTrialApiKey(apiKey)) {
    saveStoredTrialKey({ apiKey, callsIncluded, remaining, expiresAt });
  }
  allowance = callsIncluded;
  $('#key').textContent = apiKey;
  if ($('[data-wt-key]')) $('[data-wt-key]').textContent = apiKey;
  $('.key-row').hidden = false;
  if ($('[data-wt-result]')) $('[data-wt-result]').hidden = false;
  $('.notice').hidden = true;
  if ($('[data-wt-error]')) $('[data-wt-error]').hidden = true;
  if (widgetMint) widgetMint.textContent = 'Copy Active Trial Key';
  updateQuota(remaining);
  renderConfig();
}
window.addEventListener('webin:trial-key-applied', event => applyKey(event.detail));
window.addEventListener('webin:trial-remaining', event => updateQuota(event.detail.remaining));
const hydratedTrial = loadStoredTrialKey();
if (hydratedTrial?.apiKey) applyKey(hydratedTrial);
else if (window.__webinTrialApiKey) applyKey({ apiKey: window.__webinTrialApiKey });

const run = $('#run');
const mintButtons = $$('[data-mint]');
function busy(state) {
  for (const button of [run, ...mintButtons, ...presets, selector]) button.disabled = state;
  $('#console').setAttribute('aria-busy', String(state));
}
// Reuse the hub's custom-origin mint flow. The widget still handles active-key copies.
widgetMint.addEventListener('click', event => {
  if (window.__webinTrialApiKey) return;
  event.stopImmediatePropagation();
  execute(false, true);
}, true);

function notice(message) {
  $('.notice span').textContent = message;
  $('.notice').hidden = false;
}
function progress(message) {
  $('#run span').textContent = message;
}
async function mint() {
  const existing = loadStoredTrialKey();
  if (existing?.apiKey) {
    applyKey(existing);
    return;
  }
  progress('Minting…');
  const data = await requestInstantTrialKey((_, options) =>
    fetch(CUSTOM_API_ORIGIN + '/v1/trial-key', { ...options, signal: AbortSignal.timeout(20000) }));
  const total = data.callsIncluded || 25;
  const rem = data.remaining ?? total;
  saveStoredTrialKey({ apiKey: data.apiKey, expiresAt: data.expiresAt || null, remaining: rem, callsIncluded: total });
  window.__webinTrialApiKey = data.apiKey;
  window.dispatchEvent(new CustomEvent('webin:trial-key-applied', { detail: {
    apiKey: data.apiKey, callsIncluded: total, remaining: rem, expiresAt: data.expiresAt || null, appliedLabel: 'Live Edge Console'
  } }));
}
async function requestEdge(gateway, preview) {
  progress(preview ? 'Preview…' : 'Running…');
  const start = performance.now();
  const url = preview ? gateway.previewUrl : gateway.paidUrl;
  const response = await fetch(url, {
    method: 'GET', signal: AbortSignal.timeout(30000), cache: 'no-store',
    headers: preview ? {} : { 'X-Webin-Api-Key': window.__webinTrialApiKey },
  });
  const left = response.headers.get('X-Webin-Trial-Remaining');
  if (!preview && left !== null && /^\d+$/.test(left)) {
    window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: Number(left) } }));
  }
  if (!preview && [402, 429].includes(response.status)) {
    if (isTrialApiKey(window.__webinTrialApiKey)) window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: 0 } }));
    notice('Paid access limited (HTTP ' + response.status + '). Requesting a free preview.');
    return requestEdge(gateway, true);
  }
  const body = await response.text();
  const elapsed = Math.round(performance.now() - start);
  let data;
  try { data = JSON.parse(body); }
  catch { data = { message: body || 'Empty response' }; }

  const metrics = $('#metrics');
  metrics.className = 'live';
  metrics.replaceChildren();
  const status = response.statusText || (response.status === 200 ? 'OK' : '');
  for (const label of [`HTTP ${response.status} ${status}`, elapsed + ' ms', preview ? 'LIVE PREVIEW' : 'LIVE PAID EDGE']) {
    const badge = document.createElement('span');
    badge.textContent = label;
    if (!metrics.childElementCount) badge.className = response.ok ? 'ok' : 'error';
    metrics.append(badge);
  }
  $('#route').textContent = url.slice(CUSTOM_API_ORIGIN.length);
  $('#route').title = url;
  if (preview && response.ok) notice('Showing a free preview. Full access requires an active key.');
  if (!response.ok) notice('Request failed. Check your access or retry shortly.');
  showJSON(data);
  transition($('.output'));
}

async function execute(live, fromWidget = false) {
  if (run.disabled || widgetMint.disabled) return;
  if (fromWidget) {
    $('[data-wt-error]').hidden = true;
    widgetMint.textContent = 'Getting trial key…';
  }
  busy(true);
  widgetMint.disabled = true;
  $('.notice').hidden = true;
  let preview = false;
  try {
    if (!window.__webinTrialApiKey) {
      try { await mint(); }
      catch (error) {
        if (!live) throw error;
        preview = true;
        notice('Trial unavailable. Requesting a free preview.');
      }
    }
    if (live || preview) await requestEdge(active, preview);
  } catch (error) {
    const message = error.status ? 'Trial request failed (HTTP ' + error.status + '). Please retry.'
      : 'Could not reach the edge. Check your connection and retry. The previous result is unchanged.';
    if (fromWidget) {
      $('[data-wt-error-text]').textContent = message;
      $('[data-wt-error]').hidden = false;
    } else notice(message);
  } finally {
    progress('Run Live Now');
    if (fromWidget && !window.__webinTrialApiKey) widgetMint.textContent = 'Get free API key';
    widgetMint.disabled = false;
    busy(false);
  }
}
run.onclick = () => execute(true);
for (const button of mintButtons) button.onclick = () => {
  $('#console').scrollIntoView({ block: 'center', behavior: reduced.matches ? 'instant' : 'smooth' });
  execute(false);
};

const search = $('#search');
const filters = $$('[data-filter]');
let category = 'all';

function filterDirectory() {
  const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const mode = category === 'playgrounds' ? '.demo' : category === 'starter-bots' ? '.kit' : '';
  let count = 0;
  for (const gateway of gateways.values()) {
    const { row, index, routes, routeMatch } = gateway;
    const eligible = mode || category === 'all' || gateway.category.split(' ').includes(category);
    row.hidden = !eligible || !words.every(word => index.includes(word));
    if (row.hidden) continue;
    const matched = !mode && words.length && routes.find(route => words.every(word => route.textContent.includes(word)));
    routeMatch.hidden = !matched;
    if (matched) {
      routeMatch.href = matched.href;
      routeMatch.textContent = matched.textContent + ' ↗';
    }
    const items = mode ? Array.from(row.querySelectorAll(mode)) : [];
    const direct = items.filter(link => words.every(word =>
      (link.textContent + ' ' + link.getAttribute('href')).toLowerCase().includes(word)));
    const shown = direct.length ? direct : items;
    for (const link of row.querySelectorAll('.links a')) link.hidden = !!mode && !shown.includes(link);
    count += mode ? shown.length : 1;
  }
  const unit = mode === '.demo' ? 'playground' : mode ? 'starter kit' : 'gateway';
  $('#count').textContent = count + ' ' + unit + (count === 1 ? '' : 's');
  $('#empty').hidden = count !== 0;
  $('#reset').hidden = !search.value && category === 'all';
}
function chooseFilter(id, reset = false) {
  category = id;
  if (reset) search.value = '';
  press(filters, filters.find(button => button.dataset.filter === category));
  filterDirectory();
}
search.oninput = filterDirectory;
filters.forEach(button => button.onclick = () => chooseFilter(button.dataset.filter));
$('#reset').onclick = () => { chooseFilter('all', true); search.focus(); };

// Keep original product deep links, screenshots and checkout actions in HTML.
const products = $$('[data-suite]');
const categories = $$('[data-product]');
const choices = products.map(product => {
  const button = document.createElement('button');
  button.append(product.querySelector('img').cloneNode(), product.querySelector('h3').textContent);
  $('.product-picker').append(button);
  button.onclick = () => selectProduct(product);
  const shots = product.querySelector('.shots');
  const images = Array.from(shots.querySelectorAll('a'));
  if (images.length > 1) {
    const thumbs = images.map((link, i) => {
      const thumb = document.createElement('button');
      link.hidden = i !== 0;
      thumb.setAttribute('aria-pressed', String(!i));
      thumb.append(link.querySelector('img').cloneNode());
      thumb.onclick = () => {
        images.forEach(image => { image.hidden = image !== link; });
        press(thumbs, thumb);
        transition(link);
      };
      shots.append(thumb);
      return thumb;
    });
  }
  return button;
});
function selectProduct(product) {
  products.forEach(item => { item.hidden = item !== product; });
  press(choices, choices[products.indexOf(product)]);
  transition($('.products'));
}
function selectSuite(button, product) {
  press(categories, button);
  const group = button.dataset.product;
  choices.forEach((choice, i) => { choice.hidden = group !== 'all' && group !== products[i].dataset.suite; });
  selectProduct(product || products[choices.findIndex(choice => !choice.hidden)]);
}
categories.forEach(button => button.onclick = () => selectSuite(button));
selectSuite(categories[0]);

function menu(open) {
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#navigation').classList.toggle('open', open);
}
$('#menu').onclick = () => menu(!$('#navigation').classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#navigation').classList.contains('open')) {
    menu(false);
    $('#menu').focus();
  }
});
function navigate() {
  const id = location.hash.slice(1);
  let target = document.getElementById(id);
  if (['directory', 'rapidapi', 'playgrounds', 'starter-bots'].includes(id)) {
    chooseFilter(['playgrounds', 'starter-bots'].includes(id) ? id : 'all', true);
    target = $('#directory');
  } else if (products.includes(target)) {
    selectSuite(categories[0], target);
    target = $('#catalog');
  } else if (target?.matches('details')) target.open = true;
  const parentDetails = target?.closest?.('details');
  if (parentDetails) parentDetails.open = true;
  if (target) target.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
}
document.addEventListener('click', event => {
  if (!event.target.closest('#menu')) menu(false);
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) {
    event.preventDefault();
    navigate();
  }
});
window.addEventListener('hashchange', navigate);
if (location.hash) navigate();

// Subtle topographic lines sit behind the hero, independent of network state.
function drawMesh() {
  const canvas = $('#mesh');
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(2, window.devicePixelRatio);
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const color = ctx.createLinearGradient(0, 0, w, 0);
  color.addColorStop(0, '#1fc69f');
  color.addColorStop(.2, '#12ac9e');
  color.addColorStop(.65, '#219ffa');
  color.addColorStop(1, '#36bffa');
  ctx.strokeStyle = color;
  ctx.lineWidth = .75;
  for (let i = 0; i < 39; i++) {
    const t = i / 38;
    ctx.beginPath();
    ctx.moveTo(-5, h * (.55 + t * .4));
    ctx.bezierCurveTo(w * .18, h * (1.32 - t * .28), w * .39, h * (.4 + t * .83), w * .59, h * (.77 - t * .23));
    ctx.bezierCurveTo(w * .78, h * (.99 - t * .5), w * .87, h * (.24 + t * .8), w + 5, h * (.08 + t * .73));
    ctx.globalAlpha = .07 + .18 * (1 - t);
    ctx.stroke();
  }
}

// Orthographic dot grid with a few illustrative network arcs for sample mode.
function drawGlobe() {
  const ctx = $('#globe').getContext('2d');
  ctx.scale(2, 2);
  ctx.translate(177, 151);
  ctx.rotate(-.25);
  const r = 108;
  const glow = ctx.createRadialGradient(-32, -40, 15, 0, 0, 142);
  glow.addColorStop(0, '#092236');
  glow.addColorStop(.7, '#0a3446');
  glow.addColorStop(.755, '#11566b');
  glow.addColorStop(.77, '#0898b328');
  glow.addColorStop(1, '#0898b300');
  ctx.fillStyle = glow;
  ctx.fillRect(-150, -150, 300, 300);
  const rad = Math.PI / 180;
  const project = (lon, lat) => [r * Math.sin(lon * rad) * Math.cos(lat * rad), -r * Math.sin(lat * rad)];
  // Test land in longitude/latitude space, before the display transform.
  const map = document.createElement('canvas').getContext('2d');
  const land = new Path2D([
    'M-82 15L-81 25 -73 35 -65 36 -56 37 -51 32 -42 32 -40 27 -31 31 -22 12 -14 11 -20 2 -26 -4 -24 -15 -30 -18 -33 -27 -45 -35 -50 -31 -54 -18 -52 -9 -57 0 -56 5 -65 4 -74 6Z',
    'M-75 36L-74 43 -65 43 -69 48 -59 54 -55 58 -60 61 -45 70 -36 71 -32 66 -24 69 -15 67 0 73 17 72 36 77 50 73 56 70 79 73 90 69 90 52 76 53 68 43 63 40 60 34 56 39 53 32 57 25 49 22 43 21 44 12 40 8 35 14 37 3 33 7 30 17 23 21 15 15 12 8 6 19 1 25 -8 25 -17 30 -22 29 -17 25 -9 24 -14 17 -22 12 -31 29 -30 36 -39 37 -41 42 -43 38 -47 43 -51 40 -49 37 -56 44 -62 43 -65 39Z',
    'M-73 51L-71 57 -67 58 -64 51Z M-80 52L-76 55 -75 51Z M-21 -25L-19 -15 -15 -13 -17 -24Z',
    'M64 31L72 36 77 44 75 34Z M54 20L59 16 58 7 55 12Z M45 2L53 7 52 -3 46 -5Z M32 4L42 -6 50 -7 43 -9Z',
    'M49 -22L58 -17 65 -12 71 -16 77 -11 83 -21 87 -29 81 -38 71 -35 66 -31 54 -35Z',
  ].join(' '));
  for (let lat = -87; lat < 88; lat += 2.2) {
    const step = 2.35 / Math.cos(lat * rad);
    for (let lon = -88; lon < 89; lon += step) {
      const [x,y] = project(lon, lat);
      const solid = map.isPointInPath(land, lon, lat);
      ctx.fillStyle = solid ? '#44c9d8a6' : '#57cbe833';
      ctx.beginPath();
      ctx.arc(x, y, solid ? 1.1 : .65, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  for (const [from,to,bend] of [[[-66,43],[45,32],78],[[-66,43],[-29,-12],38],[[-29,-12],[45,32],55],[[45,32],[60,-22],32],[[-66,43],[60,-22],66]]) {
    const [x,y] = project(...from), [a,b] = project(...to);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo((x+a)/2 + 10, Math.min(y,b) - bend, a,b);
    ctx.lineWidth = .9;
    ctx.strokeStyle = '#4de7dd9c';
    ctx.stroke();
    for (const [px,py] of [[x,y],[a,b]]) {
      ctx.fillStyle = '#93ffea';
      ctx.shadowColor = '#12edca';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(px,py,2.4,0,Math.PI*2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
}

drawMesh();
drawGlobe();
new ResizeObserver(drawMesh).observe($('#mesh'));

if (matchMedia('(hover: hover)').matches) {
  for (const card of $$('.actor, .suites-grid article')) {
    card.addEventListener('pointermove', event => {
      if (reduced.matches) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--x', event.clientX - rect.left + 'px');
      card.style.setProperty('--y', event.clientY - rect.top + 'px');
    });
  }
}

const gsap = motion();
if (gsap) {
  gsap.from('.intro > *, .console, .trust', {
    y: 12, opacity: .45, duration: .65, ease: 'power3.out', stagger: .065, immediateRender: false, clearProps: 'transform,opacity'
  });
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
    for (const el of $$('.block, .plans article, .directory-list article')) {
      window.ScrollTrigger.create({
        trigger: el, start: 'top 95%', once: true,
        onEnter: () => {
          if (!reduced.matches) gsap.from(el, { y: 12, opacity: .55, duration: .5, immediateRender: false, clearProps: 'transform,opacity' });
        }
      });
    }
  }
}
