/* Keeps the app itself on the phone, so it opens at once and without signal. Music data is never handled here. */
const NAME = 'prolific-d21f0b5609', FILES = ['./', 'assets/fraunces-2BQXEtwj.css', 'assets/inter-DwfkZgd7.css', 'assets/js-yaml-CU3FKFUu.js', 'assets/outfit-DJ2wwdAl.css', 'assets/phone-D0tPPrSG.css', 'assets/phone-D5DALwmz.js', 'assets/sn-pro-BY9m4TCB.css', 'assets/space-grotesk-DuX_NQkh.css', 'assets/unbounded-CIHe3rX7.css', 'manifest.webmanifest', 'icon-180.png'];
// Straight from the server: a page the browser kept from the last version would ask for files that are gone.
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
// The page says when it's a good moment to swap to this version (newest.ts).
self.addEventListener('message', (e) => { if (e.data === 'take over') self.skipWaiting(); });
// Other pages may share this address, so only Prolific's own old copies are removed.
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('prolific-') && k !== NAME).map((k) => caches.delete(k))))));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  const want = e.request.mode === 'navigate' ? './' : e.request;
  // Fonts are kept once one has been used.
  e.respondWith(caches.match(want, { ignoreSearch: true, cacheName: NAME }).then((hit) => hit ?? fetch(e.request).then((r) => {
    if (r.ok && u.pathname.includes('/assets/')) { const copy = r.clone(); e.waitUntil(caches.open(NAME).then((c) => c.put(e.request, copy))); }
    return r;
  })));
});
