const VERSION="b3c2cdbbc05acf06";
const SCOPE=new URL(self.registration.scope);
const CACHE_PREFIX='cyy-pwa:'+SCOPE.pathname+':';
const CACHE=CACHE_PREFIX+VERSION;
const index=new URL('index.html',SCOPE).href;
const assets=["assets/index-BA79DkfF.js","assets/index-CaO-Vsp2.css","assets/中心标志_用户设计_v15-DaVh6AT7.png","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","register.js"].map(path=>new URL(path,SCOPE).href);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(assets)));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).catch(()=>caches.match(index,{cacheName:CACHE})));
  }else if(assets.includes(url.href)){
    event.respondWith(caches.match(event.request,{cacheName:CACHE}).then(found=>found||fetch(event.request)));
  }
});
