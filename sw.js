// ===== Khata Buddy – offline support (service worker) =====
// App ke files phone me save ho jaate hain, isliye net na ho tab bhi app khulti hai.
// Net hone par hamesha naya version aata hai. Zarurat par neeche CACHE ka naam badal do (kb-v2, kb-v3...).
const CACHE='kb-v2';
const CORE=['./','index.html','style.css','app.js','auth.js','lang.js','pdf.js','config.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const live=(r,ms)=>Promise.race([fetch(r),new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),ms))]);
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.hostname.endsWith('supabase.co'))return;            // login aur cloud sync hamesha live
 if(u.origin===location.origin){                          // apne files: pehle net, na chale to saved copy
  e.respondWith(live(r,4000).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})
   .catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{                // CDN libraries (PDF, QR, login): ek baar save
  if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})))});
