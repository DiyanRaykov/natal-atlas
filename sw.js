// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "b8bd82fe0b6d", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/forum-cyrillic.woff2","fonts/forum-latin.woff2","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-DCM3MHJA.js","js/asteroids-BEMI7OTV.js","js/bg/app-FFCFRI2U.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-7VR2YICN.js","js/bg/chunk-C67SK2JV.js","js/bg/chunk-GORLPQG6.js","js/bg/chunk-HKKEOEJH.js","js/bg/chunk-JUU5TZ3X.js","js/bg/chunk-KE6W7AIL.js","js/bg/chunk-LM2I4U4Z.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-QEFPTJZO.js","js/bg/chunk-QUHJTGTG.js","js/bg/chunk-W63ESDEI.js","js/bg/chunk-WVAUXWEY.js","js/bg/chunk-XTLU4KLC.js","js/bg/chunk-ZIQZ2IAG.js","js/bg/chunk-ZR5RVG7K.js","js/bg/chunk-ZUACDKQV.js","js/bg/dates-pdf-RVCBYN6X.js","js/bg/export-prognoza-AT77ALB6.js","js/bg/main-WOCZGIYN.js","js/bg/more-karta-OVHKKLLA.js","js/bg/more-prognoza-OURIWPGN.js","js/bg/pdf-VPL56SJ5.js","js/bg/pwa-CXQVCZLD.js","js/bg/tab-both-G2K4S55P.js","js/bg/tab-dates-H3BUKXUE.js","js/bg/tab-doklad-245FCRG6.js","js/bg/tab-nastroyki-TWR5I7J6.js","js/bg/tab-prognoza-RURY34TD.js","js/chunk-2GYCVFLN.js","js/chunk-A54TZBFK.js","js/chunk-ESMOYHTF.js","js/chunk-F6FGCHYJ.js","js/chunk-GXTUKWBN.js","js/chunk-HGHY6FWI.js","js/chunk-KYN2YEBO.js","js/chunk-MS3ZIL4Y.js","js/chunk-N3QLT27N.js","js/chunk-PEJBKXEN.js","js/chunk-PLTPCNJD.js","js/chunk-QRO6P5JY.js","js/chunk-RHTR47DY.js","js/chunk-TDCGLLEP.js","js/chunk-UG2CPN6A.js","js/chunk-WQMUSQYX.js","js/chunk-XG2AMF2G.js","js/dates-pdf-7ZG4HMBB.js","js/export-prognoza-VAF6H5HX.js","js/more-karta-IGC23KCZ.js","js/more-prognoza-4ED4KAMS.js","js/pdf-XCD7TMNO.js","js/places-data-GGQJKS5J.js","js/pwa-PIPCUCGL.js","js/tab-both-ARIXOBM6.js","js/tab-dates-Q55XM6HS.js","js/tab-doklad-6T3HMI6C.js","js/tab-nastroyki-PW7MLDAQ.js","js/tab-prognoza-3RELM6FV.js"];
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
