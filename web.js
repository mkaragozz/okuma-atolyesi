/* Yalnızca internet adresinden açılan sürümde bulunur: kurma düğmesi, internetsiz çalışma, güncelleme, Paylaş ile gelen metin. */
(() => {
  const hazir = async () => { while (!document.documentElement.hasAttribute('data-ready')) await new Promise(r => setTimeout(r, 100)); };
  const kurulu = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone, cubuk = document.getElementById('dlbar'), dugme = document.getElementById('getApp');
  let istek;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); if (kurulu()) return; istek = e; cubuk.firstElementChild.textContent = 'Uygulama olarak kur: ana ekrandan açılır, internetsiz de çalışır.'; dugme.lastChild.textContent = 'Uygulamayı yükle'; cubuk.hidden = false; });
  dugme.addEventListener('click', async () => { if (!istek) return; const i = istek; istek = null; i.prompt(); await i.userChoice; cubuk.hidden = true; });
  addEventListener('appinstalled', () => { cubuk.hidden = true; });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  (async () => { /* Lens'ten Paylaş ile gelen metin */
    if (!location.search.includes('gelen') || !window.caches) return; history.replaceState(null, '', './'); await hazir();
    const c = await caches.open('okuma-atolyesi-gelen'), r = await c.match('veri'); if (!r) return; const t = await r.text(); await c.delete('veri'); closeAll(); openAdd(null, t);
  })();
  if (!('serviceWorker' in navigator)) return;
  let yenile = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (yenile) location.reload(); });
  const sor = async w => { await hazir(); toast('Yeni sürüm hazır.', { act: 'Güncelle', hold: 1, fn: () => { yenile = true; w.postMessage('gec'); } }); };
  navigator.serviceWorker.register('sw.js').then(k => {
    if (k.waiting && navigator.serviceWorker.controller) sor(k.waiting);
    k.addEventListener('updatefound', () => { const w = k.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) sor(w); }); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) k.update().catch(() => { }); });
  }).catch(() => { });
})();
