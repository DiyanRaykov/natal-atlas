// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "79ef53d77248", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/forum-cyrillic.woff2","fonts/forum-latin.woff2","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-7EUT3DDO.js","js/asteroids-EWDYNXAM.js","js/bg/app-3C2A36H6.js","js/bg/asteroids-SFKDRGGU.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-6O5FXKKJ.js","js/bg/chunk-6TZF4T7J.js","js/bg/chunk-BNT7HLYW.js","js/bg/chunk-FLXANENH.js","js/bg/chunk-IEZYYG4T.js","js/bg/chunk-JWNYUP66.js","js/bg/chunk-KE6W7AIL.js","js/bg/chunk-KLWNTO6A.js","js/bg/chunk-MCRETVDO.js","js/bg/chunk-NWZGX3LT.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-OZVCDLUU.js","js/bg/chunk-PIVYYKSR.js","js/bg/chunk-VRYSQ3R5.js","js/bg/chunk-WD43SFPL.js","js/bg/chunk-WMWWEJXE.js","js/bg/chunk-XAKGMCLK.js","js/bg/dates-pdf-VREI2HOO.js","js/bg/export-prognoza-OD3RXYPA.js","js/bg/main-JBVTUV6W.js","js/bg/more-karta-DZYGTTB4.js","js/bg/more-prognoza-RZ7H6HU2.js","js/bg/pdf-VPL56SJ5.js","js/bg/pwa-LNPXH3QL.js","js/bg/tab-both-TAZRCZSD.js","js/bg/tab-dates-7DN2YV7J.js","js/bg/tab-doklad-ULGSADDK.js","js/bg/tab-nastroyki-T7R7UXR5.js","js/bg/tab-prognoza-7WXCLLHM.js","js/chunk-2GYCVFLN.js","js/chunk-44OGS6ZW.js","js/chunk-4AQVX445.js","js/chunk-6QD7A6KS.js","js/chunk-AW6QNOKU.js","js/chunk-B3XOAXRZ.js","js/chunk-BZNEE7SE.js","js/chunk-E4WF7JXI.js","js/chunk-H7WIROHR.js","js/chunk-KF565QB7.js","js/chunk-MTZUJXYQ.js","js/chunk-P2I5NOFX.js","js/chunk-QPCN7IBS.js","js/chunk-WQMUSQYX.js","js/chunk-WSFBSMID.js","js/chunk-XTV5IERH.js","js/chunk-YOCN4WIQ.js","js/dates-pdf-VZPUBEYF.js","js/export-prognoza-VCX75I7C.js","js/more-karta-KDBJENUK.js","js/more-prognoza-3NACAX65.js","js/pdf-XCD7TMNO.js","js/places-data-GGQJKS5J.js","js/pwa-OA4B3EXF.js","js/tab-both-65VPU6OA.js","js/tab-dates-I5HRGPX6.js","js/tab-doklad-IW5ZTFV3.js","js/tab-nastroyki-EAK56N63.js","js/tab-prognoza-SGMOK3TM.js"];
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
