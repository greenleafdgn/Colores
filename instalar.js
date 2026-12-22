// INSTALAR LA APP (Julio 22-12): botón «Instalar en mi tablet» con pasos dibujados y aviso cuando el enlace
// se abre dentro de Instagram, Facebook, TikTok u otra app (desde ahí no se puede instalar).
// - Android: si el navegador ofrece la instalación (beforeinstallprompt) se usa; si no, pasos dibujados de Chrome.
// - iPad/iPhone: Apple no deja instalar con un botón; siempre pasos dibujados (Compartir > Añadir a pantalla de inicio).
// - Ordenador: la dirección para abrirla en la tablet y los pasos de los dos tipos de tablet.
// Uso: INSTALAR.boton(elemento) prepara un botón (se oculta si la app ya está instalada); INSTALAR.alEntrar() en la presentación.
// Los textos están en i18n.js (claves ins...). «|» en una clave = salto de línea dentro del dibujo.
(function(){
const WEB='colores.greenleafdgn.com',URL_APP='https://'+WEB+'/';
const T=(k,v)=>I18N.t(k,v),ua=navigator.userAgent;
const android=/Android/i.test(ua),ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
const movil=/iPhone|iPod/.test(ua)||(android&&Math.min(screen.width,screen.height)<600);
const instalada=()=>navigator.standalone===true||['standalone','fullscreen'].some(m=>matchMedia('(display-mode:'+m+')').matches);
// Navegadores de dentro de otras apps: por su nombre, o porque son una ventana web incrustada («wv» en Android, sin «Safari/» en Apple)
const DENTRO=/Instagram|FBAN|FBAV|FB_IAB|IABMV|musical_ly|Bytedance|TikTok|Barcelona|Snapchat|Pinterest|LinkedInApp|WAiOS|WA4A/i;
const dentroDeApp=!instalada()&&[DENTRO.test(ua),android&&/; wv\)/.test(ua),ios&&!/Safari\//.test(ua)].some(Boolean);
const chrome=android&&/Chrome\//.test(ua)&&!/SamsungBrowser|EdgA|OPR|Firefox|DuckDuckGo|; wv\)/.test(ua);
const INTENT='intent://'+WEB+'/?instalar=1#Intent;scheme=https;package=com.android.chrome;end';

const css=`#insV{position:fixed;inset:0;z-index:30;display:none;overflow-y:auto;-webkit-overflow-scrolling:touch;color:#fff;cursor:default;text-align:center;
  font:700 22px/1.3 "Atkinson Hyperlegible",system-ui,sans-serif;background:radial-gradient(ellipse 75% 65% at 50% 40%,#0e1a33 0%,#08101f 55%,#04070f 100%) #050a16}
#insV.show{display:flex}
#insV .den{margin:auto;width:100%;max-width:1060px;padding:max(22px,env(safe-area-inset-top)) 24px max(22px,env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:14px}
#insV h2{margin:0;font:800 clamp(28px,4.6vmin,40px)/1.15 "M PLUS Rounded 1c",system-ui,sans-serif;text-wrap:balance;outline:0}
#insV p{margin:0;max-width:34em;text-wrap:balance}
#insV ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;width:100%}
#insV li{position:relative;border:2px solid rgba(255,255,255,.85);border-radius:22px;padding:16px 14px;background:rgba(8,16,31,.75);box-shadow:0 0 1em 1px rgba(190,160,255,.5);display:flex;flex-direction:column;align-items:center;gap:12px}
#insV li svg{width:100%;max-width:215px;height:auto;flex:none}
#insV li small{display:block;margin-top:6px;font-size:18px;font-weight:400;color:#d5dcec}
#insV .num{position:absolute;left:10px;top:10px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;border:2px solid #fff;background:#24124a;font-size:24px;line-height:1}
@media(max-width:700px){#insV ol{grid-template-columns:1fr}}
@media(orientation:portrait) and (min-width:560px){#insV ol{grid-template-columns:1fr}#insV li{flex-direction:row;text-align:left;padding:14px 20px 14px 64px;gap:24px}#insV li svg{width:230px}}
#insV .fila{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}
#insV .dir{font-size:26px;color:#ffd84d;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere}
#insV .fin{display:flex;align-items:center;justify-content:center;gap:14px;text-align:left}
#insV .fin img{width:58px;height:58px;border-radius:14px;object-fit:cover;border:2px solid rgba(255,255,255,.85);flex:none}
#insV .ok{min-height:1.3em;color:#ffd84d}
#insV .ok:empty{display:none}
#insV .pie{display:flex;align-items:center;gap:8px;font:700 clamp(16px,2vmin,20px)/1 "M PLUS Rounded 1c",system-ui,sans-serif;letter-spacing:.04em;color:#4C7A0E}
#insV .pie img{width:1.4em;height:1.4em;border-radius:50%}
.insB{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:58px;padding:8px 26px;border-radius:999px;cursor:pointer;text-decoration:none;
  font:700 22px/1.15 "Atkinson Hyperlegible",system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6);border:2px solid rgba(255,255,255,.85);background:#08101f;
  box-shadow:0 .1em .4em rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.7),0 0 1.1em 2px rgba(190,160,255,.8);animation:insGal 14s linear infinite;-webkit-tap-highlight-color:transparent}
.insB[hidden]{display:none}
.insB:active{transform:scale(.97)}
.insB:focus-visible{outline:4px solid #e0a100;outline-offset:4px}
.insB.gr{min-height:70px;font-size:26px;padding:8px 38px}
.insB[aria-pressed=false]{opacity:.55}
.insB svg{width:26px;height:26px;flex:none}
@keyframes insGal{to{filter:hue-rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.insB{animation:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

// Polvo galáctico de los botones (el mismo de toda la app), dibujado una vez
let fondo='';
function polvo(el){
  if(!fondo){const c=document.createElement('canvas'),w=c.width=360,h=c.height=140,g=c.getContext('2d'),R=Math.random;g.fillStyle='#08101f';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const x=R()*w,y=R()*h,r=25+R()*60,hu=R()*360,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`hsla(${hu},90%,62%,.32)`);q.addColorStop(1,`hsla(${hu},90%,62%,0)`);g.fillStyle=q;g.fillRect(0,0,w,h)}
    for(let i=0;i<420;i++){g.fillStyle=`rgba(255,255,255,${.35+R()*.65})`;g.beginPath();g.arc(R()*w,R()*h,R()<.9?R()*.9+.3:R()*1.6+1,0,6.283);g.fill()}
    fondo=`url(${c.toDataURL()}) center/cover #050a16`}
  el.style.background=fondo}

// ---- DIBUJOS (200 x 130): blanco sobre azul; lo que hay que tocar va en dorado ----
const ORO='#ffd84d';
const FLECHA='<path d="M12 15V4M8 7.5 12 3.5l4 4M8 11H6v9.5h12V11h-2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
const svg=d=>`<svg viewBox="0 0 200 130" aria-hidden="true" font-family="Atkinson Hyperlegible,system-ui,sans-serif" font-weight="700">${d}</svg>`;
const texto=(s,x,y,t=14,c='#fff',a='start')=>s.split('|').map((l,i,L)=>`<text x="${x}" y="${y+(i-(L.length-1)/2)*(t+1)+t*.35}" font-size="${t}" fill="${c}" text-anchor="${a}">${l}</text>`).join('');
const aro=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,216,77,.22)" stroke="${ORO}" stroke-width="4"/>`;
const puntos=(x,y,v)=>[-7,0,7].map(d=>`<circle cx="${x+(v?0:d)}" cy="${y+(v?d:0)}" r="2.8" fill="#fff"/>`).join('');
const pantalla=d=>svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#0b1530" stroke="#fff" stroke-width="3"/>
  <rect x="22" y="22" width="106" height="20" rx="10" fill="#26345c"/><text x="75" y="36" font-size="11" fill="#fff" text-anchor="middle">colores</text>
  <rect x="50" y="62" width="100" height="46" rx="8" fill="#16224a"/>${d}`);
const compartir=(x,y,e)=>`<g transform="translate(${x-12*e} ${y-12*e}) scale(${e})">${FLECHA}</g>`;
const menu=(t,icono)=>svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#0b1530" stroke="#fff" stroke-width="3"/>
  <rect x="24" y="18" width="90" height="8" rx="4" fill="#3a4a78"/><rect x="24" y="106" width="110" height="8" rx="4" fill="#3a4a78"/>
  <rect x="16" y="37" width="168" height="56" rx="12" fill="rgba(255,216,77,.2)" stroke="${ORO}" stroke-width="4"/>${icono}${texto(t,56,65,14)}`);
const MAS='<g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><rect x="27" y="54" width="22" height="22" rx="5"/><path d="M38 60v10M33 65h10"/></g>';
const MUNDO='<g fill="none" stroke="#fff" stroke-width="2.4"><circle cx="38" cy="65" r="11"/><ellipse cx="38" cy="65" rx="5" ry="11"/><path d="M27 65h22"/></g>';
const ventana=(b)=>svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#0b1530" stroke="#fff" stroke-width="3"/>
  <image href="explosion-luz.jpg" x="24" y="20" width="38" height="38"/><rect x="24" y="20" width="38" height="38" rx="6" fill="none" stroke="#fff" stroke-width="2"/>${texto(T('appNombre'),74,39,18)}
  <rect x="66" y="74" width="112" height="36" rx="18" fill="rgba(255,216,77,.22)" stroke="${ORO}" stroke-width="4"/>${texto(b,122,92,17,'#fff','middle')}`);
const paso=(n,dib,t,nota)=>`<li><span class="num">${n}</span>${dib}<div>${T(t)}${nota?`<small>${T(nota)}</small>`:''}</div></li>`;
const PASOS={
  android:()=>paso(1,pantalla(aro(165,32,16)+puntos(165,32,1)),'insA1')+paso(2,menu(T('insDibMas'),MAS),'insA2','insA2n')+paso(3,ventana(T('insDibInstalar')),'insA3'),
  ipad:()=>paso(1,pantalla(aro(165,32,17)+compartir(165,31,1)),movil?'insP1m':'insP1',movil?'insP1mn':'')+paso(2,menu(T('insDibMas'),MAS),'insP2','insP2n')+paso(3,ventana(T('insDibAnadir')),'insP3','insP3n'),
  // Dentro de otra app: el menú de los tres puntos cambia de sitio según la app, por eso se dibujan los puntos grandes y no un lugar
  app:()=>paso(1,svg(aro(58,65,36)+`<g transform="translate(58 65) scale(2)">${puntos(0,0,0)}</g>`+aro(146,65,36)+`<g transform="translate(146 65) scale(2)">${puntos(0,0,1)}</g>`),'insD1','insD1n')
    +paso(2,menu(T('insDibNavegador'),MUNDO),'insD2','insD2n')
    +paso(3,svg(`<rect x="8" y="6" width="184" height="118" rx="12" fill="#0b1530" stroke="#fff" stroke-width="3"/><rect x="22" y="37" width="156" height="56" rx="28" fill="rgba(255,216,77,.2)" stroke="${ORO}" stroke-width="4"/>${texto(T(movil?'insDibBotonM':'insDibBoton'),100,65,16,'#fff','middle')}`),'insD3')
};

// ---- VENTANA ----
let V=null,cual='',oferta=null,antes=null,pestana='android';
const NAV=()=>android?'Chrome':'Safari';
const boton=(id,k,cl='',v)=>`<button class="insB ${cl}" type="button" data-i="${id}">${T(k,v)}</button>`;
const final=()=>`<div class="fin"><img src="explosion-luz.jpg" alt=""><span>${T(movil?'insFinM':'insFin')}</span></div>`;
const titulo=k=>`<h2 id="insT" tabindex="-1">${T(k,{n:NAV()})}</h2>`;
const copiar=()=>`<div class="dir">${WEB}</div><div class="ok" role="status"></div>`;
function contenido(){
  if(cual==='app')return titulo('insAppT')+`<p>${T('insAppP')}</p>`
    +(android?`<div class="fila"><a class="insB gr" href="${INTENT}">${T('insAbrirChrome')}</a></div><p>${T('insSiNo')}</p>`:'')
    +`<ol>${PASOS.app()}</ol><p>${T('insCopiaP',{n:NAV()})}</p>${copiar()}<div class="fila">${boton('copia','insCopiar')}${boton('cierra','insSeguir')}</div>`;
  if(cual==='pc')return titulo('insPcT')+`<p>${T('insPcP')}</p>${copiar()}<div class="fila">${boton('copia','insCopiar')}</div>
    <div class="fila"><button class="insB" type="button" data-p="android" aria-pressed="${pestana==='android'}">Android</button><button class="insB" type="button" data-p="ipad" aria-pressed="${pestana==='ipad'}">iPad</button></div>
    <ol>${PASOS[pestana]()}</ol><div class="fila">${boton('cierra','volver')}</div>`;
  const T0=titulo(movil?'insBotonM':'insBoton');
  if(cual==='oferta')return T0+`<p>${T('insOfertaP')}</p><div class="fila">${boton('instala','insDibInstalar','gr')}</div>${final()}<div class="fila">${boton('cierra','insAhoraNo')}</div>`;
  return T0+(cual==='android'&&!chrome?`<p>${T('insOtroP')}</p><div class="fila"><a class="insB gr" href="${INTENT}">${T('insAbrirChrome')}</a></div>`:'')
    +`<ol>${PASOS[cual]()}</ol>${final()}<div class="fila">${boton('cierra','entendido')}</div>`}
function pinta(){V.innerHTML=`<div class="den">${contenido()}<div class="pie"><img src="logo.png" alt=""><span>@appgreenleafdgn V.1.1</span></div></div>`;V.querySelectorAll('.insB').forEach(polvo)}
function abre(c){
  if(!V){V=document.createElement('div');V.id='insV';V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.setAttribute('aria-labelledby','insT');document.body.appendChild(V);V.addEventListener('click',toca);
    addEventListener('keydown',e=>{if(e.key==='Escape')cierra()})}
  cual=c;antes=document.activeElement;pinta();V.classList.add('show');V.scrollTop=0;V.querySelector('h2').focus({preventScroll:true})}
function cierra(){if(!V||!V.classList.contains('show'))return;V.classList.remove('show');if(cual==='app')try{sessionStorage.setItem('colorear-aviso-app','1')}catch(e){}
  antes&&antes.focus&&antes.focus({preventScroll:true})}
function toca(e){e.stopPropagation();const b=e.target.closest('[data-i],[data-p]');if(!b)return;
  if(b.dataset.p){const y=V.scrollTop;pestana=b.dataset.p;pinta();V.scrollTop=y;V.querySelector(`[data-p=${pestana}]`).focus({preventScroll:true});return}
  ({copia,cierra,instala})[b.dataset.i]()}
function copia(){
  const di=ok=>{const o=V.querySelector('.ok');o.textContent=T(ok?'insCopiado':'insNoCopiado',{n:cual==='pc'?'Chrome / Safari':NAV()});o.scrollIntoView({block:'center'})};
  // forma antigua: funciona en los navegadores de dentro de otras apps que no dejan usar el portapapeles moderno
  const vieja=()=>{const t=document.createElement('textarea');t.value=URL_APP;t.readOnly=true;t.style.cssText='position:fixed;left:0;top:0;opacity:0';V.appendChild(t);t.select();t.setSelectionRange(0,99);let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(URL_APP).then(()=>di(true),()=>di(vieja()));else di(vieja())}
// Ventana de instalación del propio navegador (solo vale una vez por oferta)
function instala(){if(!oferta){abre('android');return}
  const o=oferta;oferta=null;o.prompt();o.userChoice.then(r=>{if(r.outcome==='accepted')cierra();else if(V&&V.classList.contains('show')&&cual==='oferta')cierra()}).catch(()=>abre('android'))}
const botones=[];
const ponBotones=()=>{const no=instalada();botones.forEach(b=>{b.hidden=no;const s=b.querySelector('span');if(s)s.textContent=T(movil?'insBotonM':'insBoton')})};
addEventListener('beforeinstallprompt',e=>{if(!android)return;e.preventDefault();oferta=e;if(V&&V.classList.contains('show')&&cual==='android')abre('oferta')});
addEventListener('appinstalled',()=>{oferta=null;cierra();botones.forEach(b=>b.hidden=true)});
I18N.alCambiar(()=>{ponBotones();if(V&&V.classList.contains('show'))pinta()});
window.INSTALAR={
  boton(b){b.classList.add('insB');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5V14M7.5 10l4.5 4.5L16.5 10M4.5 17v3.5h15V17"/></svg><span></span>';
    polvo(b);botones.push(b);ponBotones();
    b.addEventListener('click',e=>{e.stopPropagation();if(dentroDeApp)abre('app');else if(android&&oferta)instala();else abre(android?'android':ios?'ipad':'pc')})},
  // Al entrar: dentro de otra app sale el aviso (una vez por visita). La dirección lleva ?instalar=1 para que, al abrirla
  // en Chrome o Safari desde el menú de esa app, salgan directamente los pasos de instalar.
  alEntrar(){if(instalada())return;const q=new URLSearchParams(location.search).has('instalar'),pon=s=>{try{history.replaceState(null,'',location.pathname+s)}catch(e){}};
    if(dentroDeApp){pon('?instalar=1');let v=false;try{v=sessionStorage.getItem('colorear-aviso-app')==='1'}catch(e){}if(!v)abre('app');return}
    if(q){pon('');if(android||ios)abre(android?(oferta?'oferta':'android'):'ipad')}}
};
})();
