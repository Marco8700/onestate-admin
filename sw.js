const PREFIX='onestate-admin-independent-shell-',CACHE=PREFIX+'ha-v8-20261201';
const SHELL=['./index.html','./ocr.html','./manifest.webmanifest','./app.js','./icon-192.png','./icon-512.png','./icon-maskable.png'];
SHELL.push(...["./v4-academy-icon.webp", "./v4-academy.webp", "./v4-ai-orb.webp", "./v4-faq-icon.webp", "./v4-faq.webp", "./v4-favorites-icon.webp", "./v4-favorites.webp", "./v4-game-dialect.webp", "./v4-game-hero.webp", "./v4-game-match.webp", "./v4-game-million.webp", "./v4-game-sentence.webp", "./v4-game-speed.webp", "./v4-game-true.webp", "./v4-games-icon.webp", "./v4-games.webp", "./v4-guided-icon.webp", "./v4-guided.webp", "./v4-hero.webp", "./v4-law-ABUSE.webp", "./v4-law-AC.webp", "./v4-law-ARMY.webp", "./v4-law-CHAT.webp", "./v4-law-CLAN.webp", "./v4-law-GZ.webp", "./v4-law-MD.webp", "./v4-law-MEDIA.webp", "./v4-law-POLICE.webp", "./v4-law-RP.webp", "./v4-law-hero.webp", "./v4-narrator-icon.webp", "./v4-narrator.webp", "./v4-news-icon.webp", "./v4-news.webp", "./v4-penalties-icon.webp", "./v4-penalties.webp", "./v4-preferences-icon.webp", "./v4-preferences.webp", "./v4-quiz-icon.webp", "./v4-quiz.webp", "./v4-search-icon.webp", "./v4-search.webp", "./v4-sound-icon.webp", "./v4-sound.webp", "./v4-stats-icon.webp", "./v4-stats.webp", "./v4-videos-icon.webp", "./v4-videos.webp", "./v4-welcome.webp", "./v4-wizard-icon.webp", "./v4-wizard.webp", "./v4-zones-icon.webp", "./v4-zones.webp"]);
SHELL.push('./v4-journey.webp');
const URLS=SHELL.map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(URLS.filter(url=>!url.includes('/v4-')).map(url=>new Request(url,{cache:'reload'})));await Promise.allSettled(URLS.filter(url=>url.includes('/v4-')).map(url=>c.add(new Request(url,{cache:'reload'}))));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url),base=new URL(self.registration.scope);if(req.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(base.pathname))return;
// Navigation prefers the latest server shell, with a bounded offline fallback.
if(req.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===base.pathname+'index.html')){
 const ctrl=new AbortController();let timer;
 const network=fetch(req,{cache:'reload',signal:ctrl.signal}).then(r=>r.ok?r:null).catch(()=>null);
 const deadline=new Promise(resolve=>{timer=setTimeout(()=>{ctrl.abort();resolve(null)},1800)});
 const latest=Promise.race([network,deadline]).finally(()=>clearTimeout(timer));
 const update=latest.then(async r=>{if(r){const copy=r.clone();const c=await caches.open(CACHE);await c.put(URLS[0],copy)}}).catch(()=>{});
 e.waitUntil(update);
 e.respondWith((async()=>{const r=await latest;if(r)return r;const c=await caches.open(CACHE);return await c.match(URLS[0])||new Response('Offline — افتح التطبيق مع الإنترنت مرة واحدة',{status:503,headers:{'Content-Type':'text/plain;charset=UTF-8'}})})());return}

if(URLS.includes(u.href))e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(req)||fetch(req)})())});

// Cache pinned OCR runtime requests where browser service-worker interception is supported.
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!=='https://cdn.jsdelivr.net'||!/^\/npm\/tesseract\.js(?:@6\.0\.1|\-core@6\.0\.0)\//.test(u.pathname))return;e.respondWith((async()=>{let c=await caches.open(CACHE),r=await c.match(e.request);if(r)return r;r=await fetch(e.request);if(r.ok||r.type==='opaque')await c.put(e.request,r.clone()).catch(()=>{});return r})())});
