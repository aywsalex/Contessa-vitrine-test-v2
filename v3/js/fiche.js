/* Fiche produit Contessa : galerie, options, quantité, ville, barre d'achat. Le panier reste celui de site.js. */
(function(){
'use strict';
var D=document,M=D.querySelector('main.fp');if(!M)return;
var L=(D.documentElement.lang||'fr').slice(0,2),rtl=D.documentElement.dir==='rtl',$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
var slug=M.dataset.slug,base=+M.dataset.prix,OF=window.ContessaOffres,PA=window.contessaPanier;
var T={fr:{add:'Ajouter au panier',ok:'Ajouté ✓',q:'Quantité',o:'Avec',c:'Ville'},en:{add:'Add to cart',ok:'Added ✓',q:'Quantity',o:'With',c:'City'},ar:{add:'أضف إلى السلة',ok:'تمت الإضافة ✓',q:'الكمية',o:'مع',c:'المدينة'}}[L];
function fmt(n){var s=String(n).replace(/\B(?=(\d{3})+$)/g,L==='en'?',':L==='ar'?'':' ');return s+(L==='ar'?' درهم':' Dhs')}
/* galerie */
var S=$$('#galMain .gal-slide'),B=$$('#galThumbs button'),k=0;
function gal(i){k=(i+S.length)%S.length;S.forEach(function(s,j){s.classList.toggle('on',j===k);s.inert=j!==k});B.forEach(function(b,j){if(j===k)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
gal(0);
function nav(par){if(window.ctEvt)window.ctEvt('photo_nav',{id:'fiche',par:par})}
B.forEach(function(b){b.addEventListener('click',function(){gal(+b.dataset.i);nav('vignette')})});
var p=$('.gal-arr.p'),n=$('.gal-arr.n');if(p){p.addEventListener('click',function(){gal(k-1);nav('bouton')});n.addEventListener('click',function(){gal(k+1);nav('bouton')})}
var g=$('#galMain'),x0=null,mv=false;
g.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;mv=false},{passive:true});
g.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){mv=true;gal(k+(d<0?1:-1)*(rtl?-1:1));setTimeout(function(){mv=false},400)}x0=null});
$$('#galMain .ph').forEach(function(b){b.addEventListener('click',function(){if(mv)return;var i=$('img',b);window.contessaZoom&&window.contessaZoom(i.getAttribute('src'),i.alt)})});
/* caractéristiques */
var sa=$('#spAll');if(sa)sa.addEventListener('click',function(){var d=$$('.sp-g'),o=d.some(function(x){return!x.open});d.forEach(function(x){x.open=o});sa.textContent=o?sa.dataset.f:sa.dataset.o});
/* achat */
var buy=$('#buyBtn'),sbar=$('#sbar'),q=1,qv=$('#qV'),city=$('#city'),eta=$('#eta'),touched=false;
function adds(){return $$('#addons input').filter(function(c){return c.checked})}
function unit(){return OF?OF.prix(slug,base):base}
function up(){
  if(!buy)return;var R=OF&&OF.calc?OF.calc([{s:slug,n:slug,p:base,q:q,g:/^(lockbox|tag)/.test(slug)?0:1}]):null,t=(R?R.total:unit()*q)+adds().reduce(function(a,c){return a+(+c.dataset.p)},0);
  qv.textContent=q;buy.textContent=T.add+' · '+fmt(t);
  var w=$('#buyWa'),x=[];if(!w._b)w._b=w.getAttribute('href');
  if(q>1)x.push(T.q+' : '+q);var o=adds().map(function(c){return c.closest('.addon').querySelector('.t').firstChild.textContent.trim()});if(o.length)x.push(T.o+' : '+o.join(', '));if(city&&touched&&city.value!=='_')x.push(T.c+' : '+city.value);
  var h=w._b+(x.length?encodeURIComponent('\n'+x.join('\n')):'');w.href=h;var s=$('#sbWa');if(s)s.href=h}
if(buy){
  $('#qM').addEventListener('click',function(){q=Math.max(1,q-1);up()});$('#qP').addEventListener('click',function(){q=Math.min(20,q+1);up()});
  $$('#addons input').forEach(function(c){c.addEventListener('change',up)});
  if(city){var sv='';try{sv=localStorage.getItem('contessa-city')||''}catch(e){}
    if(sv&&$$('option',city).some(function(o){return o.value===sv})){city.value=sv;touched=true}
    var ville=function(){var o=city.options[city.selectedIndex];$('span',eta).textContent=city.value==='_'?eta.dataset.x:(o.dataset.r?eta.dataset.r:eta.dataset.n).replace('{v}',city.value);up()};
    city.addEventListener('change',function(){touched=true;try{localStorage.setItem('contessa-city',city.value)}catch(e){}ville()});ville()}
  var go=function(b){var a=[{s:slug,q:q}].concat(adds().map(function(c){return{s:c.dataset.a,q:1}}));PA.ajouter(a);if(window.ctEvt)a.forEach(function(x){window.ctEvt('panier_ajout',{q:x.q},x.s)});var h=b.textContent;b.classList.add('done');b.textContent=T.ok;setTimeout(function(){b.classList.remove('done');if(b===buy)up();else b.textContent=h},1100)};
  buy.addEventListener('click',function(){go(buy)});var sb=$('#sbBuy');if(sb)sb.addEventListener('click',function(){go(sb)});
  up();setInterval(function(){if(buy._u!==unit()){buy._u=unit();if(!buy.classList.contains('done'))up()}},5000)}
/* barre d'achat : dès que le bouton principal sort de l'écran par le haut */
var ref=buy||$('.buy .cta');
if(sbar&&ref&&'IntersectionObserver'in window){new IntersectionObserver(function(e){var on=!e[0].isIntersecting&&e[0].boundingClientRect.top<0;sbar.classList.toggle('on',on);sbar.inert=!on;sbar.setAttribute('aria-hidden',String(!on));D.body.classList.toggle('sb-on',on)}).observe(ref)}
})();
