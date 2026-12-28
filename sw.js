// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "3bef52f2cfce", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-4RF67WQO.js","js/asteroids-EWDYNXAM.js","js/bg/app-FSZGAFXP.js","js/bg/asteroids-SFKDRGGU.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-5EOVP6FZ.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-6O5FXKKJ.js","js/bg/chunk-6TZF4T7J.js","js/bg/chunk-BNT7HLYW.js","js/bg/chunk-CXHTR5YA.js","js/bg/chunk-FLXANENH.js","js/bg/chunk-IEZYYG4T.js","js/bg/chunk-JWNYUP66.js","js/bg/chunk-KLWNTO6A.js","js/bg/chunk-MCRETVDO.js","js/bg/chunk-NWZGX3LT.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-OZVCDLUU.js","js/bg/chunk-PIVYYKSR.js","js/bg/chunk-VRYSQ3R5.js","js/bg/chunk-WMWWEJXE.js","js/bg/chunk-XAKGMCLK.js","js/bg/dates-pdf-RQ4OLDGP.js","js/bg/export-prognoza-6XLXN2MQ.js","js/bg/main-YLOBLUVW.js","js/bg/more-karta-DZYGTTB4.js","js/bg/more-prognoza-RZ7H6HU2.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-LNPXH3QL.js","js/bg/tab-both-LHI54XC7.js","js/bg/tab-dates-UGG7K4SN.js","js/bg/tab-doklad-KVJUKQGX.js","js/bg/tab-nastroyki-WIFIWZPF.js","js/bg/tab-prognoza-U2HTXHRI.js","js/chunk-2GYCVFLN.js","js/chunk-44OGS6ZW.js","js/chunk-4AQVX445.js","js/chunk-6VB4WEEI.js","js/chunk-AW6QNOKU.js","js/chunk-B3XOAXRZ.js","js/chunk-BZNEE7SE.js","js/chunk-E4WF7JXI.js","js/chunk-G2FJXXZT.js","js/chunk-H7WIROHR.js","js/chunk-KF565QB7.js","js/chunk-MTZUJXYQ.js","js/chunk-P2I5NOFX.js","js/chunk-QPCN7IBS.js","js/chunk-SS3IB2QI.js","js/chunk-WSFBSMID.js","js/chunk-XTV5IERH.js","js/chunk-YOCN4WIQ.js","js/dates-pdf-IJKSBWUR.js","js/export-prognoza-VCX75I7C.js","js/more-karta-KDBJENUK.js","js/more-prognoza-3NACAX65.js","js/pdf-BPSRRNVX.js","js/places-data-GGQJKS5J.js","js/pwa-OA4B3EXF.js","js/tab-both-VTC3NEUP.js","js/tab-dates-YCKO2S6E.js","js/tab-doklad-D7MUT3F5.js","js/tab-nastroyki-Q3ZGKXIO.js","js/tab-prognoza-SGMOK3TM.js"];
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
