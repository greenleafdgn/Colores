// IDIOMAS DE LA APP (Julio 15-12-2026): todos los textos salen de esta tabla.
// - Textos de las pantallas: TEXTOS[idioma][clave]. Para añadir un idioma (p. ej. francés 'fr'): copiar el bloque 'en',
//   traducirlo y añadir 'fr' a IDIOMAS (y su bandera en BANDERAS).
// - Nombres de colecciones y láminas: en catalogo.json, un campo por idioma: nombre_en, titulo_en, etiqueta_en, portada_en
//   (si falta, se usa el español).
// - El idioma elegido se guarda en localStorage 'colorear-idioma'. Si no se ha elegido, se usa el de la tablet.
// En el HTML: data-t="clave" (texto), data-t-html="clave" (texto con <b>), data-t-aria="clave" (aria-label).
(function(){
const IDIOMAS=['es','en'];
const TEXTOS={
es:{
  titulo:'Colorear por números',
  appNombre:'colores',  // nombre de la app (logo de la presentación)
  tocaEmpezar:'Toca <b>colores</b> para empezar', empezar:'Empezar',
  cambiarIdioma:'Cambiar idioma',
  // Colorear (menú y colecciones)
  volverMenu:'Volver al menú principal', volverColecciones:'Volver a las colecciones', menu:'Menú',
  seguir:'Seguir pintando', estudio:'Mi estudio', galeria:'Mi galería', ajustes:'Ajustes', ayuda:'Ayuda',
  ayudaT:'Cómo pintar',
  ayuda1:'Elige una colección y después una lámina.',
  ayuda2:'Toca un círculo de color abajo: las zonas con su número se marcan con rayas.',
  ayuda3:'Si no quieres las rayas, toca el botón «Colores» para quitar la marca (y otra vez para volver a ponerla).',
  ayuda4:'Toca cada zona con ese número para pintarla.',
  ayuda5:'Con dos dedos amplías el dibujo; con un dedo lo mueves.',
  ayudaLupa:'Toca la lupa para ver el dibujo más grande, y otra vez para verlo entero.', lupaMas:'Lupa: acercar o ver el dibujo entero',  // solo en móvil
  ayuda6:'¿No encuentras una zona? Toca la bombilla amarilla y las zonas de ese color se iluminan.',
  ayuda7:'Al terminar verás el nombre de la lámina, y se guardará sola en Mi estudio.',
  entendido:'Entendido',
  sonido:'Sonido', marcarAlEntrar:'Marcar zonas (Colores) al entrar', tamanoNumeros:'Tamaño de los números',
  si:'Sí', no:'No', normal:'Normal', grande:'Grande', listo:'Listo', idioma:'Idioma', siguenos:'Síguenos',
  eligeDibujo:'Elige un dibujo', eligeColeccion:'Elige una colección',
  proximamente:'Próximamente', proximamenteMin:'próximamente', empezado:'Empezado', empezadoMin:'empezado',
  sinCatalogo:'No se encuentra el catálogo de láminas',
  estudioProx:'Mi estudio: próximamente', galeriaProx:'Galería: próximamente',
  lamina:'Lámina',
  // Lámina
  limpiar:'Limpiar', colores:'Colores',
  terminadaSubir:'¡Lámina terminada! ¿Subir de nivel?', quedarme:'No, quedarme aquí', subirA:'Sí, subir a',
  facil:'Fácil', medio:'Principiante', dificil:'Avanzado', eligeNivel:'Elige el nivel', volver:'Volver',
  borrarTodo:'¿Borrar todo lo pintado en esta lámina?', seguirPintando:'No, seguir pintando', siLimpiar:'Sí, limpiar',
  bombilla:'Ayuda: iluminar las zonas del color elegido', dibujoColorear:'Dibujo para colorear',
  continuar:'Continuar', sabias:'¿Sabías que…?',
  compartir:'Compartir', compartirTexto:'¡Mira la lámina que he pintado con la app colores! Descárgala aquí:', bandaPre:'Pintada con la app ', bandaPal:'colores', bandaDescarga:'Descárgala en ', imagenGuardada:'Imagen guardada en la tablet ✓', noCompartir:'No se ha podido compartir',
  terminada:'¡Terminada!', enLaApp:'En la app vuelve a las colecciones',
  guardado:'Guardado en tu estudio ✓', noGuardado:'No se ha podido guardar',
  // Mi estudio
  volverColorear:'Volver a Colorear', misGuardadas:'Mis láminas guardadas', laminaGuardada:'Lámina guardada',
  cerrar:'Cerrar', borrarDeEstudio:'¿Borrar esta lámina de Mi estudio?', borrarVariasEstudio:'¿Borrar estas {n} láminas de Mi estudio?', siBorrar:'Sí, borrar', borrar:'Borrar',
  estudioVacio:'Aquí aparecerán las láminas que termines.', otras:'Otras',
  // Mi galería
  cancelar:'Cancelar', subirFoto:'Subir una foto', preparando:'Preparando tu lámina…',
  preparandoDificil:'Preparando también el nivel difícil…',
  borrarDeGaleria:'¿Borrar esta lámina de tu galería?', borrarVariasGaleria:'¿Borrar estas {n} láminas de tu galería?',
  galeriaVacia:'Sube una foto tuya (un paisaje, tu casa, tu mascota, un recuerdo…) y la convertiremos en una lámina para pintar con números.',
  tocaParaBorrar:'Toca las láminas que quieras borrar', nadaQueBorrar:'Todavía no hay láminas para borrar', laminaBorrada:'Lámina borrada', laminasBorradas:'{n} láminas borradas',
  lista:'¡Tu lámina está lista!', fotoNoValida:'No se ha podido usar esta foto', miFoto:'Mi foto', miFotoDel:'Mi foto del {f}',
  avisoCalidad:'Para que tu lámina salga bien, usa una foto nítida y grande: mínimo 864 × 1152 píxeles (mejor 1728 × 2304).',
  fotoPequena:'Esta foto es pequeña ({w} × {h} píxeles). La lámina puede salir borrosa. Mejor una foto de al menos 864 × 1152.',
  elegirOtra:'Elegir otra foto', usarIgual:'Usar esta igualmente',
  // Instalar (instalar.js)
  insBoton:'Instalar en mi tablet', insBotonM:'Instalar en mi móvil', insDibBoton:'Instalar en|mi tablet', insDibBotonM:'Instalar en|mi móvil',
  insDibMas:'Añadir a pantalla|de inicio', insDibInstalar:'Instalar', insDibAnadir:'Añadir', insDibNavegador:'Abrir en el|navegador',
  insA1:'Toca los tres puntos, arriba a la derecha.', insA2:'Toca «Añadir a pantalla de inicio».', insA2n:'En algunas tablets pone «Instalar aplicación».', insA3:'Toca «Instalar».',
  insP1:'Toca el botón Compartir, arriba a la derecha.', insP1m:'Toca el botón Compartir.', insP1mn:'Si no lo ves, toca antes los tres puntos.',
  insP2:'Toca «Añadir a pantalla de inicio».', insP2n:'Si no lo ves, toca antes «Ver más».', insP3:'Toca «Añadir».', insP3n:'Si sale «Abrir como app web», déjalo activado.',
  insFin:'Después verás este icono en tu tablet. Tócalo para abrir la app.', insFinM:'Después verás este icono en tu móvil. Tócalo para abrir la app.',
  insAppT:'Para instalarla, ábrela en {n}', insAppP:'Ahora estás dentro de otra app y desde aquí no se puede instalar.',
  insAbrirChrome:'Abrir en Chrome', insSiNo:'Si no se abre, sigue estos pasos:',
  insD1:'Toca los tres puntos.', insD1n:'Están en una esquina de la pantalla.', insD2:'Toca «Abrir en el navegador».', insD2n:'También puede poner «Abrir en Chrome», «Abrir en Safari» o «navegador externo».', insD3:'Allí sigue los pasos para instalarla.',
  insCopiaP:'¿No lo encuentras? Copia el enlace, abre {n} y pégalo arriba, donde se escribe la dirección.',
  insCopiar:'Copiar enlace', insCopiado:'Enlace copiado ✓ Ahora abre {n} y pégalo.', insNoCopiado:'No se ha podido copiar. Abre {n} y escribe esta dirección.', insSeguir:'Seguir sin instalar',
  insPcT:'Instalar en una tablet', insPcP:'Abre esta dirección en la tablet, con Chrome (Android) o Safari (iPad), y sigue los pasos:',
  insOfertaP:'Toca «Instalar» y vuelve a tocar «Instalar» en la ventana que aparece.', insAhoraNo:'Ahora no',
  insOtroP:'Lo más fácil es instalarla desde Chrome.'
},
en:{
  titulo:'Colour by numbers',
  appNombre:'colours',
  tocaEmpezar:'Tap <b>colours</b> to start', empezar:'Start',
  cambiarIdioma:'Change language',
  volverMenu:'Back to the main menu', volverColecciones:'Back to the collections', menu:'Menu',
  seguir:'Keep painting', estudio:'My studio', galeria:'My gallery', ajustes:'Settings', ayuda:'Help',
  ayudaT:'How to paint',
  ayuda1:'Choose a collection and then a picture.',
  ayuda2:'Tap a colour circle at the bottom: the areas with its number are marked with stripes.',
  ayuda3:'If you don’t want the stripes, tap the “Colours” button to remove them (and tap it again to bring them back).',
  ayuda4:'Tap each area with that number to paint it.',
  ayuda5:'Use two fingers to zoom in; use one finger to move the picture.',
  ayudaLupa:'Tap the magnifying glass to see the picture bigger, and tap again to see all of it.', lupaMas:'Magnifying glass: zoom in or see the whole picture',  // phones only
  ayuda6:'Can’t find an area? Tap the yellow light bulb and the areas of that colour will light up.',
  ayuda7:'When you finish, you’ll see the name of the picture, and it will be saved in My studio automatically.',
  entendido:'Got it',
  sonido:'Sound', marcarAlEntrar:'Mark areas (Colours) when opening', tamanoNumeros:'Number size',
  si:'Yes', no:'No', normal:'Normal', grande:'Large', listo:'Done', idioma:'Language', siguenos:'Follow us',
  eligeDibujo:'Choose a picture', eligeColeccion:'Choose a collection',
  proximamente:'Coming soon', proximamenteMin:'coming soon', empezado:'Started', empezadoMin:'started',
  sinCatalogo:'The picture catalogue can’t be found',
  estudioProx:'My studio: coming soon', galeriaProx:'Gallery: coming soon',
  lamina:'Picture',
  limpiar:'Clear', colores:'Colours',
  terminadaSubir:'Picture finished! Go up a level?', quedarme:'No, stay here', subirA:'Yes, go up to',
  facil:'Easy', medio:'Beginner', dificil:'Advanced', eligeNivel:'Choose a level', volver:'Back',
  borrarTodo:'Erase everything painted on this picture?', seguirPintando:'No, keep painting', siLimpiar:'Yes, clear',
  bombilla:'Help: light up the areas of the chosen colour', dibujoColorear:'Picture to colour',
  continuar:'Continue', sabias:'Did you know…?',
  compartir:'Share', compartirTexto:'Look at the picture I’ve coloured with the colours app! Get it here:', bandaPre:'Coloured with the app ', bandaPal:'colours', bandaDescarga:'Get it at ', imagenGuardada:'Picture saved on the tablet ✓', noCompartir:'Couldn’t share',
  terminada:'Finished!', enLaApp:'In the app this goes back to the collections',
  guardado:'Saved to your studio ✓', noGuardado:'Couldn’t save',
  volverColorear:'Back to Colour', misGuardadas:'My saved pictures', laminaGuardada:'Saved picture',
  cerrar:'Close', borrarDeEstudio:'Delete this picture from My studio?', borrarVariasEstudio:'Delete these {n} pictures from My studio?', siBorrar:'Yes, delete', borrar:'Delete',
  estudioVacio:'The pictures you finish will appear here.', otras:'Others',
  cancelar:'Cancel', subirFoto:'Upload a photo', preparando:'Preparing your picture…',
  preparandoDificil:'Also preparing the hard level…',
  borrarDeGaleria:'Delete this picture from your gallery?', borrarVariasGaleria:'Delete these {n} pictures from your gallery?',
  galeriaVacia:'Upload one of your photos (a landscape, your home, your pet, a memory…) and we’ll turn it into a colour-by-numbers picture.',
  tocaParaBorrar:'Tap the pictures you want to delete', nadaQueBorrar:'There are no pictures to delete yet', laminaBorrada:'Picture deleted', laminasBorradas:'{n} pictures deleted',
  lista:'Your picture is ready!', fotoNoValida:'This photo couldn’t be used', miFoto:'My photo', miFotoDel:'My photo from {f}',
  avisoCalidad:'For your picture to turn out well, use a sharp, large photo: at least 864 × 1152 pixels (1728 × 2304 is best).',
  fotoPequena:'This photo is small ({w} × {h} pixels). The picture may come out blurry. A photo of at least 864 × 1152 is better.',
  elegirOtra:'Choose another photo', usarIgual:'Use this one anyway',
  insBoton:'Install on my tablet', insBotonM:'Install on my phone', insDibBoton:'Install on|my tablet', insDibBotonM:'Install on|my phone',
  insDibMas:'Add to|Home Screen', insDibInstalar:'Install', insDibAnadir:'Add', insDibNavegador:'Open in|browser',
  insA1:'Tap the three dots at the top right.', insA2:'Tap “Add to Home screen”.', insA2n:'On some tablets it says “Install app”.', insA3:'Tap “Install”.',
  insP1:'Tap the Share button at the top right.', insP1m:'Tap the Share button.', insP1mn:'If you can’t see it, tap the three dots first.',
  insP2:'Tap “Add to Home Screen”.', insP2n:'If you can’t see it, tap “View More” first.', insP3:'Tap “Add”.', insP3n:'If you see “Open as Web App”, leave it on.',
  insFin:'You’ll then see this icon on your tablet. Tap it to open the app.', insFinM:'You’ll then see this icon on your phone. Tap it to open the app.',
  insAppT:'To install it, open it in {n}', insAppP:'You’re inside another app, and it can’t be installed from here.',
  insAbrirChrome:'Open in Chrome', insSiNo:'If it doesn’t open, follow these steps:',
  insD1:'Tap the three dots.', insD1n:'They’re in a corner of the screen.', insD2:'Tap “Open in browser”.', insD2n:'It may also say “Open in Chrome”, “Open in Safari” or “external browser”.', insD3:'Then follow the steps to install it.',
  insCopiaP:'Can’t find it? Copy the link, open {n} and paste it at the top, where the address goes.',
  insCopiar:'Copy link', insCopiado:'Link copied ✓ Now open {n} and paste it.', insNoCopiado:'It couldn’t be copied. Open {n} and type this address.', insSeguir:'Continue without installing',
  insPcT:'Install on a tablet', insPcP:'Open this address on the tablet, using Chrome (Android) or Safari (iPad), and follow the steps:',
  insOfertaP:'Tap “Install”, then tap “Install” again in the window that appears.', insAhoraNo:'Not now',
  insOtroP:'The easiest way is to install it from Chrome.'
}};
const LOCALE={es:'es-ES',en:'en-GB'};
const NOMBRE={es:'Español',en:'English'};
// Banderas dibujadas (los emojis de banderas no salen en Windows)
const BANDERAS={
  es:'<svg viewBox="0 0 750 500" aria-hidden="true"><rect width="750" height="500" fill="#c60b1e"/><rect y="125" width="750" height="250" fill="#ffc400"/></svg>',
  en:'<svg viewBox="0 0 60 30" aria-hidden="true"><clipPath id="ukc"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path d="M0,0v30h60v-30z" fill="#012169"/><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" clip-path="url(#ukc)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>'
};
function inicial(){
  try{const g=localStorage.getItem('colorear-idioma');if(IDIOMAS.includes(g))return g}catch(e){}
  const n=((navigator.languages&&navigator.languages[0])||navigator.language||'es').slice(0,2).toLowerCase();
  return IDIOMAS.includes(n)?n:'es';
}
let idioma=inicial();
const t=(k,v)=>{let s=(TEXTOS[idioma]&&TEXTOS[idioma][k])??TEXTOS.es[k]??k;if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
// Campo traducido de una colección o lámina del catálogo: nombre_en, titulo_en...
const tr=(o,campo)=>{if(!o)return '';return (idioma!=='es'&&o[campo+'_'+idioma])||o[campo]||''};
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
// Título de una lámina: del catálogo traducido; las fotos de Mi galería («Mi foto del 15 de diciembre») se traducen aquí
function titulo(o,catalogo){
  if(!o)return '';
  const c=catalogo&&o.id&&catalogo.find(l=>l.id===o.id);if(c)return tr(c,'titulo');
  const m=/^Mi foto del (\d+) de (\p{L}+)$/u.exec(o.titulo||'');
  if(m&&idioma!=='es'){const i=MESES.indexOf(m[2].toLowerCase());
    if(i>=0)return t('miFotoDel',{f:new Date(2000,i,+m[1]).toLocaleDateString(LOCALE[idioma],{day:'numeric',month:'long'})})}
  return tr(o,'titulo');
}
const fecha=(f,op)=>{try{return new Date(f).toLocaleDateString(LOCALE[idioma],op||{day:'numeric',month:'long',year:'numeric'})}catch(e){return ''}};
function aplica(raiz){
  raiz=raiz||document;
  raiz.querySelectorAll('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t)});
  raiz.querySelectorAll('[data-t-html]').forEach(e=>{e.innerHTML=t(e.dataset.tHtml)});
  raiz.querySelectorAll('[data-t-ph]').forEach(e=>{e.placeholder=t(e.dataset.tPh)});  // placeholder de los campos
  raiz.querySelectorAll('[data-t-aria]').forEach(e=>{e.setAttribute('aria-label',t(e.dataset.tAria))});
  document.documentElement.lang=idioma;
  if(document.querySelector('title[data-t]'))document.title=t(document.querySelector('title[data-t]').dataset.t);
}
// Nota cultural de cada lámina (cultura.json: 'coleccion/lamina' -> [texto es, texto en]); las de Mi galería no tienen
let CULT=null;
function cultura(o,catalogo){
  if(!o||!o.id)return Promise.resolve(null);
  const c=(catalogo&&catalogo.find(l=>l.id===o.id))||o,col=c.coleccion;if(!col)return Promise.resolve(null);
  const k=col+'/'+o.id.replace(/-[^-]+$/,'');
  return (CULT||(CULT=fetch('cultura.json').then(r=>r.json()).catch(()=>({})))).then(T=>{const v=T[k];return v?(v[idioma==='en'?1:0]||v[0]):null});
}
const avisos=[];
function cambia(l){if(!IDIOMAS.includes(l))return;idioma=l;try{localStorage.setItem('colorear-idioma',l)}catch(e){}
  aplica();avisos.forEach(f=>{try{f(l)}catch(e){console.error(e)}})}
window.I18N={IDIOMAS,TEXTOS,NOMBRE,BANDERAS,get idioma(){return idioma},t,tr,titulo,cultura,fecha,aplica,cambia,
  alCambiar:f=>avisos.push(f),locale:()=>LOCALE[idioma]};
document.documentElement.lang=idioma;
})();
