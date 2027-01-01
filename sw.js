/* Uygulama dosyalarını internetsiz açılsın diye saklar. Kitaplara ve notlara dokunmaz.
   Aynı adresteki başka uygulamaların önbelleğine karışmaz. */
const DOSYA = ["index.html", "web.js", "manifest.webmanifest", "simge-180.png", "simge-192.png", "simge-512.png", "simge-dolu-192.png", "simge-dolu-512.png"], ON = 'okuma-atolyesi-', UYG = ON + 'uyg-7d86f77a0b', GELEN = ON + 'gelen';
self.addEventListener('install', e => e.waitUntil((async () => { const c = await caches.open(UYG); for (const u of DOSYA) { const r = await fetch(new Request(u + '?s=7d86f77a0b', { cache: 'reload' })); if (!r.ok) throw Error(u); await c.put(u, r); } })()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith(ON) && k !== UYG && k !== GELEN) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { if (e.data === 'gec') self.skipWaiting(); });
async function paylasilan(q) {
  try { const f = await q.formData(), m = [f.get('metin'), f.get('baslik')].map(x => String(x || '').trim()).find(Boolean); if (m) await (await caches.open(GELEN)).put('veri', new Response(m.slice(0, 200000))); } catch (e) { }
  return Response.redirect('./?gelen', 303);
}
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (u.origin !== location.origin) return;
  if (q.method === 'POST' && u.pathname.endsWith('/paylas')) return e.respondWith(paylasilan(q));
  if (q.method !== 'GET') return;
  e.respondWith((async () => { const c = await caches.open(UYG); return await c.match(q.mode === 'navigate' ? 'index.html' : q, { ignoreSearch: true }) || fetch(q); })());
});
