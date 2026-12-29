// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "4eb7f6f79959", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/nebosvod-cyrillic.woff2","fonts/nebosvod-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-53QHWNQR.js","js/asteroids-BEMI7OTV.js","js/bg/app-CPXIVRSO.js","js/bg/asteroids-UHWXAJP3.js","js/bg/chunk-2BEUD7SR.js","js/bg/chunk-4BH2CIJW.js","js/bg/chunk-4QPIZY4Y.js","js/bg/chunk-5HJDLYYM.js","js/bg/chunk-7CQYVEUY.js","js/bg/chunk-ALNFO6WJ.js","js/bg/chunk-BOY3SGL4.js","js/bg/chunk-BYXBJQAS.js","js/bg/chunk-CD7WNA7G.js","js/bg/chunk-DHDTCN3U.js","js/bg/chunk-IDNFQHOF.js","js/bg/chunk-KXWS7PCX.js","js/bg/chunk-LWG6TW6C.js","js/bg/chunk-NNVMTPT5.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-P5UDB7LY.js","js/bg/chunk-QBFJWYAV.js","js/bg/chunk-UZMH3OJH.js","js/bg/chunk-VSMKSSAK.js","js/bg/chunk-Y7LDPYIH.js","js/bg/dates-pdf-GBAM7QKA.js","js/bg/export-prognoza-P7P4PTXR.js","js/bg/main-MWOZSHHE.js","js/bg/more-karta-4WUZ7AFD.js","js/bg/more-prognoza-34IMA2GU.js","js/bg/pdf-7PFSRF4X.js","js/bg/pwa-H4NMLGQK.js","js/bg/tab-couple-UQYWPKWQ.js","js/bg/tab-dates-NPR2BF5A.js","js/bg/tab-doklad-JNYNX5NW.js","js/bg/tab-nastroyki-HWM3IS76.js","js/bg/tab-prognoza-QGUPVKB3.js","js/chunk-2GYCVFLN.js","js/chunk-2T4DN5ID.js","js/chunk-44OGS6ZW.js","js/chunk-47MKDAQC.js","js/chunk-6VB4WEEI.js","js/chunk-7K3WQ26A.js","js/chunk-AT7OGUJ3.js","js/chunk-DNH5V7CQ.js","js/chunk-GXTUKWBN.js","js/chunk-ICYYO6HK.js","js/chunk-IVMMIVI2.js","js/chunk-J25PDOE7.js","js/chunk-KYN2YEBO.js","js/chunk-NHAHAZUJ.js","js/chunk-QQV3PJUY.js","js/chunk-ROLYMVJ3.js","js/chunk-S52DX4SX.js","js/chunk-TCBRGWVL.js","js/chunk-WYXTP3TD.js","js/dates-pdf-HHY6EIKD.js","js/export-prognoza-WX6QRLMJ.js","js/more-karta-ML2VV3VG.js","js/more-prognoza-EJD6QXQV.js","js/pdf-BPSRRNVX.js","js/places-data-GGQJKS5J.js","js/pwa-PH4GDEK3.js","js/tab-couple-QDQ25Q3U.js","js/tab-dates-OAFZVOZM.js","js/tab-doklad-75254XKP.js","js/tab-nastroyki-ESDBZLKR.js","js/tab-prognoza-LLKEJHHG.js"];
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
