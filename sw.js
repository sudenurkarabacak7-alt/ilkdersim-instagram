const K='dukkan-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(['./','manifest.webmanifest','icon.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!==K&&k.startsWith('dukkan-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(K).then(c=>e.request.mode==='navigate'?c.match('./'):c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
