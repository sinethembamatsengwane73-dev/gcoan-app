/* GCOAN service worker – offline app shell + cached thumbnails */
const VERSION = "gcoan-v1.5.0";
const SHELL = [
  "./", "./index.html", "./css/styles.css", "./js/data.js", "./js/app.js",
  "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png",
  "./icons/maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== "gcoan-img").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  // YouTube thumbnails: cache-first so the library looks right offline
  if (url.hostname === "i.ytimg.com") {
    e.respondWith(caches.open("gcoan-img").then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      try { const res = await fetch(req); if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res; } catch { return Response.error(); }
    }));
    return;
  }
  if (url.origin !== location.origin) return; // let video embeds & APIs go to network
  // Pages: network first, fall back to cached shell
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => { caches.open(VERSION).then(c => c.put("./index.html", res.clone())); return res; }).catch(() => caches.match("./index.html")));
    return;
  }
  // Static files: stale-while-revalidate
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res.ok) caches.open(VERSION).then(c => c.put(req, res.clone())); return res; }).catch(() => hit);
    return hit || net;
  }));
});
// Push from Firebase / your backend: payload {title, body, url}
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch { d = { title: "GCOAN", body: e.data?.text() }; }
  const n = d.notification || d;
  e.waitUntil(self.registration.showNotification(n.title || "GCOAN", { body: n.body || "", icon: "icons/icon-192.png", badge: "icons/icon-192.png", data: { url: n.url || d.data?.url || "./#/live" } }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const target = new URL(e.notification.data?.url || "./#/live", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) { if ("focus" in c) { c.navigate(target); return c.focus(); } }
    return clients.openWindow(target);
  }));
});
