// MÓVIL (Julio 25-12): la app es para tablet; en un móvil se añade la clase «movil» a <html> y entonces actúa movil.css.
// En tablet y ordenador la clase NUNCA se pone, así que allí no cambia nada.
// Se mira el tamaño de la PANTALLA del aparato (lado corto), no el de la ventana: una tablet girada, con la barra del navegador
// o con la pantalla partida sigue siendo tablet. Móviles: 320-480 de lado corto; tablets: 600 o más.
(function(){
const mira=()=>document.documentElement.classList.toggle('movil',Math.min(screen.width,screen.height)<540);
window.esMovil=()=>document.documentElement.classList.contains('movil');
mira();addEventListener('resize',mira);  // móviles plegables: abiertos son tablet
})();
