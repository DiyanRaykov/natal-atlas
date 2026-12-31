// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "85eb748aa8d3", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-N5FS5URI.js","js/asteroids-FQ6HFM7B.js","js/bg/app-FLWCYVFO.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-2PWJESDC.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-5EJVEUFA.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-64ZDLRNE.js","js/bg/chunk-6G3YBKLS.js","js/bg/chunk-BP3VS4PD.js","js/bg/chunk-CRIGU5FY.js","js/bg/chunk-FWYXFFSK.js","js/bg/chunk-HLUVCY3T.js","js/bg/chunk-IW6C5F37.js","js/bg/chunk-NED23MPP.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-RYJ6Z2CJ.js","js/bg/chunk-T2ZDVXDM.js","js/bg/chunk-TCMWOZ3V.js","js/bg/chunk-WXPOIW5X.js","js/bg/chunk-X7NUKBES.js","js/bg/dates-pdf-LPCRP63G.js","js/bg/export-prognoza-2KNL7CQO.js","js/bg/main-R5H5GA5P.js","js/bg/more-karta-5R7VIPR5.js","js/bg/more-prognoza-REXGGHKC.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-ZMAK5K6Q.js","js/bg/tab-dates-CBS4QNIQ.js","js/bg/tab-doklad-I3EPZRSE.js","js/bg/tab-nastroyki-7RIRWXD2.js","js/bg/tab-prognoza-OWOANNVK.js","js/bg/tab-savmestimost-LBT4JR2O.js","js/bg/tab-svyat-LMY2MO6H.js","js/chunk-3DGVQFAR.js","js/chunk-4JCPWYZP.js","js/chunk-744QJAOK.js","js/chunk-7SBLAL6J.js","js/chunk-D2RHOSWK.js","js/chunk-DGGQBL6D.js","js/chunk-FGKRGTHX.js","js/chunk-GO4LGZPD.js","js/chunk-GTTWPE5D.js","js/chunk-JD3BM3DH.js","js/chunk-KHZYQY3V.js","js/chunk-L2346N2Z.js","js/chunk-LOH2SN6S.js","js/chunk-OVVNWNYC.js","js/chunk-QBAVB5JJ.js","js/chunk-QBCLCLMF.js","js/chunk-RXT6LDPJ.js","js/chunk-XWD424FP.js","js/chunk-ZDD2EI7G.js","js/dates-pdf-4IPMHXAW.js","js/export-prognoza-BYQDRZ44.js","js/more-karta-UDE7IJOS.js","js/more-prognoza-ASASIQUD.js","js/pdf-FH5KHNTO.js","js/places-data-HBW63MRA.js","js/pwa-G2HAOFII.js","js/tab-dates-J2WJJ7IU.js","js/tab-doklad-B3LRZNOZ.js","js/tab-nastroyki-223JCKPO.js","js/tab-prognoza-JZFQT6KH.js","js/tab-savmestimost-DA3MERF7.js","js/tab-svyat-RTLGGD67.js"];
const PREFIX = 'natal-atlas-', CACHE = PREFIX + VERSION;

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(LIST.map(async (f) => {
    // Скриптовете носят хеш в името си: ако такъв вече е записан от предишната версия, не се тегли пак
    const old = f.startsWith('js/') && await caches.match(f);
    if (old) return cache.put(f, old);
    const r = await fetch(new Request(f, { cache: 'no-cache' }));
    if (!r.ok) throw new Error(`${f}: ${r.status}`);
    // Отговор след пренасочване не може да отвори страница, затова се записва само съдържанието
    return cache.put(f, r.redirected ? new Response(await r.blob(), { headers: r.headers }) : r);
  }));
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('message', (e) => { if (e.data === 'update') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  })());
});
