// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "fabcc023aee7", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-5I5YYTRB.js","js/asteroids-FQ6HFM7B.js","js/bg/app-KIDKVTGI.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-2DOM5STN.js","js/bg/chunk-2PWJESDC.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-64ZDLRNE.js","js/bg/chunk-6G3YBKLS.js","js/bg/chunk-7ZNMEHL2.js","js/bg/chunk-BP3VS4PD.js","js/bg/chunk-CRIGU5FY.js","js/bg/chunk-DXSPL2SI.js","js/bg/chunk-FRWKQNAZ.js","js/bg/chunk-HGGH7PGM.js","js/bg/chunk-IW6C5F37.js","js/bg/chunk-LFCGSEQL.js","js/bg/chunk-LGO2FR5Q.js","js/bg/chunk-NED23MPP.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-TCMWOZ3V.js","js/bg/dates-pdf-C2PXMB36.js","js/bg/export-prognoza-7YXW3HUV.js","js/bg/main-4EBLTGGB.js","js/bg/more-karta-DNNFL2UV.js","js/bg/more-prognoza-W4GQTK6U.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-ZMAK5K6Q.js","js/bg/tab-dates-SZFW5NP5.js","js/bg/tab-doklad-YT4HC7GN.js","js/bg/tab-nastroyki-GNLMCD34.js","js/bg/tab-prognoza-DB4V3WQ7.js","js/bg/tab-savmestimost-2SF56KSL.js","js/bg/tab-svyat-VUXUJ6XC.js","js/chunk-2PBBSYPD.js","js/chunk-2QJ7724N.js","js/chunk-34BJYGF3.js","js/chunk-3DGVQFAR.js","js/chunk-5ZDP3PKY.js","js/chunk-CTWWNUVT.js","js/chunk-CV2VQFZ3.js","js/chunk-DGGQBL6D.js","js/chunk-JRS3XQTM.js","js/chunk-LGJB4PCE.js","js/chunk-LOH2SN6S.js","js/chunk-N5MF737D.js","js/chunk-NRRSBNBZ.js","js/chunk-OVVNWNYC.js","js/chunk-QBAVB5JJ.js","js/chunk-RMR5SPQM.js","js/chunk-Z7MUNLGK.js","js/chunk-ZDD2EI7G.js","js/chunk-ZIYQKXI6.js","js/dates-pdf-P7O7E6AY.js","js/export-prognoza-6WLHM4KN.js","js/more-karta-2AQJWCYH.js","js/more-prognoza-4EFQGH5H.js","js/pdf-FH5KHNTO.js","js/places-data-HBW63MRA.js","js/pwa-Y666IG6D.js","js/tab-dates-HC25JTL6.js","js/tab-doklad-D2FIFSVH.js","js/tab-nastroyki-YF5BAKGO.js","js/tab-prognoza-YKCQ4EVB.js","js/tab-savmestimost-IRNEE5XW.js","js/tab-svyat-V22CA2KU.js"];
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
