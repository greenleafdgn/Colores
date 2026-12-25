// colores: funciona sin conexión. Versión movil20261225a
const VER='colores-movil20261225a', LAM='colores-laminas-c1cc6afbc7', NUCLEO=["./", "index.html", "colorear.html", "lamina.html", "estudio.html", "galeria.html", "i18n.js", "compartir.js", "cultura.json", "nivel.js", "movil.js", "movil.css", "instalar.js", "contar.js", "conversor.js", "catalogo.json", "explosion-luz.jpg", "logo.png", "fuentes/AtkinsonHyperlegible-400-latin-ext.woff2", "fuentes/AtkinsonHyperlegible-400-latin.woff2", "fuentes/AtkinsonHyperlegible-700-latin-ext.woff2", "fuentes/AtkinsonHyperlegible-700-latin.woff2", "fuentes/MPLUSRounded1c-800-latin-ext.woff2", "fuentes/MPLUSRounded1c-800-latin.woff2", "fuentes/fuentes.css", "manifest.json", "iconos/icono-192.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(NUCLEO)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('colores-')&&k!==VER&&k!==LAM).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url); if(u.origin!==location.origin)return;
  if(u.pathname.includes('/laminas/')){
    // imágenes de láminas: de la caché si ya se vieron; si no, de la red y se guardan
    e.respondWith(caches.open(LAM).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));
    return;
  }
  // resto: de la caché al instante (la pantalla de inicio sale enseguida, sin esperar a la red)
  // y a la vez se pide a la red para guardar la última versión; si no está guardado, de la red
  e.respondWith(caches.open(VER).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
    const red=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res});
    if(m){e.waitUntil(red.catch(()=>{}));return m}
    return red.catch(()=>caches.match(r,{ignoreSearch:true}));
  })));
});
