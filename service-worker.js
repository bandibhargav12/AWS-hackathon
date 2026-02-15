// ===================================
// Service Worker for PWA Offline Support
// Caches assets and enables offline functionality
// ====================================

const CACHE_NAME = 'jansaarthi-v1';
const RUNTIME_CACHE = 'jansaarthi-runtime-v1';

// Assets to cache immediately on install
const PRECACHE_ASSETS = [
    '/',
    '/index.html',
    '/student-dashboard.html',
    '/farmer-dashboard.html',
    '/jobseeker-dashboard.html',
    '/styles.css',
    '/script.js',
    '/data.js',
    '/translations.js',
    '/jan-saarthi-core.js',
    '/gamification.js',
    '/dark-mode.js',
    '/demo-mode.js',
    '/application-modal.js',
    '/application-modal.css',
    '/hackathon-features.css',
    '/aws-config.js',
    '/services/translate-service.js',
    '/services/polly-service.js',
    '/services/lex-service.js',
    '/services/rekognition-service.js',
    '/services/dynamodb-service.js',
    '/logo.jpg'
];

// Install event - cache assets
self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installing...');

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[Service Worker] Caching app shell');
                return cache.addAll(PRECACHE_ASSETS);
            })
            .then(() => self.skipWaiting())
    );
});

// Activate event - cleanup old caches
self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activating...');

    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((cacheName) => {
                        return cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE;
                    })
                    .map((cacheName) => {
                        console.log('[Service Worker] Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    })
            );
        }).then(() => self.clients.claim())
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip cross-origin requests
    if (url.origin !== location.origin) {
        return;
    }

    // Skip AWS API calls (always fetch fresh)
    if (url.pathname.startsWith('/api/')) {
        event.respondWith(networkFirst(request));
        return;
    }

    // For navigation requests, use network-first strategy
    if (request.mode === 'navigate') {
        event.respondWith(networkFirst(request));
        return;
    }

    // For other requests, use cache-first strategy
    event.respondWith(cacheFirst(request));
});

// Cache-first strategy
async function cacheFirst(request) {
    const cached = await caches.match(request);
    if (cached) {
        return cached;
    }

    try {
        const fresh = await fetch(request);
        const cache = await caches.open(RUNTIME_CACHE);
        cache.put(request, fresh.clone());
        return fresh;
    } catch (error) {
        console.error('[Service Worker] Fetch failed:', error);

        // Return offline page if available
        if (request.mode === 'navigate') {
            const offlinePage = await caches.match('/index.html');
            if (offlinePage) return offlinePage;
        }

        throw error;
    }
}

// Network-first strategy
async function networkFirst(request) {
    try {
        const fresh = await fetch(request);
        const cache = await caches.open(RUNTIME_CACHE);
        cache.put(request, fresh.clone());
        return fresh;
    } catch (error) {
        console.log('[Service Worker] Network failed, trying cache');
        const cached = await caches.match(request);
        if (cached) {
            return cached;
        }
        throw error;
    }
}

// Background sync for offline application submissions
self.addEventListener('sync', (event) => {
    if (event.tag === 'sync-applications') {
        event.waitUntil(syncApplications());
    }
});

async function syncApplications() {
    console.log('[Service Worker] Syncing offline applications...');

    // Get pending applications from IndexedDB
    const db = await openDatabase();
    const pendingApps = await getAllPendingApplications(db);

    for (let app of pendingApps) {
        try {
            const response = await fetch('/api/applications', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(app.data)
            });

            if (response.ok) {
                await deletePendingApplication(db, app.id);
                console.log('[Service Worker] Synced application:', app.id);
            }
        } catch (error) {
            console.error('[Service Worker] Sync failed for:', app.id, error);
        }
    }
}

// Push notifications
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.json() : {};
    const title = data.title || 'JanSaarthi Notification';
    const options = {
        body: data.body || 'You have a new update',
        icon: '/logo.jpg',
        badge: '/logo.jpg',
        data: data.url || '/',
        actions: [
            { action: 'view', title: 'View' },
            { action: 'dismiss', title: 'Dismiss' }
        ]
    };

    event.waitUntil(
        self.registration.showNotification(title, options)
    );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
    event.notification.close();

    if (event.action === 'view') {
        event.waitUntil(
            clients.openWindow(event.notification.data)
        );
    }
});

// Helper functions for IndexedDB (for offline queue)
function openDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('JanSaarthiDB', 1);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains('pendingApplications')) {
                db.createObjectStore('pendingApplications', { keyPath: 'id', autoIncrement: true });
            }
        };
    });
}

function getAllPendingApplications(db) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['pendingApplications'], 'readonly');
        const store = transaction.objectStore('pendingApplications');
        const request = store.getAll();

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);
    });
}

function deletePendingApplication(db, id) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['pendingApplications'], 'readwrite');
        const store = transaction.objectStore('pendingApplications');
        const request = store.delete(id);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
    });
}

console.log('[Service Worker] Loaded successfully');
