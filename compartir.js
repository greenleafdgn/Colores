// COMPARTIR LA LÁMINA (Julio 21-12-2026): abre el menú de compartir de la propia tablet (WhatsApp, Instagram, correo…)
// con una imagen de la lámina y una franja pequeña abajo con el símbolo y @appgreenleafdgn.
// No se envía nada a ningún servidor: la imagen se hace en la tablet y la persona elige dónde mandarla.
// Si la tablet no tiene menú de compartir, la imagen se descarga (queda en Descargas / Fotos).
// Uso: COMPARTIR.lamina(src, titulo, avisa)  src = dataURL, URL o canvas; avisa(texto) muestra un aviso.
(function(){
const MARCA='@appgreenleafdgn',VERDE='#4C7A0E';
const WEB='colores.greenleafdgn.com';  // dirección para descargar la app
function carga(src){return new Promise((ok,mal)=>{if(src instanceof HTMLCanvasElement)return ok(src);const i=new Image();i.onload=()=>ok(i);i.onerror=mal;i.src=src})}
async function imagen(src){
  const T=k=>(window.I18N?I18N.t(k):k);
  const im=await carga(src),w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;
  const k=Math.min(1,1728/Math.max(w,h)),W=Math.round(w*k),H=Math.round(h*k);
  // Franja de abajo (Julio 21-12): fila 1 = símbolo + «Pintada con la app» + «colores» en sus colores;
  // fila 2 = «Descárgala en <dirección>» a la izquierda y «@appgreenleafdgn» a la derecha
  const banda=Math.round(Math.max(W,H)*.1),c=document.createElement('canvas');c.width=W;c.height=H+banda;
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(im,0,0,W,H);
  const PAL=['#E53935','#FB8C00','#F9A825','#43A047','#1E88E5','#8E24AA'];
  const margen=Math.round(W*.04),lg=Math.round(banda*.5),gap=Math.round(banda*.14);
  let f1=Math.round(banda*.27),f2=Math.round(banda*.2);
  const F1=()=>`800 ${f1}px "M PLUS Rounded 1c","Atkinson Hyperlegible",sans-serif`,F2=()=>`700 ${f2}px "Atkinson Hyperlegible",sans-serif`;
  const pre=T('bandaPre'),pal=T('bandaPal'),izq=T('bandaDescarga')+WEB,der=MARCA;
  const anchoFila1=()=>{g.font=F1();return g.measureText(pre).width+g.measureText(pal).width+lg+gap};
  const anchoFila2=()=>{g.font=F2();return g.measureText(izq).width+g.measureText(der).width};
  const max=W-2*margen;
  while(Math.max(anchoFila1(),anchoFila2())>max&&f1>10){f1-=2;f2-=2}
  const y1=H+banda*.36,y2=H+banda*.78,x0=margen,xl=Math.round((W-anchoFila1())/2);  // fila 1 centrada en la lámina
  try{const L=await carga('logo.png');g.save();g.beginPath();g.arc(xl+lg/2,y1,lg/2,0,Math.PI*2);g.clip();g.drawImage(L,xl,y1-lg/2,lg,lg);g.restore()}catch(e){}
  g.textBaseline='middle';g.font=F1();
  let x=xl+lg+gap;
  g.fillStyle='#1d2420';g.fillText(pre,x,y1);x+=g.measureText(pre).width;
  for(let i=0;i<pal.length;i++){g.fillStyle=PAL[i%PAL.length];g.fillText(pal[i],x,y1);x+=g.measureText(pal[i]).width}
  g.font=F2();g.fillStyle=VERDE;g.textAlign='left';g.fillText(izq,x0,y2);
  g.textAlign='right';g.fillText(der,W-margen,y2);
  return new Promise(ok=>c.toBlob(ok,'image/jpeg',.92))}
function nombre(t){return 'colores-'+((t||'lamina').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'lamina')+'.jpg'}
function descarga(blob,n){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
async function lamina(src,titulo,avisa){
  const T=k=>(window.I18N?I18N.t(k):k);let blob;
  try{blob=await imagen(src)}catch(e){avisa&&avisa(T('noCompartir'));return}
  const f=new File([blob],nombre(titulo),{type:'image/jpeg'}),texto=T('compartirTexto')+' https://'+WEB+'/ '+MARCA;
  if(navigator.canShare&&navigator.canShare({files:[f]})){
    try{await navigator.share({files:[f],title:titulo||'colores',text:texto});return}
    catch(e){if(e&&e.name==='AbortError')return}}  // la persona cerró el menú: no pasa nada
  descarga(blob,f.name);avisa&&avisa(T('imagenGuardada'))}
window.COMPARTIR={lamina,imagen};
})();
