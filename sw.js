// ملف التشغيل في الخلفية لبرنامج «ميزانيتي» — يجلب الصفحة من الشبكة دائماً ولا يخزّن أي بيانات
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => new Response('لا يوجد اتصال بالإنترنت', {headers: {'Content-Type': 'text/plain; charset=utf-8'}})));
  }
});
