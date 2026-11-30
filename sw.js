/* مكة لخدمات المحمول - service worker (no caching: always fresh app) */
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){self.clients.claim()});
self.addEventListener('fetch',function(e){});
