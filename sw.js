/* eslint-disable no-restricted-globals */
const SHELL_CACHE = 'study-practice-shell-v1';
const ASSETS_CACHE = 'study-practice-assets-v1';
const DATA_CACHE = 'study-practice-data-v1';
const ACTIVE_CACHES = new Set([SHELL_CACHE, ASSETS_CACHE, DATA_CACHE]);
const NETWORK_FALLBACK_TIMEOUT_MS = 2500;

async function fetchWithTimeout(request, init, timeoutMs) {
  if (!timeoutMs || typeof AbortController === 'undefined') {
    return fetch(request, init);
  }
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { ...(init || {}), signal: controller.signal });
  } finally {
    clearTimeout(timerId);
  }
}

function getBasePath() {
  try {
    return new URL(self.registration.scope).pathname;
  } catch {
    return '/study-practice/';
  }
}

function getShellUrl() {
  return new URL('./index.html', self.registration.scope).href;
}

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => (ACTIVE_CACHES.has(key) ? Promise.resolve(false) : caches.delete(key))),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function networkFirstShell(request) {
  const shellUrl = getShellUrl();
  const cached = (await caches.match(request)) || (await caches.match(shellUrl));
  try {
    const response = await fetchWithTimeout(
      request,
      { cache: 'no-cache' },
      cached ? NETWORK_FALLBACK_TIMEOUT_MS : 0,
    );
    if (response && response.ok && response.type === 'basic') {
      const cache = await caches.open(SHELL_CACHE);
      await cache.put(shellUrl, response.clone());
    }
    if (response && !response.ok && cached) {
      return cached;
    }
    return response;
  } catch {
    if (cached) return cached;
    throw new Error('Offline and no cached shell available');
  }
}

async function cacheFirstAsset(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok && response.type === 'basic') {
    const cache = await caches.open(ASSETS_CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

async function networkFirstData(request) {
  const cached =
    (await caches.match(request)) || (await caches.match(request, { ignoreSearch: true }));
  try {
    const response = await fetchWithTimeout(
      request,
      undefined,
      cached ? NETWORK_FALLBACK_TIMEOUT_MS : 0,
    );
    if (response && response.ok && response.type === 'basic') {
      const cache = await caches.open(DATA_CACHE);
      await cache.put(request, response.clone());
    }
    if (response && !response.ok && cached) {
      return cached;
    }
    return response;
  } catch {
    if (cached) return cached;
    throw new Error('Offline and no cached data available');
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/functions/v1/')) return;

  const basePath = getBasePath();
  if (!url.pathname.startsWith(basePath)) return;

  // 安装包二进制下载直通网络，禁止写入页面壳缓存
  if (url.pathname.startsWith(`${basePath}download/`) || url.pathname.endsWith('.apk')) {
    return;
  }

  // version.json 必须始终走网络（不落地缓存），避免版本检测被旧缓存卡死
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  // 页面导航与 index.html 走 Network-First，配合前端版本自愈机制避免旧 HTML 卡死
  if (
    request.mode === 'navigate' ||
    url.pathname === basePath ||
    url.pathname.endsWith('/index.html')
  ) {
    event.respondWith(networkFirstShell(request));
    return;
  }

  // 构建产物带内容哈希的静态资源（/assets/*）可安全 Cache-First 加速
  if (url.pathname.startsWith(`${basePath}assets/`)) {
    event.respondWith(cacheFirstAsset(request));
    return;
  }

  // 题库 JSON 与图标/清单走 Network-First + 离线缓存兜底
  if (
    url.pathname.startsWith(`${basePath}data/`) ||
    url.pathname.endsWith('/manifest.webmanifest') ||
    url.pathname.endsWith('.png')
  ) {
    event.respondWith(networkFirstData(request));
  }
});
