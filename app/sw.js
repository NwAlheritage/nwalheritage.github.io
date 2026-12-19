const version='nwal-app-2';
const shell=['./','index.html','app.js','style.css','cover.webp','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
const reading=['journal','architecture','documents','lost-landmarks','muscle-shoals','sheffield','tuscumbia','belgreen'].map(n=>'../'+n+'.html').concat('../images/sheffield-station-dale-proctor-1989.jpg','../images/belgreen-first-day-kaleb-bray.webp','../images/belgreen-graduation-bray-2018.jpg');
const allowed=new Set([...shell,...reading].map(p=>new URL(p,self.location).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version);await c.addAll(shell);
 await Promise.allSettled(reading.map(p=>c.add(p)));await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('nwal-app-')&&k!==version)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||!allowed.has(r.url))return;
 e.respondWith((async()=>{
 const c=await caches.open(version);
 try{const res=await fetch(r,{signal:AbortSignal.timeout(6500)});if(res.ok){await c.put(r,res.clone()).catch(()=>{});return res}return (await c.match(r))||res}
 catch{return (await c.match(r))||Response.error()}
 })())
});
