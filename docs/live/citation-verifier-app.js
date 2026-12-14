// Webin Studio — Live AI Citation Hallucination Verifier, OpenAlex 250M+ Papers,
// NCBI PubMed & arXiv Research Intelligence Playground (#12 — Historic 100th Paid API Milestone!)
// Connects directly to webinstudio-sci-citation-api.thenthenthen.workers.dev
// (zero-signup /v1/preview/sci/* or full /v1/sci/* with instant free WEBIN_TRIAL_... or Polar X-Webin-Api-Key in memory).

export const SCI_API_ORIGIN = 'https://webinstudio-sci-citation-api.thenthenthen.workers.dev';

export const SCI_CTAS = {
  rapidApiUrl: 'https://rapidapi.com/organization/webinstudio-plugins',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/marketplace',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/sci-citation-verifier',
  registryId: 'io.github.webinstudio-plugins/sci-citation-intel-mcp@1.0.0',
};

export const VERIFY_PRESETS = [
  {
    id: 'exact',
    label: 'Verified Exact (Nature 2015)',
    doi: '10.1038/nature14539',
    title: '',
    author: '',
    year: '',
  },
  {
    id: 'retracted',
    label: 'Retracted Warning (Lancet 1998)',
    doi: '10.1016/S0140-6736(97)11096-0',
    title: '',
    author: '',
    year: '',
  },
  {
    id: 'fake',
    label: 'Hallucinated Fake Citation',
    doi: '',
    title: 'Quantum Hyperdimensional Blockchain Neurology 2099',
    author: 'FakeAuthor',
    year: '2025',
  },
  {
    id: 'mismatch',
    label: 'Mismatched DOI + Title',
    doi: '10.1038/nature14539',
    title: 'Quantum Hyperdimensional Neural Compiler 2029',
    author: '',
    year: '',
  },
];

export const SEARCH_PRESETS = [
  'attention is all you need',
  'CRISPR gene editing',
  'retrieval augmented generation',
  'GLP-1 receptor agonist',
];

export const AUTHOR_PRESETS = [
  'Yoshua Bengio',
  'Geoffrey Hinton',
  'Jennifer Doudna',
  'Yann LeCun',
];

export const PUBMED_PRESETS = [
  'semaglutide',
  'CRISPR sickle cell',
  'CAR-T cell therapy',
  'mRNA cancer vaccine',
];

export const ARXIV_PRESETS = ['cs.AI', 'cs.LG', 'cs.CL', 'q-bio.BM'];

export const FRONTIER_PRESETS = [
  'GLP-1 receptor agonist',
  'agentic AI',
  'solid-state battery',
  'quantum error correction',
];

export const FALLBACK_VERIFY_CITATION = {
  preview: true,
  endpoint: '/v1/sci/verify-citation',
  data: {
    ok: true,
    source: 'CrossRef API + OpenAlex 250M+ Scholarly Works API (Offline Snapshot)',
    query: { doi: '10.1038/nature14539', title: null, author: null, year: null },
    citationVerdict: 'VERIFIED_EXACT',
    matchConfidence: 100,
    titleSimilarity: 1,
    tokenJaccard: 1,
    isRetracted: false,
    retractionDetails: null,
    canonicalDoi: '10.1038/nature14539',
    canonicalTitle: 'Deep learning',
    authors: ['Yann LeCun', 'Yoshua Bengio', 'Geoffrey E. Hinton'],
    publicationYear: 2015,
    venue: 'Nature',
    citedByCount: 113971,
    openAccessPdfUrl: 'https://hal.science/hal-04206682v1/file/Lecun2015.pdf',
    openAlexId: 'https://openalex.org/W2919115771',
    checks: {
      doiResolved: true,
      titleMatched: null,
      authorMatched: null,
      yearMatched: null,
      isRetracted: false,
    },
    verificationReasons: [
      'DOI 10.1038/nature14539 resolved directly in official scholarly registry (crossref+openalex).',
    ],
    closestCandidate: null,
    candidatesChecked: 2,
    previewTruncated: true,
  },
};

export const FALLBACK_PAPER_SEARCH = {
  preview: true,
  endpoint: '/v1/sci/paper-search',
  data: {
    ok: true,
    source: 'OpenAlex 250M+ Scholarly Works API (Offline Snapshot)',
    query: 'attention is all you need',
    filters: { fromYear: null, openAccessOnly: false },
    sort: 'cited_by_count',
    totalCount: 1265857,
    returnedCount: 3,
    papers: [
      {
        openAlexId: 'https://openalex.org/W2919115771',
        title: 'Deep learning',
        authors: ['Yann LeCun', 'Yoshua Bengio', 'Geoffrey E. Hinton'],
        year: 2015,
        venue: 'Nature',
        doi: '10.1038/nature14539',
        citedByCount: 113971,
        isRetracted: false,
        openAccessUrl: 'https://hal.science/hal-04206682v1/file/Lecun2015.pdf',
        concepts: ['Deep learning', 'Artificial intelligence'],
      },
      {
        openAlexId: null,
        title: 'Is Attention All You Need?',
        authors: ['Patrick Mineault'],
        year: 2025,
        venue: 'From Human Attention to Computational Attention',
        doi: '10.1007/978-3-031-84300-6_13',
        citedByCount: 58,
        isRetracted: false,
        openAccessUrl: null,
        concepts: [],
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_AUTHOR_PROFILE = {
  preview: true,
  endpoint: '/v1/sci/author-profile',
  data: {
    ok: true,
    source: 'OpenAlex Authors API (Offline Snapshot)',
    query: 'Yoshua Bengio',
    totalCount: 3,
    returnedCount: 2,
    topAuthor: {
      openAlexId: 'https://openalex.org/A5086198262',
      displayName: 'Yoshua Bengio',
      orcid: 'https://orcid.org/0000-0002-9322-3515',
      worksCount: 1382,
      citedByCount: 774060,
      hIndex: 241,
      i10Index: 869,
      twoYearMeanCitedness: 33.78,
      lastKnownInstitutions: [
        { name: 'Canadian Institute for Advanced Research', countryCode: 'CA', type: 'facility' },
        { name: 'Mila - Quebec Artificial Intelligence Institute', countryCode: 'CA', type: 'facility' },
      ],
      countsByYear: [
        { year: 2026, worksCount: 42, citedByCount: 68120 },
        { year: 2025, worksCount: 55, citedByCount: 84210 },
      ],
    },
    authors: [
      {
        openAlexId: 'https://openalex.org/A5086198262',
        displayName: 'Yoshua Bengio',
        orcid: 'https://orcid.org/0000-0002-9322-3515',
        worksCount: 1382,
        citedByCount: 774060,
        hIndex: 241,
        i10Index: 869,
        twoYearMeanCitedness: 33.78,
        lastKnownInstitutions: [
          { name: 'Mila - Quebec Artificial Intelligence Institute', countryCode: 'CA', type: 'facility' },
        ],
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_PUBMED_CLINICAL = {
  preview: true,
  endpoint: '/v1/sci/pubmed-clinical',
  data: {
    ok: true,
    source: 'NCBI PubMed E-utilities (Offline Snapshot)',
    query: 'semaglutide',
    sort: 'date',
    totalMatchingCount: 6333,
    returnedCount: 2,
    articles: [
      {
        pmid: '43181990',
        title:
          'Semaglutide and Tirzepatide in Adults with Type 1 Diabetes: A Systematic Review and Single-Arm Meta-Analysis.',
        authors: ['Chiappa GR', 'Agarwal S', 'Chagas GCL'],
        journal: 'Diabetes technology & therapeutics',
        journalAbbrev: 'Diabetes Technol Ther',
        pubDate: '2026 Dec 13',
        doi: '10.1177/15209156261510520',
        pmcId: null,
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/43181990/',
      },
      {
        pmid: '43181768',
        title: 'Comparative effectiveness of GLP-1 receptor agonists in real-world cohorts.',
        authors: ['Smith J', 'Lee K'],
        journal: 'BMC Medicine',
        journalAbbrev: 'BMC Med',
        pubDate: '2026 Sep 23',
        doi: '10.1186/s12916-026-05219-7',
        pmcId: null,
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/43181768/',
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_ARXIV_RADAR = {
  preview: true,
  endpoint: '/v1/sci/arxiv-radar',
  data: {
    ok: true,
    source: 'arXiv Official Atom API (Offline Snapshot)',
    category: 'cs.AI',
    query: null,
    totalResults: 219071,
    returnedCount: 2,
    preprints: [
      {
        arxivId: '2612.19037v1',
        title: 'SCHetch: Benchmarking VLMs for Verifiable PCB Schematic Reconstruction from Images',
        authors: ['Qinpei Luo', 'Ruichun Ma', 'Xinyu Zhang', 'Lili Qiu'],
        published: '2026-12-11T18:59:57Z',
        updated: '2026-12-11T18:59:57Z',
        primaryCategory: 'cs.CV',
        categories: ['cs.CV', 'cs.AI'],
        pdfUrl: 'https://arxiv.org/pdf/2612.19037v1',
        absUrl: 'https://arxiv.org/abs/2612.19037v1',
        abstractSnippet: 'Vision-language models benchmark for verifiable printed circuit board reconstruction.',
      },
      {
        arxivId: '2612.19034v1',
        title: 'PLAMI: Efficient Robot Agents for Long-Horizon Manipulation',
        authors: ['Sara Pieri', 'Paul Pacaud'],
        published: '2026-12-11T18:45:00Z',
        updated: '2026-12-11T18:45:00Z',
        primaryCategory: 'cs.RO',
        categories: ['cs.RO', 'cs.AI'],
        pdfUrl: 'https://arxiv.org/pdf/2612.19034v1',
        absUrl: 'https://arxiv.org/abs/2612.19034v1',
        abstractSnippet: 'Long-horizon autonomous agent planning benchmarks.',
      },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_TOPIC_FRONTIER = {
  preview: true,
  endpoint: '/v1/sci/topic-frontier',
  data: {
    ok: true,
    source: 'OpenAlex 250M+ Works + arXiv Preprints + NCBI PubMed Clinical Literature (Offline Snapshot)',
    topic: 'GLP-1 receptor agonist',
    totalAcademicSignals: 710455,
    frontierMaturity: 'ESTABLISHED_FRONTIER',
    domainProfile: 'BIOMEDICAL_CLINICAL',
    signalBreakdown: {
      openAlexWorksTotal: 689095,
      arxivPreprintsTotal: 10,
      pubmedClinicalTotal: 21350,
      sourcesSucceeded: ['openalex', 'arxiv', 'pubmed'],
      sourcesFailed: [],
    },
    highlights: [
      'Detected 710,455 total academic signals across 3/3 live scholarly repositories (ESTABLISHED_FRONTIER, BIOMEDICAL_CLINICAL).',
    ],
    topCitedFoundationalPapers: [
      {
        title: 'GLP-1 Receptor Agonist and Dual Agonist Outcomes in Diabetic Kidney Disease',
        year: 2025,
        venue: 'Diabetes',
        doi: '10.2337/db25-1857-LB',
        citedByCount: 42,
      },
    ],
    newestArxivPreprints: [
      {
        arxivId: '2610.35180v1',
        title: 'Shape-Preserving Treatment Effects for Functional Outcomes',
        published: '2026-10-26T00:00:00Z',
        primaryCategory: 'stat.AP',
        pdfUrl: 'https://arxiv.org/pdf/2610.35180v1',
      },
    ],
    latestPubMedClinicalPapers: [
      {
        pmid: '43181990',
        title: 'Semaglutide and Tirzepatide in Adults with Type 1 Diabetes: Systematic Review.',
        journalAbbrev: 'Diabetes Technol Ther',
        pubDate: '2026 Dec 13',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/43181990/',
      },
    ],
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

export function unwrapSciPayload(payload) {
  const data =
    payload && typeof payload.data === 'object' && payload.data !== null
      ? payload.data
      : payload || {};
  const isTruncated = Boolean(payload?.preview || data?.previewTruncated);
  return { data, isTruncated, upgrade: payload?._upgrade || null };
}

export function formatInt(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return Math.round(n).toLocaleString('en-US');
}

export function formatPct(val, digits = 1) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  const pct = n >= 0 && n <= 1 ? n * 100 : n;
  return `${pct.toFixed(digits)}%`;
}

export function formatFloat(val, digits = 2) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(digits);
}

export function formatIsoDate(val) {
  if (!val) return '—';
  const s = String(val).trim();
  return s.length >= 10 ? s.slice(0, 10) : s;
}

export function citationBannerClass(verdict) {
  const v = String(verdict || '').toUpperCase();
  if (v === 'VERIFIED_EXACT' || v === 'VERIFIED_TITLE_MATCH') return 'verdict-CLEAR';
  if (v === 'RETRACTED_PAPER_WARNING' || v === 'LIKELY_HALLUCINATED_FAKE') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function citationPillClass(verdict) {
  const v = String(verdict || '').toUpperCase();
  if (v === 'VERIFIED_EXACT' || v === 'VERIFIED_TITLE_MATCH') return 'signal-buy';
  if (v === 'RETRACTED_PAPER_WARNING' || v === 'LIKELY_HALLUCINATED_FAKE') return 'signal-sell';
  return 'signal-warn';
}

export function frontierBannerClass(maturity) {
  const m = String(maturity || '').toUpperCase();
  if (m === 'ESTABLISHED_FRONTIER' || m === 'HIGH_VELOCITY_FRONTIER') return 'verdict-CLEAR';
  if (m === 'EMERGING_FRONTIER') return 'verdict-REVIEW';
  return 'verdict-REVIEW';
}

export function buildSciEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/sci/' : '/v1/preview/sci/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  const qs = sp.toString();
  return `${SCI_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function renderVerifyAuditRows(data) {
  const d = data || {};
  const authorsStr = Array.isArray(d.authors) && d.authors.length ? d.authors.join(', ') : '—';
  const rows = [
    ['Canonical Title', d.canonicalTitle || 'No verified canonical paper matched'],
    ['Canonical DOI', d.canonicalDoi || '—'],
    ['Authors', authorsStr],
    ['Publication Year & Venue', `${d.publicationYear ?? '—'} · ${d.venue || '—'}`],
    [
      'Title Similarity / Jaccard',
      `${formatPct(d.titleSimilarity)} similarity · ${formatPct(d.tokenJaccard)} token Jaccard`,
    ],
    [
      'Retraction Status',
      d.isRetracted
        ? `RETRACTED (${(d.retractionDetails?.sources || ['official registry']).join(', ')}; Notice DOI: ${d.retractionDetails?.noticeDoi || '—'})`
        : 'CLEAN — Not retracted in CrossRef or OpenAlex',
    ],
  ];
  if (d.closestCandidate && !d.canonicalDoi) {
    rows.push([
      'Closest Real Candidate (Rejected)',
      `${d.closestCandidate.title || '—'} (${d.closestCandidate.year ?? '—'} · DOI: ${d.closestCandidate.doi || '—'})`,
    ]);
  }
  const reasons = Array.isArray(d.verificationReasons) ? d.verificationReasons : [];
  for (const reason of reasons) {
    rows.push(['Verification Check', String(reason || '—')]);
  }
  return rows
    .map(
      ([label, val]) => `<tr>
      <td style="font-weight:700;color:var(--text);white-space:nowrap;">${escapeHtml(label)}</td>
      <td class="mono" style="color:var(--text-secondary);word-break:break-word;">${escapeHtml(val)}</td>
    </tr>`
    )
    .join('');
}

export function renderPaperSearchRows(papers) {
  const list = Array.isArray(papers) ? papers : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No matching scholarly works found.</td></tr>';
  }
  return list
    .map((p) => {
      const authors = Array.isArray(p.authors) && p.authors.length ? p.authors.slice(0, 3).join(', ') : '—';
      const statusCell = p.isRetracted
        ? '<span class="signal-pill signal-sell">RETRACTED</span>'
        : `<span class="mono" style="color:var(--sky-bright);">${escapeHtml(p.doi || '—')}</span>`;
      return `<tr>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(p.year ?? '—')}</td>
        <td class="td-num pos-num" style="font-weight:700;">${escapeHtml(formatInt(p.citedByCount))}</td>
        <td style="font-weight:600;color:var(--text);">${escapeHtml(p.title || '—')}</td>
        <td style="color:var(--text-secondary);">${escapeHtml(authors)}<br><span class="mono" style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(p.venue || '—')}</span></td>
        <td>${statusCell}</td>
      </tr>`;
    })
    .join('');
}

export function renderAuthorProfileRows(authors) {
  const list = Array.isArray(authors) ? authors : [];
  if (list.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:16px;">No matching researcher profiles returned.</td></tr>';
  }
  return list
    .map((a) => {
      const inst = Array.isArray(a.lastKnownInstitutions) && a.lastKnownInstitutions[0]?.name
        ? a.lastKnownInstitutions[0].name
        : '—';
      return `<tr>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(a.displayName || '—')}</td>
        <td class="td-num pos-num" style="font-weight:700;">${escapeHtml(formatInt(a.hIndex))}</td>
        <td class="td-num">${escapeHtml(formatInt(a.i10Index))}</td>
        <td class="td-num">${escapeHtml(formatInt(a.worksCount))}</td>
        <td class="td-num pos-num">${escapeHtml(formatInt(a.citedByCount))}</td>
        <td style="color:var(--text-secondary);">${escapeHtml(inst)}</td>
      </tr>`;
    })
    .join('');
}

export function renderPubMedRows(articles) {
  const list = Array.isArray(articles) ? articles : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No PubMed clinical articles returned.</td></tr>';
  }
  return list
    .map((art) => {
      const authors = Array.isArray(art.authors) && art.authors.length ? art.authors.slice(0, 3).join(', ') : '—';
      return `<tr>
        <td class="mono" style="font-weight:700;color:var(--sky-bright);">${escapeHtml(art.pmid || '—')}</td>
        <td class="mono" style="color:var(--text-secondary);white-space:nowrap;">${escapeHtml(art.pubDate || '—')}</td>
        <td style="font-weight:600;color:var(--text);">${escapeHtml(art.title || '—')}<br><span style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(authors)}</span></td>
        <td style="color:var(--text-secondary);">${escapeHtml(art.journalAbbrev || art.journal || '—')}</td>
        <td class="mono" style="color:var(--emerald-bright);">${escapeHtml(art.doi || '—')}</td>
      </tr>`;
    })
    .join('');
}

export function renderArxivRows(preprints) {
  const list = Array.isArray(preprints) ? preprints : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No arXiv preprints returned.</td></tr>';
  }
  return list
    .map((pre) => {
      const authors = Array.isArray(pre.authors) && pre.authors.length ? pre.authors.slice(0, 3).join(', ') : '—';
      return `<tr>
        <td class="mono" style="font-weight:700;color:var(--sky-bright);white-space:nowrap;">${escapeHtml(pre.arxivId || '—')}</td>
        <td class="mono" style="color:var(--text-secondary);white-space:nowrap;">${escapeHtml(formatIsoDate(pre.published))}</td>
        <td><span class="signal-pill signal-buy">${escapeHtml(pre.primaryCategory || 'arXiv')}</span></td>
        <td style="font-weight:600;color:var(--text);">${escapeHtml(pre.title || '—')}</td>
        <td style="color:var(--text-secondary);">${escapeHtml(authors)}</td>
      </tr>`;
    })
    .join('');
}

export function renderTopicFrontierRows(data) {
  const d = data || {};
  const rows = [];
  for (const p of Array.isArray(d.topCitedFoundationalPapers) ? d.topCitedFoundationalPapers : []) {
    rows.push(`<tr>
      <td><span class="signal-pill signal-buy">OpenAlex</span></td>
      <td class="mono" style="color:var(--text-secondary);">${escapeHtml(p.year ?? '—')}</td>
      <td style="font-weight:600;color:var(--text);">${escapeHtml(p.title || '—')}</td>
      <td class="mono" style="color:var(--emerald-bright);">${escapeHtml(`${formatInt(p.citedByCount)} citations`)}</td>
    </tr>`);
  }
  for (const pre of Array.isArray(d.newestArxivPreprints) ? d.newestArxivPreprints : []) {
    rows.push(`<tr>
      <td><span class="signal-pill signal-warn">arXiv</span></td>
      <td class="mono" style="color:var(--text-secondary);">${escapeHtml(formatIsoDate(pre.published))}</td>
      <td style="font-weight:600;color:var(--text);">${escapeHtml(pre.title || '—')}</td>
      <td class="mono" style="color:var(--sky-bright);">${escapeHtml(pre.arxivId || '—')}</td>
    </tr>`);
  }
  for (const art of Array.isArray(d.latestPubMedClinicalPapers) ? d.latestPubMedClinicalPapers : []) {
    rows.push(`<tr>
      <td><span class="signal-pill signal-neutral">PubMed</span></td>
      <td class="mono" style="color:var(--text-secondary);">${escapeHtml(art.pubDate || '—')}</td>
      <td style="font-weight:600;color:var(--text);">${escapeHtml(art.title || '—')}</td>
      <td class="mono" style="color:var(--sky-bright);">${escapeHtml(`PMID ${art.pmid || '—'}`)}</td>
    </tr>`);
  }
  if (rows.length === 0) {
    return '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:16px;">No topic frontier records returned.</td></tr>';
  }
  return rows.join('');
}

export function getSciCodeSnippets(state = {}) {
  const verifyDoi = String(state.verifyDoi || '').trim();
  const verifyTitle = String(state.verifyTitle || '').trim();
  const verifyAuthor = String(state.verifyAuthor || '').trim();
  const verifyYear = String(state.verifyYear || '').trim();
  const searchQuery = String(state.searchQuery || 'attention is all you need').trim();
  const authorQuery = String(state.authorQuery || 'Yoshua Bengio').trim();
  const pubmedQuery = String(state.pubmedQuery || 'semaglutide').trim();
  const arxivCat = String(state.arxivCat || 'cs.AI').trim();
  const frontierTopic = String(state.frontierTopic || 'GLP-1 receptor agonist').trim();
  const keyPlaceholder = state.apiKey ? String(state.apiKey).trim() : 'WEBIN_TRIAL_OR_POLAR_KEY';

  const verifySp = new URLSearchParams();
  if (verifyDoi) verifySp.set('doi', verifyDoi);
  if (verifyTitle) verifySp.set('title', verifyTitle);
  if (verifyAuthor) verifySp.set('author', verifyAuthor);
  if (verifyYear) verifySp.set('year', verifyYear);
  if (!verifyDoi && !verifyTitle) verifySp.set('doi', '10.1038/nature14539');
  const verifyQs = verifySp.toString();

  return {
    curl: `# 1. Zero-Signup Free Live Previews (no key required)
curl -sS "${SCI_API_ORIGIN}/v1/preview/sci/verify-citation?${verifyQs}"
curl -sS "${SCI_API_ORIGIN}/v1/preview/sci/paper-search?query=${encodeURIComponent(searchQuery)}"
curl -sS "${SCI_API_ORIGIN}/v1/preview/sci/author-profile?query=${encodeURIComponent(authorQuery)}"
curl -sS "${SCI_API_ORIGIN}/v1/preview/sci/pubmed-clinical?query=${encodeURIComponent(pubmedQuery)}"
curl -sS "${SCI_API_ORIGIN}/v1/preview/sci/arxiv-radar?category=${encodeURIComponent(arxivCat)}"
curl -sS "${SCI_API_ORIGIN}/v1/preview/sci/topic-frontier?topic=${encodeURIComponent(frontierTopic)}"

# 2. Mint an Instant Free 25-Call Cross-Gateway Trial Key (works across all 10 gateways / 100 APIs!)
curl -sS -X POST "${SCI_API_ORIGIN}/v1/trial-key"

# 3. Full Uncapped Paid Call (Free Trial Key or Polar $19/mo All-Access Key unlocking 100 APIs)
curl -sS "${SCI_API_ORIGIN}/v1/sci/verify-citation?${verifyQs}" \\
  -H "X-Webin-Api-Key: ${keyPlaceholder}"`,

    python: `# Zero-dependency Python 3.9+ (or run Starter Bot #11: ${SCI_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${SCI_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Free WEBIN_TRIAL_... or Polar $19/mo (100 APIs)

def sci_get(resource: str, params: dict):
    prefix = "/v1/sci/" if API_KEY else "/v1/preview/sci/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v})
    headers = {"User-Agent": "webin-sci-client/1.0"}
    if API_KEY:
        headers["X-Webin-Api-Key"] = API_KEY
    req = urllib.request.Request(f"{BASE}{prefix}{resource}?{qs}", headers=headers)
    with urllib.request.urlopen(req, timeout=25) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

ver = sci_get("verify-citation", {"doi": "${(verifyDoi || '10.1038/nature14539').replace(/"/g, '\\"')}", "title": "${verifyTitle.replace(/"/g, '\\"')}"})
print("Citation Verdict:", ver["citationVerdict"], "| Confidence:", ver["matchConfidence"], "| Retracted:", ver["isRetracted"])

author = sci_get("author-profile", {"query": "${authorQuery.replace(/"/g, '\\"')}"})
print("Top Researcher:", author["topAuthor"]["displayName"], "| h-index:", author["topAuthor"]["hIndex"])

frontier = sci_get("topic-frontier", {"topic": "${frontierTopic.replace(/"/g, '\\"')}"})
print("Topic Frontier:", frontier["frontierMaturity"], "| Signals:", frontier["totalAcademicSignals"])`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// Official MCP Registry #11 (${SCI_CTAS.registryId}) — 100th Paid API Milestone!
{
  "mcpServers": {
    "webin-sci-citation-direct": {
      "type": "streamable-http",
      "url": "${SCI_API_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "${keyPlaceholder}"
      }
    }
  }
}
// Try asking Claude: "Verify DOI ${verifyDoi || '10.1038/nature14539'} for hallucinations/retractions using sci_verify_citation, check ${authorQuery}'s h-index with sci_author_profile, and build a ${frontierTopic} R&D frontier briefing."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    verifyDoi: '10.1038/nature14539',
    verifyTitle: '',
    verifyAuthor: '',
    verifyYear: '',
    searchQuery: 'attention is all you need',
    searchFromYear: '',
    searchSort: 'cited_by_count',
    searchOaOnly: false,
    authorQuery: 'Yoshua Bengio',
    pubmedQuery: 'semaglutide',
    pubmedSort: 'date',
    arxivCat: 'cs.AI',
    arxivQuery: '',
    frontierTopic: 'GLP-1 receptor agonist',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('sci-status-pill');
    const sub = getEl('sci-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('sci-error-banner');
    const txt = getEl('sci-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('sci-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchSciJson(resource, params) {
    const url = buildSciEndpointUrl(resource, params, state.apiKey);
    const headers = { Accept: 'application/json' };
    if (state.apiKey) headers['X-Webin-Api-Key'] = state.apiKey;
    const resp = await fetch(url, { headers });

    const remainingHeader = resp.headers.get('X-Webin-Trial-Remaining');
    if (remainingHeader !== null && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('webin:trial-remaining', { detail: { remaining: Number(remainingHeader) } })
      );
    }

    let body = null;
    try {
      body = await resp.json();
    } catch {
      body = null;
    }
    if (!resp.ok) {
      const errMsg = body?.message || body?.error || `HTTP ${resp.status}`;
      const err = new Error(errMsg);
      err.status = resp.status;
      throw err;
    }
    return body;
  }

  function updateSnippetPanel() {
    const snippets = getSciCodeSnippets(state);
    const pre = getEl('sci-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.sci-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-search-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.searchPreset.toLowerCase() === state.searchQuery.toLowerCase());
    });
    document.querySelectorAll('[data-author-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.authorPreset.toLowerCase() === state.authorQuery.toLowerCase());
    });
    document.querySelectorAll('[data-pubmed-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.pubmedPreset.toLowerCase() === state.pubmedQuery.toLowerCase());
    });
    document.querySelectorAll('[data-arxiv-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.arxivPreset.toLowerCase() === state.arxivCat.toLowerCase());
    });
    document.querySelectorAll('[data-frontier-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.frontierPreset.toLowerCase() === state.frontierTopic.toLowerCase());
    });
  }

  function renderVerify(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSciPayload(payload);
    const verdict = data.citationVerdict || 'PARTIAL_MISMATCH';
    const label = data.canonicalDoi || data.query?.doi || data.query?.title || 'Citation Check';

    getEl('sci-verify-badge').textContent = isFallback
      ? 'Citation Verifier · Offline Snapshot'
      : `${verdict} · ${data.matchConfidence ?? '—'}/100`;

    const banner = getEl('sci-verify-banner');
    if (banner) banner.className = `verdict-banner ${citationBannerClass(verdict)}`;
    getEl('sci-verify-verdict-badge').textContent = verdict;
    getEl('sci-verify-title').textContent = data.canonicalTitle
      ? `${data.canonicalTitle} (${data.publicationYear ?? '—'})`
      : `Unverified / Hallucinated Citation: ${label}`;
    getEl('sci-verify-sub').textContent = `${data.source || 'CrossRef + OpenAlex 250M+ Works'} · Checked ${formatInt(data.candidatesChecked)} candidate(s)`;
    getEl('sci-verify-conf-val').textContent = `${data.matchConfidence ?? '—'}/100`;
    getEl('sci-verify-sim-val').textContent = formatPct(data.titleSimilarity);

    getEl('kpi-verify-retracted').innerHTML = data.isRetracted
      ? '<span class="signal-pill signal-sell">RETRACTED</span>'
      : '<span class="signal-pill signal-buy">CLEAN</span>';
    getEl('kpi-verify-retracted-sub').textContent = data.isRetracted
      ? `Notice ${data.retractionDetails?.noticeDate || 'flagged'}`
      : 'Not retracted in CrossRef / OpenAlex';

    getEl('kpi-verify-citations').textContent = formatInt(data.citedByCount);
    getEl('kpi-verify-citations-sub').textContent = `OpenAlex citations (${data.publicationYear ?? '—'})`;

    getEl('kpi-verify-venue').textContent = data.venue || '—';
    getEl('kpi-verify-venue-sub').textContent = data.canonicalDoi || 'No canonical DOI';

    getEl('kpi-verify-oa').textContent = data.openAccessPdfUrl ? 'PDF AVAILABLE' : 'PAYWALLED / N/A';
    getEl('kpi-verify-oa-sub').textContent = data.openAccessPdfUrl ? 'Open Access full-text link found' : 'No free OA PDF indexed';

    getEl('sci-verify-body').innerHTML = renderVerifyAuditRows(data);

    const truncEl = getEl('sci-verify-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-sci-verify-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderSearch(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSciPayload(payload);
    getEl('sci-search-badge').textContent = isFallback
      ? 'Paper Search · Offline Snapshot'
      : `${formatInt(data.totalCount)} works · top ${formatInt(data.returnedCount)}`;

    getEl('kpi-search-total').textContent = formatInt(data.totalCount);
    getEl('kpi-search-total-sub').textContent = `Query: "${data.query || state.searchQuery}"`;

    getEl('kpi-search-returned').textContent = formatInt(data.returnedCount);
    getEl('kpi-search-returned-sub').textContent = isTruncated ? 'Preview capped to 3 works' : 'Full uncapped works';

    getEl('kpi-search-sort').textContent = data.sort || state.searchSort;
    getEl('kpi-search-sort-sub').textContent = `From year: ${data.filters?.fromYear || 'Any'} · OA: ${data.filters?.openAccessOnly ? 'YES' : 'All'}`;

    getEl('kpi-search-source').textContent = data.upstreamFallbackUsed ? 'CrossRef Fallback' : 'OpenAlex 250M+';
    getEl('kpi-search-source-sub').textContent = data.source || 'Scholarly works index';

    getEl('sci-search-body').innerHTML = renderPaperSearchRows(data.papers);

    const truncEl = getEl('sci-search-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-sci-search-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderAuthor(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSciPayload(payload);
    const top = data.topAuthor || {};
    const inst = top.lastKnownInstitutions?.[0]?.name || '—';

    getEl('sci-author-badge').textContent = isFallback
      ? 'Author Profile · Offline Snapshot'
      : `${top.displayName || state.authorQuery} · h-index ${formatInt(top.hIndex)}`;

    getEl('kpi-author-hindex').textContent = formatInt(top.hIndex);
    getEl('kpi-author-hindex-sub').textContent = `i10-index: ${formatInt(top.i10Index)} · 2yr mean: ${formatFloat(top.twoYearMeanCitedness, 2)}`;

    getEl('kpi-author-citations').textContent = formatInt(top.citedByCount);
    getEl('kpi-author-citations-sub').textContent = top.displayName || state.authorQuery;

    getEl('kpi-author-works').textContent = formatInt(top.worksCount);
    getEl('kpi-author-works-sub').textContent = inst;

    getEl('kpi-author-orcid').textContent = top.orcid ? top.orcid.replace(/^https?:\/\/orcid\.org\//i, '') : '—';
    getEl('kpi-author-orcid-sub').textContent = top.openAlexId || 'OpenAlex / ORCID identity';

    getEl('sci-author-body').innerHTML = renderAuthorProfileRows(data.authors);

    const truncEl = getEl('sci-author-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-sci-author-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderPubMed(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSciPayload(payload);
    const latestArt = Array.isArray(data.articles) ? data.articles[0] : null;

    getEl('sci-pubmed-badge').textContent = isFallback
      ? 'PubMed Clinical · Offline Snapshot'
      : `${formatInt(data.totalMatchingCount)} records · "${data.query || state.pubmedQuery}"`;

    getEl('kpi-pubmed-total').textContent = formatInt(data.totalMatchingCount);
    getEl('kpi-pubmed-total-sub').textContent = 'Live NCBI PubMed matches';

    getEl('kpi-pubmed-returned').textContent = formatInt(data.returnedCount);
    getEl('kpi-pubmed-returned-sub').textContent = isTruncated ? 'Preview capped to 3 articles' : 'Full uncapped clinical feed';

    getEl('kpi-pubmed-sort').textContent = (data.sort || state.pubmedSort).toUpperCase();
    getEl('kpi-pubmed-sort-sub').textContent = 'esearch + esummary join';

    getEl('kpi-pubmed-latest').textContent = latestArt?.pmid ? `PMID ${latestArt.pmid}` : '—';
    getEl('kpi-pubmed-latest-sub').textContent = latestArt?.pubDate || 'Most recent publication';

    getEl('sci-pubmed-body').innerHTML = renderPubMedRows(data.articles);

    const truncEl = getEl('sci-pubmed-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-sci-pubmed-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderArxiv(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSciPayload(payload);
    const latestPre = Array.isArray(data.preprints) ? data.preprints[0] : null;

    getEl('sci-arxiv-badge').textContent = isFallback
      ? 'arXiv Radar · Offline Snapshot'
      : `${data.category || data.query || state.arxivCat} · ${formatInt(data.totalResults)} preprints`;

    getEl('kpi-arxiv-total').textContent = formatInt(data.totalResults);
    getEl('kpi-arxiv-total-sub').textContent = 'Official arXiv Atom matches';

    getEl('kpi-arxiv-returned').textContent = formatInt(data.returnedCount);
    getEl('kpi-arxiv-returned-sub').textContent = isTruncated ? 'Preview capped to 3 preprints' : 'Full uncapped preprints';

    getEl('kpi-arxiv-cat').textContent = data.category || 'ALL';
    getEl('kpi-arxiv-cat-sub').textContent = data.query ? `Keyword: "${data.query}"` : 'Category feed (newest first)';

    getEl('kpi-arxiv-latest').textContent = latestPre?.arxivId || '—';
    getEl('kpi-arxiv-latest-sub').textContent = latestPre?.published ? formatIsoDate(latestPre.published) : 'Newest preprint date';

    getEl('sci-arxiv-body').innerHTML = renderArxivRows(data.preprints);

    const truncEl = getEl('sci-arxiv-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-sci-arxiv-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderFrontier(payload, isFallback = false) {
    const { data, isTruncated } = unwrapSciPayload(payload);
    const brk = data.signalBreakdown || {};
    const maturity = data.frontierMaturity || 'EMERGING_FRONTIER';

    getEl('sci-frontier-badge').textContent = isFallback
      ? 'Topic Frontier · Offline Snapshot'
      : `${formatInt(data.totalAcademicSignals)} signals · ${maturity}`;

    const banner = getEl('sci-frontier-banner');
    if (banner) banner.className = `verdict-banner ${frontierBannerClass(maturity)}`;
    getEl('sci-frontier-maturity-badge').textContent = maturity;
    getEl('sci-frontier-title').textContent = `R&D Frontier Briefing: "${data.topic || state.frontierTopic}"`;
    getEl('sci-frontier-sub').textContent = `Domain Profile: ${data.domainProfile || '—'} · Active Repositories: ${(brk.sourcesSucceeded || []).join(', ') || '3/3'}`;
    getEl('sci-frontier-signals-val').textContent = formatInt(data.totalAcademicSignals);
    getEl('sci-frontier-domain-val').textContent = data.domainProfile || '—';

    getEl('kpi-frontier-total').textContent = formatInt(data.totalAcademicSignals);
    getEl('kpi-frontier-total-sub').textContent = 'Total academic signals fused';

    getEl('kpi-frontier-openalex').textContent = formatInt(brk.openAlexWorksTotal);
    getEl('kpi-frontier-openalex-sub').textContent = 'OpenAlex 250M+ works';

    getEl('kpi-frontier-pubmed').textContent = formatInt(brk.pubmedClinicalTotal);
    getEl('kpi-frontier-pubmed-sub').textContent = 'NCBI PubMed clinical papers';

    getEl('kpi-frontier-arxiv').textContent = formatInt(brk.arxivPreprintsTotal);
    getEl('kpi-frontier-arxiv-sub').textContent = 'arXiv frontier preprints';

    const hlEl = getEl('sci-frontier-highlights');
    const highlights = Array.isArray(data.highlights) ? data.highlights : [];
    if (hlEl) {
      hlEl.innerHTML = highlights.length
        ? `<strong>Frontier Highlights:</strong> ${highlights.map((h) => escapeHtml(h)).join(' · ')}`
        : '<strong>Parallel OpenAlex + arXiv + PubMed frontier synthesis complete.</strong>';
    }

    getEl('sci-frontier-body').innerHTML = renderTopicFrontierRows(data);

    const truncEl = getEl('sci-frontier-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-sci-frontier-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadVerify(doi, title, author, year) {
    state.verifyDoi = String(doi || '').trim();
    state.verifyTitle = String(title || '').trim();
    state.verifyAuthor = String(author || '').trim();
    state.verifyYear = String(year || '').trim();
    if (!state.verifyDoi && !state.verifyTitle) state.verifyDoi = '10.1038/nature14539';
    if (getEl('input-verify-doi')) getEl('input-verify-doi').value = state.verifyDoi;
    if (getEl('input-verify-title')) getEl('input-verify-title').value = state.verifyTitle;
    if (getEl('input-verify-author')) getEl('input-verify-author').value = state.verifyAuthor;
    if (getEl('input-verify-year')) getEl('input-verify-year').value = state.verifyYear;
    updateSnippetPanel();
    const btn = getEl('btn-verify-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Verifying...'; }
    try {
      const json = await fetchSciJson('verify-citation', {
        doi: state.verifyDoi,
        title: state.verifyTitle,
        author: state.verifyAuthor,
        year: state.verifyYear,
      });
      renderVerify(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Citation verification failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Verify Citation'; }
    }
  }

  async function loadSearch(query, fromYear, sort, oaOnly) {
    state.searchQuery = String(query || 'attention is all you need').trim() || 'attention is all you need';
    state.searchFromYear = String(fromYear || '').trim();
    state.searchSort = String(sort || 'cited_by_count').trim();
    state.searchOaOnly = Boolean(oaOnly);
    if (getEl('input-search-query')) getEl('input-search-query').value = state.searchQuery;
    if (getEl('input-search-from-year')) getEl('input-search-from-year').value = state.searchFromYear;
    if (getEl('select-search-sort')) getEl('select-search-sort').value = state.searchSort;
    if (getEl('chk-search-oa')) getEl('chk-search-oa').checked = state.searchOaOnly;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-search-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Searching...'; }
    try {
      const params = { query: state.searchQuery, sort: state.searchSort };
      if (state.searchFromYear) params.fromYear = state.searchFromYear;
      if (state.searchOaOnly) params.openAccessOnly = 'true';
      const json = await fetchSciJson('paper-search', params);
      renderSearch(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`OpenAlex paper search failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Search 250M+ Works'; }
    }
  }

  async function loadAuthor(query) {
    state.authorQuery = String(query || 'Yoshua Bengio').trim() || 'Yoshua Bengio';
    if (getEl('input-author-query')) getEl('input-author-query').value = state.authorQuery;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-author-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Resolving...'; }
    try {
      const json = await fetchSciJson('author-profile', { query: state.authorQuery });
      renderAuthor(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Author profile lookup failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Lookup Researcher'; }
    }
  }

  async function loadPubMed(query, sort) {
    state.pubmedQuery = String(query || 'semaglutide').trim() || 'semaglutide';
    state.pubmedSort = String(sort || 'date').trim();
    if (getEl('input-pubmed-query')) getEl('input-pubmed-query').value = state.pubmedQuery;
    if (getEl('select-pubmed-sort')) getEl('select-pubmed-sort').value = state.pubmedSort;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-pubmed-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Querying...'; }
    try {
      const json = await fetchSciJson('pubmed-clinical', { query: state.pubmedQuery, sort: state.pubmedSort });
      renderPubMed(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`PubMed clinical search failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Search PubMed'; }
    }
  }

  async function loadArxiv(category, query) {
    state.arxivCat = String(category || '').trim();
    state.arxivQuery = String(query || '').trim();
    if (!state.arxivCat && !state.arxivQuery) state.arxivCat = 'cs.AI';
    if (getEl('select-arxiv-cat')) getEl('select-arxiv-cat').value = state.arxivCat;
    if (getEl('input-arxiv-query')) getEl('input-arxiv-query').value = state.arxivQuery;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-arxiv-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Scanning...'; }
    try {
      const json = await fetchSciJson('arxiv-radar', { category: state.arxivCat, query: state.arxivQuery });
      renderArxiv(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`arXiv radar query failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Scan arXiv'; }
    }
  }

  async function loadFrontier(topic) {
    state.frontierTopic = String(topic || 'GLP-1 receptor agonist').trim() || 'GLP-1 receptor agonist';
    if (getEl('input-frontier-topic')) getEl('input-frontier-topic').value = state.frontierTopic;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-frontier-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Synthesizing...'; }
    try {
      const json = await fetchSciJson('topic-frontier', { topic: state.frontierTopic });
      renderFrontier(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Topic frontier briefing failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Build R&D Briefing'; }
    }
  }

  async function refreshAllFeeds() {
    const isTrial = state.apiKey.startsWith('WEBIN_TRIAL_');
    setStatus(
      'loading',
      state.apiKey ? (isTrial ? 'Querying Trial /v1/sci/*' : 'Querying Pro /v1/sci/*') : 'Connecting Live Edge...',
      'Querying CrossRef + OpenAlex 250M+ Citation Verifier, Paper Search, Author h-index, NCBI PubMed, arXiv & R&D Frontier...'
    );
    const t0 = performance.now();
    const searchParams = { query: state.searchQuery, sort: state.searchSort };
    if (state.searchFromYear) searchParams.fromYear = state.searchFromYear;
    if (state.searchOaOnly) searchParams.openAccessOnly = 'true';

    const results = await Promise.allSettled([
      fetchSciJson('verify-citation', {
        doi: state.verifyDoi,
        title: state.verifyTitle,
        author: state.verifyAuthor,
        year: state.verifyYear,
      }),
      fetchSciJson('paper-search', searchParams),
      fetchSciJson('author-profile', { query: state.authorQuery }),
      fetchSciJson('pubmed-clinical', { query: state.pubmedQuery, sort: state.pubmedSort }),
      fetchSciJson('arxiv-radar', { category: state.arxivCat, query: state.arxivQuery }),
      fetchSciJson('topic-frontier', { topic: state.frontierTopic }),
    ]);
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];
    const handlers = [
      ['verify-citation', renderVerify, FALLBACK_VERIFY_CITATION],
      ['paper-search', renderSearch, FALLBACK_PAPER_SEARCH],
      ['author-profile', renderAuthor, FALLBACK_AUTHOR_PROFILE],
      ['pubmed-clinical', renderPubMed, FALLBACK_PUBMED_CLINICAL],
      ['arxiv-radar', renderArxiv, FALLBACK_ARXIV_RADAR],
      ['topic-frontier', renderFrontier, FALLBACK_TOPIC_FRONTIER],
    ];

    results.forEach((res, idx) => {
      const [label, renderFn, fallback] = handlers[idx];
      if (res.status === 'fulfilled') {
        renderFn(res.value, false);
        okCount += 1;
      } else {
        renderFn(fallback, true);
        errors.push(`${label}: ${res.reason?.message || 'error'}`);
      }
    });

    if (okCount === 6) {
      clearError();
      setStatus(
        'live',
        state.apiKey ? (isTrial ? 'Free Trial Key Active (/v1/sci/*)' : 'Pro Key Active (Uncapped)') : 'Live Edge Connected',
        `${okCount}/6 Scientific Research feeds verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/sci/*' : 'Zero-signup /v1/preview/sci/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live feed (${okCount}/6 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/6)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach live Scientific Citation edge worker (${errors[0] || 'network error'}). Showing verified offline snapshots.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying verified snapshots');
    }
  }

  function wireEvents() {
    getEl('btn-sci-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-sci-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: Citation Verifier
    const triggerVerify = () =>
      loadVerify(
        getEl('input-verify-doi')?.value,
        getEl('input-verify-title')?.value,
        getEl('input-verify-author')?.value,
        getEl('input-verify-year')?.value
      );
    getEl('btn-verify-load')?.addEventListener('click', triggerVerify);
    for (const id of ['input-verify-doi', 'input-verify-title', 'input-verify-author', 'input-verify-year']) {
      getEl(id)?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerVerify(); });
    }
    document.querySelectorAll('[data-verify-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = VERIFY_PRESETS.find((p) => p.id === btn.dataset.verifyPreset);
        if (!preset) return;
        document.querySelectorAll('[data-verify-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
        loadVerify(preset.doi, preset.title, preset.author, preset.year);
      });
    });

    // Panel 2: OpenAlex Paper Search
    const triggerSearch = () =>
      loadSearch(
        getEl('input-search-query')?.value,
        getEl('input-search-from-year')?.value,
        getEl('select-search-sort')?.value,
        getEl('chk-search-oa')?.checked
      );
    getEl('btn-search-load')?.addEventListener('click', triggerSearch);
    getEl('input-search-query')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerSearch(); });
    document.querySelectorAll('[data-search-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadSearch(btn.dataset.searchPreset, '', state.searchSort, state.searchOaOnly));
    });

    // Panel 3: Author Profile
    const triggerAuthor = () => loadAuthor(getEl('input-author-query')?.value);
    getEl('btn-author-load')?.addEventListener('click', triggerAuthor);
    getEl('input-author-query')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerAuthor(); });
    document.querySelectorAll('[data-author-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadAuthor(btn.dataset.authorPreset));
    });

    // Panel 4: PubMed Clinical
    const triggerPubMed = () => loadPubMed(getEl('input-pubmed-query')?.value, getEl('select-pubmed-sort')?.value);
    getEl('btn-pubmed-load')?.addEventListener('click', triggerPubMed);
    getEl('input-pubmed-query')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerPubMed(); });
    document.querySelectorAll('[data-pubmed-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadPubMed(btn.dataset.pubmedPreset, state.pubmedSort));
    });

    // Panel 5: arXiv Radar
    const triggerArxiv = () => loadArxiv(getEl('select-arxiv-cat')?.value, getEl('input-arxiv-query')?.value);
    getEl('btn-arxiv-load')?.addEventListener('click', triggerArxiv);
    getEl('input-arxiv-query')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerArxiv(); });
    document.querySelectorAll('[data-arxiv-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadArxiv(btn.dataset.arxivPreset, ''));
    });

    // Panel 6: Topic Frontier
    const triggerFrontier = () => loadFrontier(getEl('input-frontier-topic')?.value);
    getEl('btn-frontier-load')?.addEventListener('click', triggerFrontier);
    getEl('input-frontier-topic')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerFrontier(); });
    document.querySelectorAll('[data-frontier-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadFrontier(btn.dataset.frontierPreset));
    });

    // Panel 7: Code Snippets
    document.querySelectorAll('.sci-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-sci-code')?.addEventListener('click', async () => {
      const pre = getEl('sci-code-pre');
      const btn = getEl('btn-copy-sci-code');
      if (!pre) return;
      try {
        await navigator.clipboard.writeText(pre.textContent || '');
        if (btn) {
          btn.textContent = 'Copied!';
          setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 1600);
        }
      } catch {
        if (btn) btn.textContent = 'Copy failed';
      }
    });

    // In-memory-only X-Webin-Api-Key drawer (auto-populated by 1-click Free Trial Key widget!)
    getEl('btn-apply-sci-key')?.addEventListener('click', () => {
      const val = String(getEl('input-sci-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('sci-key-mode-badge');
      if (badge) {
        if (!val) {
          badge.textContent = 'Free Preview Mode (Trimmed Records)';
          badge.className = 'badge badge-x402';
        } else if (val.startsWith('WEBIN_TRIAL_')) {
          badge.textContent = 'Free Trial Key Active (Full /v1/sci/*)';
          badge.className = 'badge badge-mor';
        } else {
          badge.textContent = 'Pro Key Active (Uncapped /v1/sci/*)';
          badge.className = 'badge badge-mor';
        }
      }
      updateSnippetPanel();
      refreshAllFeeds();
    });

    getEl('btn-clear-sci-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-sci-api-key');
      if (inp) inp.value = '';
      const badge = getEl('sci-key-mode-badge');
      if (badge) {
        badge.textContent = 'Free Preview Mode (Trimmed Records)';
        badge.className = 'badge badge-x402';
      }
      updateSnippetPanel();
      refreshAllFeeds();
    });
  }

  wireEvents();
  syncActiveChips();
  updateSnippetPanel();
  refreshAllFeeds();
}
