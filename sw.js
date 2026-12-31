/*!
 * Zwiedzajka – service worker
 * © 2026 Tomasz Krępa. Wszelkie prawa zastrzeżone.
 */
// Service worker: aplikacja otwiera się bez internetu.
// Strona i pliki aplikacji: najpierw sieć (żeby szybko dostać nową wersję), przy braku sieci kopia z pamięci.
// Czcionki i biblioteka do arkuszy: najpierw pamięć. Zapytania do GitHuba i kursów walut zawsze idą do sieci.
const CACHE = 'zwiedzajka-v27';
const SHARE = 'wycieczki-share';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== SHARE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // "Udostępnij → Zwiedzajka" on Android: keep the shared files for a moment and open the app
  if (req.method === 'POST' && url.origin === self.location.origin && url.pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const fd = await req.formData();
        const files = fd.getAll('file').filter(f => f && typeof f !== 'string');
        const text = ['title', 'text', 'url'].map(k => fd.get(k)).filter(v => typeof v === 'string' && v.trim()).join('\n');
        const c = await caches.open(SHARE);
        const base = new URL('./__share/', self.registration.scope).href;
        const meta = [];
        for (let i = 0; i < files.length; i++) {
          const f = files[i], key = base + 'f' + i;
          await c.put(key, new Response(f, {headers:{'Content-Type':f.type || 'application/octet-stream'}}));
          meta.push({name:f.name || 'plik-' + (i + 1), type:f.type || '', key});
        }
        await c.put(base + 'meta', new Response(JSON.stringify({text, files:meta, at:Date.now()}), {headers:{'Content-Type':'application/json'}}));
      } catch (err) {}
      return Response.redirect(new URL('./#/udostepnione', self.registration.scope).href, 303);
    })());
    return;
  }
  if (req.method !== 'GET') return;
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, {ignoreSearch:true}).then(m => m || caches.match('./index.html')))
    );
    return;
  }
  if (/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|tile\.openstreetmap\.org)$/.test(url.hostname)) {
    e.respondWith(
      caches.match(req).then(m => m || fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }))
    );
  }
});
