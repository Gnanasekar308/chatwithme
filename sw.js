const C='notes-v14',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});

// Notification shows only the app icon (no title, no text) and disappears by itself after 6 seconds.
self.addEventListener('push',e=>{e.waitUntil((async()=>{
  await self.registration.showNotification('\u200B',{icon:'icon-192.png',badge:'icon-badge.png',tag:'notes',renotify:true});
  await new Promise(r=>setTimeout(r,6000));
  (await self.registration.getNotifications({tag:'notes'})).forEach(n=>n.close());
})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
