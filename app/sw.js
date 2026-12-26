const release='11';
const version='nwal-app-'+release;
const root=new URL('./',self.location.href);
const shell=['./','index.html','app.js','app.js?v='+release,'style.css','style.css?v='+release,'cover.webp','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
const reading=['journal','people','architecture','documents','lost-landmarks','muscle-shoals','sheffield','tuscumbia','belgreen','red-bay','decatur'].map(n=>'../'+n+'.html').concat('../images/sheffield-station-dale-proctor-1989.jpg','../images/belgreen-first-day-kaleb-bray.webp','../images/belgreen-graduation-bray-2018.jpg');
const hotelPhoto='https://upload.wikimedia.org/wikipedia/commons/e/e7/Red-Bay-Hotel-al.jpg';
const bankPhoto='https://upload.wikimedia.org/wikipedia/commons/7/72/Old_State_Bank_Decatur_July_2010_01.jpg';
const allowed=new Set([...shell,...reading,hotelPhoto,bankPhoto].map(p=>new URL(p,root).href));
const appNavigation=u=>u.origin===root.origin&&(u.pathname===root.pathname||u.pathname===root.pathname+'index.html');
const reloadRequest=p=>new Request(new URL(p,root),{cache:'reload'});
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version);
 await c.addAll(shell.map(reloadRequest));
 await Promise.allSettled(reading.map(p=>c.add(reloadRequest(p))));
 await Promise.allSettled([hotelPhoto,bankPhoto].map(p=>c.add(new Request(p,{mode:'cors',credentials:'omit'}))));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys(),old=keys.filter(k=>k.startsWith('nwal-app-')&&k!==version);
 await Promise.all(old.map(k=>caches.delete(k)));
 await self.clients.claim();
 // Refresh existing app windows once when upgrading. Favorites and font settings stay in localStorage.
 if(old.length){
   const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
   for(const client of windows){
     const u=new URL(client.url);
     if(appNavigation(u)&&u.searchParams.get('v')!==release){
       u.searchParams.set('v',release);client.navigate(u.href).catch(()=>{});
     }
   }
 }
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 const navigation=r.mode==='navigate'&&appNavigation(u);
 if(!navigation&&!allowed.has(r.url))return;
 const key=navigation?root.href:r.url;
 e.respondWith((async()=>{
  const c=await caches.open(version),ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6500);
  try{
   const res=await fetch(r,{cache:'no-store',signal:ctrl.signal});
   if(res.ok){await c.put(key,res.clone()).catch(()=>{});return res}
   return (await c.match(key))||res
  }catch{return (await c.match(key))||Response.error()}
  finally{clearTimeout(timer)}
 })())
});
