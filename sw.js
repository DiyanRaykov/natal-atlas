// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "e94ba8300f99", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-5JRWP5VA.js","js/asteroids-BEMI7OTV.js","js/bg/app-VAYBOJ36.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-2DOM5STN.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-64ZDLRNE.js","js/bg/chunk-6G3YBKLS.js","js/bg/chunk-7ZNMEHL2.js","js/bg/chunk-BP3VS4PD.js","js/bg/chunk-CRIGU5FY.js","js/bg/chunk-DXSPL2SI.js","js/bg/chunk-FCMSJTMF.js","js/bg/chunk-FRWKQNAZ.js","js/bg/chunk-HGGH7PGM.js","js/bg/chunk-IW6C5F37.js","js/bg/chunk-L772RFMP.js","js/bg/chunk-LGO2FR5Q.js","js/bg/chunk-MCDDSCVC.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-TCMWOZ3V.js","js/bg/dates-pdf-6N2JOCD7.js","js/bg/export-prognoza-GXK7OCUO.js","js/bg/main-HSSOUFSZ.js","js/bg/more-karta-HWM4OFTQ.js","js/bg/more-prognoza-4XCCCSJI.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-2KS66OUG.js","js/bg/tab-dates-TXZOZLDB.js","js/bg/tab-doklad-CWTT2LKQ.js","js/bg/tab-nastroyki-C6HI2MTJ.js","js/bg/tab-prognoza-P5TXQ6NM.js","js/bg/tab-savmestimost-RIYCYVRV.js","js/chunk-2GYCVFLN.js","js/chunk-44OGS6ZW.js","js/chunk-4XS2ET5G.js","js/chunk-5JVYZ3SS.js","js/chunk-6KXNKGG7.js","js/chunk-6VB4WEEI.js","js/chunk-DDNJ7KK5.js","js/chunk-ESIUNF22.js","js/chunk-GFHLYDI3.js","js/chunk-GXTUKWBN.js","js/chunk-JTDKF62F.js","js/chunk-KYN2YEBO.js","js/chunk-ORVJ5VLE.js","js/chunk-P6KTNDTB.js","js/chunk-QYYYJASC.js","js/chunk-VN7KC4O2.js","js/chunk-XTWP7MLR.js","js/chunk-YV3W3COD.js","js/chunk-ZUHNH5ZE.js","js/dates-pdf-J22GT2AS.js","js/export-prognoza-2GR4MKLD.js","js/more-karta-RNRR6XHH.js","js/more-prognoza-ABGZMVJW.js","js/pdf-BPSRRNVX.js","js/places-data-GGQJKS5J.js","js/pwa-GGE23N5U.js","js/tab-dates-3M6U2ZX6.js","js/tab-doklad-WOL6KOOI.js","js/tab-nastroyki-IY5ER33A.js","js/tab-prognoza-O4D4VJOY.js","js/tab-savmestimost-6ML6GKHA.js"];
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
