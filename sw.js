const C='wine-picker-v3';
const files=['./','./index.html','./manifest.json'];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{const cache=await caches.open(C);await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})));await self.skipWaiting()})());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('wine-picker-')&&key!==C)await caches.delete(key)}await self.clients.claim()})());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  if(event.request.mode==='navigate'){
    event.respondWith((async()=>{const cache=await caches.open(C);try{const response=await fetch(event.request,{cache:'no-cache'});if(response.ok)await cache.put(event.request,response.clone());return response}catch{return (await cache.match(event.request))||(await cache.match('./index.html'))||Response.error()}})());
  }else{
    event.respondWith((async()=>{const cache=await caches.open(C);try{const response=await fetch(event.request);if(response.ok)await cache.put(event.request,response.clone());return response}catch{return (await cache.match(event.request))||Response.error()}})());
  }
});
