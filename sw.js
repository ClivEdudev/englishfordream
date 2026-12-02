/* Inkwell offline: the library opens even with no internet after the first visit.
   Own files: served from the cache at once, refreshed in the background. c-ID API calls are never cached.
   Bump V when you change files so returning visitors get the new version. */
const V = "inkwell-v2";
const CORE = ["./", "index.html", "css/style.css", "js/data-1.js", "js/data-2.js", "js/data-3.js", "js/extras.js", "js/cid-connect.js", "js/app.js", "manifest.webmanifest", "icon.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  const own = u.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!own && !font) return;                                   /* clivedu.me API and everything else: straight to the network */
  e.respondWith(caches.open(V).then(async c => {
    const key = own && r.mode === "navigate" ? "index.html" : r;
    const hit = await c.match(key, { ignoreSearch: own });
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(key, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || new Response("Offline", { status: 503 });
  }));
});
