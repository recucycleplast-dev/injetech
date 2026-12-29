// Notifications seulement : aucun fichier gardé, l'application reste toujours à jour.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.registration.showNotification(d.titre||'INJETECH',{body:d.corps||'',icon:'icone-192.png',badge:'icone-192.png',data:{ecran:d.ecran}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const o=(e.notification.data||{}).ecran==='vis'?'vis':'vitr';
 e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=l.find(x=>x.url.startsWith(self.registration.scope));if(c){c.postMessage({ecran:o});return c.focus()}return self.clients.openWindow('./?o='+o)})())});
