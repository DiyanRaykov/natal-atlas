// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "74815e5b38ca", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-AH7GDV5X.js","js/asteroids-BEMI7OTV.js","js/bg/app-HSBQZ2RK.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-7CQYVEUY.js","js/bg/chunk-ALNFO6WJ.js","js/bg/chunk-BOY3SGL4.js","js/bg/chunk-BYXBJQAS.js","js/bg/chunk-DHDTCN3U.js","js/bg/chunk-F4GETDDW.js","js/bg/chunk-IVPGCF5V.js","js/bg/chunk-JBGVHKIZ.js","js/bg/chunk-KXWS7PCX.js","js/bg/chunk-KY6C5ZGV.js","js/bg/chunk-LWG6TW6C.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-PLBKMTWV.js","js/bg/chunk-QBFJWYAV.js","js/bg/chunk-RSZ36FW5.js","js/bg/chunk-RZHGZ3Z4.js","js/bg/dates-pdf-QVC5P6Z2.js","js/bg/export-prognoza-NIEUA66A.js","js/bg/main-FWZBVS5X.js","js/bg/more-karta-3H3ZJFR4.js","js/bg/more-prognoza-Q6G3GALN.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-H4NMLGQK.js","js/bg/tab-couple-6T76CWJW.js","js/bg/tab-dates-2WKHHW3O.js","js/bg/tab-doklad-36GAGLIQ.js","js/bg/tab-nastroyki-DQDONCKL.js","js/bg/tab-prognoza-LQ2SKWFY.js","js/chunk-2GYCVFLN.js","js/chunk-44OGS6ZW.js","js/chunk-6VB4WEEI.js","js/chunk-FGVTPFXI.js","js/chunk-GTLXVWCQ.js","js/chunk-GXTUKWBN.js","js/chunk-IPBE26HF.js","js/chunk-IVMMIVI2.js","js/chunk-JUAYJPWQ.js","js/chunk-KX3OY5QK.js","js/chunk-KYN2YEBO.js","js/chunk-LX5RUOTR.js","js/chunk-PX7VHMDF.js","js/chunk-TCBRGWVL.js","js/chunk-TMNI7BFH.js","js/chunk-V7D4PCDL.js","js/chunk-VRF3VRFJ.js","js/chunk-WETU7XOC.js","js/chunk-YYYZP362.js","js/dates-pdf-3MHBX5YA.js","js/export-prognoza-MCNDJ3IW.js","js/more-karta-HDM5XXC2.js","js/more-prognoza-HJMHR4GY.js","js/pdf-BPSRRNVX.js","js/places-data-GGQJKS5J.js","js/pwa-HQ2DWGRH.js","js/tab-couple-WRVENKQX.js","js/tab-dates-6LTIBKDU.js","js/tab-doklad-UXAZJEMS.js","js/tab-nastroyki-QHHDTMWZ.js","js/tab-prognoza-FGKVWYBZ.js"];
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
