// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "79840481730b", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-LGIYSAEP.js","js/asteroids-BEMI7OTV.js","js/bg/app-7JHEWYZI.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-2DOM5STN.js","js/bg/chunk-3FMFHXVP.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-64ZDLRNE.js","js/bg/chunk-6G3YBKLS.js","js/bg/chunk-7ZNMEHL2.js","js/bg/chunk-AFBBC3SY.js","js/bg/chunk-BP3VS4PD.js","js/bg/chunk-BYXBJQAS.js","js/bg/chunk-CRIGU5FY.js","js/bg/chunk-DM3YDFUR.js","js/bg/chunk-FRWKQNAZ.js","js/bg/chunk-IW6C5F37.js","js/bg/chunk-LGO2FR5Q.js","js/bg/chunk-MCDDSCVC.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-QBFJWYAV.js","js/bg/chunk-QO4LDLTQ.js","js/bg/chunk-TCMWOZ3V.js","js/bg/dates-pdf-F4WHNMRJ.js","js/bg/export-prognoza-WK7ZDKMV.js","js/bg/main-M6OIUZDS.js","js/bg/more-karta-HYUPJOBC.js","js/bg/more-prognoza-MQQN5CZL.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-2KS66OUG.js","js/bg/tab-couple-MBDNM76Y.js","js/bg/tab-dates-EIP5QOW3.js","js/bg/tab-doklad-IT27ZNGI.js","js/bg/tab-nastroyki-VQC2LDCZ.js","js/bg/tab-prognoza-WVAC3EFI.js","js/bg/tab-savmestimost-RIYCYVRV.js","js/chunk-2GYCVFLN.js","js/chunk-44OGS6ZW.js","js/chunk-4XS2ET5G.js","js/chunk-5JVYZ3SS.js","js/chunk-6VB4WEEI.js","js/chunk-ESIUNF22.js","js/chunk-GFHLYDI3.js","js/chunk-GXTUKWBN.js","js/chunk-IVMMIVI2.js","js/chunk-JKJMOZHI.js","js/chunk-KYN2YEBO.js","js/chunk-MW6PGRRM.js","js/chunk-P6KTNDTB.js","js/chunk-QYYYJASC.js","js/chunk-REMKWOHD.js","js/chunk-TCBRGWVL.js","js/chunk-VN7KC4O2.js","js/chunk-XKT446VH.js","js/chunk-XTWP7MLR.js","js/chunk-YV3W3COD.js","js/chunk-ZUHNH5ZE.js","js/dates-pdf-IS7RTMW7.js","js/export-prognoza-D432RRU2.js","js/more-karta-D5YCOENV.js","js/more-prognoza-CZWRLJ7A.js","js/pdf-BPSRRNVX.js","js/places-data-GGQJKS5J.js","js/pwa-GGE23N5U.js","js/tab-couple-ZUSCRCST.js","js/tab-dates-RA3K7HZP.js","js/tab-doklad-77MVWEJP.js","js/tab-nastroyki-YN2RJ4UP.js","js/tab-prognoza-KKZNYF5W.js","js/tab-savmestimost-NN4N53VI.js"];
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
