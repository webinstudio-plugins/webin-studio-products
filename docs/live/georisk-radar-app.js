// Webin Studio — Live Global Supply-Chain Weather, Natural Hazards (USGS & NASA EONET),
// Marine Sea-State, Air Quality & NOAA Space Weather Risk Playground (#14 — 12th Gateway · 112 Paid APIs!)
// Connects directly to api.webinstudio.co.kr
// (zero-signup /v1/preview/geo/* or full /v1/geo/* with instant free WEBIN_TRIAL_... or Polar X-Webin-Api-Key in memory).

export const GEO_API_ORIGIN = 'https://api.webinstudio.co.kr';
export const GEO_MCP_ORIGIN = 'https://webinstudio-georisk-weather-api.thenthenthen.workers.dev';

export const GEO_CTAS = {
  rapidApiUrl: 'https://rapidapi.com/organization/webinstudio-plugins',
  polarProApiUrl:
    'https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K',
  mcpizeUrl: 'https://mcpize.com/marketplace',
  starterBotUrl:
    'https://github.com/webinstudio-plugins/webin-mcp-starter-kits/tree/main/georisk-supplychain-radar',
  registryId: 'io.github.webinstudio-plugins/georisk-weather-mcp@1.0.0',
};

export const WEATHER_PRESETS = ['Busan', 'Tokyo', 'Rotterdam', 'New York'];
export const AQI_PRESETS = ['Seoul', 'Busan', 'Tokyo', 'Rotterdam', 'New York'];
export const MARINE_PRESETS = [
  { label: 'Busan Port', city: 'Busan', lat: null, lon: null },
  { label: 'Tokyo Bay', city: 'Tokyo', lat: null, lon: null },
  { label: 'New York Harbor', city: 'New York', lat: null, lon: null },
  { label: 'Rotterdam Europort (Offshore)', city: '', lat: 51.96, lon: 4.0 },
];
export const QUAKES_PRESETS = [
  { label: 'Global M>=4.5', city: '', minMag: '4.5' },
  { label: 'Tokyo (500 km)', city: 'Tokyo', minMag: '4.0' },
  { label: 'Busan (500 km)', city: 'Busan', minMag: '3.5' },
  { label: 'New York (1000 km)', city: 'New York', minMag: '3.0' },
];
export const RISK_PRESETS = ['Busan', 'Tokyo', 'Rotterdam', 'New York'];

export const FALLBACK_WEATHER_OPS = {
  preview: true,
  endpoint: '/v1/geo/weather-ops',
  data: {
    ok: true,
    source: 'Open-Meteo Forecast API (Offline Snapshot)',
    location: { name: 'Busan', country: 'South Korea', countryCode: 'KR', lat: 35.10168, lon: 129.03004 },
    timezone: 'Asia/Seoul',
    observedAt: '2026-12-14T23:30',
    operationsRisk: 'CAUTION_WIND_RAIN',
    riskFactors: ['Elevated surface wind/gusts (21.8 / 47.2 km/h)'],
    current: {
      temperatureC: 7.5,
      feelsLikeC: 3.0,
      relativeHumidityPct: 52,
      precipitationMm: 0,
      cloudCoverPct: 18,
      visibilityKm: 16.0,
      windSpeedKmh: 21.8,
      windGustsKmh: 47.2,
      weatherCode: 1,
      condition: 'Mainly clear',
    },
    suitability: {
      droneOps: { suitable: false, status: 'NO_GO' },
      aviationVisual: { suitable: true, status: 'VFR_FAVORABLE' },
      logisticsRoad: { suitable: true, status: 'NORMAL_TRANSIT' },
      craneOutdoorOps: { suitable: true, status: 'SAFE' },
    },
    outlook48h: { peakWindGustKmh: 48.0, totalPrecipitationMm: 0.4 },
    daily7d: [
      { date: '2026-12-14', condition: 'Mainly clear', tempMinC: 2.4, tempMaxC: 10.1, precipitationSumMm: 0, precipitationProbabilityMaxPct: 10, windSpeedMaxKmh: 24.5, windGustsMaxKmh: 48.0 },
      { date: '2026-12-15', condition: 'Partly cloudy', tempMinC: 1.8, tempMaxC: 9.4, precipitationSumMm: 0.4, precipitationProbabilityMaxPct: 20, windSpeedMaxKmh: 19.2, windGustsMaxKmh: 36.1 },
      { date: '2026-12-16', condition: 'Clear sky', tempMinC: 3.1, tempMaxC: 11.2, precipitationSumMm: 0, precipitationProbabilityMaxPct: 5, windSpeedMaxKmh: 14.0, windGustsMaxKmh: 25.4 },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_AIR_QUALITY = {
  preview: true,
  endpoint: '/v1/geo/air-quality',
  data: {
    ok: true,
    source: 'Open-Meteo Air Quality API CAMS (Offline Snapshot)',
    location: { name: 'Seoul', country: 'South Korea', countryCode: 'KR', lat: 37.566, lon: 126.9784 },
    observedAt: '2026-12-14T23:00',
    whoHealthCategory: 'GOOD',
    healthRiskLevel: 1,
    outdoorWorkforceAdvisory: 'Clean ambient air; normal outdoor workforce and port/logistics operations approved.',
    uvRiskLevel: 'LOW',
    metrics: {
      usAqi: 34,
      europeanAqi: 28,
      pm25UgM3: 8.2,
      pm10UgM3: 15.6,
      ozoneUgM3: 46.0,
      nitrogenDioxideUgM3: 19.2,
      sulphurDioxideUgM3: 4.1,
      carbonMonoxideUgM3: 220.0,
      uvIndex: 0.0,
    },
    whoGuidelineExceedance: {
      pm25ExceedsWho24h15: false,
      pm10ExceedsWho24h45: false,
      no2ExceedsWho24h25: false,
    },
    outlook48h: { peakUsAqi: 54, peakPm25UgM3: 14.8, hoursSampled: 48 },
    previewTruncated: true,
  },
};

export const FALLBACK_MARINE_SEA_STATE = {
  preview: true,
  endpoint: '/v1/geo/marine-sea-state',
  data: {
    ok: true,
    source: 'Open-Meteo Marine Weather API ECMWF WAM (Offline Snapshot)',
    location: { name: 'Busan', country: 'South Korea', countryCode: 'KR', lat: 35.10168, lon: 129.03004 },
    observedAt: '2026-12-14T23:30',
    marineDataAvailable: true,
    douglasSeaScale: { degree: 4, description: 'Moderate', rangeMeters: '1.25–2.5' },
    portDelayRisk: 'MODERATE_SWELL',
    maritimeAdvisory: 'Moderate swell/sea state (1.48 m): monitor small-craft, bunkering, and feeder vessel schedules.',
    current: {
      waveHeightM: 1.48,
      waveDirectionDeg: 215,
      wavePeriodS: 6.95,
      swellWaveHeightM: 0.98,
      oceanCurrentVelocityKmh: 0.6,
    },
    peakWaveHeight3dM: 1.52,
    outlook3d: [
      { date: '2026-12-14', waveHeightMaxM: 1.52, douglasMax: 4, dominantDirectionDeg: 215, wavePeriodMaxS: 7.1, swellWaveHeightMaxM: 1.04 },
      { date: '2026-12-15', waveHeightMaxM: 1.18, douglasMax: 3, dominantDirectionDeg: 200, wavePeriodMaxS: 6.4, swellWaveHeightMaxM: 0.82 },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_EARTHQUAKES = {
  preview: true,
  endpoint: '/v1/geo/earthquakes',
  data: {
    ok: true,
    source: 'USGS Earthquake Hazards GeoJSON Feed (Offline Snapshot)',
    query: { minMagnitude: 4.5, days: 7, limit: 5, targetLocation: null, radiusKm: null },
    seismicAlertTier: 'ELEVATED',
    totalMatched: 30,
    returnedCount: 3,
    summary: { maxMagnitude: 5.9, tsunamiWarningCount: 0, pagerOrangeRedCount: 0, closestEventKm: null },
    events: [
      { id: 'us6000uh7x', magnitude: 5.9, magType: 'mww', place: 'western Indian-Antarctic Ridge', timeIso: '2026-12-09T14:49:05.132Z', depthKm: 10.0, tsunamiWarning: false, pagerAlert: 'green', distanceKm: null },
      { id: 'us6000uh51', magnitude: 5.4, magType: 'mb', place: '124 km ESE of Miyako, Japan', timeIso: '2026-12-11T08:12:30.000Z', depthKm: 35.2, tsunamiWarning: false, pagerAlert: 'green', distanceKm: null },
      { id: 'us6000uh22', magnitude: 5.1, magType: 'mb', place: 'Kermadec Islands region', timeIso: '2026-12-13T04:22:11.000Z', depthKm: 19.8, tsunamiWarning: false, pagerAlert: null, distanceKm: null },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_SPACE_WEATHER = {
  preview: true,
  endpoint: '/v1/geo/space-weather',
  data: {
    ok: true,
    source: 'NOAA Space Weather Prediction Center SWPC (Offline Snapshot)',
    observedAtUtc: '2026-12-14T09:00:00',
    planetaryKp: 2.33,
    peak24hKp: 2.67,
    noaaGeomagneticScale: 'G0',
    geomagneticCondition: 'Quiet / Nominal Geomagnetic Field',
    peak24hGeomagneticScale: 'G0',
    gnssSatelliteRiskTier: 'NOMINAL',
    operationalImpact: {
      gnssGpsPrecision: 'NOMINAL — Precision GNSS/RTK and drone positioning normal.',
      leoSatelliteDrag: 'NOMINAL',
      hfRadioAviation: 'NOMINAL',
    },
    totalOfficialAlerts: 42,
    latestAlerts: [
      { productId: 'AEEF', messageCode: 'ALTK04', issuedAtUtc: '2026-12-13 21:05:00', headline: 'ALERT: Geomagnetic K-index of 4 expected at high latitudes' },
      { productId: 'WARA', messageCode: 'WARK04', issuedAtUtc: '2026-12-13 18:30:00', headline: 'WARNING: Geomagnetic K-index of 4 expected' },
    ],
    previewTruncated: true,
  },
};

export const FALLBACK_SUPPLY_CHAIN_RISK = {
  preview: true,
  endpoint: '/v1/geo/supply-chain-risk',
  data: {
    ok: true,
    source: 'Unified Webin Studio GeoRisk Engine (Offline Snapshot)',
    location: { name: 'Busan', country: 'South Korea', countryCode: 'KR', lat: 35.10168, lon: 129.03004 },
    radiusKm: 500,
    disruptionScore: 24,
    disruptionTier: 'GUARDED',
    executiveSummary: 'Busan, KR supply-chain geo-risk is GUARDED (24/100) across 6 live feeds: Weather caution (Mainly clear, wind 21.8 km/h); Moderate maritime swell (1.48 m wave).',
    riskBreakdown: {
      weatherPoints: 14,
      airQualityPoints: 0,
      marinePoints: 10,
      seismicPoints: 0,
      naturalHazardPoints: 0,
      spaceWeatherPoints: 0,
    },
    riskDrivers: ['Weather caution (Mainly clear, wind 21.8 km/h)', 'Moderate maritime swell (1.48 m wave)'],
    weatherOps: { operationsRisk: 'CAUTION_WIND_RAIN', condition: 'Mainly clear', temperatureC: 7.5, windSpeedKmh: 21.8, windGustsKmh: 47.2, precipitationMm: 0 },
    airQuality: { whoHealthCategory: 'GOOD', usAqi: 34, europeanAqi: 28, pm25UgM3: 8.2, uvIndex: 0.0 },
    marineOps: { marineDataAvailable: true, portDelayRisk: 'MODERATE_SWELL', waveHeightM: 1.48, swellWaveHeightM: 0.98, douglasSeaScale: { degree: 4, description: 'Moderate' }, peakWaveHeight3dM: 1.52 },
    nearbyEarthquakes: { seismicAlertTier: 'LOW', countWithinRadius: 0, maxMagnitude: null, closestEventKm: null, events: [] },
    nearbyNaturalHazards: { countWithinRadius: 0, totalGlobalOpenSampled: 30, events: [] },
    spaceWeatherKp: { planetaryKp: 2.33, peak24hKp: 2.67, noaaGeomagneticScale: 'G0', gnssSatelliteRiskTier: 'NOMINAL' },
    sourcesSucceeded: ['open-meteo-weather', 'open-meteo-air-quality', 'open-meteo-marine', 'usgs-earthquakes', 'nasa-eonet-hazards', 'noaa-swpc-space-weather'],
    sourcesFailed: [],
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

export function unwrapGeoPayload(payload) {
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

export function formatFloat(val, decimals = 1, suffix = '') {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(decimals)}${suffix}`;
}

export function formatLocLabel(loc, fallback = 'Global') {
  if (!loc || typeof loc !== 'object') return fallback;
  const name = String(loc.name || '').trim();
  const cc = String(loc.countryCode || '').trim();
  const coords =
    loc.lat !== undefined && loc.lat !== null && loc.lon !== undefined && loc.lon !== null
      ? `(${Number(loc.lat).toFixed(2)}, ${Number(loc.lon).toFixed(2)})`
      : '';
  if (name) return `${name}${cc ? `, ${cc}` : ''} ${coords}`.trim();
  return coords || fallback;
}

export function weatherBannerClass(risk) {
  const r = String(risk || '').trim().toUpperCase();
  if (r === 'NORMAL') return 'verdict-CLEAR';
  if (r === 'SEVERE_WEATHER_DISRUPTION') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function aqiBannerClass(cat) {
  const c = String(cat || '').trim().toUpperCase();
  if (c === 'GOOD') return 'verdict-CLEAR';
  if (c === 'UNHEALTHY' || c === 'HAZARDOUS') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function marineBannerClass(risk) {
  const r = String(risk || '').trim().toUpperCase();
  if (r === 'CALM_OPERATIONS') return 'verdict-CLEAR';
  if (r === 'HIGH_SEA_DELAY_RISK') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function seismicBannerClass(tier) {
  const t = String(tier || '').trim().toUpperCase();
  if (t === 'LOW') return 'verdict-CLEAR';
  if (t === 'HIGH_MAJOR_EVENT') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function spaceBannerClass(tier) {
  const t = String(tier || '').trim().toUpperCase();
  if (t === 'NOMINAL') return 'verdict-CLEAR';
  if (t === 'STORM_WARNING') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function disruptionBannerClass(tier) {
  const t = String(tier || '').trim().toUpperCase();
  if (t === 'LOW') return 'verdict-CLEAR';
  if (t === 'SEVERE' || t === 'ELEVATED') return 'verdict-BLOCK';
  return 'verdict-REVIEW';
}

export function statusPillClass(val) {
  const v = String(val || '').trim().toUpperCase();
  if (['NORMAL', 'GOOD', 'LOW', 'NOMINAL', 'CALM_OPERATIONS', 'GO', 'VFR_FAVORABLE', 'NORMAL_TRANSIT', 'SAFE', 'PASS', 'GREEN'].includes(v)) {
    return 'signal-buy';
  }
  if (['SEVERE', 'SEVERE_WEATHER_DISRUPTION', 'UNHEALTHY', 'HAZARDOUS', 'HIGH_SEA_DELAY_RISK', 'HIGH_MAJOR_EVENT', 'STORM_WARNING', 'NO_GO', 'DISRUPTION_RISK', 'TSUNAMI', 'RED', 'ORANGE', 'EXCEEDED'].includes(v)) {
    return 'signal-sell';
  }
  if (['CAUTION_WIND_RAIN', 'MODERATE', 'MODERATE_SWELL', 'ELEVATED', 'GUARDED', 'UNHEALTHY_SENSITIVE', 'ELEVATED_GPS_DRIFT', 'IFR_OR_RESTRICTED', 'WIND_OR_STORM_HOLD', 'YELLOW'].includes(v)) {
    return 'signal-warn';
  }
  return 'signal-neutral';
}

export function buildGeoEndpointUrl(resource, params = {}, apiKey = '') {
  const paid = Boolean(apiKey && String(apiKey).trim());
  const prefix = paid ? '/v1/geo/' : '/v1/preview/geo/';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && String(v).trim() !== '') {
      sp.set(k, String(v).trim());
    }
  }
  const qs = sp.toString();
  return `${GEO_API_ORIGIN}${prefix}${resource}${qs ? `?${qs}` : ''}`;
}

export function renderWeatherForecastRows(daily7d) {
  const list = Array.isArray(daily7d) ? daily7d : [];
  if (list.length === 0) {
    return '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No multi-day forecast data returned.</td></tr>';
  }
  return list
    .map(
      (d) => `<tr>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(d.date || '—')}</td>
        <td style="color:var(--text-secondary);">${escapeHtml(d.condition || '—')}</td>
        <td class="mono" style="color:var(--sky-bright);">${escapeHtml(formatFloat(d.tempMinC, 1))}°C / ${escapeHtml(formatFloat(d.tempMaxC, 1))}°C</td>
        <td class="mono">${escapeHtml(formatFloat(d.precipitationSumMm, 1, ' mm'))} (${escapeHtml(formatInt(d.precipitationProbabilityMaxPct))}%)</td>
        <td class="mono" style="color:var(--emerald-bright);">${escapeHtml(formatFloat(d.windSpeedMaxKmh, 1))} / ${escapeHtml(formatFloat(d.windGustsMaxKmh, 1, ' km/h'))}</td>
      </tr>`
    )
    .join('');
}

export function renderAirQualityRows(data) {
  const d = data || {};
  const m = d.metrics || {};
  const who = d.whoGuidelineExceedance || {};
  const rows = [
    ['US AQI (EPA 0–500)', formatInt(m.usAqi), d.whoHealthCategory || 'GOOD', 'Primary US EPA composite index'],
    ['European AQI (CAMS)', formatInt(m.europeanAqi), d.whoHealthCategory || 'GOOD', 'Copernicus Atmospheric Monitoring Service'],
    ['PM2.5 Fine Particulate', formatFloat(m.pm25UgM3, 2, ' µg/m³'), who.pm25ExceedsWho24h15 ? 'EXCEEDED' : 'PASS', 'WHO 24-hour guideline <= 15 µg/m³'],
    ['PM10 Coarse Particulate', formatFloat(m.pm10UgM3, 2, ' µg/m³'), who.pm10ExceedsWho24h45 ? 'EXCEEDED' : 'PASS', 'WHO 24-hour guideline <= 45 µg/m³'],
    ['Nitrogen Dioxide (NO2)', formatFloat(m.nitrogenDioxideUgM3, 2, ' µg/m³'), who.no2ExceedsWho24h25 ? 'EXCEEDED' : 'PASS', 'WHO 24-hour guideline <= 25 µg/m³'],
    ['Ozone (O3) / SO2 / CO', `${formatFloat(m.ozoneUgM3, 1)} / ${formatFloat(m.sulphurDioxideUgM3, 1)} / ${formatFloat(m.carbonMonoxideUgM3, 0)} µg/m³`, 'NOMINAL', 'Atmospheric oxidants & industrial combustion'],
    ['UV Index', formatFloat(m.uvIndex, 1), d.uvRiskLevel || 'LOW', 'Outdoor crew UV exposure advisory'],
  ];
  return rows
    .map(
      ([metric, val, status, ctx]) => `<tr>
        <td style="font-weight:700;color:var(--text);">${escapeHtml(metric)}</td>
        <td class="mono" style="color:var(--sky-bright);">${escapeHtml(val)}</td>
        <td><span class="signal-pill ${statusPillClass(status)}">${escapeHtml(status)}</span></td>
        <td style="color:var(--text-secondary);">${escapeHtml(ctx)}</td>
      </tr>`
    )
    .join('');
}

export function renderMarineOutlookRows(data) {
  const d = data || {};
  const list = Array.isArray(d.outlook3d) ? d.outlook3d : [];
  if (!d.marineDataAvailable || list.length === 0) {
    return `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">${escapeHtml(d.maritimeAdvisory || 'Coordinate is inland outside marine wave grid — select an offshore port preset like Rotterdam Europort (51.96, 4.00) or Busan Port.')}</td></tr>`;
  }
  return list
    .map(
      (o) => `<tr>
        <td class="mono" style="font-weight:700;color:var(--text);">${escapeHtml(o.date || '—')}</td>
        <td class="mono" style="color:var(--sky-bright);">${escapeHtml(formatFloat(o.waveHeightMaxM, 2, ' m'))}</td>
        <td><span class="signal-pill ${Number(o.douglasMax) >= 5 ? 'signal-sell' : Number(o.douglasMax) >= 4 ? 'signal-warn' : 'signal-buy'}">Douglas ${escapeHtml(o.douglasMax ?? '—')}</span></td>
        <td class="mono">${escapeHtml(formatFloat(o.swellWaveHeightMaxM, 2, ' m'))}</td>
        <td class="mono">${escapeHtml(formatFloat(o.wavePeriodMaxS, 2, ' s'))}</td>
      </tr>`
    )
    .join('');
}

export function renderEarthquakesRows(events) {
  const list = Array.isArray(events) ? events : [];
  if (list.length === 0) {
    return '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:16px;">No matching USGS earthquakes found in this window/radius.</td></tr>';
  }
  return list
    .map((ev) => {
      const mag = Number(ev.magnitude);
      const magCls = Number.isFinite(mag) && mag >= 6.0 ? 'signal-sell' : Number.isFinite(mag) && mag >= 5.0 ? 'signal-warn' : 'signal-buy';
      const alertLabel = ev.tsunamiWarning ? 'TSUNAMI' : ev.pagerAlert ? String(ev.pagerAlert).toUpperCase() : 'NONE';
      return `<tr>
        <td><span class="signal-pill ${magCls}">M${escapeHtml(formatFloat(ev.magnitude, 2))}</span></td>
        <td class="mono">${escapeHtml(formatFloat(ev.depthKm, 1, ' km'))}</td>
        <td class="mono">${ev.distanceKm !== null && ev.distanceKm !== undefined ? escapeHtml(formatFloat(ev.distanceKm, 1, ' km')) : 'Global'}</td>
        <td><span class="signal-pill ${statusPillClass(alertLabel)}">${escapeHtml(alertLabel)}</span></td>
        <td style="font-weight:600;color:var(--text);">${escapeHtml(ev.place || 'Unknown region')}</td>
        <td class="mono" style="color:var(--text-secondary);font-size:0.78rem;">${escapeHtml(String(ev.timeIso || '—').slice(0, 19))}</td>
      </tr>`;
    })
    .join('');
}

export function renderSpaceAlertsRows(alerts) {
  const list = Array.isArray(alerts) ? alerts : [];
  if (list.length === 0) {
    return '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:16px;">No recent NOAA SWPC bulletins returned.</td></tr>';
  }
  return list
    .map(
      (a) => `<tr>
        <td class="mono" style="font-weight:700;color:var(--sky-bright);white-space:nowrap;">${escapeHtml(a.messageCode || a.productId || 'SWPC')}</td>
        <td class="mono" style="color:var(--text-secondary);white-space:nowrap;">${escapeHtml(String(a.issuedAtUtc || '—').slice(0, 19))}</td>
        <td style="color:var(--text);">${escapeHtml(a.headline || 'NOAA Space Weather Bulletin')}</td>
      </tr>`
    )
    .join('');
}

export function renderSupplyChainRiskRows(data) {
  const d = data || {};
  const bd = d.riskBreakdown || {};
  const w = d.weatherOps || {};
  const aq = d.airQuality || {};
  const m = d.marineOps || {};
  const eq = d.nearbyEarthquakes || {};
  const eo = d.nearbyNaturalHazards || {};
  const sp = d.spaceWeatherKp || {};

  const rows = [
    [
      '1. Weather Operations',
      `+${formatInt(bd.weatherPoints)} pts`,
      w.operationsRisk || 'NORMAL',
      `${w.condition || '—'} · ${formatFloat(w.temperatureC, 1, '°C')} · Wind ${formatFloat(w.windSpeedKmh, 1)} / Gusts ${formatFloat(w.windGustsKmh, 1, ' km/h')}`,
    ],
    [
      '2. Marine Sea-State',
      `+${formatInt(bd.marinePoints)} pts`,
      m.portDelayRisk || 'NOT_APPLICABLE_INLAND',
      m.marineDataAvailable
        ? `Wave ${formatFloat(m.waveHeightM, 2, ' m')} · Douglas ${m.douglasSeaScale?.degree ?? '—'} · 3d Peak ${formatFloat(m.peakWaveHeight3dM, 2, ' m')}`
        : 'Inland coordinate outside offshore wave grid',
    ],
    [
      '3. Air Quality (CAMS)',
      `+${formatInt(bd.airQualityPoints)} pts`,
      aq.whoHealthCategory || 'GOOD',
      `US AQI ${formatInt(aq.usAqi)} · EU AQI ${formatInt(aq.europeanAqi)} · PM2.5 ${formatFloat(aq.pm25UgM3, 1, ' µg/m³')}`,
    ],
    [
      '4. USGS Earthquakes',
      `+${formatInt(bd.seismicPoints)} pts`,
      eq.seismicAlertTier || 'LOW',
      `${formatInt(eq.countWithinRadius)} event(s) within ${formatInt(d.radiusKm)} km · Max ${eq.maxMagnitude !== null && eq.maxMagnitude !== undefined ? `M${formatFloat(eq.maxMagnitude, 2)}` : 'None'}`,
    ],
    [
      '5. NASA EONET Hazards',
      `+${formatInt(bd.naturalHazardPoints)} pts`,
      (eo.countWithinRadius || 0) > 0 ? 'ELEVATED' : 'LOW',
      `${formatInt(eo.countWithinRadius)} active hazard(s) nearby (sampled ${formatInt(eo.totalGlobalOpenSampled)} open global events)`,
    ],
    [
      '6. NOAA Space Weather',
      `+${formatInt(bd.spaceWeatherPoints)} pts`,
      sp.gnssSatelliteRiskTier || 'NOMINAL',
      `Planetary Kp ${formatFloat(sp.planetaryKp, 2)} (24h peak ${formatFloat(sp.peak24hKp, 2)}) · Scale ${sp.noaaGeomagneticScale || 'G0'}`,
    ],
  ];

  return rows
    .map(
      ([pillar, pts, tier, detail]) => `<tr>
        <td style="font-weight:700;color:var(--text);white-space:nowrap;">${escapeHtml(pillar)}</td>
        <td class="mono" style="color:var(--emerald-bright);white-space:nowrap;">${escapeHtml(pts)}</td>
        <td><span class="signal-pill ${statusPillClass(tier)}">${escapeHtml(tier)}</span></td>
        <td style="color:var(--text-secondary);">${escapeHtml(detail)}</td>
      </tr>`
    )
    .join('');
}

export function getGeoCodeSnippets(state = {}) {
  const weatherCity = String(state.weatherCity || 'Busan').trim();
  const aqiCity = String(state.aqiCity || 'Seoul').trim();
  const marineQuery =
    state.marineLat !== null && state.marineLat !== undefined && state.marineLon !== null && state.marineLon !== undefined
      ? `lat=${encodeURIComponent(state.marineLat)}&lon=${encodeURIComponent(state.marineLon)}`
      : `city=${encodeURIComponent(String(state.marineCity || 'Busan').trim())}`;
  const quakesCity = String(state.quakesCity || '').trim();
  const quakesMinMag = String(state.quakesMinMag || '4.5').trim();
  const quakesQs = quakesCity
    ? `city=${encodeURIComponent(quakesCity)}&min_magnitude=${encodeURIComponent(quakesMinMag)}&days=7`
    : `min_magnitude=${encodeURIComponent(quakesMinMag)}&days=7`;
  const riskCity = String(state.riskCity || 'Busan').trim();
  const riskRadius = String(state.riskRadius || '500').trim();
  const keyPlaceholder = state.apiKey ? String(state.apiKey).trim() : 'WEBIN_TRIAL_OR_POLAR_KEY';

  return {
    curl: `# 1. Zero-Signup Free Live Previews (no key required)
curl -sS "${GEO_API_ORIGIN}/v1/preview/geo/weather-ops?city=${encodeURIComponent(weatherCity)}"
curl -sS "${GEO_API_ORIGIN}/v1/preview/geo/air-quality?city=${encodeURIComponent(aqiCity)}"
curl -sS "${GEO_API_ORIGIN}/v1/preview/geo/marine-sea-state?${marineQuery}"
curl -sS "${GEO_API_ORIGIN}/v1/preview/geo/earthquakes?${quakesQs}"
curl -sS "${GEO_API_ORIGIN}/v1/preview/geo/space-weather"
curl -sS "${GEO_API_ORIGIN}/v1/preview/geo/supply-chain-risk?city=${encodeURIComponent(riskCity)}&radius_km=${encodeURIComponent(riskRadius)}"

# 2. Mint an Instant Free 25-Call Cross-Gateway Trial Key (works across all 12 gateways / 112 APIs!)
curl -sS -X POST "${GEO_API_ORIGIN}/v1/trial-key"

# 3. Full Uncapped Paid Call (Free Trial Key or Polar $19/mo All-Access Key unlocking 112 APIs)
curl -sS "${GEO_API_ORIGIN}/v1/geo/supply-chain-risk?city=${encodeURIComponent(riskCity)}&radius_km=${encodeURIComponent(riskRadius)}" \\
  -H "X-API-Key: ${keyPlaceholder}"`,

    python: `# Zero-dependency Python 3.9+ (or run Starter Bot #13: ${GEO_CTAS.starterBotUrl})
import json, os, urllib.parse, urllib.request

BASE = "${GEO_API_ORIGIN}"
API_KEY = os.environ.get("WEBIN_API_KEY", "")  # Free WEBIN_TRIAL_... or Polar $19/mo (112 APIs)

def geo_get(resource: str, params: dict):
    prefix = "/v1/geo/" if API_KEY else "/v1/preview/geo/"
    qs = urllib.parse.urlencode({k: v for k, v in params.items() if v not in (None, "")})
    headers = {"User-Agent": "webin-georisk-client/1.0"}
    if API_KEY:
        headers["X-Webin-Api-Key"] = API_KEY
    url = f"{BASE}{prefix}{resource}" + (f"?{qs}" if qs else "")
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("data", payload)

wx = geo_get("weather-ops", {"city": "${weatherCity.replace(/"/g, '\\"')}"})
print("Weather Ops:", wx["operationsRisk"], "| Temp:", wx["current"]["temperatureC"], "C")

aqi = geo_get("air-quality", {"city": "${aqiCity.replace(/"/g, '\\"')}"})
print("Air Quality:", aqi["whoHealthCategory"], "| US AQI:", aqi["metrics"]["usAqi"])

risk = geo_get("supply-chain-risk", {"city": "${riskCity.replace(/"/g, '\\"')}", "radius_km": ${Number(riskRadius) || 500}})
print("Supply-Chain Risk:", risk["disruptionScore"], risk["disruptionTier"], "feeds:", len(risk["sourcesSucceeded"]))`,

    mcp: `// Claude Desktop / Cursor / Windsurf (~/.cursor/mcp.json or claude_desktop_config.json)
// Official MCP Registry #13 (${GEO_CTAS.registryId}) — 12th Edge Gateway · 112 Paid APIs!
{
  "mcpServers": {
    "webin-georisk-weather": {
      "type": "streamable-http",
      "url": "${GEO_MCP_ORIGIN}/mcp",
      "headers": {
        "X-Webin-Api-Key": "${keyPlaceholder}"
      }
    }
  }
}
// Try asking Claude: "Check operational weather for ${weatherCity} with geo_weather_ops, marine sea-state with geo_marine_sea_state, and compute the 6-source supply-chain disruption risk for ${riskCity} with geo_supply_chain_risk."`,
  };
}

// =========================================================================
// Browser Controller
// =========================================================================
if (typeof document !== 'undefined') {
  const getEl = (id) => document.getElementById(id);

  const state = {
    weatherCity: 'Busan',
    aqiCity: 'Seoul',
    marineCity: 'Busan',
    marineLat: null,
    marineLon: null,
    quakesCity: '',
    quakesMinMag: '4.5',
    riskCity: 'Busan',
    riskRadius: '500',
    apiKey: '',
    activeSnippetLang: 'curl',
  };

  function setStatus(kind, label, detail) {
    const pill = getEl('geo-status-pill');
    const sub = getEl('geo-status-detail');
    if (pill) {
      pill.className = `status-pill status-pill-${kind}`;
      pill.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}`;
    }
    if (sub) sub.textContent = detail;
  }

  function showError(msg) {
    const box = getEl('geo-error-banner');
    const txt = getEl('geo-error-msg');
    if (box && txt) {
      txt.textContent = msg;
      box.hidden = false;
    }
  }

  function clearError() {
    const box = getEl('geo-error-banner');
    if (box) box.hidden = true;
  }

  async function fetchGeoJson(resource, params) {
    const url = buildGeoEndpointUrl(resource, params, state.apiKey);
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
    const snippets = getGeoCodeSnippets(state);
    const pre = getEl('geo-code-pre');
    if (pre) pre.textContent = snippets[state.activeSnippetLang] || snippets.curl;
    document.querySelectorAll('.geo-code-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.lang === state.activeSnippetLang));
    });
  }

  function syncActiveChips() {
    document.querySelectorAll('[data-weather-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.weatherPreset.toLowerCase() === state.weatherCity.toLowerCase());
    });
    document.querySelectorAll('[data-aqi-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.aqiPreset.toLowerCase() === state.aqiCity.toLowerCase());
    });
    document.querySelectorAll('[data-marine-preset]').forEach((btn) => {
      const isCoords = Boolean(btn.dataset.marineLat);
      const match = isCoords
        ? String(state.marineLat ?? '') === btn.dataset.marineLat
        : state.marineLat === null && btn.dataset.marinePreset.toLowerCase() === state.marineCity.toLowerCase();
      btn.classList.toggle('is-active', match);
    });
    document.querySelectorAll('[data-quakes-preset]').forEach((btn) => {
      const match =
        (btn.dataset.quakesCity || '').toLowerCase() === state.quakesCity.toLowerCase() &&
        (btn.dataset.quakesMag || '4.5') === state.quakesMinMag;
      btn.classList.toggle('is-active', match);
    });
    document.querySelectorAll('[data-risk-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.riskPreset.toLowerCase() === state.riskCity.toLowerCase());
    });
  }

  function renderWeather(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGeoPayload(payload);
    const cur = data.current || {};
    const suit = data.suitability || {};
    const risk = data.operationsRisk || 'NORMAL';

    getEl('geo-weather-badge').textContent = isFallback
      ? 'Weather Ops · Offline Snapshot'
      : `${formatLocLabel(data.location, state.weatherCity)} · ${risk}`;

    const banner = getEl('geo-weather-banner');
    if (banner) banner.className = `verdict-banner ${weatherBannerClass(risk)}`;
    getEl('geo-weather-risk-badge').textContent = risk;
    getEl('geo-weather-title').textContent = `${formatLocLabel(data.location, state.weatherCity)} — ${cur.condition || 'Live Telemetry'}`;
    getEl('geo-weather-sub').textContent =
      (data.riskFactors && data.riskFactors.length > 0 ? data.riskFactors.join(' · ') : 'All operational weather thresholds within nominal range') +
      ` · Observed ${data.observedAt || '—'}`;
    getEl('geo-weather-temp-val').textContent = formatFloat(cur.temperatureC, 1, '°C');
    getEl('geo-weather-gust-val').textContent = formatFloat(cur.windGustsKmh, 1, ' km/h');

    const droneSt = suit.droneOps?.status || '—';
    const avSt = suit.aviationVisual?.status || '—';
    const roadSt = suit.logisticsRoad?.status || '—';
    const craneSt = suit.craneOutdoorOps?.status || '—';

    getEl('kpi-w-drone').innerHTML = `<span class="signal-pill ${statusPillClass(droneSt)}">${escapeHtml(droneSt)}</span>`;
    getEl('kpi-w-drone-sub').textContent = `Wind ${formatFloat(cur.windSpeedKmh, 1)} / Gusts ${formatFloat(cur.windGustsKmh, 1, ' km/h')}`;

    getEl('kpi-w-aviation').innerHTML = `<span class="signal-pill ${statusPillClass(avSt)}">${escapeHtml(avSt)}</span>`;
    getEl('kpi-w-aviation-sub').textContent = `Visibility ${formatFloat(cur.visibilityKm, 1, ' km')} · Cloud ${formatInt(cur.cloudCoverPct)}%`;

    getEl('kpi-w-road').innerHTML = `<span class="signal-pill ${statusPillClass(roadSt)}">${escapeHtml(roadSt)}</span>`;
    getEl('kpi-w-road-sub').textContent = `Precip ${formatFloat(cur.precipitationMm, 2, ' mm')} · Feels ${formatFloat(cur.feelsLikeC, 1, '°C')}`;

    getEl('kpi-w-crane').innerHTML = `<span class="signal-pill ${statusPillClass(craneSt)}">${escapeHtml(craneSt)}</span>`;
    getEl('kpi-w-crane-sub').textContent = `48h Peak Gust ${formatFloat(data.outlook48h?.peakWindGustKmh, 1, ' km/h')}`;

    getEl('geo-weather-body').innerHTML = renderWeatherForecastRows(data.daily7d);

    const truncEl = getEl('geo-weather-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-geo-weather-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderAirQuality(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGeoPayload(payload);
    const m = data.metrics || {};
    const cat = data.whoHealthCategory || 'GOOD';

    getEl('geo-aqi-badge').textContent = isFallback
      ? 'Air Quality · Offline Snapshot'
      : `${formatLocLabel(data.location, state.aqiCity)} · US AQI ${formatInt(m.usAqi)}`;

    const banner = getEl('geo-aqi-banner');
    if (banner) banner.className = `verdict-banner ${aqiBannerClass(cat)}`;
    getEl('geo-aqi-cat-badge').textContent = cat;
    getEl('geo-aqi-title').textContent = `${formatLocLabel(data.location, state.aqiCity)} — WHO Category: ${cat} (Level ${formatInt(data.healthRiskLevel)}/5)`;
    getEl('geo-aqi-sub').textContent = data.outdoorWorkforceAdvisory || 'Live CAMS atmospheric telemetry';
    getEl('geo-aqi-us-val').textContent = formatInt(m.usAqi);
    getEl('geo-aqi-pm25-val').textContent = formatFloat(m.pm25UgM3, 1, ' µg/m³');

    getEl('kpi-aqi-us').textContent = formatInt(m.usAqi);
    getEl('kpi-aqi-us-sub').textContent = `48h Peak US AQI: ${formatInt(data.outlook48h?.peakUsAqi)}`;

    getEl('kpi-aqi-eu').textContent = formatInt(m.europeanAqi);
    getEl('kpi-aqi-eu-sub').textContent = `Observed ${data.observedAt || '—'}`;

    getEl('kpi-aqi-pm').textContent = `${formatFloat(m.pm25UgM3, 1)} / ${formatFloat(m.pm10UgM3, 1)}`;
    getEl('kpi-aqi-pm-sub').textContent = `PM2.5 / PM10 µg/m³ (48h peak ${formatFloat(data.outlook48h?.peakPm25UgM3, 1)})`;

    getEl('kpi-aqi-uv').innerHTML = `<span class="signal-pill ${statusPillClass(data.uvRiskLevel || 'LOW')}">${escapeHtml(data.uvRiskLevel || 'LOW')}</span>`;
    getEl('kpi-aqi-uv-sub').textContent = `UV Index ${formatFloat(m.uvIndex, 1)} · O3 ${formatFloat(m.ozoneUgM3, 1)} µg/m³`;

    getEl('geo-aqi-body').innerHTML = renderAirQualityRows(data);

    const truncEl = getEl('geo-aqi-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-geo-aqi-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderMarine(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGeoPayload(payload);
    const cur = data.current || {};
    const doug = data.douglasSeaScale || {};
    const risk = data.portDelayRisk || 'NOT_APPLICABLE_INLAND';

    getEl('geo-marine-badge').textContent = isFallback
      ? 'Marine Sea-State · Offline Snapshot'
      : `${formatLocLabel(data.location, state.marineCity || 'Offshore')} · ${risk}`;

    const banner = getEl('geo-marine-banner');
    if (banner) banner.className = `verdict-banner ${marineBannerClass(risk)}`;
    getEl('geo-marine-risk-badge').textContent = risk;
    getEl('geo-marine-title').textContent = `${formatLocLabel(data.location, state.marineCity || 'Offshore')} — ${data.marineDataAvailable ? `Douglas Degree ${doug.degree ?? '—'} (${doug.description || '—'})` : 'Inland Coordinate'}`;
    getEl('geo-marine-sub').textContent = data.maritimeAdvisory || 'Live ECMWF WAM marine wave & port-delay risk';
    getEl('geo-marine-wave-val').textContent = data.marineDataAvailable ? formatFloat(cur.waveHeightM, 2, ' m') : 'Inland';
    getEl('geo-marine-douglas-val').textContent = data.marineDataAvailable ? `D${doug.degree ?? '—'}` : 'N/A';

    getEl('kpi-m-wave').textContent = formatFloat(cur.waveHeightM, 2, ' m');
    getEl('kpi-m-wave-sub').textContent = `Period ${formatFloat(cur.wavePeriodS, 2, ' s')} · Dir ${formatInt(cur.waveDirectionDeg)}°`;

    getEl('kpi-m-swell').textContent = formatFloat(cur.swellWaveHeightM, 2, ' m');
    getEl('kpi-m-swell-sub').textContent = `Douglas range ${doug.rangeMeters || '—'} m`;

    getEl('kpi-m-current').textContent = formatFloat(cur.oceanCurrentVelocityKmh, 2, ' km/h');
    getEl('kpi-m-current-sub').textContent = `Observed ${data.observedAt || '—'}`;

    getEl('kpi-m-peak3d').textContent = formatFloat(data.peakWaveHeight3dM, 2, ' m');
    getEl('kpi-m-peak3d-sub').textContent = `Grid: ${data.marineDataAvailable ? 'ECMWF WAM Active' : 'Outside coastal grid'}`;

    getEl('geo-marine-body').innerHTML = renderMarineOutlookRows(data);

    const truncEl = getEl('geo-marine-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-geo-marine-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderEarthquakes(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGeoPayload(payload);
    const s = data.summary || {};
    const q = data.query || {};
    const tier = data.seismicAlertTier || 'LOW';
    const scope = q.targetLocation ? `${formatLocLabel(q.targetLocation)} (${formatInt(q.radiusKm)} km)` : 'Global USGS Feed';

    getEl('geo-quakes-badge').textContent = isFallback
      ? 'USGS Earthquakes · Offline Snapshot'
      : `${tier} · ${formatInt(data.totalMatched)} matched`;

    const banner = getEl('geo-quakes-banner');
    if (banner) banner.className = `verdict-banner ${seismicBannerClass(tier)}`;
    getEl('geo-quakes-tier-badge').textContent = `SEISMIC: ${tier}`;
    getEl('geo-quakes-title').textContent = `USGS Real-Time Earthquakes — ${scope}`;
    getEl('geo-quakes-sub').textContent = `Filter: M>=${formatFloat(q.minMagnitude, 1)} over last ${formatInt(q.days)} days · Showing ${formatInt(data.returnedCount)} of ${formatInt(data.totalMatched)} events`;
    getEl('geo-quakes-maxmag-val').textContent = s.maxMagnitude !== null && s.maxMagnitude !== undefined ? `M${formatFloat(s.maxMagnitude, 2)}` : 'None';
    getEl('geo-quakes-matched-val').textContent = formatInt(data.totalMatched);

    getEl('kpi-q-total').textContent = formatInt(data.totalMatched);
    getEl('kpi-q-total-sub').textContent = `Showing ${formatInt(data.returnedCount)} events`;

    getEl('kpi-q-maxmag').textContent = s.maxMagnitude !== null && s.maxMagnitude !== undefined ? `M${formatFloat(s.maxMagnitude, 2)}` : '—';
    getEl('kpi-q-maxmag-sub').textContent = s.closestEventKm !== null && s.closestEventKm !== undefined ? `Closest: ${formatFloat(s.closestEventKm, 1, ' km')}` : 'Global highest magnitude';

    getEl('kpi-q-tsunami').innerHTML = (s.tsunamiWarningCount || 0) > 0
      ? `<span class="signal-pill signal-sell">${formatInt(s.tsunamiWarningCount)} ACTIVE</span>`
      : '<span class="signal-pill signal-buy">0 WARNINGS</span>';
    getEl('kpi-q-tsunami-sub').textContent = 'USGS tsunami warning flag';

    getEl('kpi-q-pager').textContent = formatInt(s.pagerOrangeRedCount);
    getEl('kpi-q-pager-sub').textContent = 'PAGER Orange/Red impact alerts';

    getEl('geo-quakes-body').innerHTML = renderEarthquakesRows(data.events);

    const truncEl = getEl('geo-quakes-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-geo-quakes-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderSpaceWeather(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGeoPayload(payload);
    const tier = data.gnssSatelliteRiskTier || 'NOMINAL';
    const impact = data.operationalImpact || {};

    getEl('geo-space-badge').textContent = isFallback
      ? 'NOAA SWPC · Offline Snapshot'
      : `Kp ${formatFloat(data.planetaryKp, 2)} · ${data.noaaGeomagneticScale || 'G0'} (${tier})`;

    const banner = getEl('geo-space-banner');
    if (banner) banner.className = `verdict-banner ${spaceBannerClass(tier)}`;
    getEl('geo-space-scale-badge').textContent = `${data.noaaGeomagneticScale || 'G0'} · ${tier}`;
    getEl('geo-space-title').textContent = `NOAA SWPC Space Weather — ${data.geomagneticCondition || 'Nominal Geomagnetic Field'}`;
    getEl('geo-space-sub').textContent = `Observed UTC: ${data.observedAtUtc || '—'} · ${formatInt(data.totalOfficialAlerts)} official SWPC bulletins tracked`;
    getEl('geo-space-kp-val').textContent = `Kp ${formatFloat(data.planetaryKp, 2)}`;
    getEl('geo-space-peak-val').textContent = `Kp ${formatFloat(data.peak24hKp, 2)}`;

    getEl('kpi-s-kp').textContent = formatFloat(data.planetaryKp, 2);
    getEl('kpi-s-kp-sub').textContent = `NOAA Scale: ${data.noaaGeomagneticScale || 'G0'}`;

    getEl('kpi-s-peak').textContent = formatFloat(data.peak24hKp, 2);
    getEl('kpi-s-peak-sub').textContent = `24h Peak Scale: ${data.peak24hGeomagneticScale || 'G0'}`;

    getEl('kpi-s-gnss').innerHTML = `<span class="signal-pill ${statusPillClass(tier)}">${escapeHtml(tier)}</span>`;
    getEl('kpi-s-gnss-sub').textContent = impact.gnssGpsPrecision || 'Precision GNSS/RTK status';

    getEl('kpi-s-leo').textContent = impact.leoSatelliteDrag === 'NOMINAL' ? 'NOMINAL' : 'ELEVATED';
    getEl('kpi-s-leo-sub').textContent = `HF Aviation: ${impact.hfRadioAviation === 'NOMINAL' ? 'NOMINAL' : 'DEGRADED'}`;

    getEl('geo-space-body').innerHTML = renderSpaceAlertsRows(data.latestAlerts);

    const truncEl = getEl('geo-space-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-geo-space-json').textContent = JSON.stringify(payload, null, 2);
  }

  function renderSupplyChainRisk(payload, isFallback = false) {
    const { data, isTruncated } = unwrapGeoPayload(payload);
    const tier = data.disruptionTier || 'LOW';
    const bd = data.riskBreakdown || {};
    const srcs = Array.isArray(data.sourcesSucceeded) ? data.sourcesSucceeded : [];

    getEl('geo-risk-badge').textContent = isFallback
      ? 'Supply-Chain Risk · Offline Snapshot'
      : `${formatInt(data.disruptionScore)}/100 (${tier}) · ${srcs.length}/6 feeds`;

    const banner = getEl('geo-risk-banner');
    if (banner) banner.className = `verdict-banner ${disruptionBannerClass(tier)}`;
    getEl('geo-risk-tier-badge').textContent = `RISK: ${tier}`;
    getEl('geo-risk-title').textContent = `Unified 6-Source Supply-Chain Geo-Risk: ${formatLocLabel(data.location, state.riskCity)}`;
    getEl('geo-risk-sub').textContent = `Active Feeds (${srcs.length}/6): ${srcs.join(', ') || '6/6'} · Radius ${formatInt(data.radiusKm)} km`;
    getEl('geo-risk-score-val').textContent = `${formatInt(data.disruptionScore)}/100`;
    getEl('geo-risk-sources-val').textContent = `${srcs.length}/6`;

    getEl('kpi-r-score').textContent = `${formatInt(data.disruptionScore)} / 100`;
    getEl('kpi-r-score-sub').textContent = `Disruption Tier: ${tier}`;

    getEl('kpi-r-wm').textContent = `+${formatInt((bd.weatherPoints || 0) + (bd.marinePoints || 0))} pts`;
    getEl('kpi-r-wm-sub').textContent = `Weather +${formatInt(bd.weatherPoints)} · Marine +${formatInt(bd.marinePoints)}`;

    getEl('kpi-r-se').textContent = `+${formatInt((bd.seismicPoints || 0) + (bd.naturalHazardPoints || 0))} pts`;
    getEl('kpi-r-se-sub').textContent = `USGS +${formatInt(bd.seismicPoints)} · NASA EONET +${formatInt(bd.naturalHazardPoints)}`;

    getEl('kpi-r-as').textContent = `+${formatInt((bd.airQualityPoints || 0) + (bd.spaceWeatherPoints || 0))} pts`;
    getEl('kpi-r-as-sub').textContent = `AQI +${formatInt(bd.airQualityPoints)} · NOAA Kp +${formatInt(bd.spaceWeatherPoints)}`;

    const sumEl = getEl('geo-risk-summary');
    if (sumEl) {
      sumEl.innerHTML = `<strong>Executive Supply-Chain Geo-Risk Summary:</strong> ${escapeHtml(data.executiveSummary || '6-source supply-chain geo-risk synthesis complete.')}`;
    }

    getEl('geo-risk-body').innerHTML = renderSupplyChainRiskRows(data);

    const truncEl = getEl('geo-risk-truncation');
    if (truncEl) truncEl.hidden = !isTruncated;
    getEl('raw-geo-risk-json').textContent = JSON.stringify(payload, null, 2);
  }

  async function loadWeather(city) {
    state.weatherCity = String(city || 'Busan').trim() || 'Busan';
    if (getEl('input-weather-city')) getEl('input-weather-city').value = state.weatherCity;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-weather-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchGeoJson('weather-ops', { city: state.weatherCity });
      renderWeather(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Weather Ops failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Run Weather Ops'; }
    }
  }

  async function loadAirQuality(city) {
    state.aqiCity = String(city || 'Seoul').trim() || 'Seoul';
    if (getEl('input-aqi-city')) getEl('input-aqi-city').value = state.aqiCity;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-aqi-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const json = await fetchGeoJson('air-quality', { city: state.aqiCity });
      renderAirQuality(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Air Quality failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Check Air Quality'; }
    }
  }

  async function loadMarine(city, lat = null, lon = null) {
    const raw = String(city || '').trim();
    if (lat !== null && lon !== null) {
      state.marineCity = '';
      state.marineLat = lat;
      state.marineLon = lon;
      if (getEl('input-marine-city')) getEl('input-marine-city').value = `${lat}, ${lon}`;
    } else if (/^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(raw)) {
      const [la, lo] = raw.split(',').map((s) => Number(s.trim()));
      state.marineCity = '';
      state.marineLat = la;
      state.marineLon = lo;
    } else {
      state.marineCity = raw || 'Busan';
      state.marineLat = null;
      state.marineLon = null;
      if (getEl('input-marine-city')) getEl('input-marine-city').value = state.marineCity;
    }
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-marine-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading...'; }
    try {
      const params = state.marineLat !== null ? { lat: state.marineLat, lon: state.marineLon } : { city: state.marineCity };
      const json = await fetchGeoJson('marine-sea-state', params);
      renderMarine(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Marine Sea-State failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Check Sea-State'; }
    }
  }

  async function loadEarthquakes(city, minMag) {
    state.quakesCity = String(city ?? '').trim();
    state.quakesMinMag = String(minMag || '4.5').trim();
    if (getEl('input-quakes-city')) getEl('input-quakes-city').value = state.quakesCity;
    if (getEl('select-quakes-mag')) getEl('select-quakes-mag').value = state.quakesMinMag;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-quakes-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Scanning...'; }
    try {
      const params = { min_magnitude: state.quakesMinMag, days: 7 };
      if (state.quakesCity) {
        params.city = state.quakesCity;
        params.radius_km = state.quakesCity.toLowerCase() === 'new york' ? 1000 : 500;
      }
      const json = await fetchGeoJson('earthquakes', params);
      renderEarthquakes(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`USGS Earthquakes failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Scan USGS Quakes'; }
    }
  }

  async function loadSpaceWeather() {
    const btn = getEl('btn-space-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Refreshing...'; }
    try {
      const json = await fetchGeoJson('space-weather', {});
      renderSpaceWeather(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`NOAA Space Weather failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Refresh NOAA SWPC'; }
    }
  }

  async function loadSupplyChainRisk(city, radius) {
    state.riskCity = String(city || 'Busan').trim() || 'Busan';
    state.riskRadius = String(radius || state.riskRadius || '500').trim();
    if (getEl('input-risk-city')) getEl('input-risk-city').value = state.riskCity;
    if (getEl('select-risk-radius')) getEl('select-risk-radius').value = state.riskRadius;
    syncActiveChips();
    updateSnippetPanel();
    const btn = getEl('btn-risk-load');
    if (btn) { btn.disabled = true; btn.textContent = 'Synthesizing...'; }
    try {
      const json = await fetchGeoJson('supply-chain-risk', { city: state.riskCity, radius_km: state.riskRadius });
      renderSupplyChainRisk(json, false);
      clearError();
      return true;
    } catch (err) {
      showError(`Supply-Chain Risk synthesis failed: ${err.message}`);
      return false;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Compute Supply-Chain Risk'; }
    }
  }

  async function refreshAllFeeds() {
    const isTrial = state.apiKey.startsWith('WEBIN_TRIAL_');
    setStatus(
      'loading',
      state.apiKey ? (isTrial ? 'Querying Trial /v1/geo/*' : 'Querying Pro /v1/geo/*') : 'Connecting Live Edge...',
      'Querying Open-Meteo Weather, CAMS Air Quality, Marine Douglas Scale, USGS Earthquakes, NOAA Space Weather & 6-Source Supply-Chain Risk...'
    );
    const t0 = performance.now();
    const marineParams = state.marineLat !== null ? { lat: state.marineLat, lon: state.marineLon } : { city: state.marineCity };
    const quakeParams = { min_magnitude: state.quakesMinMag, days: 7 };
    if (state.quakesCity) quakeParams.city = state.quakesCity;

    const results = await Promise.allSettled([
      fetchGeoJson('weather-ops', { city: state.weatherCity }),
      fetchGeoJson('air-quality', { city: state.aqiCity }),
      fetchGeoJson('marine-sea-state', marineParams),
      fetchGeoJson('earthquakes', quakeParams),
      fetchGeoJson('space-weather', {}),
      fetchGeoJson('supply-chain-risk', { city: state.riskCity, radius_km: state.riskRadius }),
    ]);
    const elapsedMs = Math.round(performance.now() - t0);

    let okCount = 0;
    const errors = [];
    const handlers = [
      ['weather-ops', renderWeather, FALLBACK_WEATHER_OPS],
      ['air-quality', renderAirQuality, FALLBACK_AIR_QUALITY],
      ['marine-sea-state', renderMarine, FALLBACK_MARINE_SEA_STATE],
      ['earthquakes', renderEarthquakes, FALLBACK_EARTHQUAKES],
      ['space-weather', renderSpaceWeather, FALLBACK_SPACE_WEATHER],
      ['supply-chain-risk', renderSupplyChainRisk, FALLBACK_SUPPLY_CHAIN_RISK],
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
        state.apiKey ? (isTrial ? 'Free Trial Key Active (/v1/geo/*)' : 'Pro Key Active (Uncapped)') : 'Live Edge Connected',
        `${okCount}/6 GeoRisk feeds verified in ${elapsedMs}ms · ${state.apiKey ? 'Full /v1/geo/*' : 'Zero-signup /v1/preview/geo/*'}`
      );
    } else if (okCount > 0) {
      showError(`Partial live telemetry (${okCount}/6 loaded): ${errors.join(' | ')}`);
      setStatus('fallback', `Partial Live (${okCount}/6)`, `Fallback snapshot shown for offline panels (${elapsedMs}ms)`);
    } else {
      showError(`Unable to reach live GeoRisk edge worker (${errors[0] || 'network error'}). Showing verified offline snapshots.`);
      setStatus('fallback', 'Offline Snapshot', 'Edge worker unreachable — displaying verified snapshots');
    }
  }

  function wireEvents() {
    getEl('btn-geo-refresh-all')?.addEventListener('click', () => refreshAllFeeds());
    getEl('btn-geo-retry')?.addEventListener('click', () => refreshAllFeeds());

    // Panel 1: Weather Ops
    const triggerWeather = () => loadWeather(getEl('input-weather-city')?.value);
    getEl('btn-weather-load')?.addEventListener('click', triggerWeather);
    getEl('input-weather-city')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerWeather(); });
    document.querySelectorAll('[data-weather-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadWeather(btn.dataset.weatherPreset));
    });

    // Panel 2: Air Quality
    const triggerAqi = () => loadAirQuality(getEl('input-aqi-city')?.value);
    getEl('btn-aqi-load')?.addEventListener('click', triggerAqi);
    getEl('input-aqi-city')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerAqi(); });
    document.querySelectorAll('[data-aqi-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadAirQuality(btn.dataset.aqiPreset));
    });

    // Panel 3: Marine Sea-State
    const triggerMarine = () => loadMarine(getEl('input-marine-city')?.value);
    getEl('btn-marine-load')?.addEventListener('click', triggerMarine);
    getEl('input-marine-city')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerMarine(); });
    document.querySelectorAll('[data-marine-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.marineLat && btn.dataset.marineLon) {
          loadMarine('', Number(btn.dataset.marineLat), Number(btn.dataset.marineLon));
        } else {
          loadMarine(btn.dataset.marinePreset);
        }
      });
    });

    // Panel 4: USGS Earthquakes
    const triggerQuakes = () => loadEarthquakes(getEl('input-quakes-city')?.value, getEl('select-quakes-mag')?.value);
    getEl('btn-quakes-load')?.addEventListener('click', triggerQuakes);
    getEl('input-quakes-city')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerQuakes(); });
    document.querySelectorAll('[data-quakes-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadEarthquakes(btn.dataset.quakesCity || '', btn.dataset.quakesMag || '4.5'));
    });

    // Panel 5: NOAA Space Weather
    getEl('btn-space-load')?.addEventListener('click', () => loadSpaceWeather());

    // Panel 6: Supply-Chain Disruption Risk
    const triggerRisk = () => loadSupplyChainRisk(getEl('input-risk-city')?.value, getEl('select-risk-radius')?.value);
    getEl('btn-risk-load')?.addEventListener('click', triggerRisk);
    getEl('input-risk-city')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerRisk(); });
    document.querySelectorAll('[data-risk-preset]').forEach((btn) => {
      btn.addEventListener('click', () => loadSupplyChainRisk(btn.dataset.riskPreset, getEl('select-risk-radius')?.value));
    });

    // Panel 7: Code Snippets
    document.querySelectorAll('.geo-code-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSnippetLang = btn.dataset.lang || 'curl';
        updateSnippetPanel();
      });
    });
    getEl('btn-copy-geo-code')?.addEventListener('click', async () => {
      const pre = getEl('geo-code-pre');
      const btn = getEl('btn-copy-geo-code');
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
    getEl('btn-apply-geo-key')?.addEventListener('click', () => {
      const val = String(getEl('input-geo-api-key')?.value || '').trim();
      state.apiKey = val;
      const badge = getEl('geo-key-mode-badge');
      if (badge) {
        if (!val) {
          badge.textContent = 'Free Preview Mode (Trimmed Records)';
          badge.className = 'badge badge-x402';
        } else if (val.startsWith('WEBIN_TRIAL_')) {
          badge.textContent = 'Free Trial Key Active (Full /v1/geo/*)';
          badge.className = 'badge badge-mor';
        } else {
          badge.textContent = 'Pro Key Active (Uncapped /v1/geo/*)';
          badge.className = 'badge badge-mor';
        }
      }
      updateSnippetPanel();
      refreshAllFeeds();
    });

    getEl('btn-clear-geo-key')?.addEventListener('click', () => {
      state.apiKey = '';
      const inp = getEl('input-geo-api-key');
      if (inp) inp.value = '';
      const badge = getEl('geo-key-mode-badge');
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
