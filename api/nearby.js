const SUPABASE_URL = "https://tyipzdokksajqzgggzsj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_46YihSJ9n1lw2qP8KY5CIA_NxbxHUAa";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;
const CACHE_TTL_MS = 30 * 60 * 1000;
const MIN_OVERPASS_INTERVAL_MS = 1200;
const windows = globalThis.__dripzyNearbyWindows || (globalThis.__dripzyNearbyWindows = new Map());
const cache = globalThis.__dripzyNearbyCache || (globalThis.__dripzyNearbyCache = new Map());
const SUPPORTED_UFS = new Set("AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" "));

function send(res, status, body) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}
function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function timeoutSignal(milliseconds) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), milliseconds);
  return { signal: controller.signal, clear: () => clearTimeout(timer) };
}
function field(value, max = 160) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "METHOD_NOT_ALLOWED" });
  }

  const origin = req.headers.origin;
  const rawHost = req.headers["x-forwarded-host"] || req.headers.host || "";
  const host = String(rawHost).split(",")[0].trim();
  if (origin && host) {
    try { if (new URL(origin).host !== host) return send(res, 403, { error: "ORIGIN_NOT_ALLOWED" }); }
    catch { return send(res, 403, { error: "ORIGIN_NOT_ALLOWED" }); }
  }

  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7).trim() : "";
  if (!token || token.length > 10000) return send(res, 401, { error: "AUTHENTICATION_REQUIRED" });

  const authTimeout = timeoutSignal(8000);
  let userResponse;
  try {
    userResponse = await fetch(SUPABASE_URL + "/auth/v1/user", {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer " + token },
      signal: authTimeout.signal
    });
  } catch {
    authTimeout.clear();
    return send(res, 503, { error: "AUTH_SERVICE_UNAVAILABLE" });
  }
  authTimeout.clear();
  if (!userResponse.ok) return send(res, 401, { error: "INVALID_SESSION" });
  let user;
  try { user = await userResponse.json(); } catch { return send(res, 401, { error: "INVALID_SESSION" }); }
  if (!user || !user.id) return send(res, 401, { error: "INVALID_SESSION" });

  const body = req.body || {};
  const stateCode = clean(body.stateCode, 2).toUpperCase();
  const municipalityId = String(body.municipalityId || "").trim();
  if (!SUPPORTED_UFS.has(stateCode) || !/^\d{1,7}$/.test(municipalityId)) {
    return send(res, 400, { error: "INVALID_LOCATION" });
  }

  const cacheKey = stateCode + ":" + municipalityId;
  const cached = cache.get(cacheKey);
  const now = Date.now();
  if (cached && now - cached.savedAt < CACHE_TTL_MS) {
    return send(res, 200, { ...cached.payload, cached: true });
  }
  if (cached) cache.delete(cacheKey);

  const recent = (windows.get(user.id) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    return send(res, 429, { error: "NEARBY_RATE_LIMIT", retryAfterSeconds: Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) });
  }
  recent.push(now);
  windows.set(user.id, recent);
  if (windows.size > 5000) {
    for (const [key, times] of windows) {
      if (!times.length || Date.now() - times[times.length - 1] >= WINDOW_MS) windows.delete(key);
    }
  }

  const ibgeTimeout = timeoutSignal(10000);
  let municipalityResponse;
  try {
    municipalityResponse = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/municipios/" + municipalityId, {
      headers: { Accept: "application/json" },
      signal: ibgeTimeout.signal
    });
  } catch {
    ibgeTimeout.clear();
    return send(res, 503, { error: "IBGE_UNAVAILABLE" });
  }
  ibgeTimeout.clear();
  if (!municipalityResponse.ok) return send(res, 400, { error: "INVALID_LOCATION" });

  let municipality;
  try { municipality = await municipalityResponse.json(); } catch { return send(res, 502, { error: "IBGE_INVALID_RESPONSE" }); }
  const actualUf = municipality && municipality.microrregiao && municipality.microrregiao.mesorregiao && municipality.microrregiao.mesorregiao.UF && municipality.microrregiao.mesorregiao.UF.sigla;
  if (!municipality || String(municipality.id) !== municipalityId || actualUf !== stateCode || !municipality.nome) {
    return send(res, 400, { error: "LOCATION_STATE_MISMATCH" });
  }

  const lastRequestAt = globalThis.__dripzyNearbyLastOverpassAt || 0;
  const sinceLastRequest = Date.now() - lastRequestAt;
  if (sinceLastRequest < MIN_OVERPASS_INTERVAL_MS) {
    return send(res, 429, { error: "NEARBY_PLEASE_WAIT", retryAfterSeconds: Math.ceil((MIN_OVERPASS_INTERVAL_MS - sinceLastRequest) / 1000) });
  }

  const cityName = JSON.stringify(String(municipality.nome).slice(0, 120));
  const stateName = JSON.stringify("BR-" + stateCode);
  const query = [
    "[out:json][timeout:18];",
    "area[\"ISO3166-2\"=" + stateName + "][\"admin_level\"=\"4\"]->.state;",
    "area[\"boundary\"=\"administrative\"][\"name\"=" + cityName + "][\"admin_level\"~\"6|7|8\"](area.state)->.city;",
    "nwr(area.city)[\"name\"][\"shop\"];",
    "nwr(area.city)[\"name\"][\"office\"];",
    "nwr(area.city)[\"name\"][\"craft\"];",
    "nwr(area.city)[\"name\"][\"amenity\"~\"restaurant|cafe|fast_food|clinic|dentist|doctors|pharmacy|bank|school|beauty_salon|car_repair|veterinary|bar\"];",
    "nwr(area.city)[\"name\"][\"tourism\"~\"hotel|guest_house|motel|hostel\"];",
    "out center tags 80;"
  ].join("");

  globalThis.__dripzyNearbyLastOverpassAt = Date.now();
  const overpassTimeout = timeoutSignal(23000);
  let placesResponse;
  try {
    placesResponse = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        "User-Agent": "Dripzy/1.0 (+https://github.com/svitorbryan-source/Dripzy)",
        Accept: "application/json"
      },
      body: "data=" + encodeURIComponent(query),
      signal: overpassTimeout.signal
    });
  } catch (error) {
    overpassTimeout.clear();
    return send(res, error && error.name === "AbortError" ? 504 : 503, { error: error && error.name === "AbortError" ? "OVERPASS_TIMEOUT" : "OVERPASS_UNAVAILABLE" });
  }
  overpassTimeout.clear();
  if (placesResponse.status === 429 || placesResponse.status === 504) {
    return send(res, 503, { error: "OVERPASS_BUSY" });
  }
  if (!placesResponse.ok) return send(res, 503, { error: "OVERPASS_UNAVAILABLE" });

  let placesData;
  try { placesData = await placesResponse.json(); } catch { return send(res, 502, { error: "OVERPASS_INVALID_RESPONSE" }); }
  if (placesData && placesData.remark) return send(res, 503, { error: "OVERPASS_BUSY" });

  const elements = Array.isArray(placesData && placesData.elements) ? placesData.elements : [];
  const results = elements.map((element) => {
    const tags = element && element.tags || {};
    const name = field(tags.name, 140);
    const lat = Number.isFinite(element.lat) ? element.lat : Number.isFinite(element.center && element.center.lat) ? element.center.lat : null;
    const lon = Number.isFinite(element.lon) ? element.lon : Number.isFinite(element.center && element.center.lon) ? element.center.lon : null;
    if (!name || lat === null || lon === null) return null;
    return {
      id: String(element.type || "node") + "/" + String(element.id || ""),
      name,
      tags,
      lat,
      lon
    };
  }).filter(Boolean);

  const payload = {
    stateCode,
    municipalityId,
    cityName: String(municipality.nome),
    results: results.slice(0, 60)
  };
  cache.set(cacheKey, { savedAt: Date.now(), payload });
  if (cache.size > 200) {
    const oldest = cache.keys().next().value;
    if (oldest) cache.delete(oldest);
  }
  return send(res, 200, payload);
};

module.exports.config = { maxDuration: 40 };
