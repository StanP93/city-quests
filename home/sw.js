self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()))
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()))
self.addEventListener("fetch", (event) => {
  const request = event.request
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(self.registration.scope.endsWith("/home/") ? "city-quests-archivist-home" : "city-quests-archivist")
      return (await cache.match(request, { ignoreSearch: true })) || fetch(request)
    })(),
  )
})
