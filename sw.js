/* JansAarthi PWA Service Worker */

// CACHE_NAME bumped to force clients to install the updated service worker
const CACHE_NAME = 'jansaarthi-v101';
const urlsToCache = [
    '/',
    '/index.html',
    '/student-dashboard.html',
    '/farmer-dashboard.html',
    '/jobseeker-dashboard.html',
    '/profile.html',
    '/register.html',
    '/DEMO.html',
    '/calculator.html',
    '/comparison.html',
    '/achievements.html',
    '/videos.html',
    '/styles.css',
    '/farmer.css',
    '/jan-saarthi-core.js',
    '/knowledge.js',
    '/translations.js',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
    'https://cdn.jsdelivr.net/npm/chart.js'
];

/* Install Service Worker */
self.addEventListener('install', (event) => {
    console.log('Service Worker installing...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache:', CACHE_NAME);
                return cache.addAll(urlsToCache.filter(url => url.startsWith('/')));
            })
            .catch((err) => console.log('Cache installation error:', err))
    );
    self.skipWaiting();
});

/* Activate Service Worker */
self.addEventListener('activate', (event) => {
    console.log('Service Worker activating...');
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

/* Fetch Event - Cache First, Fall back to Network */
self.addEventListener('fetch', (event) => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    // Handle API requests differently (network first)
    if (event.request.url.includes('/api/')) {
        event.respondWith(
            fetch(event.request)
                .then((response) => {
                    // Cache successful API responses
                    if (response.status === 200) {
                        const clonedResponse = response.clone();
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(event.request, clonedResponse);
                        });
                    }
                    return response;
                })
                .catch(() => {
                    // Return cached version if network fails
                    return caches.match(event.request);
                })
        );
        return;
    }

    // Cache first strategy for other requests
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                if (response) {
                    return response;
                }
                return fetch(event.request)
                    .then((response) => {
                        // Don't cache non-successful responses
                        if (!response || response.status !== 200 || response.type === 'error') {
                            return response;
                        }
                        const clonedResponse = response.clone();
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(event.request, clonedResponse);
                        });
                        return response;
                    });
            })
            .catch(() => {
                // Return offline page if available
                return caches.match('/offline.html')
                    .catch(() => new Response('Offline - Please check your connection', {
                        status: 503,
                        statusText: 'Service Unavailable',
                        headers: new Headers({
                            'Content-Type': 'text/plain'
                        })
                    }));
            })
    );
});

/* Background Sync for offline actions */
self.addEventListener('sync', (event) => {
    if (event.tag === 'sync-applications') {
        event.waitUntil(
            syncPendingApplications()
        );
    }
});

async function syncPendingApplications() {
    try {
        // Sync pending applications when back online
        const cache = await caches.open(CACHE_NAME);
        console.log('Syncing pending applications...');
        // Implementation depends on your backend
    } catch (error) {
        console.log('Sync error:', error);
    }
}

/* Push Notifications */
self.addEventListener('push', (event) => {
    const options = {
        body: event.data ? event.data.text() : 'You have a new notification',
        icon: '/icon-192x192.png',
        badge: '/badge-72x72.png',
        vibrate: [200, 100, 200],
        tag: 'jansaarthi-notification',
        requireInteraction: false
    };

    event.waitUntil(
        self.registration.showNotification('JansAarthi', options)
    );
});

/* Notification Click */
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true })
            .then((clientList) => {
                // Focus existing window if available
                for (let client of clientList) {
                    if (client.url === '/' && 'focus' in client) {
                        return client.focus();
                    }
                }
                // Open new window
                if (clients.openWindow) {
                    return clients.openWindow('/');
                }
            })
    );
});

/* Periodic Background Sync */
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'update-prices') {
        event.waitUntil(
            updateMarketPrices()
        );
    }
});

async function updateMarketPrices() {
    try {
        console.log('Updating market prices...');
        // Fetch latest prices and update cache
    } catch (error) {
        console.log('Price update error:', error);
    }
}

console.log('JansAarthi Service Worker loaded successfully!');
