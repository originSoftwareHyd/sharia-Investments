// First-party lead tracking (browser side). No cookies banner-worthy data, no
// third-party scripts: an anonymous visitor id, a session id, page views, clicks
// on links/buttons and form submissions (never field values). Events are batched
// and sent to /api/track/ with sendBeacon, so tracking never blocks navigation.
//
// Copy of src/lib/analytics-client.ts in the Sapient repo (which hosts /api/track/
// and the Leads dashboard); keep the two in step.

const VID_KEY = "lt_vid";
const SESSION_KEY = "lt_sess";
const UTM_KEY = "lt_utm";
const SESSION_MS = 30 * 60 * 1000;
const FLUSH_MS = 10000;
const MAX_QUEUE = 20;

let endpoint = "";
let site = "";
const queue = [];
let memoryVid = "";
let memorySession = null;
let lastPath = "";
let started = false;

const randomId = () => {
  try {
    return crypto.randomUUID().replace(/-/g, "");
  } catch {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
};

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode / blocked storage — fall back to memory */
  }
}

function cookieGet(key) {
  try {
    return document.cookie.split("; ").find((c) => c.startsWith(`${key}=`))?.split("=")[1] ?? null;
  } catch {
    return null;
  }
}

/** Anonymous id for this browser (localStorage → cookie → memory). */
export function getVisitorId() {
  let vid = storageGet(VID_KEY) || cookieGet(VID_KEY) || memoryVid;
  if (!vid) {
    vid = randomId();
    storageSet(VID_KEY, vid);
    try {
      document.cookie = `${VID_KEY}=${vid}; max-age=${60 * 60 * 24 * 400}; path=/; SameSite=Lax`;
    } catch {
      /* ignore */
    }
  }
  memoryVid = vid;
  return vid;
}

/** Session id, renewed after 30 minutes without activity. */
function getSessionId() {
  const now = Date.now();
  let session = memorySession;
  try {
    session = JSON.parse(storageGet(SESSION_KEY) || "null") ?? session;
  } catch {
    /* ignore */
  }
  if (!session || now - session.last > SESSION_MS) session = { id: randomId(), last: now };
  session.last = now;
  memorySession = session;
  storageSet(SESSION_KEY, JSON.stringify(session));
  return session.id;
}

/** First-touch campaign parameters, kept for the visitor's lifetime. */
function getUtm() {
  try {
    const stored = JSON.parse(storageGet(UTM_KEY) || "null");
    if (stored) return stored;
    const params = new URLSearchParams(location.search);
    const utm = {};
    for (const key of ["source", "medium", "campaign"]) {
      const value = params.get(`utm_${key}`);
      if (value) utm[key] = value.slice(0, 100);
    }
    if (!utm.source && params.get("gclid")) utm.source = "google-ads";
    if (!utm.source && document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (host && host !== location.hostname.replace(/^www\./, "")) {
        utm.source = host;
        utm.medium = "referral";
      }
    }
    storageSet(UTM_KEY, JSON.stringify(utm));
    return utm;
  } catch {
    return {};
  }
}

const device = () => {
  const w = window.innerWidth;
  return w < 640 ? "mobile" : w < 1024 ? "tablet" : "desktop";
};

const clean = (text, max = 120) =>
  typeof text === "string" ? text.replace(/\s+/g, " ").trim().slice(0, max) || undefined : undefined;

function push(event) {
  queue.push({ ts: Date.now(), path: location.pathname, ...event });
  if (queue.length >= MAX_QUEUE) flush();
}

/** Sends queued events. Uses sendBeacon so it survives page unloads. */
export function flush() {
  if (!queue.length || !endpoint) return;
  const batch = queue.splice(0, 50);
  try {
    const body = JSON.stringify({ site, vid: getVisitorId(), sid: getSessionId(), utm: getUtm(), dev: device(), events: batch });
    // text/plain keeps cross-origin beacons a "simple" request (no CORS preflight)
    const blob = new Blob([body], { type: "text/plain" });
    if (!navigator.sendBeacon?.(endpoint, blob)) {
      fetch(endpoint, { method: "POST", body, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => {});
    }
  } catch {
    /* never let tracking break the page */
  }
}

/** Records a page view (call on first load and after client-side navigation). */
export function trackPageview() {
  try {
    const path = location.pathname;
    if (path === lastPath) return;
    const ref = lastPath ? undefined : clean(document.referrer, 300);
    lastPath = path;
    push({ t: "pageview", ref });
  } catch {
    /* ignore */
  }
}

function onClick(e) {
  try {
    const target = e.target;
    const el = target?.closest("a, button, [role=button], input[type=submit], input[type=button], [data-track]");
    if (!el || el.closest("[data-track-ignore]")) return;
    const tag = el.tagName.toLowerCase();
    const label =
      clean(el.dataset.track) ||
      clean(el.getAttribute("aria-label")) ||
      clean(el.innerText) ||
      clean(el.value) ||
      clean(el.getAttribute("title")) ||
      clean(el.querySelector("img")?.getAttribute("alt")) ||
      "(unlabelled)";
    const href = tag === "a" ? clean(el.href, 500) : undefined;
    push({ t: "click", label, href, el: tag === "input" ? "button" : tag === "a" ? "link" : tag === "button" ? "button" : tag });
  } catch {
    /* ignore */
  }
}

function onSubmit(e) {
  try {
    // Read attributes, not form.name/form.id: those return a field named "name"/"id"
    const form = e.target;
    const heading = form.closest("section, div")?.querySelector("h1, h2, h3")?.textContent;
    const label = clean(form.dataset.track) || clean(form.getAttribute("aria-label")) || clean(form.getAttribute("name")) || clean(form.getAttribute("id")) || clean(heading) || "Form";
    push({ t: "submit", label, el: "form" });
    flush();
  } catch {
    /* ignore */
  }
}

/** Starts tracking. Safe to call more than once. */
export function initAnalytics(options) {
  if (started || typeof window === "undefined") return;
  started = true;
  endpoint = options.endpoint;
  site = options.site;
  try {
    getVisitorId();
    getUtm();
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flush();
    });
    window.addEventListener("pagehide", flush);
    setInterval(flush, FLUSH_MS);
    // React Router changes the URL with history.pushState — record each new page
    for (const method of ["pushState", "replaceState"]) {
      const original = history[method];
      history[method] = function (...args) {
        const result = original.apply(this, args);
        setTimeout(trackPageview, 0);
        return result;
      };
    }
    window.addEventListener("popstate", () => setTimeout(trackPageview, 0));
    trackPageview();
  } catch {
    /* ignore */
  }
}

// Start on load and expose the visitor id (the contact form sends it with enquiries)
initAnalytics({ endpoint: "https://sapientconsultant.in/api/track/", site: "shariah-investments" });
if (typeof window !== "undefined") window.siAnalytics = { visitorId: getVisitorId, flush };
