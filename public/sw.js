const CACHE_NAME = "quakesafe-v1"
const RUNTIME_CACHE = "quakesafe-runtime"

// Assets to cache on install
const PRECACHE_ASSETS = ["/", "/manifest.json", "/icon-192.jpg", "/icon-512.jpg"]

// Install event - cache essential assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[QuakeSafe SW] Precaching assets")
      return cache.addAll(PRECACHE_ASSETS)
    }),
  )
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
            console.log("[QuakeSafe SW] Deleting old cache:", cacheName)
            return caches.delete(cacheName)
          }
        }),
      )
    }),
  )
  self.clients.claim()
})

// Fetch event - network first, fallback to cache
self.addEventListener("fetch", (event) => {
  const { request } = event

  // Skip non-GET requests
  if (request.method !== "GET") return

  // Skip chrome extensions and other non-http(s) requests
  if (!request.url.startsWith("http")) return

  event.respondWith(
    fetch(request)
      .then((response) => {
        // Clone the response before caching
        const responseToCache = response.clone()

        caches.open(RUNTIME_CACHE).then((cache) => {
          cache.put(request, responseToCache)
        })

        return response
      })
      .catch(() => {
        // Network failed, try cache
        return caches.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse
          }

          // Return offline page for navigation requests
          if (request.mode === "navigate") {
            return caches.match("/")
          }

          return new Response("Offline - Content not available", {
            status: 503,
            statusText: "Service Unavailable",
          })
        })
      }),
  )
})

// Background sync for earthquake reports
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-reports") {
    event.waitUntil(syncReports())
  }
})

async function syncReports() {
  console.log("[QuakeSafe SW] Syncing earthquake reports...")
  // This will be implemented when we add the sync functionality
}
