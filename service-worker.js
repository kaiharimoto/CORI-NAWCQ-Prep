// labrynth.info used to be an offline app, and browsers that opened it kept it in a service worker. That site is gone:
// this worker replaces the old one, deletes every cache it made, removes itself, and reloads any open page from the web.
// Keep this file here: a browser that has not visited since still asks for it.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
