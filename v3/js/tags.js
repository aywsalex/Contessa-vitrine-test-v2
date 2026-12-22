/* GA4 + pixel Meta : code de l'accueil, partagé par toutes les pages (chargé après l'affichage) */
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-BJQE1EVZH7',{anonymize_ip:true});
window.META_PIXEL_ID = "1731250354658520";
if (window.META_PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window,document,'script');
  fbq('init', window.META_PIXEL_ID); fbq('track', 'PageView');
}
/* vitesse : GA4 et le pixel Meta sont téléchargés après l'affichage de la page (événement load)
   ou dès le premier geste du visiteur, au premier des deux. Les appels faits avant (PageView,
   config, clics) attendent dans dataLayer / fbq.queue et partent au chargement. */
window.loadTags = (function(){
  var done = false;
  function add(src){ var t = document.createElement('script'); t.async = true; t.src = src; document.head.appendChild(t); }
  return function(){
    if (done) return; done = true;
    add('js/empty.js?');
    if (window.META_PIXEL_ID) add('js/empty.js?');
  };
})();
(function(){
  var go = function(){ window.loadTags(); };
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  ['pointerdown','keydown','touchstart','scroll'].forEach(function(ev){ window.addEventListener(ev, go, { once: true, passive: true }); });
})();
/* chaque clic WhatsApp = événement "Contact" (GA4 + Meta) : c'est ce que les campagnes optimisent */
document.addEventListener('click', function(e){
  var c = e.target.closest ? e.target.closest('a') : null;
  if (!c) return;
  var h = c.getAttribute('href') || '';
  if (h.indexOf('wa.me') > -1 || h.indexOf('tel:') === 0) { try { window.loadTags(); } catch(_){} }
  if (h.indexOf('wa.me') > -1) {
    try { gtag('event', 'contact_whatsapp', { page: location.pathname, label: (c.textContent||'').trim().slice(0,60) }); } catch(_){}
    try { if (window.fbq) fbq('track', 'Contact'); } catch(_){}
  } else if (h.indexOf('tel:') === 0) {
    try { gtag('event', 'contact_phone', { page: location.pathname }); } catch(_){}
    try { if (window.fbq) fbq('track', 'Contact'); } catch(_){}
  } else if (h.indexOf('maps.google') > -1 || h.indexOf('google.com/maps') > -1) {
    try { gtag('event', 'click_directions', { page: location.pathname }); } catch(_){}
  } else if (h.indexOf('/quiz') === 0 || h.indexOf('/commander') === 0) {
    try { gtag('event', 'cta_click', { page: location.pathname, target: h, label: (c.textContent||'').trim().slice(0,60) }); } catch(_){}
  }
}, true);
