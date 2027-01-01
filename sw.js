// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "184f2d6ffba9", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-G2MFMMA3.js","js/asteroids-FQ6HFM7B.js","js/bg/app-5KY4OTRT.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-2PWJESDC.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-5QQTS54H.js","js/bg/chunk-64ZDLRNE.js","js/bg/chunk-6G3YBKLS.js","js/bg/chunk-BOUAJZIO.js","js/bg/chunk-BP3VS4PD.js","js/bg/chunk-CRIGU5FY.js","js/bg/chunk-IW6C5F37.js","js/bg/chunk-NED23MPP.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-QWMPDZD6.js","js/bg/chunk-SXNZ2IG3.js","js/bg/chunk-TCMWOZ3V.js","js/bg/chunk-TLYXPI7S.js","js/bg/chunk-XVJAO4WA.js","js/bg/chunk-ZZE3PHSO.js","js/bg/dates-pdf-LEBWEF6W.js","js/bg/export-prognoza-6JNK26HL.js","js/bg/main-C5BSG2LT.js","js/bg/more-karta-DINPIBMJ.js","js/bg/more-prognoza-FH35NPWA.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-ZMAK5K6Q.js","js/bg/tab-dates-NW7UWLMD.js","js/bg/tab-doklad-SZ6LC2HH.js","js/bg/tab-nastroyki-SQEDHFSZ.js","js/bg/tab-prognoza-FJYMSM4T.js","js/bg/tab-savmestimost-QHZY32NG.js","js/bg/tab-svyat-V3SAN5RB.js","js/chunk-23QAOKJ4.js","js/chunk-2QNUWX3T.js","js/chunk-3DGVQFAR.js","js/chunk-3Y3FAKC5.js","js/chunk-52J245LP.js","js/chunk-53SXY5HM.js","js/chunk-62ZYKAF2.js","js/chunk-DGGQBL6D.js","js/chunk-DQRVDLBG.js","js/chunk-GMFO3WCP.js","js/chunk-GOMS7DS6.js","js/chunk-LOH2SN6S.js","js/chunk-OVVNWNYC.js","js/chunk-QB2ODGUW.js","js/chunk-QBAVB5JJ.js","js/chunk-QO5ON2UI.js","js/chunk-S75SAU5Y.js","js/chunk-SWALKVHL.js","js/chunk-ZDD2EI7G.js","js/dates-pdf-MWEI3L4F.js","js/export-prognoza-GHXI52BC.js","js/more-karta-M5SJK26H.js","js/more-prognoza-JVOQMSVT.js","js/pdf-FH5KHNTO.js","js/places-data-HBW63MRA.js","js/pwa-6NVUO6HK.js","js/tab-dates-VALR54H4.js","js/tab-doklad-T2XHNK2I.js","js/tab-nastroyki-ZT6SCN2C.js","js/tab-prognoza-JIBDQVBR.js","js/tab-savmestimost-FUN6XDSA.js","js/tab-svyat-Y2XP5SQ6.js"];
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
