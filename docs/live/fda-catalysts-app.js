// Webin Studio — Live US FDA Phase 3 Biotech Catalyst & FAERS Safety Radar
// Connects directly to webinstudio-fda-clinical-api.thenthenthen.workers.dev
// (zero-signup /v1/preview/fda/* or uncapped /v1/fda/* when user supplies X-Webin-Api-Key in memory).

export const FDA_API_ORIGIN = 'https://webinstudio-fda-clinical-api.thenthenthen.workers.dev';

export const FDA_CTAS = {
  rapidApiUrl:
    'https://rapidapi.com/webinstudio-plugins-webinstudio-plugins-default/api/us-fda-drug-approvals-safety-clinicaltrials-api',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/mcp/us-fda-clinical-trials-biotech-mcp',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/fda-biotech-catalyst-tracker',
};

export const DRUG_PRESET_CHIPS = ['ozempic', 'semaglutide', 'keytruda', 'mounjaro', 'humira', 'wegovy'];

export const FALLBACK_FDA_CATALYSTS = {
  preview: true,
  endpoint: '/v1/fda/catalyst-calendar',
  data: {
    ok: true,
    source: 'ClinicalTrials.gov API v2 (Offline Snapshot)',
    window: { startDate: '2026-12-14', endDate: '2027-06-14', monthsAhead: 6 },
    filters: { sponsor: null, condition: null, phases: ['PHASE3'], limit: 3 },
    totalMatchingCatalysts: 487,
    catalystsCount: 3,
    urgencySummary: { imminent30d: 3, nearTerm90d: 0, midTerm: 0 },
    catalysts: [
      {
        nctId: 'NCT06430866',
        title: 'Pharmacokinetic Similarity Between ABP 234 and Keytruda (Pembrolizumab)',
        sponsor: 'Amgen',
        status: 'ACTIVE_NOT_RECRUITING',
        drugInterventions: ['ABP 234', 'Pembrolizumab'],
        condition: 'Early-stage Non-squamous Non-small Cell Lung Cancer (NSCLC)',
        phase: 'PHASE3',
        enrollment: 163,
        primaryCompletionDate: '2026-12-14',
        daysRemaining: 0,
        catalystUrgency: 'IMMINENT_30D',
        studyUrl: 'https://clinicaltrials.gov/study/NCT06430866',
      },
      {
        nctId: 'NCT05678673',
        title: 'Study of XL092 + Nivolumab vs Sunitinib in Advanced Renal Cell Carcinoma',
        sponsor: 'Exelixis',
        status: 'ACTIVE_NOT_RECRUITING',
        drugInterventions: ['XL092', 'Nivolumab', 'Sunitinib Malate'],
        condition: 'Non-Clear Cell Renal Cell Carcinoma',
        phase: 'PHASE3',
        enrollment: 317,
        primaryCompletionDate: '2026-12-15',
        daysRemaining: 1,
        catalystUrgency: 'IMMINENT_30D',
        studyUrl: 'https://clinicaltrials.gov/study/NCT05678673',
      },
    ],
    previewTruncated: true,
    fullCatalystsAvailable: 487,
  },
};

export const FALLBACK_FDA_TRIALS = {
  preview: true,
  endpoint: '/v1/fda/clinical-trials',
  data: {
    ok: true,
    source: 'ClinicalTrials.gov API v2 (Offline Snapshot)',
    totalMatches: 14,
    trialsCount: 1,
    trials: [
      {
        nctId: 'NCT07369011',
        title: 'A Study of Eloralintide (LY3841136) in Participants With Obstructive Sleep Apnea and Obesity',
        sponsor: 'Eli Lilly and Company',
        status: 'RECRUITING',
        phases: ['PHASE3'],
        enrollment: 800,
        conditions: ['Sleep Apnea, Obstructive', 'Obesity'],
        interventions: [{ name: 'Eloralintide', type: 'DRUG' }],
        primaryCompletionDate: '2028-03',
        daysUntilPrimaryCompletion: 473,
        primaryOutcomes: ['Percent Change from Baseline in Body Weight'],
        locationsCount: 115,
        studyUrl: 'https://clinicaltrials.gov/study/NCT07369011',
      },
    ],
    previewTruncated: true,
    fullMatchesAvailable: 14,
  },
};

export const FALLBACK_FDA_APPROVALS = {
  preview: true,
  endpoint: '/v1/fda/drug-approvals',
  data: {
    ok: true,
    source: 'US FDA Drugs@FDA (Offline Snapshot)',
    lastUpdated: '2026-12-11',
    totalMatches: 2,
    approvalsCount: 1,
    approvals: [
      {
        applicationNumber: 'NDA213051',
        applicationType: 'NDA',
        sponsorName: 'NOVO',
        manufacturerNames: ['Novo Nordisk Pharmaceutical Industries, LP'],
        brandNames: ['OZEMPIC', 'RYBELSUS'],
        genericNames: ['ORAL SEMAGLUTIDE', 'SEMAGLUTIDE'],
        activeIngredients: ['SEMAGLUTIDE'],
        route: ['ORAL'],
        dosageForm: ['TABLET'],
        marketingStatus: 'Prescription',
        pharmClass: ['GLP-1 Receptor Agonist [EPC]'],
        latestSubmissionType: 'SUPPL',
        latestSubmissionStatus: 'AP',
        latestSubmissionDate: '2026-12-02',
        reviewPriority: '901 REQUIRED',
        originalApprovalDate: '2019-09-20',
        totalSubmissionsCount: 15,
        submissions: [
          {
            submissionType: 'SUPPL',
            submissionNumber: '35',
            submissionStatus: 'AP',
            submissionDate: '2026-12-02',
            classDescription: 'Labeling',
            documents: [],
          },
        ],
      },
    ],
    previewTruncated: true,
    fullApprovalsAvailable: 2,
  },
};

export const FALLBACK_FDA_ADVERSE = {
  preview: true,
  endpoint: '/v1/fda/adverse-events',
  data: {
    ok: true,
    drug: 'semaglutide',
    seriousOnly: true,
    totalReports: 86031,
    seriousReports: 45165,
    nonSeriousReports: 40866,
    seriousRatePct: 52.5,
    riskSignalTier: 'MODERATE_SERIOUS_RATIO',
    topReactions: [
      { reaction: 'NAUSEA', count: 5919, sharePct: 13.11 },
      { reaction: 'VOMITING', count: 5231, sharePct: 11.58 },
      { reaction: 'OFF LABEL USE', count: 4480, sharePct: 9.92 },
    ],
    patientOutcomes: [
      { outcomeCode: 1, outcome: 'Recovered / Resolved', count: 14945, sharePct: 24.1 },
      { outcomeCode: 5, outcome: 'Fatal', count: 1480, sharePct: 2.39 },
    ],
    safetySignalSummary:
      '86,031 FAERS reports for "semaglutide" (45,165 serious, 52.5% serious rate; MODERATE_SERIOUS_RATIO).',
    dataWindow: { source: 'US FDA FAERS (openFDA drug/event)', lastUpdated: '2026-10-28' },
    previewTruncated: true,
  },
};

export const FALLBACK_FDA_RECALLS = {
  preview: true,
  endpoint: '/v1/fda/drug-recalls',
  data: {
    ok: true,
    source: 'US FDA Drug Enforcement Reports (Offline Snapshot)',
    lastUpdated: '2026-12-02',
    totalMatches: 240,
    recallsCount: 1,
    severityBreakdown: { classI: 240, classII: 2516, classIII: 178, notYetClassified: 1, total: 2935 },
    recalls: [
      {
        recallNumber: 'D-0200-2027',
        classification: 'Class I',
        classificationSeverity: 'LIFE_THREATENING_OR_SERIOUS',
        status: 'Ongoing',
        recallingFirm: 'Eugia US LLC',
        location: 'East Windsor, NJ, United States',
        productDescription: 'Vancomycin Hydrochloride for Injection USP, 1.25 g per vial',
        productQuantity: '14,500 vials',
        reasonForRecall: 'Presence of Particulate Matter: identified as glass',
        distributionPattern: 'USA Nationwide',
        reportDate: '2026-11-25',
        recallInitiationDate: '2026-11-02',
        brandNames: ['VANCOMYCIN HYDROCHLORIDE'],
      },
    ],
    previewTruncated: true,
    fullRecallsAvailable: 240,
  },
};

export const FALLBACK_FDA_LABEL = {
  preview: true,
  endpoint: '/v1/fda/drug-label',
  data: {
    ok: true,
    source: 'US FDA Structured Product Labeling (Offline Snapshot)',
    query: 'Keytruda',
    brandName: 'KEYTRUDA',
    genericName: 'PEMBROLIZUMAB',
    manufacturer: 'Merck Sharp & Dohme LLC',
    applicationNumber: 'BLA125514',
    route: ['INTRAVENOUS'],
    pharmClass: ['Programmed Death Receptor-1 Blocking Antibody [EPC]'],
    effectiveTime: '2026-10-16',
    hasBoxedWarning: false,
    boxedWarning: null,
    indicationsAndUsage: 'KEYTRUDA is a PD-1-blocking antibody indicated for melanoma, NSCLC, and other malignancies.',
    contraindications: 'None.',
    dosageSummary: '200 mg every 3 weeks or 400 mg every 6 weeks.',
    mechanismOfAction: 'Inhibits PD-1 receptor binding to PD-L1/PD-L2 on T cells.',
    warningsHighlight: 'Immune-mediated adverse reactions may occur in any organ system.',
    dailyMedUrl: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9333c79b-d487-4538-a9f0-71b91a02b287',
    previewTruncated: true,
  },
};

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeHref(url) {
  if (typeof url !== 'string') return '#';
  return /^https?:\/\//i.test(url) ? url : '#';
}

export function unwrapFdaPayload(payload) {
  const data =
    payload && typeof payload.data === 'object' && payload.data !== null
      ? payload.data
      : payload || {};
  const isTruncated = Boolean(payload?.preview || data?.previewTruncated);
  return { data, isTruncated, upgrade: payload?._upgrade || null };
}

export function formatInt(num) {
  if (num === null || num === undefined || num === '') return '—';
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  return Math.round(n).toLocaleString('en-US');
}

export function formatPct(num) {
  if (num === null || num === undefined || num === '') return '—';
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(2)}%`;
}

export function urgencyPillClass(tier) {
  const t = String(tier || '').toUpperCase();
  if (t === 'IMMINENT_30D') return 'urgency-IMMINENT_30D';
  if (t === 'NEAR_TERM_90D') return 'urgency-NEAR_TERM_90D';
  return 'urgency-MID_TERM';
}

export function recallBadgeClass(classification) {
  const c = String(classification || '').toLowerCase();
  if (c.includes('class iii')) return 'recall-class-iii';
  if (c.includes('class ii')) return 'recall-class-ii';
  return 'recall-class-i';
}

export function riskTierClass(tier) {
  const t = String(tier || '').toUpperCase();
  if (t.includes('HIGH') || t.includes('CRITICAL') || t.includes('SEVERE')) return 'signal-sell';
  if (t.includes('MODERATE') || t.includes('ELEVATED')) return 'signal-warn';
  return 'signal-buy';
}

export function buildFdaEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/fda/' : '/v1/preview/fda/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  if (paid && !sp.has('limit') && resource !== 'drug-label') {
    sp.set('limit', '25');
  }
  const qs = sp.toString();
  return `${FDA_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function getFdaCodeSnippets(state = {}) {
  const phase = String(state.catalystPhase || 'PHASE3');
  const months = String(state.monthsAhead || '6');
  const sponsor = String(state.catalystSponsor || '').trim();
  const condition = String(state.catalystCondition || '').trim();
  const drug = String(state.drugQuery || 'ozempic').trim() || 'ozempic';
  const faersDrug = String(state.faersDrug || 'semaglutide').trim() || 'semaglutide';
  const labelDrug = String(state.labelDrug || 'Keytruda').trim() || 'Keytruda';

  const catQs = new URLSearchParams({ monthsAhead: months, phase });
  if (sponsor) catQs.set('sponsor', sponsor);
  if (condition) catQs.set('condition', condition);
  const catQueryStr = catQs.toString();

  return {
    curl: `# 1. Zero-Signup Live Previews (top 3 records, zero API key)
curl -sS "${FDA_API_ORIGIN}/v1/preview/fda/catalyst-calendar?${catQueryStr}"
curl -sS "${FDA_API_ORIGIN}/v1/preview/fda/drug-approvals?drug=${encodeURIComponent(drug)}"
curl -sS "${FDA_API_ORIGIN}/v1/preview/fda/adverse-events?drug=${encodeURIComponent(faersDrug)}&seriousOnly=true"
curl -sS "${FDA_API_ORIGIN}/v1/preview/fda/drug-recalls?classification=Class+I&status=Ongoing"
curl -sS "${FDA_API_ORIGIN}/v1/preview/fda/drug-label?drug=${encodeURIComponent(labelDrug)}"

# 2. Uncapped Pro Data (Polar $19/mo All-Access Key unlocks all 58 APIs, or RapidAPI #7)
curl -sS "${FDA_API_ORIGIN}/v1/fda/catalyst-calendar?${catQueryStr}&limit=25" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"

curl -sS "${FDA_API_ORIGIN}/v1/fda/adverse-events?drug=${encodeURIComponent(faersDrug)}&seriousOnly=true&limit=25" \\
  -H "X-Webin-Api-Key: WEBIN_API_YOUR_PRO_KEY"`,

    python: `# Zero-dependency Python 3.9+ (or clone ${FDA_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${FDA_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Optional: Polar $19/mo All-Access Key

def fda_get(endpoint: str, params: dict):
    prefix = "/v1/fda/" if API_KEY else "/v1/preview/fda/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v})
    req = urllib.request.Request(f"{BASE}{prefix}{endpoint}?{qs}")
    if API_KEY:
        req.add_header("X-Webin-Api-Key", API_KEY)
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

cal = fda_get("catalyst-calendar", {"monthsAhead": ${Number(months) || 6}, "phase": "${phase}"})
print("Matching catalysts:", cal["totalMatchingCatalysts"], "| Imminent <=30d:", cal["urgencySummary"]["imminent30d"])
for c in cal["catalysts"][:5]:
    print(f"  [{c['catalystUrgency']}] {c['nctId']} | {c['sponsor']} | {c['primaryCompletionDate']} ({c['daysRemaining']}d)")

faers = fda_get("adverse-events", {"drug": "${faersDrug}", "seriousOnly": "true"})
print("${faersDrug} FAERS serious rate:", faers["seriousRatePct"], "% |", faers["riskSignalTier"])

label = fda_get("drug-label", {"drug": "${labelDrug}"})
print(label["brandName"], "| Boxed Warning:", label["hasBoxedWarning"])`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// 1-Click Hosted MCPize #3 OR Direct Streamable HTTP with Polar $19/mo Key
{
  "mcpServers": {
    "webin-fda-biotech-mcpize": {
      "type": "streamable-http",
      "url": "https://us-fda-clinical-trials-biotech-mcp.mcpize.run/mcp"
    },
    "webin-fda-biotech-direct": {
      "type": "streamable-http",
      "url": "${FDA_API_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "WEBIN_API_YOUR_PRO_KEY"
      }
    }
  }
}
// Try asking Claude: "List IMMINENT_30D ${phase} catalysts in the next ${months} months and check FAERS safety & FDA boxed warnings for ${drug}."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    catalystPhase: 'PHASE3',
    monthsAhead: '6',
    catalystSponsor: '',
    catalystCondition: '',
    trialCondition: 'obesity',
    trialSponsor: 'Eli Lilly',
    trialPhase: 'PHASE3',
    drugQuery: 'ozempic',
    faersDrug: 'semaglutide',
    faersSeriousOnly: true,
    labelDrug: 'Keytruda',
    recallClass: 'Class I',
    recallStatus: 'Ongoing',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('fda-status-pill');
    const sub = getEl('fda-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('fda-error-banner');
    const txt = getEl('fda-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('fda-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchFdaJson(resource, params) {
    const url = buildFdaEndpointUrl(resource, params, state.apiKey);
    const headers = { Accept: 'application/json' };
    if (state.apiKey) headers['X-Webin-Api-Key'] = state.apiKey;
    const resp = await fetch(url, { headers });
    let body = null;
    try {
      body = await resp.json();
    } catch {
      body = null;
    }
    if (!resp.ok) {
      const errMsg = body?.error || body?.message || `HTTP ${resp.status}`;
      const err = new Error(errMsg);
      err.status = resp.status;
      throw err;
    }
    return body;
  }

  function updateSnippetPanel() {
    const snippets = getFdaCodeSnippets(state);
    const pre = getEl('fda-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.fda-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveDrugChips(activeSlug) {
    const target = String(activeSlug || '').toLowerCase();
    document.querySelectorAll('[data-drug-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.drugPreset.toLowerCase() === target);
    });
  }

  function renderCatalysts(payload, isFallback = false) {
    const { data, isTruncated } = unwrapFdaPayload(payload);
    const rows = Array.isArray(data.catalysts) ? data.catalysts : [];
    const urg = data.urgencySummary || {};
    const win = data.window || {};

    getEl('fda-catalyst-badge').textContent = isFallback
      ? `Phase 3 · Offline Snapshot`
      : `${(data.filters?.phases || [state.catalystPhase]).join('/')} · ${win.startDate || ''} to ${win.endDate || ''}`;

    getEl('kpi-cat-total').textContent = formatInt(data.totalMatchingCatalysts ?? rows.length);
    getEl('kpi-cat-total-sub').textContent = `${win.monthsAhead || state.monthsAhead}-month industry readout window`;

    getEl('kpi-cat-imminent').textContent = formatInt(urg.imminent30d ?? 0);
    getEl('kpi-cat-imminent-sub').textContent = 'IMMINENT_30D (<=30 days)';

    getEl('kpi-cat-nearterm').textContent = formatInt(urg.nearTerm90d ?? 0);
    getEl('kpi-cat-nearterm-sub').textContent = 'NEAR_TERM_90D (31–90 days)';

    getEl('kpi-cat-midterm').textContent = formatInt(urg.midTerm ?? 0);
    getEl('kpi-cat-midterm-sub').textContent = `Returned ${rows.length} rows (${isTruncated ? 'preview cap' : 'uncapped'})`;

    const tbody = getEl('fda-catalyst-body');
    if (rows.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:20px;">No upcoming industry catalysts matched these filters. Try widening the lookahead window or clearing sponsor/condition.</td></tr>';
    } else {
      tbody.innerHTML = rows
        .map((c) => {
          const drugs = Array.isArray(c.drugInterventions) && c.drugInterventions.length
            ? c.drugInterventions.slice(0, 3).join(', ')
            : '—';
          const days = c.daysRemaining != null ? `${c.daysRemaining}d` : '—';
          const urgency = c.catalystUrgency || 'MID_TERM';
          return `<tr>
            <td>
              <span class="signal-pill ${urgencyPillClass(urgency)}">${escapeHtml(urgency)}</span>
              <div class="mono" style="font-size:0.75rem;color:var(--text-secondary);margin-top:4px;">${escapeHtml(c.primaryCompletionDate || '—')} (${escapeHtml(days)})</div>
            </td>
            <td class="mono" style="white-space:nowrap;">
              <a href="${escapeHtml(safeHref(c.studyUrl))}" target="_blank" rel="noopener" style="font-weight:700;">${escapeHtml(c.nctId || '—')}</a>
              <div style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(c.phase || '—')} · ${escapeHtml(c.status || '—')}</div>
            </td>
            <td>
              <div style="font-weight:700;color:var(--text);">${escapeHtml(c.sponsor || '—')}</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;">${escapeHtml(c.title || '—')}</div>
            </td>
            <td style="font-size:0.82rem;color:var(--text-secondary);">${escapeHtml(drugs)}</td>
            <td style="font-size:0.82rem;color:var(--text-secondary);">${escapeHtml(c.condition || (Array.isArray(c.conditions) ? c.conditions[0] : '—') || '—')}</td>
            <td class="td-num">${formatInt(c.enrollment)}</td>
          </tr>`;
        })
        .join('');
    }

    const truncEl = getEl('fda-catalyst-truncation');
    const truncText = getEl('fda-catalyst-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      const fullAvail = data.fullCatalystsAvailable ?? data.totalMatchingCatalysts ?? rows.length;
      truncText.innerHTML = `Showing top <strong>${rows.length} of ${formatInt(fullAvail)} upcoming biotech catalysts</strong> — Unlock full chronological Phase 2/3 calendars, sponsor alerts &amp; MCP automation.`;
    }

    getEl('raw-fda-catalyst-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderTrials(payload, isFallback = false) {
    const { data, isTruncated } = unwrapFdaPayload(payload);
    const rows = Array.isArray(data.trials) ? data.trials : [];
    const total = data.fullMatchesAvailable ?? data.totalMatches ?? rows.length;

    getEl('fda-trials-badge').textContent = isFallback
      ? `Offline Snapshot`
      : `${formatInt(total)} matching trials · ClinicalTrials.gov v2`;

    const tbody = getEl('fda-trials-body');
    if (rows.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:20px;">No recruiting clinical trials matched these filters.</td></tr>';
    } else {
      tbody.innerHTML = rows
        .map((t) => {
          const interventions = Array.isArray(t.interventions)
            ? t.interventions.map((i) => i?.name).filter(Boolean).slice(0, 3).join(', ')
            : '—';
          const outcomes = Array.isArray(t.primaryOutcomes) && t.primaryOutcomes.length
            ? t.primaryOutcomes[0]
            : '—';
          const phasesStr = Array.isArray(t.phases) ? t.phases.join('/') : '—';
          return `<tr>
            <td class="mono" style="white-space:nowrap;">
              <a href="${escapeHtml(safeHref(t.studyUrl))}" target="_blank" rel="noopener" style="font-weight:700;">${escapeHtml(t.nctId || '—')}</a>
              <div style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(phasesStr)} · ${escapeHtml(t.status || '—')}</div>
            </td>
            <td>
              <div style="font-weight:700;color:var(--text);">${escapeHtml(t.sponsor || '—')}</div>
              <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:2px;">${escapeHtml(t.title || '—')}</div>
              <div style="font-size:0.75rem;color:var(--text-muted);margin-top:3px;">Endpoint: ${escapeHtml(outcomes)}</div>
            </td>
            <td style="font-size:0.82rem;color:var(--text-secondary);">${escapeHtml(interventions || '—')}</td>
            <td class="mono" style="white-space:nowrap;">
              <div>${escapeHtml(t.primaryCompletionDate || '—')}</div>
              <div style="font-size:0.74rem;color:var(--text-muted);">${t.daysUntilPrimaryCompletion != null ? `in ${formatInt(t.daysUntilPrimaryCompletion)}d` : ''}</div>
            </td>
            <td class="td-num">
              <div>${formatInt(t.enrollment)}</div>
              <div style="font-size:0.73rem;color:var(--text-muted);">${t.locationsCount != null ? `${formatInt(t.locationsCount)} sites` : ''}</div>
            </td>
          </tr>`;
        })
        .join('');
    }

    const truncEl = getEl('fda-trials-truncation');
    const truncText = getEl('fda-trials-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      truncText.innerHTML = `Showing top <strong>${rows.length} of ${formatInt(total)} active trials</strong> — Unlock up to 50 trials per query with full endpoints &amp; site counts.`;
    }

    getEl('raw-fda-trials-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderApprovals(payload, isFallback = false) {
    const { data, isTruncated } = unwrapFdaPayload(payload);
    const rows = Array.isArray(data.approvals) ? data.approvals : [];

    getEl('fda-approvals-badge').textContent = isFallback
      ? `${state.drugQuery.toUpperCase()} · Offline Snapshot`
      : `${state.drugQuery.toUpperCase()} · ${formatInt(data.totalMatches ?? rows.length)} NDA/BLA match(es)`;

    const tbody = getEl('fda-approvals-body');
    if (rows.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:20px;">No Drugs@FDA NDA/BLA approvals returned for this query.</td></tr>';
    } else {
      tbody.innerHTML = rows
        .map((a) => {
          const brands = Array.isArray(a.brandNames) && a.brandNames.length ? a.brandNames.join(', ') : '—';
          const generics = Array.isArray(a.genericNames) && a.genericNames.length ? a.genericNames.join(', ') : '—';
          const routes = [
            ...(Array.isArray(a.route) ? a.route : []),
            ...(Array.isArray(a.dosageForm) ? a.dosageForm : []),
          ].join(' · ');
          const latestSub = Array.isArray(a.submissions) ? a.submissions[0] : null;
          const docLinks = Array.isArray(latestSub?.documents)
            ? latestSub.documents
                .slice(0, 2)
                .map((d) => `<a href="${escapeHtml(safeHref(d.url))}" target="_blank" rel="noopener" class="mono" style="font-size:0.74rem;margin-right:8px;">${escapeHtml(d.type || 'PDF')} &rarr;</a>`)
                .join('')
            : '';
          return `<tr>
            <td class="mono" style="white-space:nowrap;">
              <span class="badge badge-platform">${escapeHtml(a.applicationType || 'NDA')}</span>
              <div style="font-weight:700;margin-top:4px;color:var(--text);">${escapeHtml(a.applicationNumber || '—')}</div>
            </td>
            <td>
              <div style="font-weight:700;color:var(--text);">${escapeHtml(brands)}</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">${escapeHtml(generics)}</div>
              <div class="mono" style="font-size:0.73rem;color:var(--text-muted);">${escapeHtml(routes || a.marketingStatus || '—')}</div>
            </td>
            <td>
              <div style="font-weight:600;color:var(--text);">${escapeHtml(a.sponsorName || '—')}</div>
              <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml((Array.isArray(a.pharmClass) && a.pharmClass[0]) || '—')}</div>
            </td>
            <td class="mono" style="white-space:nowrap;">${escapeHtml(a.originalApprovalDate || '—')}</td>
            <td class="mono" style="white-space:nowrap;">
              <div>${escapeHtml(a.latestSubmissionDate || '—')}</div>
              <div style="font-size:0.73rem;color:var(--emerald-bright);">${escapeHtml(a.latestSubmissionType || '—')} · ${escapeHtml(a.latestSubmissionStatus || '—')} (${formatInt(a.totalSubmissionsCount)} total)</div>
            </td>
            <td>${docLinks || '<span style="color:var(--text-muted);font-size:0.78rem;">—</span>'}</td>
          </tr>`;
        })
        .join('');
    }

    const truncEl = getEl('fda-approvals-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;

    getEl('raw-fda-approvals-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderAdverseEvents(payload, isFallback = false) {
    const { data, isTruncated } = unwrapFdaPayload(payload);
    const reactions = Array.isArray(data.topReactions) ? data.topReactions : [];
    const outcomes = Array.isArray(data.patientOutcomes) ? data.patientOutcomes : [];

    const drugLabel = String(data.drug || state.faersDrug).toUpperCase();
    const tier = data.riskSignalTier || 'UNKNOWN';
    getEl('fda-faers-badge').innerHTML =
      `${escapeHtml(drugLabel)}${isFallback ? ' (Fallback)' : ''} · <span class="signal-pill ${riskTierClass(tier)}">${escapeHtml(tier.replace(/_/g, ' '))}</span>`;

    getEl('kpi-faers-total').textContent = formatInt(data.totalReports);
    getEl('kpi-faers-total-sub').textContent =
      `FAERS updated ${data.dataWindow?.lastUpdated || '—'}`;

    getEl('kpi-faers-serious').textContent = formatInt(data.seriousReports);
    getEl('kpi-faers-serious-sub').textContent =
      `${formatInt(data.nonSeriousReports)} non-serious reports`;

    const seriousRate = Number(data.seriousRatePct ?? 0);
    const rateEl = getEl('kpi-faers-rate');
    rateEl.textContent = data.seriousRatePct != null ? formatPct(seriousRate) : '—';
    rateEl.className = `telemetry-val ${seriousRate >= 60 ? 'neg-num' : seriousRate >= 35 ? '' : 'pos-num'}`;
    getEl('kpi-faers-rate-sub').textContent = data.seriousOnly ? 'Serious-only filter active' : 'All FAERS reports';

    const fatalRow = outcomes.find((o) => String(o.outcome || '').toLowerCase().includes('fatal'));
    getEl('kpi-faers-fatal').textContent = fatalRow ? formatInt(fatalRow.count) : '0';
    getEl('kpi-faers-fatal-sub').textContent = fatalRow
      ? `${formatPct(fatalRow.sharePct)} of outcome mentions`
      : 'Fatal outcome mentions';

    // Serious rate visual bar
    const barFill = getEl('faers-serious-bar');
    const clampedRate = Math.min(100, Math.max(0, seriousRate));
    if (barFill) {
      barFill.style.width = `${clampedRate}%`;
      barFill.className = `meter-bar-fill ${
        clampedRate >= 65 ? 'meter-fill-red' : clampedRate >= 35 ? 'meter-fill-amber' : 'meter-fill-emerald'
      }`;
    }
    getEl('faers-summary-text').textContent =
      data.safetySignalSummary || 'Live US FDA FAERS pharmacovigilance ratio computed from openFDA.';

    // Top MedDRA reactions
    const reactBody = getEl('fda-faers-reactions-body');
    if (reactions.length === 0) {
      reactBody.innerHTML =
        '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:16px;">No MedDRA reaction counts returned.</td></tr>';
    } else {
      const maxShare = Math.max(...reactions.map((r) => Number(r.sharePct || 0)), 1);
      reactBody.innerHTML = reactions
        .map((r) => {
          const share = Number(r.sharePct || 0);
          const pctW = Math.min(100, Math.max(4, (share / maxShare) * 100));
          return `<tr>
            <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(r.reaction || '—')}</td>
            <td>
              <div class="prob-bar-wrap">
                <span class="mono" style="min-width:54px;font-weight:700;">${formatPct(share)}</span>
                <div class="meter-bar-track" aria-hidden="true"><div class="meter-bar-fill meter-fill-amber" style="width:${pctW}%"></div></div>
              </div>
            </td>
            <td class="td-num">${formatInt(r.count)}</td>
          </tr>`;
        })
        .join('');
    }

    // Patient Outcomes
    const outBody = getEl('fda-faers-outcomes-body');
    if (outcomes.length === 0) {
      outBody.innerHTML =
        '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:16px;">No patient outcomes returned.</td></tr>';
    } else {
      outBody.innerHTML = outcomes
        .map((o) => {
          const isFatal = String(o.outcome || '').toLowerCase().includes('fatal');
          return `<tr>
            <td style="font-weight:${isFatal ? '700' : '500'};color:${isFatal ? 'var(--red-bright)' : 'var(--text)'};">${escapeHtml(o.outcome || '—')}</td>
            <td class="td-num ${isFatal ? 'neg-num' : ''}">${formatPct(o.sharePct)}</td>
            <td class="td-num">${formatInt(o.count)}</td>
          </tr>`;
        })
        .join('');
    }

    const truncEl = getEl('fda-faers-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;

    getEl('raw-fda-faers-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderRecalls(payload, isFallback = false) {
    const { data, isTruncated } = unwrapFdaPayload(payload);
    const rows = Array.isArray(data.recalls) ? data.recalls : [];
    const sev = data.severityBreakdown || {};

    getEl('fda-recalls-badge').textContent = isFallback
      ? `Class I · Offline Snapshot`
      : `${state.recallClass} · ${state.recallStatus} · ${formatInt(data.totalMatches ?? rows.length)} matches`;

    getEl('kpi-recalls-c1').textContent = formatInt(sev.classI ?? 0);
    getEl('kpi-recalls-c2').textContent = formatInt(sev.classII ?? 0);
    getEl('kpi-recalls-c3').textContent = formatInt(sev.classIII ?? 0);
    getEl('kpi-recalls-total').textContent = formatInt(sev.total ?? data.totalMatches ?? rows.length);

    const tbody = getEl('fda-recalls-body');
    if (rows.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:20px;">No FDA drug recalls matched the selected classification/status.</td></tr>';
    } else {
      tbody.innerHTML = rows
        .map((r) => `<tr>
          <td style="white-space:nowrap;">
            <span class="signal-pill ${recallBadgeClass(r.classification)}">${escapeHtml(r.classification || '—')}</span>
            <div class="mono" style="font-size:0.74rem;color:var(--text-muted);margin-top:4px;">${escapeHtml(r.recallNumber || '—')} · ${escapeHtml(r.status || '—')}</div>
          </td>
          <td>
            <div style="font-weight:700;color:var(--text);">${escapeHtml(r.recallingFirm || '—')}</div>
            <div style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(r.location || '—')}</div>
          </td>
          <td style="font-size:0.81rem;color:var(--text-secondary);">
            <div>${escapeHtml((r.productDescription || '—').slice(0, 150))}${(r.productDescription || '').length > 150 ? '…' : ''}</div>
            <div class="mono" style="font-size:0.73rem;color:var(--text-muted);margin-top:2px;">Qty: ${escapeHtml(r.productQuantity || '—')}</div>
          </td>
          <td style="font-size:0.81rem;color:#fecaca;">${escapeHtml(r.reasonForRecall || '—')}</td>
          <td class="mono" style="white-space:nowrap;">
            <div>${escapeHtml(r.reportDate || '—')}</div>
            <div style="font-size:0.73rem;color:var(--text-muted);">Init ${escapeHtml(r.recallInitiationDate || '—')}</div>
          </td>
        </tr>`)
        .join('');
    }

    const truncEl = getEl('fda-recalls-truncation');
    const truncText = getEl('fda-recalls-truncation-text');
    if (truncEl && truncText) {
      truncEl.hidden = !isTruncated;
      const avail = data.fullRecallsAvailable ?? data.totalMatches ?? rows.length;
      truncText.innerHTML = `Showing top <strong>${rows.length} of ${formatInt(avail)} FDA enforcement recalls</strong> — Unlock full recall streams &amp; custom firm/NDC alerts.`;
    }

    getEl('raw-fda-recalls-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderDrugLabel(payload, isFallback = false) {
    const { data, isTruncated } = unwrapFdaPayload(payload);
    const brand = data.brandName || state.labelDrug.toUpperCase();
    const generic = data.genericName || '—';

    getEl('fda-label-badge').textContent = isFallback
      ? `${brand} (Fallback)`
      : `${brand} (${generic}) · ${data.applicationNumber || 'SPL'}`;

    getEl('label-meta-brand').textContent = `${brand} / ${generic}`;
    getEl('label-meta-mfr').textContent =
      `${data.manufacturer || '—'} · Effective ${data.effectiveTime || '—'} · Route: ${(Array.isArray(data.route) ? data.route.join(', ') : '—')}`;

    const dmLink = getEl('label-dailymed-link');
    if (dmLink) {
      if (data.dailyMedUrl) {
        dmLink.href = safeHref(data.dailyMedUrl);
        dmLink.hidden = false;
      } else {
        dmLink.hidden = true;
      }
    }

    const boxWrap = getEl('label-boxed-warning-container');
    if (boxWrap) {
      if (data.hasBoxedWarning) {
        const bwText = Array.isArray(data.boxedWarning)
          ? data.boxedWarning.join(' ')
          : String(data.boxedWarning || 'FDA Boxed Warning present on SPL label.');
        boxWrap.innerHTML = `<div class="boxed-warning-alert">
          <h4>&#9888; FDA Black-Box Warning Detected (hasBoxedWarning: true)</h4>
          <p>${escapeHtml(bwText)}</p>
        </div>`;
      } else {
        boxWrap.innerHTML = `<div class="boxed-warning-clear">
          <strong>&#10003; No FDA Black-Box Warning (hasBoxedWarning: false)</strong> — Verify immune-mediated or standard warnings highlight below. Try clicking <code>ozempic</code>, <code>mounjaro</code>, or <code>humira</code> above to see live Boxed Warning extraction.
        </div>`;
      }
    }

    getEl('label-indications').textContent = data.indicationsAndUsage || '—';
    getEl('label-dosage').textContent = data.dosageSummary || '—';
    getEl('label-warnings').textContent = data.warningsHighlight || data.adverseReactionsSummary || '—';
    getEl('label-moa').textContent = data.mechanismOfAction || data.contraindications || '—';

    const truncEl = getEl('fda-label-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;

    getEl('raw-fda-label-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadCatalystsOnly() {
    state.catalystPhase = getEl('select-cat-phase')?.value || 'PHASE3';
    state.monthsAhead = getEl('select-cat-months')?.value || '6';
    state.catalystSponsor = getEl('input-cat-sponsor')?.value?.trim() || '';
    state.catalystCondition = getEl('input-cat-condition')?.value?.trim() || '';
    updateSnippetPanel();
    const btn = getEl('btn-cat-filter');
    if (btn) { btn.disabled = true; btn.textContent = 'Filtering...'; }
    try {
      const json = await fetchFdaJson('catalyst-calendar', {
        monthsAhead: state.monthsAhead,
        phase: state.catalystPhase,
        sponsor: state.catalystSponsor,
        condition: state.catalystCondition,
      });
      renderCatalysts(json, false);
      clearError();
    } catch (err) {
      showError(`Catalyst calendar query failed: ${err.message}`);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Update Calendar'; }
    }
  }

  async function loadTrialsOnly() {
    state.trialCondition = getEl('input-trial-condition')?.value?.trim() || 'obesity';
    state.trialSponsor = getEl('input-trial-sponsor')?.value?.trim() || '';
    state.trialPhase = getEl('select-trial-phase')?.value || 'PHASE3';
    const btn = getEl('btn-trial-search');
    if (btn) { btn.disabled = true; btn.textContent = 'Searching...'; }
    try {
      const json = await fetchFdaJson('clinical-trials', {
        condition: state.trialCondition,
        sponsor: state.trialSponsor,
        phase: state.trialPhase,
      });
      renderTrials(json, false);
      clearError();
    } catch (err) {
      showError(`Clinical trials search failed: ${err.message}`);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Search Trials'; }
    }
  }

  async function inspectUnifiedDrug(drugName) {
    const clean = String(drugName || '').trim() || 'ozempic';
    state.drugQuery = clean;
    state.faersDrug = clean;
    state.labelDrug = clean;
    const inp = getEl('input-fda-drug');
    if (inp) inp.value = clean;
    syncActiveDrugChips(clean);
    updateSnippetPanel();

    const btn = getEl('btn-fda-drug-search');
    if (btn) { btn.disabled = true; btn.textContent = 'Inspecting...'; }
    try {
      const [appRes, faersRes, labelRes] = await Promise.allSettled([
        fetchFdaJson('drug-approvals', { drug: clean }),
        fetchFdaJson('adverse-events', {
          drug: clean,
          seriousOnly: state.faersSeriousOnly ? 'true' : 'false',
        }),
        fetchFdaJson('drug-label', { drug: clean }),
      ]);
      if (appRes.status === 'fulfilled') renderApprovals(appRes.value, false);
      if (faersRes.status === 'fulfilled') renderAdverseEvents(faersRes.value, false);
      if (labelRes.status === 'fulfilled') renderDrugLabel(labelRes.value, false);
      const failures = [appRes, faersRes, labelRes].filter((r) => r.status === 'rejected');
      if (failures.length === 3) {
        showError(`Drug lookup failed for "${clean}": ${failures[0].reason?.message || 'not found'}`);
      } else {
        clearError();
      }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Inspect Drug'; }
    }
  }

  async function loadRecallsOnly() {
    state.recallClass = getEl('select-recall-class')?.value || 'Class I';
    state.recallStatus = getEl('select-recall-status')?.value || 'Ongoing';
    const btn = getEl('btn-recall-filter');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchFdaJson('drug-recalls', {
        classification: state.recallClass,
        status: state.recallStatus,
      });
      renderRecalls(json, false);
      clearError();
    } catch (err) {
      showError(`FDA recall query failed: ${err.message}`);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Filter Recalls'; }
    }
  }

  async function refreshAllFdaFeeds() {
    const refreshBtn = getEl('btn-fda-refresh-all');
    if (refreshBtn) {
      refreshBtn.disabled = true;
      refreshBtn.textContent = 'Syncing FDA Edge...';
    }
    const modeLabel = state.apiKey ? 'Uncapped Pro Key' : 'Live Free Preview';
    setStatus('loading', 'Querying US FDA + CT.gov v2', `Syncing 6 live endpoints (${modeLabel})...`);
    const t0 = performance.now();

    try {
      const [catRes, triRes, appRes, faersRes, recRes, lblRes] = await Promise.all([
        fetchFdaJson('catalyst-calendar', {
          monthsAhead: state.monthsAhead,
          phase: state.catalystPhase,
          sponsor: state.catalystSponsor,
          condition: state.catalystCondition,
        }),
        fetchFdaJson('clinical-trials', {
          condition: state.trialCondition,
          sponsor: state.trialSponsor,
          phase: state.trialPhase,
        }),
        fetchFdaJson('drug-approvals', { drug: state.drugQuery }),
        fetchFdaJson('adverse-events', {
          drug: state.faersDrug,
          seriousOnly: state.faersSeriousOnly ? 'true' : 'false',
        }),
        fetchFdaJson('drug-recalls', {
          classification: state.recallClass,
          status: state.recallStatus,
        }),
        fetchFdaJson('drug-label', { drug: state.labelDrug }),
      ]);
      const elapsed = Math.round(performance.now() - t0);
      renderCatalysts(catRes, false);
      renderTrials(triRes, false);
      renderApprovals(appRes, false);
      renderAdverseEvents(faersRes, false);
      renderRecalls(recRes, false);
      renderDrugLabel(lblRes, false);
      clearError();
      const updatedUtc = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
      setStatus(
        'live',
        state.apiKey ? 'Pro Key Active (Uncapped)' : 'Live US FDA Edge',
        `${elapsed} ms parallel RTT · 6 endpoints synced · ${updatedUtc}`
      );
    } catch (err) {
      if (state.apiKey && (err.status === 401 || err.status === 402 || err.status === 403)) {
        showError(
          `X-Webin-Api-Key rejected (HTTP ${err.status}). Verify your key or subscribe via Polar ($19/mo All-Access) — click "Clear Key" to return to free preview mode.`
        );
        setStatus('error', `Key Rejected (${err.status})`, 'Check X-Webin-Api-Key or clear to use preview');
      } else {
        renderCatalysts(FALLBACK_FDA_CATALYSTS, true);
        renderTrials(FALLBACK_FDA_TRIALS, true);
        renderApprovals(FALLBACK_FDA_APPROVALS, true);
        renderAdverseEvents(FALLBACK_FDA_ADVERSE, true);
        renderRecalls(FALLBACK_FDA_RECALLS, true);
        renderDrugLabel(FALLBACK_FDA_LABEL, true);
        showError(
          `Live US FDA edge fetch failed (${err.message}). Showing offline fallback snapshot — click Refresh All Feeds to retry.`
        );
        setStatus('fallback', 'Offline Fallback', 'Could not reach Cloudflare Workers edge — retry anytime');
      }
    } finally {
      if (refreshBtn) {
        refreshBtn.disabled = false;
        refreshBtn.textContent = 'Refresh All Feeds';
      }
    }
  }

  // Wire controls
  getEl('btn-fda-refresh-all')?.addEventListener('click', refreshAllFdaFeeds);
  getEl('btn-fda-retry')?.addEventListener('click', refreshAllFdaFeeds);

  getEl('btn-cat-filter')?.addEventListener('click', loadCatalystsOnly);
  getEl('select-cat-phase')?.addEventListener('change', loadCatalystsOnly);
  getEl('select-cat-months')?.addEventListener('change', loadCatalystsOnly);
  ['input-cat-sponsor', 'input-cat-condition'].forEach((id) => {
    getEl(id)?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') loadCatalystsOnly();
    });
  });

  getEl('btn-trial-search')?.addEventListener('click', loadTrialsOnly);
  ['input-trial-condition', 'input-trial-sponsor'].forEach((id) => {
    getEl(id)?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') loadTrialsOnly();
    });
  });

  getEl('btn-fda-drug-search')?.addEventListener('click', () => {
    inspectUnifiedDrug(getEl('input-fda-drug')?.value);
  });
  getEl('input-fda-drug')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') inspectUnifiedDrug(e.target.value);
  });
  document.querySelectorAll('[data-drug-preset]').forEach((btn) => {
    btn.addEventListener('click', () => inspectUnifiedDrug(btn.dataset.drugPreset));
  });

  getEl('toggle-faers-serious')?.addEventListener('change', async (e) => {
    state.faersSeriousOnly = Boolean(e.target.checked);
    try {
      const json = await fetchFdaJson('adverse-events', {
        drug: state.faersDrug,
        seriousOnly: state.faersSeriousOnly ? 'true' : 'false',
      });
      renderAdverseEvents(json, false);
    } catch (err) {
      showError(`FAERS update failed: ${err.message}`);
    }
  });

  getEl('btn-recall-filter')?.addEventListener('click', loadRecallsOnly);
  getEl('select-recall-class')?.addEventListener('change', loadRecallsOnly);
  getEl('select-recall-status')?.addEventListener('change', loadRecallsOnly);

  // Optional X-Webin-Api-Key drawer (in-memory only)
  getEl('btn-apply-fda-key')?.addEventListener('click', () => {
    const raw = getEl('input-fda-api-key')?.value?.trim() || '';
    state.apiKey = raw;
    const badge = getEl('fda-key-mode-badge');
    if (badge) {
      badge.textContent = raw ? 'Pro Key Armed (Uncapped /v1/fda/*)' : 'Free Preview Mode (Top 3 Rows)';
      badge.className = raw ? 'badge badge-mor' : 'badge badge-x402';
    }
    refreshAllFdaFeeds();
  });

  getEl('btn-clear-fda-key')?.addEventListener('click', () => {
    state.apiKey = '';
    const inp = getEl('input-fda-api-key');
    if (inp) inp.value = '';
    const badge = getEl('fda-key-mode-badge');
    if (badge) {
      badge.textContent = 'Free Preview Mode (Top 3 Rows)';
      badge.className = 'badge badge-x402';
    }
    refreshAllFdaFeeds();
  });

  // Code tabs + copy
  document.querySelectorAll('.fda-code-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeSnippetLang = btn.dataset.lang || 'curl';
      updateSnippetPanel();
    });
  });

  getEl('btn-copy-fda-code')?.addEventListener('click', async () => {
    const snippets = getFdaCodeSnippets(state);
    const text = snippets[state.activeSnippetLang] || snippets.curl;
    const btn = getEl('btn-copy-fda-code');
    try {
      await navigator.clipboard.writeText(text);
      if (btn) {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 1600);
      }
    } catch {
      if (btn) btn.textContent = 'Select & Copy';
    }
  });

  // Initial load
  syncActiveDrugChips('ozempic');
  updateSnippetPanel();
  refreshAllFdaFeeds();
}
