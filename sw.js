const SHELL = "atlas-shell-43490f76de74";
const MEDIA = "atlas-media-v1";
const TILES = "atlas-tiles-v1"; // satellite map tiles the visitor has looked at, for offline use
const FILES = ["./","./apple-touch-icon.png","./assets/figtree-latin-ext-wght-normal-DCwSJGxG.woff2","./assets/figtree-latin-wght-normal-D_ZTVpCC.woff2","./assets/fraunces-latin-ext-full-italic-B8-t4Nou.woff2","./assets/fraunces-latin-ext-full-normal-YHFkNujK.woff2","./assets/fraunces-latin-full-italic-D2JnYqd-.woff2","./assets/fraunces-latin-full-normal-CFFu7zhK.woff2","./assets/fraunces-vietnamese-full-italic-BHALq22K.woff2","./assets/fraunces-vietnamese-full-normal-7BpKI3vF.woff2","./assets/index-OyprrTwk.css","./assets/index-Pn8K7NVo.js","./assets/layers-2x-Bpkbi35X.png","./assets/layers-BWBAp2CZ.png","./assets/marker-icon-hN30_KVU.png","./data/audio.json","./data/entries/birds.json","./data/entries/mammals.json","./data/entries/people.json","./data/entries/places.json","./data/entries/plants.json","./data/entries/rocks.json","./data/entries/small.json","./data/index.json","./data/map.json","./data/media.json","./data/sources.json","./data/topics.json","./icon-192.png","./icon-512-maskable.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== SHELL && k !== MEDIA && k !== TILES).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname === "tiles.maps.eox.at") {
    e.respondWith(caches.open(TILES).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((res) => {
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }))));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.includes("/media/") || url.pathname.includes("/map/") || url.pathname.includes("/audio/")) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(MEDIA).then((c) => c.put(e.request, copy)); }
      return res;
    })));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match("./"))));
});
