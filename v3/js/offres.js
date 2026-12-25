/* Offres Contessa : une seule règle de calcul pour le panier, la page de commande et les quiz.
   Aucune offre ne se cumule avec une autre : le client voit celles auxquelles il a droit et en garde une seule. */
(function(){
'use strict';
var C={"min": 4, "pct": 10, "parr": 200, "packs": {"pack-airbnb": 0, "pack-appartement": 0, "pack-premium": 0}, "camp": [{"s": "k10", "r": 3150, "d": 1798156800000, "f": 4102444800000}]};
var L=(document.documentElement.lang||'fr').slice(0,2);
var T={fr:{q:'−{p} % dès {m} serrures',promo:'Prix promo {n}',parr:'Parrainage nouveau client, à valider',pack:'Pack au prix spécial, non cumulable avec une autre offre',det:'−{p} % dès {m} serrures, hors pack',autre:'Autre offre possible',choisir:'Choisir',aucune:'Sans offre',near:'Encore une serrure et vous avez −{p} % sur toutes.',une:'Une seule offre par commande.',par:'Je suis nouveau client et recommandé par un client Contessa',nomP:'Nom du client Contessa qui me recommande :',deja:'Parrainage déjà demandé depuis cet appareil. Notre équipe vous répond sur WhatsApp.'},
en:{q:'{p}% off from {m} locks',promo:'{n} promo price',parr:'New customer referral, to be confirmed',pack:'Pack at a special price, not combinable with another offer',det:'{p}% off from {m} locks, pack excluded',autre:'Other offer available',choisir:'Choose',aucune:'No offer',near:'One more lock and you get {p}% off all of them.',une:'One offer per order.',par:'I am a new customer, recommended by a Contessa customer',nomP:'Name of the Contessa customer who recommended me:',deja:'Referral already requested from this device. Our team will reply on WhatsApp.'},
ar:{q:'تخفيض {p}% ابتداءً من {m} أقفال',promo:'ثمن خاص {n}',parr:'إحالة زبون جديد، في انتظار التأكيد',pack:'باقة بثمن خاص، لا تُجمع مع عرض آخر',det:'تخفيض {p}% ابتداءً من {m} أقفال، دون الباقة',autre:'عرض آخر ممكن',choisir:'اختر',aucune:'بدون عرض',near:'أضف قفلًا واحدًا لتحصل على تخفيض {p}% على كل الأقفال.',une:'عرض واحد لكل طلب.',par:'أنا زبون جديد وأوصى بي أحد زبائن Contessa',nomP:'اسم زبون Contessa الذي أوصى بي:',deja:'تم طلب الإحالة من هذا الجهاز. فريقنا يجيبك على واتساب.'}};
function tx(k,o,l){var s=(T[l||L]||T.fr)[k];Object.keys(o||{}).forEach(function(x){s=s.replace('{'+x+'}',o[x])});return s}
function now(){return window.__contessaNow||Date.now()}
/* promotion en cours sur un modèle, ou rien : la fin est vérifiée ici, sans attendre une nouvelle publication */
function promo(s){var c=(C.camp||[]).filter(function(c){return c.s===s&&now()>=c.d&&now()<c.f})[0];return c||null}
function prix(s,p){var c=promo(s);return c?c.r:p}
/* lignes : {s:modèle, n:nom, p:prix normal, q:quantité, g:1 serrure, k:1 pack} ; choix : identifiant d'offre ou vide */
function calc(l,choix,parr){
  var lk=l.filter(function(x){return x.g&&!x.k}),nb=lk.reduce(function(a,x){return a+x.q},0),sum=function(a){return a.reduce(function(s,x){return s+x.p*x.q},0)};
  var brut=sum(l),pack=l.some(function(x){return x.k}),of=[];
  if(pack){
    /* les packs ne comptent jamais pour la remise. Elle porte sur les serrures achetées en plus, à partir de {min}, et remplace l'avantage du pack s'il y en a un */
    var av=0,su=true;l.forEach(function(x){if(x.k){var c=(C.packs||{})[x.s];if(c===undefined)su=false;else av+=c*x.q}});
    var ec=Math.round(sum(lk)*C.pct/100)-av;if(su&&nb>=C.min&&ec>0)of.push({id:'quantite',t:'det',o:{p:C.pct,m:C.min},eco:ec})
  }else{
    if(nb>=C.min)of.push({id:'quantite',t:'q',o:{p:C.pct,m:C.min},eco:Math.round(sum(lk)*C.pct/100)});
    var pr=lk.filter(function(x){return promo(x.s)});
    if(pr.length)of.push({id:'promo',t:'promo',o:{n:pr.map(function(x){return x.n}).join(', ')},eco:pr.reduce(function(a,x){return a+(x.p-promo(x.s).r)*x.q},0)});
    if(parr&&nb>=1&&C.parr)of.push({id:'parrainage',t:'parr',o:{},eco:C.parr});
  }
  of.sort(function(a,b){return b.eco-a.eco});
  var ch=choix==='aucune'?null:of.filter(function(x){return x.id===choix})[0]||of[0]||null;
  return{brut:brut,offres:of,choisie:ch,eco:ch?ch.eco:0,total:brut-(ch?ch.eco:0),serrures:nb,pack:pack,presque:!pack&&nb===C.min-1}}
/* parrainage : une seule demande par nouveau client. L'appareil retient la demande ; la validation finale se fait par notre équipe, sur le numéro de téléphone */
var KP='contessa_parrainage_v1';
function deja(v){try{if(v===undefined)return !!localStorage.getItem(KP);if(v)localStorage.setItem(KP,String(Date.now()));else localStorage.removeItem(KP)}catch(e){return false}}
window.ContessaOffres={deja:deja,calc:calc,promo:promo,prix:prix,tx:tx,nom:function(o,l){return tx(o.t,o.o,l)},cfg:C};
/* fin de campagne : les prix barrés de la page redeviennent les prix normaux */
function fin(){[].forEach.call(document.querySelectorAll('[data-pf]'),function(e){if(now()>=+e.dataset.pf||now()<+e.dataset.pd){if(e.dataset.pr)e.outerHTML=e.dataset.pr;else e.remove()}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fin);else fin();
setInterval(fin,30000);
})();
