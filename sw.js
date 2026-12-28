// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "9456da755f6b", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-3IGGOM7E.js","js/asteroids-EWDYNXAM.js","js/bg/app-EN7LQKNW.js","js/bg/asteroids-SFKDRGGU.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-5L5WYME6.js","js/bg/chunk-6J2B42IS.js","js/bg/chunk-7KICE5BB.js","js/bg/chunk-A2P3TE4J.js","js/bg/chunk-ADQBCYUV.js","js/bg/chunk-DYK3V3TZ.js","js/bg/chunk-IEZYYG4T.js","js/bg/chunk-IODITQKE.js","js/bg/chunk-JLIFYRGA.js","js/bg/chunk-K6IHWPNG.js","js/bg/chunk-NWZGX3LT.js","js/bg/chunk-OAVGX3OI.js","js/bg/chunk-OIGLBQER.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-SUR4ZXYU.js","js/bg/chunk-WL2PEOAO.js","js/bg/chunk-WYEGCMEJ.js","js/bg/dates-pdf-LIYFWC2S.js","js/bg/export-prognoza-TN6QFRNF.js","js/bg/main-OJO6B62R.js","js/bg/more-karta-GXJNWF47.js","js/bg/more-prognoza-AMI4FCKF.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-OH3J6TLE.js","js/bg/tab-both-ZWVTT6NO.js","js/bg/tab-dates-B3FSUTCS.js","js/bg/tab-doklad-WDSF7YVA.js","js/bg/tab-nastroyki-2EKKQDI6.js","js/bg/tab-prognoza-YOP3U56L.js","js/chunk-2GYCVFLN.js","js/chunk-44OGS6ZW.js","js/chunk-6VB4WEEI.js","js/chunk-AAZEFNXJ.js","js/chunk-AM3CGNBO.js","js/chunk-AP7ZCCZ5.js","js/chunk-AW6QNOKU.js","js/chunk-DLTD5HI7.js","js/chunk-H5V5PC3C.js","js/chunk-MRJPFZEJ.js","js/chunk-MXFRGPGY.js","js/chunk-OPQRYRSX.js","js/chunk-QWWXWYJR.js","js/chunk-SLADESPG.js","js/chunk-TECAFKB7.js","js/chunk-TNM5SUXH.js","js/chunk-WDQX4A3W.js","js/chunk-XTV5IERH.js","js/dates-pdf-AITBURH7.js","js/export-prognoza-HDHZ3C7L.js","js/more-karta-3ZAGZPTN.js","js/more-prognoza-N7HTIZTI.js","js/pdf-BPSRRNVX.js","js/places-data-GGQJKS5J.js","js/pwa-UXPVINZO.js","js/tab-both-P2DLQIMY.js","js/tab-dates-DVQ4FYAM.js","js/tab-doklad-COABSZZG.js","js/tab-nastroyki-YD2PSRJN.js","js/tab-prognoza-CYHEGASF.js"];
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
