// Service worker hoichikov4.org: показывает push-уведомления и открывает нужную страницу по нажатию.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
    let d = {};
    try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
    e.waitUntil(self.registration.showNotification(d.title || 'hoichikov4.org', {
        body: d.body || '',
        icon: '/icon-192.png?v=2',
        badge: '/badge-96.png?v=2',     // значок в строке состояния Android: белый силуэт на прозрачном фоне
        tag: d.tag || undefined,
        renotify: !!d.tag,          // то же уведомление обновилось (новые сообщения в чате) — снова звук/вибрация
        vibrate: d.kind === 'voice' ? [200, 100, 200, 100, 400] : [120],
        data: { url: d.url || '/' }
    }));
});

self.addEventListener('notificationclick', e => {
    e.notification.close();
    const url = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href;
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
        for (const c of list) {
            if (c.url.startsWith(self.location.origin) && 'focus' in c) {
                return c.focus().then(w => (w && 'navigate' in w) ? w.navigate(url) : w);
            }
        }
        return self.clients.openWindow(url);
    }));
});
