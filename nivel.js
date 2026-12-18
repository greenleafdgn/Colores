// ELEGIR NIVEL (Julio 18-12): al escoger una lámina sale una ventana con dos botones galácticos grandes:
// «Principiante» (nivel medio) y «Avanzado» (nivel difícil). Se usa en Colorear, Mi galería y las láminas sueltas.
// elegirNivel(opciones, alElegir, polvo): opciones = [{id, nivel:'medio'|'dificil', empezada:bool}]; alElegir(id) al tocar un nivel;
// polvo(el) pinta el polvo galáctico dentro de cada botón. Tocar fuera de la caja o «Volver» la cierra sin abrir nada.
(function(){
const T=(k,v)=>I18N.t(k,v);
const css=`#nivelV{position:fixed;inset:0;z-index:20;display:none;place-items:center;background:rgba(4,7,15,.72);padding:16px}
#nivelV.show{display:grid}
#nivelV .caja{max-width:520px;width:100%;border:2px solid rgba(255,255,255,.85);border-radius:26px;padding:24px 26px 22px;color:#fff;text-align:center;
  background:radial-gradient(ellipse at 50% 30%,#13224a 0%,#0a142b 60%,#060b18 100%);box-shadow:0 0 1.4em 3px rgba(190,160,255,.6)}
#nivelV h2{margin:0 0 18px;font:800 28px/1.1 "M PLUS Rounded 1c",system-ui,sans-serif}
#nivelV .ops{display:grid;gap:14px}
#nivelV button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;min-height:64px;padding:6px 22px;border-radius:999px;cursor:pointer;
  font:700 22px/1.15 "Atkinson Hyperlegible",system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6);border:2px solid rgba(255,255,255,.85);
  background:radial-gradient(ellipse at 50% 48%,#0e1a33 0%,#08101f 55%,#04070f 100%) center/cover;
  box-shadow:0 .1em .4em rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.7),0 0 1.1em 2px rgba(190,160,255,.8);animation:nivelGal 14s linear infinite;transition:transform .15s}
#nivelV button:active{transform:scale(.97)}
#nivelV button small{font-size:16px;font-weight:400;opacity:.9}
#nivelV .volver{min-height:50px;width:auto;min-width:9em;margin:20px auto 0;font-size:19px}
@keyframes nivelGal{to{filter:hue-rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#nivelV button{animation:none}}`;
let V=null,elegir=null;
function crea(polvo){
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  V=document.createElement('div');V.id='nivelV';V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.setAttribute('aria-labelledby','nivelT');
  V.innerHTML='<div class="caja"><h2 id="nivelT"></h2><div class="ops"></div><button class="volver" type="button"></button></div>';
  document.body.appendChild(V);
  V.addEventListener('click',e=>{const b=e.target.closest('button');
    if(b&&b.dataset.id){const id=b.dataset.id;cierra();elegir&&elegir(id);return}
    if(b||e.target===V)cierra()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&V.classList.contains('show'))cierra()});
  if(polvo)polvo(V.querySelector('.volver'))}
function cierra(){V&&V.classList.remove('show')}
window.elegirNivel=function(opciones,alElegir,polvo){
  if(!V)crea(polvo);elegir=alElegir;
  const orden=['facil','medio','dificil'],ops=opciones.slice().sort((a,b)=>orden.indexOf(a.nivel)-orden.indexOf(b.nivel));
  V.querySelector('h2').textContent=T('eligeNivel');V.querySelector('.volver').textContent=T('volver');
  const caja=V.querySelector('.ops');
  caja.innerHTML=ops.map(o=>`<button type="button" data-id="${o.id}"><span>${o.empezada?'✓ ':''}${T(o.nivel)}</span>${o.empezada?`<small>${T('empezado')}</small>`:''}</button>`).join('');
  if(polvo)caja.querySelectorAll('button').forEach(polvo);
  V.classList.add('show');const b=caja.querySelector('button');b&&b.focus()};
})();
