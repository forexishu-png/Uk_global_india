const CACHE_NAME = "uk-payments-global-v13";
const APP_SHELL = ["/", "/manifest.webmanifest", "/app-icon.svg"];

self.addEventListener("install", event => {
 event.waitUntil((async()=>{
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(APP_SHELL);
  await self.skipWaiting();
 })());
});

self.addEventListener("activate", event => {
 event.waitUntil((async()=>{
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith("uk-payments-global-") && key !== CACHE_NAME).map(key => caches.delete(key)));
  await self.clients.claim();
 })());
});

self.addEventListener("fetch", event => {
 const request = event.request;
 const url = new URL(request.url);
 if(request.method !== "GET" || url.origin !== self.location.origin) return;

 if(request.mode === "navigate"){
  event.respondWith((async()=>{
   try{
    const response = await fetch(request, {cache:"no-store"});
    if(response && response.ok){
     const cache = await caches.open(CACHE_NAME);
     cache.put("/", response.clone()).catch(()=>{});
    }
    return response;
   }catch(error){
    return (await caches.match("/")) || Response.error();
   }
  })());
  return;
 }

 if(["/manifest.webmanifest","/app-icon.svg"].includes(url.pathname)){
  event.respondWith((async()=>{
   const cached = await caches.match(request);
   const fresh = fetch(request).then(response=>{
    if(response && response.ok) caches.open(CACHE_NAME).then(cache=>cache.put(request,response.clone()));
    return response;
   }).catch(()=>cached);
   return cached || fresh;
  })());
 }
});