// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "11ebc1c75268", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-OKRKWFYC.js","js/asteroids-FQ6HFM7B.js","js/bg/app-N5452FLB.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-2DOM5STN.js","js/bg/chunk-2PWJESDC.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-64ZDLRNE.js","js/bg/chunk-6G3YBKLS.js","js/bg/chunk-7ZNMEHL2.js","js/bg/chunk-BP3VS4PD.js","js/bg/chunk-CRIGU5FY.js","js/bg/chunk-DXSPL2SI.js","js/bg/chunk-FRWKQNAZ.js","js/bg/chunk-HGGH7PGM.js","js/bg/chunk-IW6C5F37.js","js/bg/chunk-LFCGSEQL.js","js/bg/chunk-LGO2FR5Q.js","js/bg/chunk-NED23MPP.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-TCMWOZ3V.js","js/bg/dates-pdf-C2PXMB36.js","js/bg/export-prognoza-7YXW3HUV.js","js/bg/main-4S3XW2P5.js","js/bg/more-karta-DNNFL2UV.js","js/bg/more-prognoza-W4GQTK6U.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-ZMAK5K6Q.js","js/bg/tab-dates-SZFW5NP5.js","js/bg/tab-doklad-YT4HC7GN.js","js/bg/tab-nastroyki-TEVGAACQ.js","js/bg/tab-prognoza-DB4V3WQ7.js","js/bg/tab-savmestimost-NPHUWOZT.js","js/bg/tab-svyat-VUXUJ6XC.js","js/chunk-27M6UMNK.js","js/chunk-3DGVQFAR.js","js/chunk-4HYJ6VT4.js","js/chunk-5JUUN7IW.js","js/chunk-BJNH3KOI.js","js/chunk-DGGQBL6D.js","js/chunk-FARYYLBU.js","js/chunk-H2BJ5NGA.js","js/chunk-HYR4UCKW.js","js/chunk-K4QPPKGU.js","js/chunk-LOH2SN6S.js","js/chunk-MZMU7D3J.js","js/chunk-NNETDMXJ.js","js/chunk-OVVNWNYC.js","js/chunk-QBAVB5JJ.js","js/chunk-SIAAB2EG.js","js/chunk-YBHNREQH.js","js/chunk-ZDD2EI7G.js","js/chunk-ZTFNWYDJ.js","js/dates-pdf-ZPCYUNOA.js","js/export-prognoza-YMDERZJT.js","js/more-karta-LEEAWH7Q.js","js/more-prognoza-7FOHJZFF.js","js/pdf-FH5KHNTO.js","js/places-data-HBW63MRA.js","js/pwa-3UM4AU4C.js","js/tab-dates-UWJ3NAIX.js","js/tab-doklad-35TEMVJA.js","js/tab-nastroyki-DIDGAHJJ.js","js/tab-prognoza-2TAXYJPP.js","js/tab-savmestimost-YOLNBSEL.js","js/tab-svyat-DCT36JZW.js"];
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
