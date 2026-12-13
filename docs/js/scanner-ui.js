/**
 * Webin Studio — Interactive Scanner UI Controller (100% Browser-Local)
 * Zero network requests · Zero external telemetry · Pure vanilla ES Module.
 */

import {
  buildDemoSamples,
  BUNDLE_CTA,
  estimateMonthlyTokenCost,
  formatMarkdownReport,
  formatUsd,
  generateHardenedIgnore,
  getCiSnippets,
  PRODUCT_CTAS,
  redactEnvTemplate,
  sanitizeAgentRules,
  sanitizeMcpConfig,
  scanAgentRules,
  scanIgnoreOrEnv,
  scanMcpConfig,
} from './scanner-engine.js';

const SAMPLES = buildDemoSamples();

const TAB_CONFIG = {
  mcp: {
    editorTitle: 'mcp.json / claude_desktop_config.json',
    placeholder: 'Paste your .vscode/mcp.json, .cursor/mcp.json, or claude_desktop_config.json here...',
    sampleBtnLabel: 'Load Vulnerable Sample',
    sanitizeBtnLabel: '1-Click Auto-Sanitize (Redact to ${ENV_VAR})',
    showFinOps: true,
    showSubMode: false,
  },
  rules: {
    editorTitle: 'AGENTS.md / CLAUDE.md / .cursorrules',
    placeholder: 'Paste your AGENTS.md, CLAUDE.md, .cursorrules, or SKILL.md here...',
    sampleBtnLabel: 'Load Trojan Sample (Real Invisible Unicode + BiDi!)',
    sanitizeBtnLabel: '1-Click Strip Stealth Backdoors & Redact Secrets',
    showFinOps: true,
    showSubMode: false,
  },
  ignore: {
    editorTitle: '.cursorignore / .claudeignore / .env.example',
    placeholder: 'Paste your .cursorignore, .gitignore, .env.example, or docker-compose.yml here...',
    sampleBtnLabel: 'Load Risky Sample',
    sanitizeBtnLabel: '1-Click Generate Hardened .cursorignore / .claudeignore',
    showFinOps: false,
    showSubMode: true,
  },
};

const state = {
  activeTab: 'mcp',
  ignoreSubMode: 'auto',
  teamSize: 5,
  turnsPerDay: 80,
  buffers: {
    mcp: SAMPLES.mcpVulnerable,
    rules: SAMPLES.rulesTrojan,
    ignore: SAMPLES.ignoreRisky,
  },
  lastResult: null,
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getEl(id) {
  return document.getElementById(id);
}

let toastTimer = null;
function showToast(message) {
  const el = getEl('toast-banner');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove('is-visible');
  }, 2600);
}

const copiedTimers = new WeakMap();
function flashCopiedButton(buttonEl, labelEl, copiedText = 'Copied!', fallbackText = '') {
  if (!buttonEl) return;
  const target = labelEl || buttonEl;
  const original = buttonEl.dataset.originalLabel || fallbackText || target.textContent;
  buttonEl.dataset.originalLabel = original;

  target.textContent = copiedText;
  buttonEl.classList.add('is-copied');

  const prev = copiedTimers.get(buttonEl);
  if (prev) window.clearTimeout(prev);
  const timer = window.setTimeout(() => {
    target.textContent = buttonEl.dataset.originalLabel || original;
    buttonEl.classList.remove('is-copied');
    copiedTimers.delete(buttonEl);
  }, 2000);
  copiedTimers.set(buttonEl, timer);
}

function formatTokenVolume(monthlyTokens) {
  if (!Number.isFinite(monthlyTokens) || monthlyTokens <= 0) return '0 tok';
  if (monthlyTokens >= 1_000_000_000) return `${(monthlyTokens / 1_000_000_000).toFixed(2)}B tok`;
  if (monthlyTokens >= 1_000_000) return `${(monthlyTokens / 1_000_000).toFixed(1)}M tok`;
  if (monthlyTokens >= 1_000) return `${(monthlyTokens / 1_000).toFixed(1)}K tok`;
  return `${Math.round(monthlyTokens)} tok`;
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(successMsg);
  }
}

function getCostOptions() {
  return {
    teamSize: state.teamSize,
    turnsPerDay: state.turnsPerDay,
    workdaysPerMonth: 22,
  };
}

function runAudit() {
  const text = state.buffers[state.activeTab] || '';
  let result;

  if (state.activeTab === 'mcp') {
    result = scanMcpConfig(text, getCostOptions());
  } else if (state.activeTab === 'rules') {
    result = scanAgentRules(text, getCostOptions());
  } else {
    result = scanIgnoreOrEnv(text, state.ignoreSubMode);
  }

  state.lastResult = result;
  renderStats(text, result);
  renderGradeSummary(result);
  renderFinOps(result);
  renderXRay(result);
  renderCoverage(result);
  renderFindings(result);
  renderHardenedIgnorePanel(result);
  updateTab3DynamicLabels(result);
}

function renderStats(text, result) {
  const lines = text.length === 0 ? 0 : text.split(/\r?\n/).length;
  const bytes = new TextEncoder().encode(text).length;
  const tokens = typeof result.totalTokens === 'number' ? result.totalTokens : null;

  getEl('stat-lines').textContent = `${lines.toLocaleString('en-US')} lines`;
  getEl('stat-bytes').textContent = `${bytes.toLocaleString('en-US')} B`;
  const tokEl = getEl('stat-tokens');
  if (tokens !== null) {
    tokEl.hidden = false;
    tokEl.textContent = `~${tokens.toLocaleString('en-US')} tok/turn`;
  } else {
    tokEl.hidden = true;
  }
}

function renderGradeSummary(result) {
  const { summary } = result;
  const badge = getEl('grade-badge');
  badge.className = `grade-badge grade-${summary.grade}`;
  getEl('grade-letter').textContent = summary.grade;
  getEl('grade-score').textContent = `${summary.score}/100`;

  const statusEl = getEl('grade-status');
  if (summary.securityFindings === 0) {
    statusEl.textContent =
      summary.grade === 'A'
        ? 'Grade A · Zero Security Threats Detected'
        : `Grade ${summary.grade} · Clean`;
  } else if (summary.criticalCount > 0) {
    statusEl.textContent = `${summary.criticalCount} Critical ${summary.criticalCount === 1 ? 'Threat' : 'Threats'} Requiring Immediate Fix`;
  } else {
    statusEl.textContent = `${summary.securityFindings} Security ${summary.securityFindings === 1 ? 'Issue' : 'Issues'} Found`;
  }

  const pills = [];
  if (summary.securityFindings === 0) {
    pills.push(`<span class="sev-pill sev-clean">0 Security Issues</span>`);
  } else {
    if (summary.criticalCount > 0) {
      pills.push(`<span class="sev-pill sev-critical">${summary.criticalCount} Critical</span>`);
    }
    if (summary.highCount > 0) {
      pills.push(`<span class="sev-pill sev-high">${summary.highCount} High</span>`);
    }
    if (summary.mediumCount > 0) {
      pills.push(`<span class="sev-pill sev-medium">${summary.mediumCount} Medium</span>`);
    }
  }
  if (summary.infoCount > 0) {
    pills.push(`<span class="sev-pill sev-info">${summary.infoCount} FinOps / Info</span>`);
  }
  getEl('severity-counts').innerHTML = pills.join('');
}

function renderFinOps(result) {
  const panel = getEl('finops-panel');
  const cfg = TAB_CONFIG[state.activeTab];
  if (!cfg.showFinOps) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;

  const tokens = result.totalTokens || 0;
  getEl('finops-token-badge').textContent = `~${tokens.toLocaleString('en-US')} tokens / turn`;
  getEl('slider-team-val').textContent = `${state.teamSize} ${state.teamSize === 1 ? 'dev' : 'devs'}`;
  getEl('slider-turns-val').textContent = `${state.turnsPerDay} turns/day`;

  // Live Monthly LLM Token Waste ROI Calculator (Claude Sonnet 4 @ $3/1M & GPT-4o @ $2.50/1M)
  const roi = estimateMonthlyTokenCost(tokens, state.turnsPerDay, state.teamSize, 22);
  getEl('roi-context-note').textContent =
    `${roi.devs} ${roi.devs === 1 ? 'dev' : 'devs'} · ${roi.turnsPerDay} turns/day · ${roi.workdaysPerMonth}d · ${formatTokenVolume(roi.monthlyTokens)}/mo`;
  getEl('roi-sonnet-monthly').textContent = `${formatUsd(roi.claudeSonnet4Usd)}/mo`;
  getEl('roi-sonnet-annual').textContent = `${formatUsd(roi.claudeSonnet4AnnualUsd)}/yr team spend`;
  getEl('roi-gpt4o-monthly').textContent = `${formatUsd(roi.gpt4oUsd)}/mo`;
  getEl('roi-gpt4o-annual').textContent = `${formatUsd(roi.gpt4oAnnualUsd)}/yr team spend`;

  const contextSubject = state.activeTab === 'mcp' ? 'Bloated MCP schemas' : 'Always-loaded AGENTS.md rules';
  const paybackEl = getEl('roi-payback-note');
  if (roi.claudeSonnet4Usd >= roi.bundleProPriceUsd) {
    paybackEl.textContent = `${contextSubject} cost ${formatUsd(roi.claudeSonnet4Usd)}/mo on Claude Sonnet 4 — more than our $49 3-in-1 Lifetime Bundle every month.`;
  } else if (roi.claudeSonnet4Usd >= roi.singleProPriceUsd) {
    paybackEl.textContent = `${contextSubject} cost ${formatUsd(roi.claudeSonnet4Usd)}/mo on Claude Sonnet 4 — a $29 Lifetime Pro license pays for itself in month 1.`;
  } else if (tokens > 0) {
    paybackEl.textContent = `${contextSubject} add ${formatUsd(roi.claudeSonnet4AnnualUsd)}/yr on Sonnet 4 (${formatUsd(roi.gpt4oAnnualUsd)}/yr on GPT-4o) — enforce lean token budgets permanently.`;
  } else {
    paybackEl.textContent = 'Paste your config to calculate live monthly Claude Sonnet 4 & GPT-4o input-token overhead.';
  }

  const cta = PRODUCT_CTAS[state.activeTab];
  getEl('roi-cta-single').href = cta.polarUrl;
  getEl('roi-cta-bundle').href = BUNDLE_CTA.polarUrl;

  const tbody = getEl('cost-table-body');
  tbody.innerHTML = (result.modelCosts || [])
    .map(
      (m) => `
      <tr>
        <td>
          <strong>${escapeHtml(m.label)}</strong>
          <div style="font-size:0.74rem;color:var(--text-muted);">$${m.inputPerMillionUsd}/1M in · ${m.contextPercent}% ctx</div>
        </td>
        <td class="num">${escapeHtml(formatUsd(m.costPer1kTurnsUsd))}</td>
        <td class="num">${escapeHtml(formatUsd(m.cachedCostPer1kTurnsUsd))}</td>
        <td class="num cost-monthly-strong">${escapeHtml(formatUsd(m.monthlyTeamCostUsd))}/mo</td>
      </tr>`
    )
    .join('');

  const serverWrap = getEl('mcp-servers-wrap');
  if (state.activeTab === 'mcp' && Array.isArray(result.servers) && result.servers.length > 0) {
    serverWrap.hidden = false;
    getEl('mcp-server-chips').innerHTML = result.servers
      .map(
        (s) =>
          `<span class="server-chip"><strong>${escapeHtml(s.name)}</strong><span>~${s.estimatedTokens.toLocaleString('en-US')} tok</span><span>(${escapeHtml(s.matchedProfile)})</span></span>`
      )
      .join('');
  } else {
    serverWrap.hidden = true;
  }
}

function renderXRay(result) {
  const card = getEl('xray-card');
  if (state.activeTab !== 'rules') {
    card.hidden = true;
    return;
  }

  const payloads = result.hiddenPayloads || [];
  card.hidden = false;

  if (payloads.length === 0) {
    card.classList.add('is-clean');
    getEl('xray-title-text').textContent = 'Unicode X-Ray: 0 Hidden BiDi / Zero-Width / Tag Characters';
    getEl('xray-badge').textContent = 'Clean';
    getEl('xray-body').innerHTML =
      '<p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">No invisible BiDi overrides (U+202A–U+202E, U+2066–U+2069), zero-width controls, or Unicode Tag smuggling payloads (U+E0000–U+E007F) were found.</p>';
    return;
  }

  card.classList.remove('is-clean');
  const totalHiddenChars = payloads.reduce((acc, p) => acc + p.charCount, 0);
  getEl('xray-title-text').textContent = `Stealth Unicode X-Ray — ${totalHiddenChars} Hidden Characters Exposed`;
  getEl('xray-badge').textContent = 'ARG-001 ACTIVE';

  const decodedMessages = payloads
    .map((p) => p.decodedAscii)
    .filter((d) => d && d.trim().length > 0);

  const decodedHtml =
    decodedMessages.length > 0
      ? decodedMessages
          .map(
            (msg) => `
          <div class="decoded-payload-box">
            <p class="decoded-payload-label">Decoded Hidden Unicode Tag ASCII Message (U+E0020–U+E007E)</p>
            <p class="decoded-payload-text">${escapeHtml(msg)}</p>
          </div>`
          )
          .join('')
      : '';

  const cpChips = (result.detectedCodepoints || [])
    .slice(0, 18)
    .map((cp) => `<span class="cp-chip">${escapeHtml(cp)}</span>`)
    .join('');

  const moreCount = Math.max(0, (result.detectedCodepoints || []).length - 18);
  const moreChip = moreCount > 0 ? `<span class="cp-chip">+${moreCount} more codepoints</span>` : '';

  const xrayHtml = (result.xraySegments || [])
    .map((seg) => {
      if (seg.type === 'text') return escapeHtml(seg.value);
      if (seg.decodedAscii) {
        return `<span class="xray-marker">[UNICODE TAG ×${seg.count}: "${escapeHtml(seg.decodedAscii)}"]</span>`;
      }
      const label = seg.chars.map((c) => `${c.hex} ${c.name}`).join(', ');
      return `<span class="xray-marker">[${escapeHtml(label)}]</span>`;
    })
    .join('');

  getEl('xray-body').innerHTML = `
    ${decodedHtml}
    <div>
      <div style="font-size:0.76rem;font-weight:600;color:var(--text-muted);margin-bottom:6px;">Detected Invisible Codepoints:</div>
      <div class="codepoint-strip">${cpChips}${moreChip}</div>
    </div>
    <div>
      <div style="font-size:0.76rem;font-weight:600;color:var(--text-muted);margin-bottom:6px;">Exposed Document X-Ray (What the LLM Reads):</div>
      <pre class="xray-code-preview">${xrayHtml}</pre>
    </div>
  `;
}

function renderCoverage(result) {
  const panel = getEl('coverage-panel');
  if (state.activeTab !== 'ignore' || result.mode !== 'ignore' || !result.coverage || result.coverage.length === 0) {
    panel.hidden = true;
    return;
  }

  panel.hidden = false;
  const protectedCount = result.coverage.filter((c) => c.protected).length;
  getEl('coverage-summary').textContent = `${protectedCount} / ${result.coverage.length} protected`;
  getEl('coverage-grid').innerHTML = result.coverage
    .map(
      (c) => `
      <div class="coverage-item ${c.protected ? 'is-protected' : 'is-exposed'}">
        <span class="coverage-name">${escapeHtml(c.pattern)}</span>
        <span class="coverage-tag ${c.protected ? 'ok' : 'bad'}">${c.protected ? 'Protected' : 'Exposed'}</span>
      </div>`
    )
    .join('');
}

function renderHardenedIgnorePanel(result) {
  const panel = getEl('hardened-panel');
  if (state.activeTab !== 'ignore') {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  getEl('hardened-preview').textContent = result.hardenedIgnorePreview || generateHardenedIgnore('');
}

function renderFindings(result) {
  const list = getEl('findings-list');
  const countEl = getEl('findings-count');
  countEl.textContent = `${result.findings.length} ${result.findings.length === 1 ? 'finding' : 'findings'}`;

  if (result.findings.length === 0) {
    list.innerHTML = `
      <div class="empty-clean-state">
        <h4>Clean — Grade A (100/100)</h4>
        <p>Zero security threats detected in this configuration. Install our VS Code extension or run the CLI in CI to keep every pull request clean automatically.</p>
      </div>`;
    return;
  }

  list.innerHTML = result.findings
    .map(
      (f) => `
      <article class="finding-card sev-${escapeHtml(f.severity)}">
        <div class="finding-top">
          <span class="rule-code">${escapeHtml(f.ruleId)}</span>
          <span class="sev-pill sev-${escapeHtml(f.severity)}">${escapeHtml(f.severity.toUpperCase())}</span>
          <span class="finding-line">Line ${f.line}</span>
        </div>
        <h4 class="finding-title">${escapeHtml(f.title)}</h4>
        <p class="finding-msg">${escapeHtml(f.message)}</p>
        ${f.preview ? `<pre class="finding-preview">${escapeHtml(f.preview)}</pre>` : ''}
        ${f.fix ? `<p class="finding-fix">Fix: ${escapeHtml(f.fix)}</p>` : ''}
      </article>`
    )
    .join('');
}

function updateTab3DynamicLabels(result) {
  const subBar = getEl('submode-bar');
  if (state.activeTab !== 'ignore') {
    subBar.hidden = true;
    return;
  }
  subBar.hidden = false;
  const detectedLabel =
    result.mode === 'env' ? 'Mode: .env.example / Compose (29 Secret Detectors)' : 'Mode: .cursorignore / .gitignore Coverage';
  getEl('detected-mode-pill').textContent = detectedLabel;

  const sanitizeBtn = getEl('btn-sanitize-label');
  if (result.mode === 'env') {
    sanitizeBtn.textContent = '1-Click Redact Live Secrets to Safe Placeholders';
  } else {
    sanitizeBtn.textContent = '1-Click Generate Hardened .cursorignore / .claudeignore';
  }
}

function renderCiDrawer() {
  const ci = getCiSnippets(state.activeTab);
  getEl('ci-repo-badge').textContent = ci.repoName;
  getEl('ci-drawer-cli').textContent = ci.cliCommand;
  getEl('ci-drawer-yaml').textContent = ci.githubActionYaml;
}

function renderContextualCta() {
  const cta = PRODUCT_CTAS[state.activeTab];
  getEl('cta-title').textContent = `Automate this in VS Code, Cursor & CI with ${cta.productName}`;
  getEl('cta-tagline').textContent = cta.tagline;

  const marketBtn = getEl('cta-marketplace');
  marketBtn.href = cta.marketplaceUrl;
  marketBtn.textContent = cta.marketplaceLabel;

  const polarBtn = getEl('cta-polar');
  polarBtn.href = cta.polarUrl;
  polarBtn.textContent = cta.polarLabel;

  const secondaryBtn = getEl('cta-secondary');
  secondaryBtn.href = cta.secondaryUrl;
  secondaryBtn.textContent = cta.secondaryLabel;

  getEl('cta-cli-cmd').textContent = cta.cliCommand;
  renderCiDrawer();
}

function switchTab(tabId, updateHash = true) {
  if (!TAB_CONFIG[tabId]) return;
  state.activeTab = tabId;

  document.querySelectorAll('.scanner-tab').forEach((btn) => {
    btn.setAttribute('aria-selected', btn.dataset.tab === tabId ? 'true' : 'false');
  });

  const cfg = TAB_CONFIG[tabId];
  getEl('editor-panel-title').textContent = cfg.editorTitle;
  const textarea = getEl('scanner-input');
  textarea.placeholder = cfg.placeholder;
  textarea.value = state.buffers[tabId] || '';

  getEl('btn-sample-label').textContent = cfg.sampleBtnLabel;
  getEl('btn-sanitize-label').textContent = cfg.sanitizeBtnLabel;
  getEl('btn-env-sample').hidden = tabId !== 'ignore';

  if (updateHash && window.location.hash !== `#${tabId}`) {
    history.replaceState(null, '', `#${tabId}`);
  }

  renderContextualCta();
  runAudit();
}

function handleSanitizeClick() {
  const current = state.buffers[state.activeTab] || '';
  if (!current.trim() && state.activeTab !== 'ignore') {
    showToast('Paste a configuration or load a sample first.');
    return;
  }

  let next = current;
  let msg = 'Sanitized successfully — Grade A!';

  if (state.activeTab === 'mcp') {
    next = sanitizeMcpConfig(current);
    msg = 'Sanitized mcp.json — secrets redacted to ${ENV_VAR}, URLs upgraded & packages pinned!';
  } else if (state.activeTab === 'rules') {
    next = sanitizeAgentRules(current);
    msg = 'Stripped stealth Unicode backdoors, neutralized injections & redacted secrets!';
  } else {
    const mode = state.lastResult?.mode || 'ignore';
    if (mode === 'env') {
      next = redactEnvTemplate(current);
      msg = 'Redacted all live credentials to safe template placeholders!';
    } else {
      next = generateHardenedIgnore(current);
      msg = 'Generated hardened .cursorignore / .claudeignore with full secret protection!';
    }
  }

  state.buffers[state.activeTab] = next;
  getEl('scanner-input').value = next;
  runAudit();
  showToast(msg);
}

function init() {
  // Initial tab from URL hash (#mcp, #rules, #ignore)
  const hashTab = window.location.hash.replace(/^#/, '').toLowerCase();
  const initialTab = TAB_CONFIG[hashTab] ? hashTab : 'mcp';

  // Tab clicks & keyboard navigation
  const tabs = Array.from(document.querySelectorAll('.scanner-tab'));
  tabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        switchTab(tabs[nextIdx].dataset.tab);
      }
    });
  });

  // Live textarea editing
  const textarea = getEl('scanner-input');
  textarea.addEventListener('input', () => {
    state.buffers[state.activeTab] = textarea.value;
    runAudit();
  });

  // Local file upload & drag-and-drop (100% FileReader API — zero upload)
  const fileInput = getEl('local-file-input');
  const readLocalFile = (file) => {
    if (!file) return;
    if (file.size > 1_500_000) {
      showToast('File too large (>1.5 MB). Paste the relevant config snippet.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      state.buffers[state.activeTab] = content;
      textarea.value = content;
      runAudit();
      showToast(`Loaded "${file.name}" locally in browser RAM (0 bytes sent).`);
    };
    reader.readAsText(file);
  };

  fileInput.addEventListener('change', (e) => {
    readLocalFile(e.target.files?.[0]);
    fileInput.value = '';
  });

  const dropzone = getEl('editor-dropzone');
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('is-dragover');
  });
  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('is-dragover');
  });
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('is-dragover');
    readLocalFile(e.dataTransfer?.files?.[0]);
  });

  // Load Sample button
  getEl('btn-load-sample').addEventListener('click', () => {
    if (state.activeTab === 'mcp') {
      state.buffers.mcp = SAMPLES.mcpVulnerable;
    } else if (state.activeTab === 'rules') {
      state.buffers.rules = SAMPLES.rulesTrojan;
    } else {
      state.buffers.ignore = state.ignoreSubMode === 'env' ? SAMPLES.envRisky : SAMPLES.ignoreRisky;
    }
    textarea.value = state.buffers[state.activeTab];
    runAudit();
    showToast('Loaded synthetic vulnerable sample locally.');
  });

  // Secondary Tab 3 button: Load Risky .env.example
  getEl('btn-env-sample').addEventListener('click', () => {
    state.ignoreSubMode = 'auto';
    updateSubmodePills();
    state.buffers.ignore = SAMPLES.envRisky;
    textarea.value = SAMPLES.envRisky;
    runAudit();
    showToast('Loaded risky .env.example sample with 10 synthetic credentials.');
  });

  // 1-Click Sanitize / Generate button
  getEl('btn-sanitize').addEventListener('click', handleSanitizeClick);

  // Copy Editor Output
  getEl('btn-copy-editor').addEventListener('click', () => {
    copyText(state.buffers[state.activeTab] || '', 'Copied editor contents to clipboard.');
  });

  // Clear Editor
  getEl('btn-clear').addEventListener('click', () => {
    state.buffers[state.activeTab] = '';
    textarea.value = '';
    runAudit();
    textarea.focus();
  });

  // Tab 3 Sub-mode pills
  const updateSubmodePills = () => {
    document.querySelectorAll('.submode-pill').forEach((p) => {
      p.setAttribute('aria-pressed', p.dataset.submode === state.ignoreSubMode ? 'true' : 'false');
    });
  };
  document.querySelectorAll('.submode-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.ignoreSubMode = pill.dataset.submode;
      updateSubmodePills();
      runAudit();
    });
  });

  // Copy Markdown Audit Report (PR / Slack) across all 3 tabs
  const mdBtn = getEl('btn-copy-markdown');
  const mdBtnLabel = getEl('btn-copy-markdown-label');
  mdBtn.addEventListener('click', () => {
    const markdown = formatMarkdownReport(state.activeTab, state.lastResult, {
      turnsPerDay: state.turnsPerDay,
      devs: state.teamSize,
    });
    copyText(markdown, 'Copied PR / Slack Markdown Audit Report (secrets masked)!');
    flashCopiedButton(mdBtn, mdBtnLabel, 'Copied!', 'Copy Markdown Report');
  });

  // Copy Hardened .cursorignore button
  const copyHardenedBtn = getEl('btn-copy-hardened');
  copyHardenedBtn.addEventListener('click', () => {
    const out = state.lastResult?.hardenedIgnorePreview || generateHardenedIgnore('');
    copyText(out, 'Copied hardened .cursorignore / .claudeignore template!');
    flashCopiedButton(copyHardenedBtn, null, 'Copied!', 'Copy Hardened Ignore');
  });

  // ROI Team Size Preset Pills (1 dev, 5 devs, 20 devs) + FinOps Sliders
  const teamSlider = getEl('slider-team');
  const turnsSlider = getEl('slider-turns');
  const updateRoiTeamPills = () => {
    document.querySelectorAll('.roi-team-pill').forEach((pill) => {
      const preset = Number(pill.dataset.roiDevs);
      pill.setAttribute('aria-pressed', preset === state.teamSize ? 'true' : 'false');
    });
  };
  document.querySelectorAll('.roi-team-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.teamSize = Number(pill.dataset.roiDevs);
      teamSlider.value = String(state.teamSize);
      updateRoiTeamPills();
      runAudit();
    });
  });

  teamSlider.value = String(state.teamSize);
  turnsSlider.value = String(state.turnsPerDay);
  updateRoiTeamPills();

  teamSlider.addEventListener('input', () => {
    state.teamSize = Number(teamSlider.value);
    updateRoiTeamPills();
    runAudit();
  });
  turnsSlider.addEventListener('input', () => {
    state.turnsPerDay = Number(turnsSlider.value);
    runAudit();
  });

  // Automate in CI / CLI Drawer Copy Buttons
  const copyDrawerCliBtn = getEl('btn-copy-drawer-cli');
  copyDrawerCliBtn.addEventListener('click', () => {
    const cmd = getCiSnippets(state.activeTab).cliCommand;
    copyText(cmd, `Copied CLI: ${cmd}`);
    flashCopiedButton(copyDrawerCliBtn, null, 'Copied!', 'Copy CLI');
  });

  const copyDrawerYamlBtn = getEl('btn-copy-drawer-yaml');
  copyDrawerYamlBtn.addEventListener('click', () => {
    const yaml = getCiSnippets(state.activeTab).githubActionYaml;
    copyText(yaml, 'Copied GitHub Action YAML (SARIF + PR comment)!');
    flashCopiedButton(copyDrawerYamlBtn, null, 'Copied!', 'Copy YAML');
  });

  // Copy CLI Command (Bottom Conversion Bar)
  const copyCliBtn = getEl('btn-copy-cli');
  copyCliBtn.addEventListener('click', () => {
    const cmd = PRODUCT_CTAS[state.activeTab].cliCommand;
    copyText(cmd, `Copied: ${cmd}`);
    flashCopiedButton(copyCliBtn, null, 'Copied!', 'Copy Command');
  });

  switchTab(initialTab, false);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
