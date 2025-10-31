const CACHE='bmeih-v1';
const ASSETS=[
  './bmeih.html',
  './index.html',
  './site.webmanifest',
  './favicon-16.png',
  './favicon-32.png',
  './apple-touch-icon.png'
];

self.addEventListener('install',e=>{
  e.waitUntil(
    caches.open(CACHE)
      .then(cache=>cache.addAll(ASSETS))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(keys=>
      Promise.all(keys.map(k=>k!==CACHE?caches.delete(k):null))
    ).then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',e=>{
  const{request}=e;
  const url=new URL(request.url);

  if(url.origin!==location.origin)return;

  if(request.method!=='GET')return;

  if(url.pathname.endsWith('.html')){
    e.respondWith(
      fetch(request)
        .then(res=>{
          const clone=res.clone();
          caches.open(CACHE).then(cache=>cache.put(request,clone));
          return res;
        })
        .catch(()=>caches.match(request))
    );
  }else{
    e.respondWith(
      caches.match(request)
        .then(cached=>cached||fetch(request))
    );
  }
});
