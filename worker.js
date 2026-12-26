'use strict';
// Only an explicit click on the collection page registers this worker.
// Increment the version whenever any of the public resources below change.
const prefix = 'pankov-offline-helpers-';
const version = prefix + '20261226-3';
const tools = ['merge','pages','classes','picks','booth','wedding','tiles','stack','tables'];
const urls = new Set(['./','offline.js','app.webmanifest','icon-192.png','icon-512.png',
  ...tools.map(tool => tool + '/')].map(path => new URL(path,self.registration.scope).href));

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version);
  await cache.addAll([...urls].map(url => new Request(url, {cache:'reload', credentials:'omit', redirect:'error'})));
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(key => key.startsWith(prefix) && key !== version).map(key => caches.delete(key)));
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url);
  url.search = '';
  url.pathname = url.pathname.replace(/\/index\.html$/, '/');
  if (!urls.has(url.href)) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) return response;
    } catch {}
    return await caches.match(url.href, {cacheName:version}) || Response.error();
  })());
});
