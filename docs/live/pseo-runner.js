// One workbench per guide. Each [data-mode] selects a form with a matching
// data-query value. Form control names are the only accepted query parameters.
const pages = {
  builtwith: ['https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev', {
    'tech-stack': ['asm/tech-stack', 'domain'],
    'security-headers': ['asm/security-headers', 'domain'],
    'site-dossier': ['asm/site-dossier', 'domain'],
  }],
  'openai-failover': ['https://webinstudio-cloud-status-api.thenthenthen.workers.dev', {
    'ai-failover': ['status/ai-failover', 'preferred_llm'],
    'stack-health': ['status/stack-health', 'vendors'],
  }],
  'cisa-kev': ['https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev', {
    'cve-triage': ['vuln/cve-triage', 'cve'],
    'kev-feed': ['vuln/cisa-kev-feed', 'ransomwareOnly'],
  }],
  'sec-form4': ['https://webinstudio-sec-edgar-api.thenthenthen.workers.dev', {
    'insider-trades': ['sec/insider-trades', 'ticker'],
    '13f-holdings': ['sec/13f-holdings', 'manager'],
  }],
  'ofac-kyb': ['https://webinstudio-kyb-sanctions-api.thenthenthen.workers.dev', {
    'sanctions-screen': ['kyb/sanctions-screen', 'name'],
    'screen-entity': ['kyb/screen-entity', 'name', 'country', 'domain'],
  }],
  openssf: ['https://webinstudio-oss-supplychain-api.thenthenthen.workers.dev', {
    scorecard: ['oss/openssf-scorecard', 'repo'],
    'package-health': ['oss/package-health', 'ecosystem', 'name'],
  }],
};

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const list = value => Array.isArray(value) ? value : [];
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = value => typeof value === 'number' ? usd.format(value) : value;
const pct = value => value == null ? null : String(value).replace(/%?$/, '%');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

function display(value) {
  if (value == null || value === '') return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'number') return value.toLocaleString('en-US', { maximumFractionDigits: 8 });
  if (Array.isArray(value)) return value.map(display).join(' · ') || 'None';
  if (typeof value === 'object') return Object.entries(value)
    .map(([key, v]) => key + ': ' + display(v)).join(' · ') || '—';
  return String(value);
}

const safe = value => escapeHtml(display(value));
function metrics(fields) {
  const tone = fields.Verdict === 'BLOCK' ? 'block' : fields.Verdict === 'REVIEW' ? 'review' : '';
  return `<dl class="kpi-grid"${tone ? ` data-verdict="${tone}"` : ''}>` + Object.entries(fields).map(([key, v]) =>
    `<div><dt>${safe(key)}</dt><dd>${safe(v)}</dd></div>`).join('') + '</dl>';
}

function facts(fields) {
  return '<dl class="facts">' + Object.entries(fields).filter(([, v]) => v != null)
    .map(([key, v]) => `<div><dt>${safe(key)}</dt><dd>${safe(v)}</dd></div>`).join('') + '</dl>';
}

// Use the response keys as column labels when the feed doesn't have a fixed item schema.
function table(title, rows, columns) {
  if (!Array.isArray(rows)) return '';
  if (!rows.length) return `<p class="note">${safe(title)} · No entries returned.</p>`;
  const sample = rows.slice(0, 50);
  if (!columns) {
    const keys = [...new Set(sample.flatMap(row => row && typeof row === 'object' ? Object.keys(row) : []))];
    columns = keys.length ? Object.fromEntries(keys.map(k => [k, k])) : { Entry: row => row };
  }
  const heading = Object.keys(columns).map(k => `<th scope="col">${safe(k)}</th>`).join('');
  const body = sample.map(row => '<tr>' + Object.values(columns)
    .map(col => `<td>${safe(typeof col === 'function' ? col(row ?? {}) : row?.[col])}</td>`)
    .join('') + '</tr>').join('');
  return `<h3>${safe(title)} <small>${sample.length < rows.length ? 'First 50 of ' : ''}${rows.length}</small></h3>
    <div class="table-scroll" tabindex="0" role="region" aria-label="${safe(title)}">
      <table><thead><tr>${heading}</tr></thead><tbody>${body}</tbody></table>
    </div>`;
}

function vendors(d) {
  return table('Vendor status', d.vendors, {
    Vendor: 'name', Status: 'statusVerdict', Incidents: 'activeIncidentCount',
    Degraded: 'degradedComponentCount', Category: 'category', Slug: 'slug', Details: 'description',
  });
}

function edgarLink(cik) {
  if (!/^\d{1,10}$/.test(cik)) return '';
  return `<p class="note"><a href="https://www.sec.gov/edgar/browse/?CIK=${cik}">Browse filings on SEC EDGAR ↗</a></p>`;
}

function scoreBars(checks) {
  if (!list(checks).length) return '';
  const rows = checks.map(({ name, score, reason, inconclusive }) => {
    const measured = !inconclusive && Number.isFinite(score) && score >= 0 && score <= 10;
    const bar = measured
      ? `<meter min="0" max="10" value="${score}" aria-label="${safe(name)}"></meter>${score}/10`
      : 'Unscored';
    return `<li><div class="bar"><strong>${safe(name)}</strong><span>${bar}</span></div>${safe(reason)}</li>`;
  });
  return '<h3>Scorecard checks</h3><ul class="score-bars">' + rows.join('') + '</ul>';
}

const render = {
  'tech-stack'(d) {
    const dns = d.dnsSummary ?? {};
    return metrics({ Technologies: d.techCount, 'SaaS signals': d.saasSignalCount,
      Signatures: d.signatureCatalogSize, 'Site HTTP': d.httpStatus })
      + table('Detected technologies', d.technologies, {
        Name: 'name', Category: 'category', Confidence: 'confidence', Evidence: 'evidence',
      })
      + table('SaaS signals', d.saasSignals, { Vendor: 'vendor', Category: 'category', Signal: 'signalType' })
      + facts({ Domain: d.domain, 'Final URL': d.finalUrl, 'HTML capped at 200 KB': d.htmlTruncatedAt200Kb,
        Nameservers: dns.nameservers, MX: dns.mxRecords, SPF: dns.hasSpf });
  },
  'security-headers'(d) {
    return metrics({ Grade: d.grade, Score: d.securityScore, Passed: d.passedChecks?.length,
      Missing: d.missingHeaders?.length })
      + facts({ Passed: d.passedChecks, Missing: d.missingHeaders, Warnings: d.warnings })
      + table('Remediation', d.remediation, { Priority: 'priority', Header: 'header', Recommendation: 'recommendation' });
  },
  'site-dossier'(d) {
    return metrics({ Grade: d.postureGrade, Posture: d.postureScore, Risk: d.attackSurfaceRiskTier })
      + facts({ Summary: d.executiveSummary, Technologies: d.techStackSummary,
        Headers: d.securityHeadersSummary, 'AI crawlers': d.aiCrawlerSummary, 'CT summary': d.ctSubdomainSummary });
  },
  'ai-failover'(d) {
    return metrics({ Recommended: d.recommendedLlmProvider, Fallback: d.fallbackLlmProvider,
      Healthy: d.healthyCount, Degraded: d.degradedCount })
      + facts({ Verdict: d.routingVerdict, Advice: d.routingAdvice?.summary, Checked: d.totalVendorsChecked }) + vendors(d);
  },
  'stack-health'(d) {
    return metrics({ Availability: d.availabilityScore, Checked: d.totalChecked, Healthy: d.healthyCount, Affected: d.affectedCount })
      + facts({ Alert: d.alertSummary?.title, 'Blast radius': d.blastRadiusTier,
        'Active incidents': d.totalActiveIncidents, 'Degraded components': d.totalDegradedComponents }) + vendors(d);
  },
  'cve-triage'(d) {
    const kev = d.cisaKev ?? {};
    return metrics({ Priority: d.priorityTier, 'CISA KEV': d.inCisaKev, EPSS: pct(d.epss?.probabilityPct), CVSS: d.cvss?.score })
      + facts({ [d.cveId || 'Advisory']: d.title, 'Triage score': d.triageScore, Recommendation: d.recommendedAction,
        'Fixed versions': d.fixedVersions, 'Ransomware use': d.knownRansomwareCampaignUse,
        Vendor: kev.vendorProject, Product: kev.product, 'Due date': kev.dueDate, 'Required action': kev.requiredAction,
        Severity: d.cvss?.severity, 'CVSS version': d.cvss?.version, 'EPSS percentile': pct(d.epss?.percentilePct), 'EPSS date': d.epss?.date });
  },
  'kev-feed'(d) {
    return metrics({ Catalog: d.catalogVersion, Entries: d.catalogTotal, Ransomware: d.catalogRansomwareTotal, 'EPSS date': d.epssDate })
      + table('Catalog entries', [d.vulnerabilities, d.items, d.entries].find(Array.isArray));
  },
  'insider-trades'(d) {
    const s = d.summary ?? {};
    return metrics({ Ticker: d.ticker, 'Filings parsed': d.filingsParsed, Transactions: d.transactionCount })
      + facts({ Company: d.companyName, CIK: d.cik, 'Buys (USD)': money(s.totalBuysUsd),
        'Sales (USD)': money(s.totalSalesUsd), 'Net flow (USD)': money(s.netInsiderFlowUsd),
        'Open market buys': s.openMarketBuyCount, 'Open market sales': s.openMarketSaleCount, Cluster: s.clusterSignal })
      + edgarLink(d.cik)
      + table('Transactions', d.transactions, { Insider: 'insiderName', Date: 'transactionDate', Code: 'transactionCode', Shares: 'shares',
        Price: r => money(r.pricePerShare), Value: r => money(r.totalValueUsd), Filed: 'filingDate', Officer: 'isOfficer', Director: 'isDirector' });
  },
  '13f-holdings'(d) {
    const s = d.diffSummary ?? {};
    return metrics({ 'New buys': s.newBuysCount, Added: s.addedCount, Trimmed: s.trimmedCount, 'Sold out': s.soldOutCount })
      + facts({ Manager: d.managerName, 'Portfolio (USD)': money(d.totalPortfolioValueUsd), Positions: d.totalUniquePositions,
        'Report date': d.reportDate, 'Prior quarter': d.priorReportDate, 'Filing date': d.filingDate, CIK: d.cik })
      + edgarLink(d.cik)
      + table('Top holdings', d.holdings, { Issuer: 'issuer', CUSIP: 'cusip', Shares: 'shares', Value: r => money(r.valueUsd),
        Weight: r => pct(r.weightPct ?? r.portfolioWeightPct), Change: r => r.diffStatus ?? r.changeStatus,
        'Shares Δ': r => pct(r.shareChangePct ?? r.sharesChangePct) });
  },
  'sanctions-screen'(d) {
    const meta = d.ofacIndexMeta ?? {};
    return metrics({ Verdict: d.verdict, 'Top score': d.topMatchScore, Matches: d.totalMatches, Scanned: d.candidatesScanned })
      + facts({ Query: d.query, 'Unique entries': meta.totalUniqueEntries, 'Treasury date': meta.treasuryPublishDate,
        Aliases: meta.totalAliasesIndexed, Wallets: meta.totalSanctionedWallets })
      + table('Matches', d.matches, { Name: 'name', Score: 'matchScore', 'OFAC ID': 'ofacId', Entity: 'entityType',
        List: 'list', Programs: 'programs', Type: 'matchType', 'Matched on': 'matchedOn' });
  },
  'screen-entity'(d) {
    const lei = d.leiVerification?.entity ?? {};
    const domain = d.domainVerification ?? {};
    const receipt = d.auditReceipt ?? {};
    return metrics({ Verdict: d.verdict, Risk: d.riskScore, 'LEI verified': d.leiVerification?.verified, Matches: d.sanctionsScreening?.totalMatches })
      + facts({ 'GLEIF LEI': lei.lei ?? 'Unavailable', 'Legal name': lei.legalName, Status: lei.entityStatus, OFAC: d.sanctionsScreening?.verdict,
        Domain: domain.domain, 'DNS resolves': domain.resolvable, A: domain.hasA, MX: domain.hasMx, 'MX records': domain.mxRecords,
        SPF: domain.hasSpf, DMARC: domain.hasDmarc, 'Email readiness': domain.emailReadiness,
        Algorithm: receipt.algorithm, 'Audit receipt hash': receipt.auditReceiptHash, Screened: receipt.screenedAt })
      + table('Findings', d.findings, { Code: 'code', Severity: 'severity', Message: 'message' });
  },
  scorecard(d) {
    const names = items => list(items).map(item => item.name ?? item);
    return metrics({ Score: d.score == null ? null : d.score + '/10', Grade: d.postureGrade,
      Scored: d.scoredChecksCount, Checks: d.totalChecksCount })
      + facts({ Repository: d.repo, Date: d.date, Version: d.scorecardVersion,
        'Critical weaknesses': names(d.criticalWeaknesses), Strengths: names(d.strengths) })
      + scoreBars(d.checks);
  },
  'package-health'(d) {
    return metrics({ Health: d.healthScore, Provenance: d.hasProvenanceAttestation, Advisories: d.advisoryCount })
      + facts({ Verdict: d.verdict, Ecosystem: d.ecosystem, Package: d.name, Resolved: d.resolvedVersion, Latest: d.latestVersion, 'Is latest': d.isLatestVersion,
        Published: d.publishedAt, Licenses: d.licenses, Classification: d.licenseClassification,
        'Monthly downloads': d.monthlyDownloads, Source: d.sourceRepo, Signals: d.signals });
  },
};

function badge(title, url, href) {
  const image = `<img src="${escapeHtml(url)}" alt="${escapeHtml(title)}" referrerpolicy="no-referrer">`;
  const link = `![${title}](${url})`;
  const html = href ? `<a href="${escapeHtml(href)}">${image}</a>` : image;
  const markdown = href ? `[${link}](${href})` : link;
  return `<div class="badge-row">
    ${html}
    <button type="button" data-copy-raw="${escapeHtml(markdown)}">Copy Markdown</button>
    <button type="button" data-copy-raw="${escapeHtml(html)}">Copy HTML</button>
  </div>`;
}

function showBadges(origin, mode, params, result) {
  const studio = $('.badge-studio');
  if (!studio) return;
  let html = '';
  if (mode === 'ai-failover') html = badge('AI failover', origin + '/badge/ai-failover.svg');
  if (mode === 'stack-health') html = badge('Stack health', origin + '/badge/stack.svg?vendors=' + encodeURIComponent(params.vendors));
  if (mode === 'cve-triage') html = badge('KEV ' + params.cve, origin + '/badge/kev/' + encodeURIComponent(params.cve) + '.svg');
  if (mode === 'scorecard' && result) {
    const base = 'https://webinstudio-plugins.github.io/webin-studio-products/';
    const query = '?repo=' + encodeURIComponent(params.repo);
    html = '<h3>Live SVG README badges</h3>'
      + badge('OpenSSF Scorecard', 'https://api.securityscorecards.dev/projects/github.com/' + params.repo + '/badge',
        base + 'openssf-scorecard-checker.html' + query);
    if (result?.postureGrade) {
      // The example counts are fixed, never present them as a measured audit.
      const url = pages['cisa-kev'][0] + '/badge/gate.svg?status=pass&grade='
        + encodeURIComponent(result.postureGrade) + '&kev=0&pkgs=25';
      html += '<p>The gate template uses this grade with a sample pass, 0 KEV and 25 packages. Replace the sample values with your CI results before publishing.</p>'
        + badge('Webin Studio Security Gate example', url, base + 'repo-audit.html' + query);
    }
  }
  studio.hidden = !html;
  studio.innerHTML = html;
  studio.querySelectorAll('img').forEach(img => img.addEventListener('error', () => {
    img.replaceWith(document.createTextNode('Badge unavailable'));
  }));
}

let toastTimer;
function toast(message) {
  const box = $('.pseo-toast');
  box.textContent = message;
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.hidden = true; }, 2600);
}

function bindTabs(selector, activate) {
  const tabs = all(selector);
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      for (const item of tabs) {
        const active = item === tab;
        item.tabIndex = active ? 0 : -1;
        item.setAttribute('aria-selected', String(active));
        document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
      }
      activate?.(tab);
    });
    tab.addEventListener('keydown', event => {
      const target = { ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      tabs[target].focus();
      tabs[target].click();
    });
  });
}

function bindShell() {
  const menu = $('#nav-menu-btn');
  const nav = $('#site-nav');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', async e => {
    if (!menu.contains(e.target)) setMenu(false);
    const button = e.target.closest('[data-copy-target],[data-copy-raw]');
    if (!button) return;
    const id = button.dataset.copyTarget?.replace(/^#/, '');
    const text = button.dataset.copyRaw ?? document.getElementById(id)?.textContent;
    if (!text) return toast('Nothing to copy yet.');
    try {
      await navigator.clipboard.writeText(text);
      toast('Copied to clipboard');
    } catch {
      toast('Clipboard blocked. Select and copy the text manually.');
    }
  });
  bindTabs('.code-tabs [data-code-tab]', tab => {
    const copy = $('.code-workbench [data-copy-target]');
    if (copy) copy.dataset.copyTarget = 'code-' + tab.dataset.codeTab;
  });
}

const repoPattern = /^[a-z0-9][a-z0-9-]*\/[a-z0-9_.-]+$/i;
function validRepo(repo) {
  return repoPattern.test(repo) && !/\/\.{1,2}$/.test(repo);
}

function boot() {
  bindShell();
  const [origin, modes] = pages[document.body.dataset.pseoPage];
  let mode = $('[data-mode][aria-selected="true"]').dataset.mode;
  let apiKey = '';
  let request;
  const result = $('#pseo-results');
  const status = $('#pseo-status');
  const timing = $('#pseo-latency');
  const endpoint = $('#pseo-endpoint');
  const raw = $('#pseo-json');
  const drawer = raw.closest('details');
  const keyInput = $('#pseo-api-key');
  const formFor = name => $(`form[data-query="${name}"]`);

  function report(message, state, hint = '') {
    status.textContent = message;
    status.dataset.state = state;
    if (hint) result.innerHTML = `<p class="notice">${escapeHtml(hint)}</p>`;
  }

  async function run() {
    request?.abort();
    const controller = new AbortController();
    request = controller;
    const current = mode;
    const form = formFor(current);
    const [path, ...fields] = modes[current];
    const params = {};
    for (const name of fields) {
      const input = form.elements.namedItem(name);
      params[name] = input.type === 'checkbox' ? String(input.checked) : input.value.trim();
    }
    if (params.cve) params.cve = params.cve.toUpperCase();
    if (params.country) params.country = params.country.toUpperCase();
    if (params.ticker) params.ticker = params.ticker.toUpperCase();
    if (apiKey && current === 'insider-trades') params.limit = '25';
    if (apiKey && current === '13f-holdings') params.limit = '50';
    if (params.vendors) params.vendors = params.vendors.replace(/\s+/g, '');
    result.replaceChildren();
    result.setAttribute('aria-busy', 'false');
    timing.textContent = endpoint.textContent = raw.textContent = '';
    drawer.hidden = true;
    showBadges(origin, '', {});
    if (!form.reportValidity() || fields.some(name => !params[name])
        || (current === 'scorecard' && !validRepo(params.repo))
        || (current === 'cve-triage' && !/^CVE-\d{4}-\d{4,}$/.test(params.cve))) {
      report('Check input', 'error', 'Check the format of the highlighted fields and run again.');
      return;
    }
    const prefix = apiKey ? '/v1' : '/v1/preview';
    const url = origin + prefix + '/' + path + '?' + new URLSearchParams(params);
    endpoint.textContent = url;
    report('Requesting…', 'pending');
    result.setAttribute('aria-busy', 'true');
    showBadges(origin, current, params);
    const start = performance.now();
    let elapsed;
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(url, {
        headers: apiKey ? { 'X-Webin-Api-Key': apiKey } : {},
        signal: controller.signal, cache: 'no-store', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
      });
      const body = await response.text();
      if (controller !== request) return;
      elapsed = performance.now() - start;
      const remaining = response.headers.get('X-Webin-Trial-Remaining');
      if (apiKey && remaining !== null && /^\d+$/.test(remaining)) {
        window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: Number(remaining) } }));
      }
      const http = 'HTTP ' + response.status;
      let json;
      try {
        json = JSON.parse(body);
        raw.textContent = JSON.stringify(json, null, 2);
        drawer.hidden = false;
      } catch {
        if (current !== 'scorecard' || response.status !== 404) {
          report(http, 'error', 'The gateway returned no readable JSON. Retry the request.');
          return;
        }
      }
      const d = json?.data ?? json;
      const failed = json?.ok === false || d?.ok === false;
      if (current === 'scorecard' && (response.status === 404 || (response.ok && failed && /404|not found|not indexed|unindexed/i.test(body)))) {
        report(http, 'warning', 'Unindexed on api.securityscorecards.dev. A missing score says nothing about vulnerabilities. Check the owner and repository name. Maintainers can publish with ossf/scorecard-action and publish_results: true.');
        return;
      }
      if (!response.ok || failed || !d || typeof d !== 'object' || Array.isArray(d) || !Object.keys(d).length) {
        const hint = response.status === 429 ? 'Rate limited. Wait before retrying.'
          : [401, 402, 403].includes(response.status) ? 'Access denied. Check your key or clear it to return to preview.'
          : 'No usable result. Check your input and retry.';
        report(http, 'error', hint);
        return;
      }
      result.innerHTML = render[current](d);
      if (d.previewTruncated) result.insertAdjacentHTML('beforeend', '<p class="note">Preview shows a subset. Apply a trial or Pro key for more detail.</p>');
      if (current === 'scorecard') showBadges(origin, current, params, d);
      report(http, 'success');
    } catch {
      if (controller !== request) return;
      report(controller.signal.aborted ? 'Timed out' : 'Request failed', 'error',
        controller.signal.aborted ? 'No response within 20 seconds. Try again.' : 'Could not load live data. Check your connection and run again.');
    } finally {
      clearTimeout(timeout);
      if (controller === request) {
        timing.textContent = Math.round(elapsed ?? performance.now() - start) + ' ms';
        result.setAttribute('aria-busy', 'false');
      }
    }
  }

  function setKey(value) {
    apiKey = value.trim();
    if (keyInput) keyInput.value = '';
    if (window.__webinTrialApiKey && window.__webinTrialApiKey !== apiKey) {
      delete window.__webinTrialApiKey;
      const widgetResult = $('[data-wt-result]');
      if (widgetResult) {
        widgetResult.hidden = true;
        widgetResult.querySelector('[data-wt-key]').textContent = '';
        $('[data-wt-mint]').textContent = 'Get a new 25-call trial key';
      }
    }
    const pill = $('#pseo-key-mode');
    if (pill) pill.textContent = apiKey ? 'Trial/Pro Key Active' : 'Zero-Signup Preview';
    toast(apiKey ? 'Key applied to this page' : 'Back to preview');
    run();
  }
  $('#pseo-key-apply')?.addEventListener('click', () => {
    if (keyInput.value.trim()) setKey(keyInput.value);
    else keyInput.focus();
  });
  keyInput?.addEventListener('keydown', event => {
    if (event.key === 'Enter') $('#pseo-key-apply').click();
  });
  $('#pseo-key-clear')?.addEventListener('click', () => setKey(''));
  window.addEventListener('webin:trial-key-applied', event => {
    const key = event.detail?.apiKey;
    if (typeof key === 'string' && key.trim()) setKey(key);
  });
  bindTabs('.mode-tabs [data-mode]', tab => {
    const previous = formFor(mode);
    mode = tab.dataset.mode;
    if (document.body.dataset.pseoPage === 'builtwith') {
      formFor(mode).elements.domain.value = previous.elements.domain.value;
    }
    run();
  });
  for (const form of all('form[data-query]')) {
    form.addEventListener('submit', e => { e.preventDefault(); run(); });
    form.addEventListener('change', e => {
      if (e.target.matches('select, input[type="checkbox"]')) run();
    });
    form.querySelectorAll('[data-preset]').forEach(button => button.addEventListener('click', () => {
      const [, first, ...rest] = modes[form.dataset.query];
      form.elements.namedItem(first).value = button.dataset.preset;
      for (const name of rest) {
        if (button.dataset[name] != null) form.elements.namedItem(name).value = button.dataset[name];
      }
      run();
    }));
  }
  if (mode === 'scorecard') {
    const repo = new URLSearchParams(location.search).get('repo');
    if (repo && validRepo(repo)) formFor(mode).elements.repo.value = repo;
  }
  run();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
