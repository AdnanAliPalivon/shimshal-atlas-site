const SHELL = "atlas-shell-e8196f9952c0";
const MEDIA = "atlas-media-v2";
const TILES = "atlas-tiles-v1"; // satellite map tiles the visitor has looked at, for offline use
const FILES = ["./","./apple-touch-icon.png","./assets/index-Jbts92Iv.js","./assets/index-jCtfysM9.css","./assets/instrument-serif-latin-400-italic-DKMiL14s.woff2","./assets/instrument-serif-latin-400-italic-u__WvvIK.woff","./assets/instrument-serif-latin-400-normal-BVbkICAY.woff","./assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2","./assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2","./assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff","./assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2","./assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff","./assets/layers-2x-Bpkbi35X.png","./assets/layers-BWBAp2CZ.png","./assets/manrope-cyrillic-ext-wght-normal-CjXd_BBD.woff2","./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","./assets/manrope-greek-wght-normal-DYTlBpHj.woff2","./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","./assets/marker-icon-hN30_KVU.png","./data/articles.json","./data/audio.json","./data/entries/birds.json","./data/entries/mammals.json","./data/entries/people.json","./data/entries/places.json","./data/entries/plants.json","./data/entries/rocks.json","./data/entries/small.json","./data/index.json","./data/map.json","./data/map2.json","./data/media.json","./data/sources.json","./data/stories.json","./data/topics.json","./icon-192.png","./icon-512-maskable.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];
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
  if (url.pathname.includes("/video/") && url.pathname.endsWith(".mp4")) return; // streamed with range requests; the browser's HTTP cache handles it
  if (url.pathname.includes("/media/") || url.pathname.includes("/map/") || url.pathname.includes("/audio/") || url.pathname.includes("/video/")) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(MEDIA).then((c) => c.put(e.request, copy)); }
      return res;
    })));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match("./"))));
});
