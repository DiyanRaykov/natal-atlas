// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "46cf3d3f1b5d", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/forum-cyrillic.woff2","fonts/forum-latin.woff2","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-H4TGP2BY.js","js/asteroids-BEMI7OTV.js","js/bg/app-AA4KCLCI.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-4UP5BQFZ.js","js/bg/chunk-6ATKAPO4.js","js/bg/chunk-ERKEGB7A.js","js/bg/chunk-FHFFRUUL.js","js/bg/chunk-GVFI6CHR.js","js/bg/chunk-INJYATBL.js","js/bg/chunk-IW3UY3RU.js","js/bg/chunk-KE6W7AIL.js","js/bg/chunk-LM2I4U4Z.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-V2FSYJH7.js","js/bg/chunk-XMHYPVSE.js","js/bg/chunk-XUHOSUFK.js","js/bg/chunk-YHAXKMZC.js","js/bg/chunk-YMAI3FWZ.js","js/bg/dates-pdf-ORFW6BR3.js","js/bg/export-prognoza-S7FOUJH7.js","js/bg/main-DBPKJAMI.js","js/bg/more-karta-NIXQQDKO.js","js/bg/more-prognoza-BI6EGGJ7.js","js/bg/pdf-VPL56SJ5.js","js/bg/pwa-URPXODVZ.js","js/bg/tab-dates-NDJC3GIU.js","js/bg/tab-doklad-OLE6XRJJ.js","js/bg/tab-nastroyki-TLTLVERO.js","js/bg/tab-prognoza-RPTPHQUS.js","js/chunk-2GYCVFLN.js","js/chunk-4Z3CDRY2.js","js/chunk-BSZYT344.js","js/chunk-COGOLJJF.js","js/chunk-GXTUKWBN.js","js/chunk-H53XGUV3.js","js/chunk-JMPCCRKK.js","js/chunk-KYN2YEBO.js","js/chunk-MPZ5AGSQ.js","js/chunk-PYXENEAO.js","js/chunk-RQK44PUU.js","js/chunk-UH5U7DHJ.js","js/chunk-UMJJ7KWD.js","js/chunk-WQMUSQYX.js","js/chunk-XFO4LFOE.js","js/chunk-XG2AMF2G.js","js/dates-pdf-K7KJR7XT.js","js/export-prognoza-CDDX2PN4.js","js/more-karta-RIH3SWNZ.js","js/more-prognoza-6D4CUX2H.js","js/pdf-XCD7TMNO.js","js/places-data-GGQJKS5J.js","js/pwa-ZYA4F4BK.js","js/tab-dates-ELSPDSWR.js","js/tab-doklad-VJDIZPB6.js","js/tab-nastroyki-Q4FJ3H5S.js","js/tab-prognoza-VCX7TOLR.js"];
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
