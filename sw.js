// Работа без интернет: при инсталиране се записват всички файлове на тази версия и после страницата се отваря от тях.
// VERSION и LIST се попълват от build.mjs. Новата версия чака, докато я пуснат от съобщението в страницата
// или докато всички прозорци на старата се затворят, за да не се смесват файлове от две версии.
const VERSION = "6308e4b3a9f5", LIST = ["./","apple-touch-icon.png","bg.webmanifest","en.webmanifest","fonts/forum-cyrillic.woff2","fonts/forum-latin.woff2","fonts/manrope-cyrillic.woff2","fonts/manrope-latin-ext.woff2","fonts/manrope-latin.woff2","fonts/symbols.woff2","fonts/symbols2.woff2","icon-192.png","icon-512.png","icon-maskable-512.png","js/app-5TAT4VJ6.js","js/asteroids-RQ5UAJ36.js","js/bg/app-XO5GU7VS.js","js/bg/asteroids-TJFD5UUF.js","js/bg/chunk-6MGRNPXA.js","js/bg/chunk-CRDJRH5B.js","js/bg/chunk-CSP5BNUA.js","js/bg/chunk-FT57NEMI.js","js/bg/chunk-IPNMELBB.js","js/bg/chunk-JT3LQBJV.js","js/bg/chunk-OOJM4CTU.js","js/bg/chunk-OVUNBDGI.js","js/bg/chunk-YRCAHYRA.js","js/bg/chunk-YVEYP7G6.js","js/bg/export-prognoza-N4M6TQ6G.js","js/bg/main-7I22BKWV.js","js/bg/more-karta-PRA2JOO7.js","js/bg/more-prognoza-SU4SEWIG.js","js/bg/pwa-55H7OW6P.js","js/bg/tab-doklad-ZNSGV3WU.js","js/bg/tab-nastroyki-ZI2I2GTA.js","js/bg/tab-prognoza-Q5FMFHXZ.js","js/chunk-2GYCVFLN.js","js/chunk-JW5AAE37.js","js/chunk-LUBQUGMO.js","js/chunk-NHRC36XD.js","js/chunk-RLSMQYXE.js","js/chunk-SVWQYY3M.js","js/chunk-UJ74CSMX.js","js/chunk-XMK56BGS.js","js/chunk-YZFPLFJ6.js","js/export-prognoza-WFHBHKSX.js","js/more-karta-KZEAI6LN.js","js/more-prognoza-XLZTYNBS.js","js/places-data-GGQJKS5J.js","js/pwa-DKCGPY74.js","js/tab-doklad-XCY7KDG3.js","js/tab-nastroyki-PB6PEOY2.js","js/tab-prognoza-J7VYTYEN.js"];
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
