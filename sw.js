// Ciné Duo : fonctionne hors ligne (page et affiches mises en cache)
var C='cine-duo-v2';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
  if(u.hostname==='image.tmdb.org'){
    e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(x){c.put(r,x.clone());return x}).catch(function(){return m})})}));return}
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(function(x){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)});return x}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('/')})}))}
});
