// One workbench per guide. Each [data-mode] selects a form with a matching
// data-query value. Form control names are the only accepted query parameters.
import {
  clearStoredTrialKey,
  isTrialApiKey,
  loadStoredTrialKey,
  saveStoredTrialKey,
  updateStoredTrialRemaining,
} from './trial-key-widget.js';

const pages = {
  builtwith: ['https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev', {
    'tech-stack': ['asm/tech-stack', 'domain'],
    'security-headers': ['asm/security-headers', 'domain'],
    'site-dossier': ['asm/site-dossier', 'domain'],
  }],
  securityheaders: ['https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev', {
    'security-headers': ['asm/security-headers', 'domain'],
    'site-dossier': ['asm/site-dossier', 'domain'],
  }],
  'krx-dart': ['https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev', {
    'kr-investor-flow': ['kr/investor-flow', 'query'],
    'kr-financials': ['kr/financials', 'query'],
    'kr-quote': ['kr/quote', 'query'],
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
  'sec-13f': ['https://webinstudio-sec-edgar-api.thenthenthen.workers.dev', {
    '13f-holdings': ['sec/13f-holdings', 'manager'],
    'sec-financials': ['sec/financials', 'ticker'],
  }],
  'llms-txt': ['https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev', {
    'ai-crawler-policy': ['asm/ai-crawler-policy', 'domain'],
    'site-dossier': ['asm/site-dossier', 'domain'],
  }],
  'mcp-devsecops': ['https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev', {
    'cve-triage': {
      origin: 'https://webinstudio-cve-kev-intel-api.thenthenthen.workers.dev',
      path: 'vuln/cve-triage', fields: ['cve'],
    },
    'ai-failover': {
      origin: 'https://webinstudio-cloud-status-api.thenthenthen.workers.dev',
      path: 'status/ai-failover', fields: ['preferred_llm'],
    },
    'security-headers': {
      origin: 'https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev',
      path: 'asm/security-headers', fields: ['domain'],
    },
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
const htmlCell = html => ({ __html: html });

function formatCategory(value) {
  if (value == null || value === '') return '—';
  return String(value).replace(/\s*\/\s*/g, ' / ');
}

function formatFixedVersions(versions) {
  const arr = list(versions).map(v => String(v || '').trim()).filter(Boolean);
  if (!arr.length) return 'None listed';
  const semverLike = arr.filter(v => !/^[a-f0-9]{40}$/i.test(v));
  const commits = arr.filter(v => /^[a-f0-9]{40}$/i.test(v)).map(h => `commit ${h.slice(0, 8)}`);
  const merged = [...semverLike, ...commits.slice(0, 2)];
  return merged.slice(0, 6).join(' · ') + (arr.length > 6 ? ` (+${arr.length - 6} more)` : '');
}

function renderStatusBadge(raw) {
  const key = String(raw ?? '').trim().toUpperCase();
  if (!key || key === '—') return '<span class="sev-pill sev-neutral">—</span>';
  const map = {
    P0_ACTIVE_KEV: ['P0 · ACTIVE KEV', 'sev-critical'],
    P1_HIGH_EPSS: ['P1 · HIGH EPSS', 'sev-high'],
    P2_CRITICAL_CVSS: ['P2 · CRITICAL CVSS', 'sev-critical'],
    P2_HIGH_CVSS: ['P2 · HIGH CVSS', 'sev-high'],
    P3_MEDIUM: ['P3 · MEDIUM', 'sev-high'],
    P4_LOW: ['P4 · LOW', 'sev-neutral'],
    MAJOR_OUTAGE: ['MAJOR OUTAGE', 'sev-critical'],
    CRITICAL_OUTAGE: ['MAJOR OUTAGE', 'sev-critical'],
    MINOR_OUTAGE: ['MINOR OUTAGE', 'sev-high'],
    PARTIAL_OUTAGE: ['MINOR OUTAGE', 'sev-high'],
    DEGRADED: ['DEGRADED', 'sev-high'],
    DEGRADED_PERFORMANCE: ['DEGRADED', 'sev-high'],
    MAINTENANCE: ['MAINTENANCE', 'sev-info'],
    OPERATIONAL: ['OPERATIONAL', 'sev-ok'],
    HEALTHY: ['HEALTHY', 'sev-ok'],
    ALL_OPERATIONAL: ['OPERATIONAL', 'sev-ok'],
    BLOCK: ['BLOCK', 'sev-critical'],
    REVIEW: ['REVIEW', 'sev-high'],
    CLEAR: ['CLEAR', 'sev-ok'],
    CRITICAL: ['CRITICAL', 'sev-critical'],
    HIGH: ['HIGH', 'sev-high'],
    MEDIUM: ['MEDIUM', 'sev-high'],
    LOW: ['LOW', 'sev-info'],
    FOREIGN_INST_DOUBLE_SELL: ['FOREIGN + INST SELL', 'sev-critical'],
    FOREIGN_INST_DOUBLE_BUY: ['FOREIGN + INST BUY', 'sev-ok'],
    FOREIGN_BUY_INST_SELL: ['FOREIGN BUY / INST SELL', 'sev-info'],
    INST_BUY_FOREIGN_SELL: ['INST BUY / FOREIGN SELL', 'sev-info'],
    MIXED: ['MIXED', 'sev-info'],
    NEW_BUY: ['NEW BUY', 'sev-ok'],
    ADDED: ['ADDED', 'sev-ok'],
    TRIMMED: ['TRIMMED', 'sev-high'],
    SOLD_OUT: ['SOLD OUT', 'sev-critical'],
    UNCHANGED: ['UNCHANGED', 'sev-neutral'],
    ALLOW: ['ALLOW', 'sev-ok'],
    PARTIAL: ['PARTIAL', 'sev-info'],
    DISALLOW: ['DISALLOW', 'sev-critical'],
    UNSPECIFIED: ['UNSPECIFIED', 'sev-neutral'],
    OPEN: ['OPEN', 'sev-ok'],
    SELECTIVE: ['SELECTIVE', 'sev-info'],
    RESTRICTIVE: ['RESTRICTIVE', 'sev-high'],
    BLOCKED_ALL: ['BLOCKED ALL', 'sev-critical'],
    PRESENT: ['PRESENT', 'sev-ok'],
    MISSING: ['MISSING', 'sev-high'],
    EXPIRED: ['EXPIRED', 'sev-critical'],
  };
  if (map[key]) {
    const [label, cls] = map[key];
    return `<span class="sev-pill ${cls}">${escapeHtml(label)}</span>`;
  }
  const human = key.replace(/_/g, ' ');
  const cls = /^(D[+-]?|F)$|KEV|CRITICAL|MAJOR|BLOCK|FAIL|EXPLOIT|SELL|UNHEALTHY/.test(key)
    ? 'sev-critical'
    : /^C[+-]?$|EPSS|MINOR|DEGRADED|WARN|REVIEW|HIGH|MEDIUM|DISTRIBUTION/.test(key)
      ? 'sev-high'
      : /^[AB][+-]?$|(^|_)(OPERATIONAL|CLEAR|PASS|OK|SAFE|HEALTHY|ACCUMULATION)$/.test(key)
        ? 'sev-ok'
        : 'sev-info';
  return `<span class="sev-pill ${cls}">${escapeHtml(human)}</span>`;
}

function metrics(fields, { tone = '' } = {}) {
  const inferredTone =
    tone ||
    (fields.Verdict === 'BLOCK' ? 'block' : fields.Verdict === 'REVIEW' ? 'review' : '');
  return `<dl class="kpi-grid"${inferredTone ? ` data-verdict="${inferredTone}"` : ''}>` + Object.entries(fields).map(([key, v]) => {
    const body = v && typeof v === 'object' && '__html' in v ? v.__html : safe(v);
    return `<div><dt>${safe(key)}</dt><dd>${body}</dd></div>`;
  }).join('') + '</dl>';
}

function facts(fields) {
  return '<dl class="facts">' + Object.entries(fields).filter(([, v]) => v != null)
    .map(([key, v]) => {
      const body = v && typeof v === 'object' && '__html' in v ? v.__html : safe(v);
      return `<div><dt>${safe(key)}</dt><dd>${body}</dd></div>`;
    }).join('') + '</dl>';
}

// Use readable Title Case labels when the feed doesn't specify explicit columns.
function humanizeHeader(key) {
  return String(key || '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b(id|cve|url|dns|api|ip|lei|ofac|kev|epss|cvss)\b/gi, s => s.toUpperCase())
    .replace(/^\w/, c => c.toUpperCase());
}

function table(title, rows, columns, { totalCount = null } = {}) {
  if (!Array.isArray(rows)) return '';
  if (!rows.length) return `<p class="note">${safe(title)} · No entries returned.</p>`;
  const sample = rows.slice(0, 50);
  if (!columns) {
    const keys = [...new Set(sample.flatMap(row => row && typeof row === 'object' ? Object.keys(row) : []))];
    columns = keys.length ? Object.fromEntries(keys.map(k => [humanizeHeader(k), k])) : { Entry: row => row };
  }
  const entries = Object.entries(columns);
  const heading = entries.map(([k]) => `<th scope="col">${safe(k)}</th>`).join('');
  const body = sample.map(row => '<tr>' + entries
    .map(([label, col]) => {
      const rawVal = typeof col === 'function' ? col(row ?? {}) : row?.[col];
      const cell = rawVal && typeof rawVal === 'object' && '__html' in rawVal ? rawVal.__html : safe(rawVal);
      return `<td data-label="${safe(label)}">${cell}</td>`;
    })
    .join('') + '</tr>').join('');

  const totalNum = Number(totalCount);
  let countNote;
  if (Number.isFinite(totalNum) && totalNum > sample.length) {
    countNote = `Showing ${sample.length} of ${totalNum} (preview)`;
  } else if (sample.length < rows.length) {
    countNote = `Showing ${sample.length} of ${rows.length}`;
  } else {
    countNote = String(rows.length);
  }
  return `<h3>${safe(title)} <small>${safe(countNote)}</small></h3>
    <div class="table-scroll" tabindex="0" role="region" aria-label="${safe(title)}">
      <table><thead><tr>${heading}</tr></thead><tbody>${body}</tbody></table>
    </div>`;
}

function vendors(d) {
  return table('Vendor status', d.vendors, {
    Vendor: 'name',
    Status: r => htmlCell(renderStatusBadge(r.statusVerdict)),
    Incidents: 'activeIncidentCount',
    Degraded: 'degradedComponentCount',
    Category: r => formatCategory(r.category),
    Slug: 'slug',
    Details: 'description',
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

function compactMoney(value, currency) {
  if (!Number.isFinite(value)) return '—';
  const magnitude = Math.abs(value);
  const [scale, suffix] = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M']].find(([n]) => magnitude >= n) ?? [1, ''];
  const digits = scale === 1 ? (currency === '$' ? 2 : 0) : magnitude < 10 * scale ? 2 : 1;
  return (value < 0 ? '-' : '') + currency + (magnitude / scale).toLocaleString('en-US', {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  }) + suffix;
}

const won = value => compactMoney(value, '₩');
const dollars = value => compactMoney(value, '$');
const company = d => [d.companyNameEn, d.companyNameKo, d.ticker].filter(Boolean).join(' · ');
const amounts = (krw, usd) => [Number.isFinite(krw) && won(krw), Number.isFinite(usd) && dollars(usd)]
  .filter(Boolean).join(' / ') || '—';
const periodName = p => p.periodLabel ?? p.label ?? p.period ?? p.periodKey ?? p.key ?? '—';

// The full gateway indexes metrics by period and stores statement amounts in 억원.
// Row-based responses and latestSummary already use single won.
function statementRows(statement) {
  if (Array.isArray(statement)) return statement;
  return list(statement?.periods).map(period => {
    const read = (key, scale = 1) => {
      const n = statement.metrics?.[key]?.valuesByPeriod?.[period.key]?.numeric;
      return Number.isFinite(n) ? n * scale : null;
    };
    return { ...period, revenueKrw: read('revenue_100m_krw', 1e8),
      operatingIncomeKrw: read('operating_income_100m_krw', 1e8), netIncomeKrw: read('net_income_100m_krw', 1e8),
      operatingMarginPct: read('operating_margin_pct'), roePct: read('roe_pct'), epsKrw: read('eps_krw') };
  });
}

function statements(title, rows) {
  if (!rows.length) return '';
  return table(title, rows, {
    Period: periodName, Type: r => r.isConsensus ? 'Consensus' : 'Reported',
    Revenue: r => won(r.revenueKrw), 'Op. Income': r => won(r.operatingIncomeKrw),
    'Net Income': r => won(r.netIncomeKrw), 'Op. Margin': r => pct(r.operatingMarginPct),
    ROE: r => pct(r.roePct), EPS: r => won(r.epsKrw),
  });
}

function crawlerRows(d) {
  // Preview may include a policy for every bot but only a few detailed rule sets.
  const policies = new Map(Object.entries(d.crawlerPolicies || {}));
  const details = new Map(list(d.crawlers).map(c => [c.bot, c]));
  const bots = new Set([...policies.keys(), ...details.keys(),
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'anthropic-ai', 'Google-Extended',
    'PerplexityBot', 'CCBot', 'Bytespider', 'Applebot-Extended', 'Meta-ExternalAgent', 'Amazonbot',
  ]);
  return Array.from(bots, bot => {
    const detail = details.get(bot);
    return { ...detail, bot, status: detail?.status ?? policies.get(bot) };
  });
}

function formatRules(rules, empty = '—') {
  if (!Array.isArray(rules)) return '—';
  if (!rules.length) return empty;
  return rules.slice(0, 3).join(', ') + (rules.length > 3 ? ` (+${rules.length - 3})` : '');
}

const render = {
  'tech-stack'(d) {
    const dns = d.dnsSummary ?? {};
    return metrics({ Technologies: d.techCount, 'SaaS signals': d.saasSignalCount,
      Signatures: d.signatureCatalogSize, 'Site HTTP': d.httpStatus })
      + table('Detected technologies', d.technologies, {
        Name: 'name', Category: r => formatCategory(r.category), Confidence: 'confidence', Evidence: 'evidence',
      }, { totalCount: d.techCount })
      + table('SaaS signals', d.saasSignals, {
        Vendor: 'vendor', Category: r => formatCategory(r.category), Signal: 'signalType',
      }, { totalCount: d.saasSignalCount })
      + facts({ Domain: d.domain, 'Final URL': d.finalUrl, 'HTML capped at 200 KB': d.htmlTruncatedAt200Kb,
        Nameservers: dns.nameservers, MX: dns.mxRecords, SPF: dns.hasSpf });
  },
  'security-headers'(d) {
    const h = d.parsedHeaders ?? {};
    const c = d.cookieAudit;
    const check = (name, value) => {
      if (list(d.missingHeaders).includes(name) || value === false) return 'Missing';
      if (value || list(d.passedChecks).some(item => String(item).startsWith(name))) return value || 'Present';
      return '—';
    };
    const flags = c?.totalCookies ? [
      'Secure missing ' + display(c.missingSecureCount),
      'HttpOnly missing ' + display(c.missingHttpOnlyCount),
      'SameSite missing ' + display(c.missingSameSiteCount),
    ] : 'No cookies returned';
    return metrics({ Grade: htmlCell(renderStatusBadge(d.grade)),
      Score: Number.isFinite(d.securityScore) ? d.securityScore + '/100' : null,
      Passed: d.passedChecks?.length, Missing: d.missingHeaders?.length, Cookies: d.cookieAudit?.totalCookies ?? 0 })
      + facts({ HSTS: check('Strict-Transport-Security', h.hsts?.present),
        CSP: check('Content-Security-Policy', h.csp?.present), XFO: check('X-Frame-Options', h.xFrameOptions),
        nosniff: check('X-Content-Type-Options', h.xContentTypeOptions),
        Referrer: check('Referrer-Policy', h.referrerPolicy), 'Cookie flags': flags,
        Missing: d.missingHeaders, Warnings: d.warnings })
      + table('Remediation', d.remediation, {
        Priority: r => htmlCell(renderStatusBadge(r.priority)),
        Header: 'header',
        Recommendation: 'recommendation',
      });
  },
  'ai-crawler-policy'(d) {
    const s = d.crawlerSummary ?? {};
    const llms = d.llmsTxt ?? {};
    const security = d.securityTxt ?? {};
    const secTxtState = security.present ? (security.isExpired ? 'EXPIRED' : 'PRESENT') : 'MISSING';
    const llmsUrl = llms.present && typeof llms.url === 'string' && llms.url.startsWith('https://')
      ? htmlCell(`<a href="${escapeHtml(llms.url)}">${escapeHtml(llms.url)}</a>`)
      : llms.url || 'Not found';
    const rows = crawlerRows(d);
    return metrics({
      'llms.txt': htmlCell(renderStatusBadge(llms.present ? 'PRESENT' : 'MISSING')),
      'AI Posture': htmlCell(renderStatusBadge(d.aiTrainingPosture)),
      '12-Bot Rules': `${s.allowed ?? 0}A / ${s.partial ?? 0}P / ${s.disallowed ?? 0}D`,
      'security.txt': htmlCell(renderStatusBadge(secTxtState)),
    })
      + facts({
        Domain: d.domain, 'llms.txt URL': llmsUrl,
        'llms.txt Details': llms.present
          ? `${llms.title ? llms.title + ' · ' : ''}${display(llms.byteLength)} bytes · ${display(llms.linkCount)} links · ${display(llms.sectionCount)} sections`
          : 'Not published (HTTP 404)',
        'robots.txt': d.robotsTxtPresent ? (d.robotsTxtUrl || 'Present') : 'Not found',
        'RFC 9116 security.txt': security.present
          ? `${security.url || 'Present'}${security.expires ? ' · expires ' + String(security.expires).slice(0, 10) : ''}${security.isExpired ? ' (EXPIRED)' : ''}`
          : 'Not published',
        Sitemaps: list(d.sitemaps).slice(0, 3),
      })
      + table('AI crawler rules (robots.txt)', rows, {
        Crawler: 'bot', Rule: r => htmlCell(renderStatusBadge(r.status)),
        'Matched By': r => r.matchedBy || (d.previewTruncated ? 'Preview summary' : '—'),
        Disallow: r => formatRules(r.disallowRules, 'None'), Allow: r => formatRules(r.allowRules),
      }, { totalCount: s.totalEvaluated ?? rows.length });
  },
  'site-dossier'(d) {
    const headers = d.securityHeadersSummary;
    const ai = d.aiCrawlerSummary;
    const tech = d.techStackSummary;
    const count = n => Number.isFinite(n) ? n : 0;
    return metrics({
      'ASM Grade': htmlCell(renderStatusBadge(d.postureGrade)),
      'Security Grade': htmlCell(renderStatusBadge(headers?.grade)),
      'AI Posture': htmlCell(renderStatusBadge(ai?.aiTrainingPosture)),
      'llms.txt': htmlCell(renderStatusBadge(ai?.llmsTxtPresent ? 'PRESENT' : 'MISSING')),
    })
      + facts({
        'Risk Tier': htmlCell(renderStatusBadge(d.attackSurfaceRiskTier)),
        'Posture Score': Number.isFinite(d.postureScore) ? d.postureScore + '/100' : null,
        Summary: d.executiveSummary,
        'HTTP Headers': headers
          ? `${headers.grade ?? '—'} (${Number.isFinite(headers.securityScore) ? headers.securityScore : '—'}/100 · ${count(headers.passedCount)} passed)`
          : null,
        'Missing Headers': headers?.missingHeaders,
        'Tech Stack': tech ? `${count(tech.techCount)} technologies · ${count(tech.saasSignalCount)} SaaS DNS signals` : null,
        'security.txt': ai?.securityTxtPresent == null ? null : ai.securityTxtPresent ? 'Present' : 'Missing',
      });
  },
  'kr-investor-flow'(d) {
    const flow = d.cumulative5D ?? {};
    const days = list(d.dailyFlow);
    return metrics({ Ticker: d.ticker, 'Foreign 5D USD': dollars(flow.estimatedForeignNetUsd),
      'Inst. 5D USD': dollars(flow.estimatedInstitutionalNetUsd), 'Foreign Own %': pct(d.latestForeignOwnershipPct) })
      + facts({ Company: company(d), Signal: htmlCell(renderStatusBadge(d.flowSignal)),
        'Foreign Streak': d.foreignStreakDays == null ? '—' : d.foreignStreakDays + ' days',
        Close: won(d.closePriceKrw ?? days[0]?.closePriceKrw), 'USD/KRW': d.usdKrwRate, 'Latest Date': d.latestDate })
      + table('Daily Investor Flow (수급)', days, {
        Date: 'date', 'Close (KRW)': r => won(r.closePriceKrw), 'Foreign (Shares)': 'foreignNetShares',
        'Foreign (USD)': r => dollars(r.estimatedForeignNetUsd), Institution: 'institutionalNetShares',
        Retail: 'retailNetShares', 'Foreign %': r => pct(r.foreignOwnershipPct),
      }, { totalCount: d.tradingDaysReturned })
      + '<p class="note">Institution and retail figures are net shares. USD estimates use daily closing prices. A negative streak counts consecutive net selling days.</p>';
  },
  'kr-financials'(d) {
    const quarters = statementRows(d.quarterly);
    const years = statementRows(d.annual);
    const latest = rows => rows.filter(r => !r.isConsensus).at(-1) ?? rows.at(-1);
    const s = d.quarterlyLatestSummary ?? d.quarterly?.latestSummary ?? latest(quarters)
      ?? d.annual?.latestSummary ?? latest(years) ?? {};
    return metrics({ Revenue: amounts(s.revenueKrw, s.revenueUsd), 'Op. Income': amounts(s.operatingIncomeKrw, s.operatingIncomeUsd),
      'Op. Margin': pct(s.operatingMarginPct), ROE: pct(s.roePct) })
      + facts({ Company: company(d), Exchange: d.exchange, Period: periodName(s) + (s.isConsensus ? ' (consensus)' : ''),
        'Net Income': amounts(s.netIncomeKrw, s.netIncomeUsd), 'Debt Ratio': pct(s.debtRatioPct),
        'EPS (KRW)': won(s.epsKrw), 'USD/KRW': d.usdKrwRate })
      + table('Quarterly periods', d.quarterlyPeriods, {
        Period: r => typeof r === 'string' ? r : periodName(r),
        Type: r => r.isConsensus ? 'Consensus' : 'Reported',
      })
      + statements('Quarterly financials', quarters) + statements('Annual financials', years);
  },
  'kr-quote'(d) {
    const q = d.quote ?? {};
    const v = d.valuation ?? {};
    return metrics({ 'Close (KRW)': won(q.closePriceKrw), 'Close (USD)': dollars(q.closePriceUsd),
      Change: pct(q.changePct), 'Foreign Own %': pct(v.foreignOwnershipPct) })
      + facts({ Company: company(d), Exchange: d.exchange, 'Market Cap': amounts(v.marketCapKrw, v.marketCapUsd),
        'PER / PBR': display(v.per) + ' / ' + display(v.pbr), 'EPS / BPS': won(v.epsKrw) + ' / ' + won(v.bpsKrw),
        'Dividend Yield': pct(v.dividendYieldPct), '52W Range': won(v.low52WeekKrw) + ' – ' + won(v.high52WeekKrw),
        'Analyst Target': amounts(v.consensusTargetPriceKrw, v.consensusTargetPriceUsd),
        Volume: q.tradingVolume, 'Market Status': q.marketStatus, 'USD/KRW': d.usdKrwRate });
  },
  'ai-failover'(d) {
    const tone = d.degradedCount > 0 ? 'review' : 'ok';
    return metrics({ Recommended: d.recommendedLlmProvider, Fallback: d.fallbackLlmProvider,
      Healthy: d.healthyCount, Degraded: d.degradedCount }, { tone })
      + facts({ Verdict: htmlCell(renderStatusBadge(d.routingVerdict)),
        'Ranked 6 LLMs': list(d.rankedLlmProviders).map((p, i) => `${i + 1}. ${String(p).toUpperCase()}`).join(' → '),
        Advice: d.routingAdvice?.summary, Checked: d.totalVendorsChecked }) + vendors(d);
  },
  'stack-health'(d) {
    const tone = d.affectedCount > 0 ? 'review' : 'ok';
    return metrics({ Availability: d.availabilityScore, Checked: d.totalChecked, Healthy: d.healthyCount, Affected: d.affectedCount }, { tone })
      + facts({ Alert: d.alertSummary?.title, 'Blast radius': htmlCell(renderStatusBadge(d.blastRadiusTier)),
        'Active incidents': d.totalActiveIncidents, 'Degraded components': d.totalDegradedComponents }) + vendors(d);
  },
  'cve-triage'(d) {
    const kev = d.cisaKev ?? {};
    const epssScore = typeof d.epss?.score === 'number'
      ? d.epss.score
      : (typeof d.epss?.probabilityPct === 'number' ? d.epss.probabilityPct / 100 : 0);
    const cvssScore = typeof d.cvss?.score === 'number' ? d.cvss.score : 0;
    const isCritical = Boolean(d.inCisaKev) || String(d.priorityTier || '').startsWith('P0');
    const isHighRisk = !isCritical && (epssScore >= 0.5 || cvssScore >= 9.0 || String(d.priorityTier || '').startsWith('P1'));
    const tone = isCritical ? 'block' : isHighRisk ? 'review' : 'ok';
    const kevCell = d.inCisaKev
      ? htmlCell('<span class="sev-pill sev-critical">IN CISA KEV</span>')
      : isHighRisk
        ? htmlCell(`<span class="sev-pill sev-high">HIGH RISK · EPSS ${escapeHtml(pct(d.epss?.probabilityPct) || (epssScore * 100).toFixed(1) + '%')}</span>`)
        : htmlCell('<span class="sev-pill sev-ok">Not in KEV</span>');
    return metrics({
      Priority: htmlCell(renderStatusBadge(d.priorityTier)),
      'Exploit Status': kevCell,
      EPSS: pct(d.epss?.probabilityPct),
      CVSS: d.cvss?.score,
    }, { tone })
      + facts({ [d.cveId || 'Advisory']: d.title, 'Triage score': d.triageScore, Recommendation: d.recommendedAction,
        'Fixed versions': formatFixedVersions(d.fixedVersions), 'Ransomware use': d.knownRansomwareCampaignUse,
        Vendor: kev.vendorProject, Product: kev.product, 'Due date': kev.dueDate, 'Required action': kev.requiredAction,
        Severity: d.cvss?.severity, 'CVSS version': d.cvss?.version, 'EPSS percentile': pct(d.epss?.percentilePct), 'EPSS date': d.epss?.date });
  },
  'kev-feed'(d) {
    const items = [d.vulnerabilities, d.items, d.entries].find(Array.isArray) || [];
    return metrics({ Catalog: d.catalogVersion, Entries: d.catalogTotal, Ransomware: d.catalogRansomwareTotal, 'EPSS date': d.epssDate })
      + table('Catalog entries', items, {
        'CVE ID': r => r.cveID ?? r.cveId,
        Vendor: r => r.vendorProject ?? r.vendor,
        Product: 'product',
        Vulnerability: r => r.vulnerabilityName ?? r.title,
        'Date Added': 'dateAdded',
        'Due Date': 'dueDate',
        Ransomware: r => htmlCell(
          String(r.knownRansomwareCampaignUse || '').toLowerCase() === 'known'
            ? '<span class="sev-pill sev-critical">Known</span>'
            : '<span class="sev-pill sev-neutral">Unknown</span>'
        ),
      }, { totalCount: d.catalogTotal });
  },
  'insider-trades'(d) {
    const s = d.summary ?? {};
    return metrics({ Ticker: d.ticker, 'Filings parsed': d.filingsParsed, Transactions: d.transactionCount })
      + facts({ Company: d.companyName, CIK: d.cik, 'Buys (USD)': money(s.totalBuysUsd),
        'Sales (USD)': money(s.totalSalesUsd), 'Net flow (USD)': money(s.netInsiderFlowUsd),
        'Open market buys': s.openMarketBuyCount, 'Open market sales': s.openMarketSaleCount, Cluster: s.clusterSignal })
      + edgarLink(d.cik)
      + table('Transactions', d.transactions, { Insider: 'insiderName', Date: 'transactionDate', Code: 'transactionCode', Shares: 'shares',
        Price: r => money(r.pricePerShare), Value: r => money(r.totalValueUsd), Filed: 'filingDate', Officer: 'isOfficer', Director: 'isDirector' },
        { totalCount: d.transactionCount });
  },
  '13f-holdings'(d) {
    const s = d.diffSummary ?? {};
    const issuer = r => r.putCall ? `${display(r.issuer)} (${r.putCall})` : r.issuer;
    const delta = Number.isFinite(d.totalPortfolioValueUsd) && Number.isFinite(d.priorPortfolioValueUsd)
      ? dollars(d.totalPortfolioValueUsd - d.priorPortfolioValueUsd) : null;
    const soldOut = list(d.soldOutPositions);
    return metrics({ Portfolio: dollars(d.totalPortfolioValueUsd), 'New Buys': s.newBuysCount,
      Added: s.addedCount, Trimmed: s.trimmedCount, 'Sold Out': s.soldOutCount })
      + facts({ Manager: [d.managerName, d.notablePrincipal].filter(Boolean).join(' · '), CIK: d.cik,
        'Report Date': d.reportDate, 'Prior Quarter': d.priorReportDate, 'Filing Date': d.filingDate,
        'Unique Positions': d.totalUniquePositions, 'QoQ Portfolio Δ': delta })
      + edgarLink(d.cik)
      + table('Top holdings', d.holdings, {
        Issuer: issuer, CUSIP: 'cusip', Shares: 'shares', Value: r => dollars(r.valueUsd),
        Weight: r => pct(r.weightPct ?? r.portfolioWeightPct),
        'QoQ Status': r => htmlCell(renderStatusBadge(r.diffStatus ?? r.changeStatus)),
        'Shares Δ': r => pct(r.shareChangePct ?? r.sharesChangePct) ?? (r.diffStatus === 'NEW_BUY' ? 'New' : '—'),
      }, { totalCount: d.totalUniquePositions })
      + (soldOut.length ? table('Sold-out positions', soldOut, {
        Issuer: issuer, CUSIP: 'cusip', 'Prior Shares': 'prevShares', 'Prior Value': r => dollars(r.prevValueUsd),
        Status: r => htmlCell(renderStatusBadge(r.diffStatus || 'SOLD_OUT')),
      }, { totalCount: s.soldOutCount }) : '');
  },
  'sec-financials'(d) {
    const l = d.latest ?? {};
    const eps = r => r.epsDiluted == null ? '—' : '$' + r.epsDiluted;
    return metrics({ Revenue: dollars(l.revenueUsd), 'Net Income': dollars(l.netIncomeUsd),
      'Net Margin': pct(l.netMarginPct), 'YoY Growth': pct(l.revenueYoYGrowthPct) })
      + facts({ Company: d.companyName, CIK: d.cik, 'Period End': display(l.periodEnd) + (l.form ? ' (' + l.form + ')' : ''),
        'Operating Income': dollars(l.operatingIncomeUsd), 'Operating Margin': pct(l.operatingMarginPct),
        'Diluted EPS': eps(l), 'Operating Cash Flow': dollars(l.operatingCashFlowUsd),
        'Cash & Equiv.': dollars(l.cashAndEquivalentsUsd), 'Debt / Equity': l.debtToEquity })
      + edgarLink(d.cik)
      + table('GAAP Statements', d.statements, {
        'Period End': 'periodEnd', Form: 'form', Revenue: r => dollars(r.revenueUsd),
        'Op. Income': r => dollars(r.operatingIncomeUsd), 'Net Income': r => dollars(r.netIncomeUsd),
        'Net Margin': r => pct(r.netMarginPct), EPS: eps,
      });
  },
  'sanctions-screen'(d) {
    const meta = d.ofacIndexMeta ?? {};
    return metrics({ Verdict: htmlCell(renderStatusBadge(d.verdict)), 'Top score': d.topMatchScore, Matches: d.totalMatches, Scanned: d.candidatesScanned },
      { tone: d.verdict === 'BLOCK' ? 'block' : d.verdict === 'REVIEW' ? 'review' : 'ok' })
      + facts({ Query: d.query, 'Unique entries': meta.totalUniqueEntries, 'Treasury date': meta.treasuryPublishDate,
        Aliases: meta.totalAliasesIndexed, Wallets: meta.totalSanctionedWallets })
      + table('Matches', d.matches, { Name: 'name', Score: 'matchScore', 'OFAC ID': 'ofacId', Entity: 'entityType',
        List: 'list', Programs: 'programs', Type: 'matchType', 'Matched on': 'matchedOn' });
  },
  'screen-entity'(d) {
    const lei = d.leiVerification?.entity ?? {};
    const domain = d.domainVerification ?? {};
    const receipt = d.auditReceipt ?? {};
    return metrics({ Verdict: htmlCell(renderStatusBadge(d.verdict)), Risk: d.riskScore, 'LEI verified': d.leiVerification?.verified, Matches: d.sanctionsScreening?.totalMatches },
      { tone: d.verdict === 'BLOCK' ? 'block' : d.verdict === 'REVIEW' ? 'review' : 'ok' })
      + facts({ 'GLEIF LEI': lei.lei ?? 'Unavailable', 'Legal name': lei.legalName, Status: lei.entityStatus, OFAC: d.sanctionsScreening?.verdict,
        Domain: domain.domain, 'DNS resolves': domain.resolvable, A: domain.hasA, MX: domain.hasMx, 'MX records': domain.mxRecords,
        SPF: domain.hasSpf, DMARC: domain.hasDmarc, 'Email readiness': domain.emailReadiness,
        Algorithm: receipt.algorithm, 'Audit receipt hash': receipt.auditReceiptHash, Screened: receipt.screenedAt })
      + table('Findings', d.findings, { Code: 'code', Severity: r => htmlCell(renderStatusBadge(r.severity)), Message: 'message' });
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
      + facts({ Verdict: htmlCell(renderStatusBadge(d.verdict)), Ecosystem: d.ecosystem, Package: d.name, Resolved: d.resolvedVersion, Latest: d.latestVersion, 'Is latest': d.isLatestVersion,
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
  const [pageOrigin, modes] = pages[document.body.dataset.pseoPage];
  function modeConfig(name) {
    const entry = modes[name];
    if (Array.isArray(entry)) {
      const [path, ...fields] = entry;
      return { origin: pageOrigin, path, fields };
    }
    return { ...entry, origin: entry.origin ?? pageOrigin };
  }
  let mode = $('[data-mode][aria-selected="true"]').dataset.mode;
  const hydratedTrial = loadStoredTrialKey();
  let apiKey = hydratedTrial?.apiKey || '';
  let request;
  const result = $('#pseo-results');
  const status = $('#pseo-status');
  const timing = $('#pseo-latency');
  const endpoint = $('#pseo-endpoint');
  const raw = $('#pseo-json');
  const drawer = raw.closest('details');
  const keyInput = $('#pseo-api-key');
  const formFor = name => $(`form[data-query="${name}"]`);

  function updateKeyModePill(remaining = null) {
    const pill = $('#pseo-key-mode');
    if (!pill) return;
    if (!apiKey) {
      pill.textContent = 'Zero-Signup Preview';
    } else if (isTrialApiKey(apiKey)) {
      const rem = remaining ?? loadStoredTrialKey()?.remaining;
      pill.textContent = rem != null ? `Trial Key Active (${rem} left)` : 'Trial Key Active';
    } else {
      pill.textContent = 'Pro Key Active (In-Memory)';
    }
  }
  updateKeyModePill(hydratedTrial?.remaining ?? null);

  function report(message, state, hint = '') {
    status.textContent = message;
    status.dataset.state = state;
    if (hint) result.innerHTML = `<p class="notice">${escapeHtml(hint)}</p>`;
  }

  async function run({ allowPreviewRetry = true } = {}) {
    request?.abort();
    const controller = new AbortController();
    request = controller;
    const current = mode;
    const form = formFor(current);
    const { origin, path, fields } = modeConfig(current);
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
    // Allow wrapping at URL delimiters while preserving the exact request text.
    endpoint.replaceChildren(...url.split(/(?<=[./?=&,-])/).flatMap(part => [part, document.createElement('wbr')]));
    report(current === 'site-dossier' ? 'Scanning live site…' : 'Requesting…', 'pending');
    result.setAttribute('aria-busy', 'true');
    result.innerHTML = `<p class="loading-hint">${escapeHtml(
      current === 'site-dossier'
        ? 'Fetching live HTML, DNS TXT/MX records, security headers, and CT logs (~2–6s)…'
        : 'Querying Cloudflare Edge Gateway…'
    )}</p>`;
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
        const remNum = Number(remaining);
        if (isTrialApiKey(apiKey)) updateStoredTrialRemaining(remNum);
        updateKeyModePill(remNum);
        window.dispatchEvent(new CustomEvent('webin:trial-remaining', { detail: { remaining: remNum } }));
      }

      // If shared trial key expired or hit 0 calls, fall back seamlessly to preview instead of stranding the visitor
      if (allowPreviewRetry && apiKey && isTrialApiKey(apiKey) && [401, 402, 429].includes(response.status)) {
        clearStoredTrialKey();
        apiKey = '';
        updateKeyModePill(null);
        return run({ allowPreviewRetry: false });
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
      const d = json?.data ?? json?.sample ?? json;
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
      result.innerHTML = render[current](d, params);
      if (!apiKey && current.startsWith('kr-') && d.ticker === '005930' && params.query !== d.ticker) {
        result.insertAdjacentHTML('afterbegin', `<p class="notice">Preview shows Samsung Electronics (005930).
          Apply a <a href="#trial">free 25-call key</a> or Pro key to look up ${safe(params.query)}.</p>`);
      }
      if (d.previewTruncated) result.insertAdjacentHTML('beforeend', '<p class="note">Preview shows a subset. Apply a free 25-call trial key or $19/mo Pro key for full rows.</p>');
      if (current === 'scorecard' || current === 'cve-triage') showBadges(origin, current, params, d);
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

  function setKey(value, { silent = false } = {}) {
    apiKey = value.trim();
    if (keyInput) keyInput.value = '';
    if (isTrialApiKey(apiKey)) {
      saveStoredTrialKey({ apiKey });
    } else if (!apiKey && window.__webinTrialApiKey) {
      // User explicitly clicked Clear -> fall back to preview on this page
      clearStoredTrialKey();
      const widgetResult = $('[data-wt-result]');
      if (widgetResult) {
        widgetResult.hidden = true;
        const kEl = widgetResult.querySelector('[data-wt-key]');
        if (kEl) kEl.textContent = '';
        const mBtn = $('[data-wt-mint]');
        if (mBtn) mBtn.innerHTML = '&#9889; Get Instant Free 25-Call API Key (No Signup)';
      }
    }
    updateKeyModePill();
    if (!silent) {
      toast(
        apiKey
          ? isTrialApiKey(apiKey)
            ? 'Trial key active & shared across pages'
            : 'Pro key applied strictly in memory'
          : 'Back to preview'
      );
    }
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
    if (typeof key === 'string' && key.trim() && key.trim() !== apiKey) {
      setKey(key, { silent: true });
    }
  });
  bindTabs('.mode-tabs [data-mode]', tab => {
    const previous = formFor(mode);
    mode = tab.dataset.mode;
    const [field] = modeConfig(mode).fields;
    if (['domain', 'query'].includes(field) && previous?.elements?.[field] && formFor(mode)?.elements?.[field]) {
      formFor(mode).elements[field].value = previous.elements[field].value;
    }
    run();
  });
  for (const form of all('form[data-query]')) {
    form.addEventListener('submit', e => { e.preventDefault(); run(); });
    form.addEventListener('change', e => {
      if (e.target.matches('select, input[type="checkbox"]')) run();
    });
    form.querySelectorAll('[data-preset]').forEach(button => button.addEventListener('click', () => {
      const [first, ...rest] = modeConfig(form.dataset.query).fields;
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
