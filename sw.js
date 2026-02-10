// Service Worker - Production Ready
const CACHE_VERSION = 'v1.0.0'
const CACHE_NAME = `benjaminrockefeller-${CACHE_VERSION}`

// 静态资源缓存列表
const STATIC_ASSETS = [
    '/',
    '/zh/',
    '/assets/css/custom.css',
    '/assets/css/zh-custom.scss',
    '/assets/css/lazy-load.scss',
    '/assets/js/main.js',
    '/assets/js/error-handler.js',
    '/assets/js/lazy-load.js',
    '/assets/js/i18n.js'
]

// 字体和图标缓存
const FONT_ASSETS = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
    'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap'
]

// 安装事件 - 预缓存静态资源
self.addEventListener('install', event => {
    console.log('[SW] Installing...')

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[SW] Caching static assets')
                return cache.addAll(STATIC_ASSETS)
            })
            .then(() => self.skipWaiting())
            .catch(err => console.error('[SW] Install failed:', err))
    )
})

// 激活事件 - 清理旧缓存
self.addEventListener('activate', event => {
    console.log('[SW] Activating...')

    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames
                        .filter(name => name !== CACHE_NAME)
                        .map(name => {
                            console.log('[SW] Deleting old cache:', name)
                            return caches.delete(name)
                        })
                )
            })
            .then(() => self.clients.claim())
            .catch(err => console.error('[SW] Activate failed:', err))
    )
})

// Fetch事件 - 网络优先,缓存降级策略
self.addEventListener('fetch', event => {
    const { request } = event
    const url = new URL(request.url)

    // 跳过非GET请求
    if (request.method !== 'GET') return

    // 跳过Chrome扩展请求
    if (url.protocol === 'chrome-extension:') return

    // 字体使用缓存优先策略
    if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
        event.respondWith(cacheFirst(request))
        return
    }

    // CDN资源使用缓存优先
    if (url.hostname === 'cdnjs.cloudflare.com') {
        event.respondWith(cacheFirst(request))
        return
    }

    // HTML页面使用网络优先
    if (request.headers.get('Accept')?.includes('text/html')) {
        event.respondWith(networkFirst(request))
        return
    }

    // 其他资源使用缓存优先
    event.respondWith(cacheFirst(request))
})

// 缓存优先策略
async function cacheFirst(request) {
    const cached = await caches.match(request)
    if (cached) {
        console.log('[SW] Cache hit:', request.url)
        return cached
    }

    try {
        const response = await fetch(request)
        if (response.status === 200) {
            const cache = await caches.open(CACHE_NAME)
            cache.put(request, response.clone())
        }
        return response
    } catch (err) {
        console.error('[SW] Fetch failed:', err)
        // 返回离线页面
        return caches.match('/offline.html') || new Response('Offline')
    }
}

// 网络优先策略
async function networkFirst(request) {
    try {
        const response = await fetch(request)
        if (response.status === 200) {
            const cache = await caches.open(CACHE_NAME)
            cache.put(request, response.clone())
        }
        return response
    } catch (err) {
        console.error('[SW] Network failed, trying cache:', err)
        const cached = await caches.match(request)
        return cached || caches.match('/offline.html') || new Response('Offline')
    }
}

// 消息事件 - 处理客户端消息
self.addEventListener('message', event => {
    if (event.data === 'skipWaiting') {
        self.skipWaiting()
    }

    if (event.data === 'clearCache') {
        event.waitUntil(
            caches.keys().then(names => Promise.all(names.map(name => caches.delete(name))))
        )
    }
})
