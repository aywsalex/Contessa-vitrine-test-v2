/* Contessa V3 : comportements de contessa_smart_final_12.html, partagés par toutes les pages.
   Ajouts : photos réelles, liens vers les vraies pages, galerie produit. Aucun appel réseau ici. */
(function(){
'use strict';
var D=document,B=D.body,L=(D.documentElement.lang||'fr').slice(0,2),home=B.classList.contains('home'),WA='212660112915';
var P=[{"s":"x1","n":"X1","t":"Empreinte digitale, code PIN, clé mécanique de secours.","p":1100,"g":1,"i":1,"k":"empreinte code fingerprint empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز","o":1,"d":"empreinte"},{"s":"x5-mini","n":"X5 Mini","t":"Empreinte digitale, code PIN, badge NFC, application mobile.","p":1450,"g":1,"i":0,"k":"empreinte code fingerprint empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة","o":1,"d":"empreinte"},{"s":"x5","n":"X5","t":"Empreinte digitale, code PIN, badge NFC, application mobile.","p":1600,"g":1,"i":0,"k":"empreinte code fingerprint empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة","d":"empreinte"},{"s":"x5-cam","n":"X5 Cam","t":"Caméra intégrée, empreinte digitale, code PIN, application mobile.","p":1800,"g":1,"i":1,"k":"empreinte code fingerprint camera empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة camera الكاميرا كاميرا","d":"empreinte camera"},{"s":"x5-plus","n":"X5 Plus","t":"La X5 en format large : empreinte, code PIN, badge NFC, application.","p":1900,"g":1,"i":0,"k":"empreinte code fingerprint empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة","d":"empreinte"},{"s":"a30","n":"A30","t":"Reconnaissance faciale, empreinte digitale, badge NFC, grand écran.","p":3400,"g":1,"i":0,"k":"visage face empreinte visage face الوجه وجه empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة","o":1,"d":"visage"},{"s":"i30","n":"I30","t":"Reconnaissance faciale, empreinte, paume, détection à l’approche.","p":3500,"g":1,"i":1,"k":"visage face empreinte visage face الوجه وجه empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة","d":"visage"},{"s":"urus","n":"Urus","t":"Reconnaissance faciale, empreinte digitale, guidage vocal, application.","p":3500,"g":1,"i":0,"k":"visage face empreinte visage face الوجه وجه empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة","d":"visage"},{"s":"i40","n":"I40","t":"Reconnaissance faciale, empreinte, paume, détection à l’approche.","p":4000,"g":1,"i":0,"k":"visage face empreinte visage face الوجه وجه empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة","d":"visage"},{"s":"i50","n":"I50","t":"Façade en titane, caméra UHD 4K, interphone, façade étanche.","p":5000,"g":1,"i":0,"k":"visage face empreinte camera visage face الوجه وجه empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة camera الكاميرا كاميرا","d":"visage camera"},{"s":"m1-pro","n":"M1 Pro","t":"Surveillance de la porte, empreinte digitale, badge NFC, app Tuya Smart.","p":2400,"g":1,"i":1,"k":"camera audio empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة camera الكاميرا كاميرا","d":"camera"},{"s":"k10","n":"K10","t":"Reconnaissance faciale, empreinte digitale, code PIN, détection à l’approche.","p":3400,"g":1,"i":0,"k":"visage face empreinte visage face الوجه وجه empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة","d":"visage"},{"s":"d5-slim","n":"D5 Slim","t":"Aluminium fin pour portes métalliques : empreinte digitale, code PIN.","p":2600,"g":1,"i":0,"k":"metal metallique aluminium empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة metal door باب معدني حديد","d":"metal"},{"s":"d5-prime","n":"D5 Prime","t":"Aluminium pour portes métalliques : empreinte digitale, code PIN.","p":2700,"g":1,"i":0,"k":"metal metallique aluminium empreinte fingerprint البصمة بصمة code pin digicode الرمز رمز badge nfc tag بطاقة metal door باب معدني حديد","d":"metal"},{"s":"lockbox-manuel","n":"Lockbox Manuel","t":"Boîte à clés à code rotatif mécanique, fixation murale.","p":200,"g":0,"i":0,"k":"boite a cles key box lockbox airbnb ","d":"lockbox"},{"s":"lockbox-pro","n":"Lockbox Pro","t":"Boîte à clés connectée : écran, code, empreinte digitale, app Tuya.","p":1500,"g":0,"i":1,"k":"boite a cles key box lockbox airbnb ","d":"lockbox"},{"s":"tag-nfc","n":"Tag NFC","t":"Tag supplémentaire pour la famille, le personnel ou les invités.","p":25,"g":0,"i":0,"k":"badge tag nfc  tag badge nfc carte بطاقة","d":"lockbox"},{"s":"pack-airbnb","n":"Pack Airbnb","t":"M1 Pro, Lockbox Manuel, 8 tags, pose","p":2700,"g":0,"pk":1,"im":"m1-pro","u":"/airbnb","k":"pack airbnb location"},{"s":"pack-appartement","n":"Pack Appartement","t":"3 X5 Cam et la pose","p":5400,"g":0,"pk":1,"im":"x5-cam","u":"/offres/#appartement","k":"pack appartement 3 serrures apartment شقة باقة"},{"s":"pack-premium","n":"Pack Premium","t":"I50, lockbox connectée, tags NFC, pose","p":6800,"g":0,"pk":1,"im":"i50","u":"/offres/","k":"pack premium"}],CM={"visage": ["k10", "a30", "i30", "urus", "i40", "i50"], "empreinte": ["x1", "x5-mini", "x5", "x5-cam", "x5-plus"], "camera": ["x5-cam", "m1-pro", "i50"], "metal": ["d5-slim", "d5-prime"], "lockbox": ["lockbox-manuel", "lockbox-pro", "tag-nfc"]};
var T={
 fr:{empty:'Votre panier est vide',emptyP:'Choisissez une serrure, nous nous occupons de la pose.',see:'Voir les serrures',rm:'Retirer',inc:'Pose offerte',msg:'Bonjour Contessa ! Je souhaite réserver :',city:'Ma ville :',tot:'Total',oos:'Rupture de stock',done:'Ajouté ✓',ph:'Rechercher une serrure…',none:'Aucun résultat. Essayez « empreinte » ou « caméra ».',play:'▶ Lecture',pause:'❚❚ Pause',one:'modèle',many:'modèles',close:'Fermer',zoom:'Agrandir la photo',photo:'Photo',shop:'family.html'},
 en:{empty:'Your cart is empty',emptyP:'Pick a lock and we take care of the installation.',see:'Browse locks',rm:'Remove',inc:'Installation included',msg:'Hello Contessa! I would like to reserve:',city:'My city:',tot:'Total',oos:'Out of stock',done:'Added ✓',ph:'Search for a lock…',none:'No results. Try “fingerprint” or “camera”.',play:'▶ Play',pause:'❚❚ Pause',one:'model',many:'models',close:'Close',zoom:'Enlarge photo',photo:'Photo',shop:'en-smart-locks.html'},
 ar:{empty:'سلتك فارغة',emptyP:'اختر قفلاً، ونحن نتكفل بالتركيب.',see:'كل الأقفال',rm:'حذف',inc:'التركيب مجاني',msg:'السلام عليكم Contessa، أريد حجز:',city:'مدينتي:',tot:'المجموع',oos:'غير متوفر حاليًا',done:'تمت الإضافة ✓',ph:'ابحث عن قفل…',none:'لا توجد نتائج.',play:'▶ تشغيل',pause:'❚❚ إيقاف',one:'موديل',many:'موديلات',close:'إغلاق',zoom:'تكبير الصورة',photo:'صورة',shop:'ar-smart-locks.html'}}[L];
var $=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fmt(n){var s=String(n).replace(/\B(?=(\d{3})+$)/g,L==='en'?',':L==='ar'?'':' ');return s+(L==='ar'?' درهم':' Dhs')}
function wa(t){return'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
function by(s){return P.filter(function(p){return p.s===s})[0]}
function url(p){if(p.u)return p.u;return((L!=='fr'&&p.i)?L+'-smart-lock-':'serrure-')+p.s+'.html'}
function pic(p){return p.im||p.g?'<img src="img/produits/'+(p.im||p.s)+'-240.webp" alt="" width="54" height="72" loading="lazy">':'<svg viewBox="0 0 200 200" aria-hidden="true"><use href="#'+(p.s==='tag-nfc'?'lock-tag':'lock-box')+'"/></svg>'}
function on(e,k,f){if(e)e.addEventListener(k,f)}

/* fenêtres : focus gardé à l'intérieur, rendu à la fermeture */
var last=null;
function trap(el,close){last=D.activeElement;setTimeout(function(){var f=$('button,a[href],input',el);f&&f.focus()},60);el._k=function(e){if(e.key==='Escape')return close();if(e.key!=='Tab')return;var x=$$('a[href],button:not([disabled]),input,select,textarea,summary',el).filter(function(n){return n.offsetParent});if(!x.length)return;var a=D.activeElement;if(e.shiftKey&&a===x[0]){e.preventDefault();x[x.length-1].focus()}else if(!e.shiftKey&&a===x[x.length-1]){e.preventDefault();x[0].focus()}};D.addEventListener('keydown',el._k)}
function untrap(el){if(el._k)D.removeEventListener('keydown',el._k);el._k=null;if(last&&last.focus)last.focus()}

/* langue */
var ls=$('#langsel'),lc=$('#lcur');
if(ls){on(lc,'click',function(e){e.stopPropagation();lc.setAttribute('aria-expanded',String(ls.classList.toggle('open')))});on(D,'click',function(e){if(!ls.contains(e.target)){ls.classList.remove('open');lc.setAttribute('aria-expanded','false')}});on(D,'keydown',function(e){if(e.key==='Escape'){ls.classList.remove('open');lc.setAttribute('aria-expanded','false')}})}

/* bandeau d'annonces */
var msgs=$$('.topbar .msgs span'),mi=0,mt;
function tbGo(d){msgs[mi].classList.remove('on');mi=(mi+d+msgs.length)%msgs.length;msgs[mi].classList.add('on')}
function tbAuto(){clearInterval(mt);if(!calm)mt=setInterval(function(){tbGo(1)},3800)}
$$('.tb-a').forEach(function(b){on(b,'click',function(){tbGo(+b.dataset.d);tbAuto()})});if(msgs.length>1)tbAuto();

/* panier : même liste enregistrée que le site actuel (contessa_wishlist_v1) */
var KEY='contessa_wishlist_v1',KO='contessa_offre_v1',OF=window.ContessaOffres;
function choix(v){try{if(v===undefined)return JSON.parse(localStorage.getItem(KO)||'{}');localStorage.setItem(KO,JSON.stringify(v))}catch(e){return{}}}
function li(a){return a.map(function(i){var p=by(i.slug);return{s:p.s,n:p.n,p:p.p,q:i.qty||1,g:p.g,k:p.pk}})}
function get(){try{return JSON.parse(localStorage.getItem(KEY)||'[]').filter(function(i){var p=by(i.slug);return p&&!p.o})}catch(e){return[]}}
function set(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}render()}
function lines(a){return a.map(function(i){var p=by(i.slug);return'• '+(i.qty||1)+'× '+p.n+' ('+fmt(p.p)+')'}).join('\n')}
var drawer=$('#drawer'),ov=$('#overlay'),body=$('#drBody'),foot=$('#drFoot');
function render(){
  var a=get(),n=a.reduce(function(s,i){return s+(i.qty||1)},0),cc=$('#cartCount');if(cc){cc.textContent=n||'';cc.dataset.n=n}if(!body)return;
  if(!a.length){body.innerHTML='<div class="empty"><b style="font-family:var(--head);font-size:19px">'+T.empty+'</b><p>'+T.emptyP+'</p><a class="btn btn-gold" href="'+T.shop+'" id="emptyGo">'+T.see+'</a></div>';foot.hidden=true;on($('#emptyGo'),'click',closeCart);return}
  body.innerHTML=a.map(function(i){var p=by(i.slug),q=i.qty||1;return'<div class="dr-item"><div class="th">'+pic(p)+'</div><div><b>'+p.n+'</b><small>'+(p.g||p.pk?T.inc:'')+'</small><div class="qty"><button type="button" data-q="-1" data-s="'+p.s+'" aria-label="−1 '+p.n+'">−</button><span>'+q+'</span><button type="button" data-q="1" data-s="'+p.s+'" aria-label="+1 '+p.n+'">+</button></div></div><div style="text-align:end"><b>'+fmt(p.p*q)+'</b><br><button type="button" class="rm" data-q="0" data-s="'+p.s+'">'+T.rm+'</button></div></div>'}).join('');
  var ch=choix(),R=OF.calc(li(a),ch.o,ch.p);
  $('#drTotal').textContent=fmt(R.total);foot.hidden=false;var oc=foot.querySelector('.dr-order');if(oc){oc.hidden=R.pack||!R.serrures;oc.href='commander.html'+(L==='fr'?'':'?l='+L)}
  var ok=$('#codeOk'),h='';
  if(R.pack)h=R.choisie?'<div class="of on"><span>'+OF.nom(R.choisie)+'</span><b>−'+fmt(R.eco)+'</b></div><p class="of-n">'+OF.tx('une')+'</p>':'<p class="of-n">'+OF.tx('pack')+'</p>';
  else{
    if(R.choisie)h+='<div class="of on"><span>'+OF.nom(R.choisie)+'</span><b>−'+fmt(R.eco)+'</b></div>';
    else if(R.presque)h+='<p class="of-n">'+OF.tx('near',{p:OF.cfg.pct})+'</p>';
    R.offres.filter(function(o){return o!==R.choisie}).forEach(function(o){h+='<div class="of"><span>'+OF.nom(o)+' : −'+fmt(o.eco)+'</span><button type="button" data-of="'+o.id+'">'+OF.tx('choisir')+'</button></div>'});
    if(R.offres.length>1)h+='<p class="of-n">'+OF.tx('une')+'</p>';
    if(OF.cfg.parr&&R.serrures)h+=OF.deja()&&!ch.p?'<p class="of-n">'+OF.tx('deja')+'</p>':'<label class="of-p"><input type="checkbox" id="ofP"'+(ch.p?' checked':'')+'> '+OF.tx('par')+' (−'+fmt(OF.cfg.parr)+')</label>';
  }
  ok.hidden=!h;ok.innerHTML=h;
  $('#drCheckout').href=wa(T.msg+'\n'+lines(a)+(R.choisie?'\n'+OF.nom(R.choisie)+' : −'+fmt(R.eco)+(R.choisie.id==='parrainage'?'\n'+OF.tx('nomP')+' ':''):'')+'\n'+T.tot+': '+fmt(R.total)+'\n'+T.city+' '+ville())}
function ville(){try{var v=localStorage.getItem('contessa-city')||'';return v==='_'?'':v}catch(e){return''}}
on($('#codeOk'),'click',function(e){var b=e.target.closest('[data-of]');if(!b)return;var c=choix();c.o=b.dataset.of;choix(c);render()});
on($('#drCheckout'),'click',function(){var c=choix(),r=OF.calc(li(get()),c.o,c.p);if(r.choisie&&r.choisie.id==='parrainage'){OF.deja(1);c.p=false;c.o='';choix(c);setTimeout(render,400)}});
on($('#codeOk'),'change',function(e){if(e.target.id!=='ofP')return;var c=choix();c.p=e.target.checked;c.o='';choix(c);render();var n=$('#ofP');n&&n.focus()});
on(body,'click',function(e){var b=e.target.closest('[data-q]');if(!b)return;var a=get(),i=a.findIndex(function(x){return x.slug===b.dataset.s}),q=+b.dataset.q;if(i<0)return;if(window.ctEvt)window.ctEvt(q>0?'panier_ajout':'panier_retrait',{q:1},b.dataset.s);if(!q)a.splice(i,1);else{a[i].qty=(a[i].qty||1)+q;if(a[i].qty<1)a.splice(i,1)}set(a)});
function openCart(){if(drawer.classList.contains('on'))return;if(window.ctEvt)window.ctEvt('panier_ouvert',{q:get().length});drawer.classList.add('on');ov.classList.add('on');drawer.setAttribute('aria-hidden','false');trap(drawer,closeCart)}
function closeCart(){if(!drawer.classList.contains('on'))return;drawer.classList.remove('on');ov.classList.remove('on');drawer.setAttribute('aria-hidden','true');untrap(drawer)}
window.contessaPanier={ouvrir:openCart,liste:function(){return lines(get())},ajouter:function(l){var a=get();l.forEach(function(x){var p=by(x.s);if(!p||p.o)return;var i=a.findIndex(function(y){return y.slug===x.s});if(i<0)a.push({slug:x.s,name:p.n,qty:x.q,addedAt:Date.now()});else a[i].qty=(a[i].qty||1)+x.q});set(a);var cb=$('#cartBtn');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump');setTimeout(openCart,350)}};
$$('.add,[data-devis]').forEach(function(b){on(b,'click',function(){
  var s=b.dataset.devis||b.closest('.pc').dataset.slug,p=by(s),a=get();if(!p||p.o)return;var i=a.findIndex(function(x){return x.slug===s});
  if(i<0)a.push({slug:s,name:p.n,qty:1,addedAt:Date.now()});else a[i].qty=(a[i].qty||1)+1;set(a);if(window.ctEvt)window.ctEvt('panier_ajout',{q:1},s);
  var cb=$('#cartBtn');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump');if(!b._l)b._l=b.innerHTML;b.classList.add('done');b.innerHTML=T.done;setTimeout(function(){b.classList.remove('done');b.innerHTML=b._l},1100);setTimeout(openCart,350)})});
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},3200)}
on($('#cartBtn'),'click',openCart);on($('#closeCart'),'click',closeCart);on(ov,'click',function(){closeCart();closeNav()});

/* menu mobile */
var mn=$('#mnav'),bg=$('#burger');
function openNav(){mn.classList.add('on');ov.classList.add('on');bg.setAttribute('aria-expanded','true');trap(mn,closeNav)}
function closeNav(){if(!mn||!mn.classList.contains('on'))return;mn.classList.remove('on');bg.setAttribute('aria-expanded','false');if(!drawer.classList.contains('on'))ov.classList.remove('on');untrap(mn)}
on(bg,'click',openNav);on($('#closeNav'),'click',closeNav);$$('#mnav a').forEach(function(a){on(a,'click',closeNav)});

/* recherche */
var sb=$('#srchBtn'),sw=$('#srch'),si=$('#srchIn'),sr=$('#srchRes');
function norm(x){return(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function find(q){var w=norm(q).split(/\s+/).filter(Boolean),r=P.filter(function(p){var t=norm(p.n+' '+p.t+' '+p.k);return w.every(function(x){return t.indexOf(x)>-1})}).sort(function(a,b){return (a.o?1:0)-(b.o?1:0)||w.some(function(x){return norm(b.n).indexOf(x)>-1})-w.some(function(x){return norm(a.n).indexOf(x)>-1})}).slice(0,w.length?8:5);sr.innerHTML=r.length?r.map(function(p){return'<a class="sr" href="'+url(p)+'">'+pic(p)+'<b>'+p.n+'</b><span>'+(L==='fr'?p.t:'')+'</span><em'+(p.o?' class="oos"':'')+'>'+(p.o?T.oos:OF.promo(p.s)?'<s>'+fmt(p.p)+'</s> <i class="pp">'+fmt(OF.prix(p.s,p.p))+'</i>':fmt(p.p))+'</em></a>'}).join(''):'<p class="srch-none">'+T.none+'</p>'}
function sOpen(o){sw.hidden=!o;sb.setAttribute('aria-expanded',String(o));if(o){si.placeholder=T.ph;si.value='';find('');setTimeout(function(){si.focus()},30)}}
if(sb){on(sb,'click',function(){sOpen(sw.hidden)});on($('#srchX'),'click',function(){sOpen(false);sb.focus()});on(si,'input',function(){find(si.value);clearTimeout(si._t);si._t=setTimeout(function(){var q=si.value.trim();if(q.length>1&&window.ctEvt)window.ctEvt('recherche',{q:q.slice(0,80),n:sr.querySelectorAll('.sr').length})},1200)});on(si,'keydown',function(e){if(e.key==='Enter'){var a=$('.sr',sr);if(a)a.click()}});on(D,'keydown',function(e){if(e.key==='Escape'&&!sw.hidden){sOpen(false);sb.focus()}});on(D,'click',function(e){if(!sw.hidden&&!e.target.closest('#srch')&&!e.target.closest('#srchBtn'))sOpen(false)})}

/* nombre de modèles par catégorie */
/* photos du menu Boutique : au premier passage sur le menu */
$$('.mega-wrap').forEach(function(w){function ph(){$$('.mi',w).forEach(function(i){if(i.dataset.i){i.style.backgroundImage='url('+i.dataset.i+')';i.removeAttribute('data-i')}})}['pointerenter','focusin','touchstart'].forEach(function(e){w.addEventListener(e,ph,{once:true,passive:true})})});
$$('.cat .cnt,.mcat .cnt').forEach(function(sm){var k=sm.closest('[data-go]').dataset.go,n=(CM[k]||[]).length;sm.textContent=n+' '+(n===1?T.one:T.many)});
/* boutique de l'accueil : filtres */
var grid=$('#grid'),more=$('#moreWrap');
if(grid){
  $$('#chips .chip').forEach(function(c){on(c,'click',function(){$$('#chips .chip').forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');var f=c.dataset.f;grid.classList.toggle('filtering',f!=='all');more.style.display=f==='all'&&!grid.classList.contains('all')?'':'none';$$('.pc',grid).forEach(function(p){p.classList.toggle('hide',f!=='all'&&p.dataset.doors.split(' ').indexOf(f)<0)})})});
  on($('#moreBtn'),'click',function(){grid.classList.add('all');more.style.display='none'});
  on($('#heroFind'),'click',function(){setTimeout(function(){var f=$('#finder');if(!calm)f.animate([{boxShadow:'0 0 0 0 rgba(207,198,184,.9)'},{boxShadow:'0 0 0 14px rgba(207,198,184,0)'}],{duration:900});var c=$('.chip',f);c&&c.focus({preventScroll:true})},450)});
  on(D,'click',function(e){var a=e.target.closest('[data-go]');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();var f=a.dataset.go,c=$('#chips .chip[data-f="'+f+'"]');if(c)c.click();if(f==='all'){grid.classList.add('all');more.style.display='none'}$('#produits').scrollIntoView({behavior:calm?'auto':'smooth'});if(D.activeElement)D.activeElement.blur()})
}
if(grid&&!home){grid.classList.add('all');if(more)more.style.display='none';var f0=(location.hash.match(/^#(visage|empreinte|camera|metal|lockbox)$/)||[])[1];if(f0){var c0=$('#chips .chip[data-f="'+f0+'"]');c0&&c0.click()}}
/* points sous les catégories (mobile) */
var rail=$('#catRow'),dots=$('#catDots');
if(rail&&dots){var n=rail.children.length;dots.innerHTML=Array(n+1).join('<i></i>');var up=function(){var w=rail.children[0].getBoundingClientRect().width+12,i=Math.round(Math.abs(rail.scrollLeft)/w);[].forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===Math.min(i,n-1))})};rail.addEventListener('scroll',up,{passive:true});up()}
/* titre tournant */
var rot=$$('#rot .r');if(rot.length>1&&!calm){var ri=0;setInterval(function(){rot[ri].classList.remove('on');rot[ri].classList.add('out');var o=rot[ri];setTimeout(function(){o.classList.remove('out')},700);ri=(ri+1)%rot.length;rot[ri].classList.add('on')},2600)}
/* avis : lire la suite */
$$('.grv').forEach(function(c){var t=$('.grv-t',c),m=$('.grv-more',c);if(!m)return;function chk(){if(!c.classList.contains('open'))m.hidden=!(t.scrollHeight>t.clientHeight+2)}chk();on(window,'resize',chk);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(chk);var dd=c.closest('details');on(dd,'toggle',chk);on(m,'click',function(){c.classList.add('open');m.hidden=true})});

/* vidéos superposées */
var cards=$$('#vstack .vcard');
if(cards.length){
  var vids=cards.map(function(c){return $('video',c)}),front=0,snd=false;
  var sync=function(){cards.forEach(function(c,i){$('.vplay',c).style.display=(vids[i].paused&&+c.dataset.pos===0)?'grid':'none'})};
  var play=function(){var v=vids[front];if(!v.getAttribute('src'))v.src=cards[front].dataset.src;v.muted=!snd;var p=v.play();if(p&&p.catch)p.catch(sync)};
  var act=function(i,go){vids.forEach(function(v,k){if(k!==i&&v.getAttribute('src')){v.pause();try{v.currentTime=0}catch(e){}$('.vbar i',cards[k]).style.width='0'}});front=i;cards.forEach(function(c,k){c.dataset.pos=(k-front+3)%3});if(go!==false)play();sync()};
  var stop=calm,vt,vu=true,DUR=6000;
  var suite=function(){if(stop||!vu||D.hidden){tour();return}act((front+1)%cards.length);tour()};
  var tour=function(){clearTimeout(vt);if(!stop)vt=setTimeout(function(){if(snd&&!vids[front].paused)tour();else suite()},DUR)};
  if('IntersectionObserver'in window)new IntersectionObserver(function(e){vu=e[0].isIntersecting;if(!vu)vids[front].pause();else if(!stop&&vids[front].paused&&vids[front].getAttribute('src'))play()},{threshold:.3}).observe($('#vstack'));
  cards.forEach(function(c,i){var v=vids[i],bar=$('.vbar',c),fill=$('i',bar);
    on(v,'play',sync);on(v,'pause',sync);on(v,'timeupdate',function(){if(v.duration){var q=v.currentTime/v.duration*100;fill.style.width=q+'%';bar.setAttribute('aria-valuenow',Math.round(q))}});on(v,'ended',function(){if(i===front)suite()});
    on(c,'click',function(e){if(e.target.closest('.vsound,.vbar'))return;if(window.ctEvt&&(+c.dataset.pos!==0||v.paused))window.ctEvt('video_lecture',{id:'accueil-'+(i+1),par:'visiteur'});if(+c.dataset.pos!==0){stop=false;act(i);tour();return}if(v.paused){stop=false;play();tour()}else{stop=true;clearTimeout(vt);v.pause()}});
    on(c,'keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();c.click()}});
    on(bar,'click',function(e){e.stopPropagation();var r=bar.getBoundingClientRect();if(v.duration)v.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*v.duration});
    on(bar,'keydown',function(e){if(!v.duration)return;if(e.key==='ArrowRight')v.currentTime=Math.min(v.duration,v.currentTime+2);if(e.key==='ArrowLeft')v.currentTime=Math.max(0,v.currentTime-2)});
    on($('.vsound',c),'click',function(e){e.stopPropagation();snd=!snd;v.muted=!snd;if(snd&&window.ctEvt)window.ctEvt('video_son',{id:'accueil-'+(i+1)});$$('#vstack .vsound').forEach(function(b){b.setAttribute('aria-pressed',String(snd));b.setAttribute('aria-label',snd?'Couper le son':'Activer le son')});if(v.paused)play()})});
  sync();if(!calm&&!(navigator.connection&&navigator.connection.saveData))on(window,'load',function(){setTimeout(function(){if(vids[front].paused&&!stop)play();tour()},900)});else if(!calm)tour();
}
/* section « En action » */
$$('.act-vid').forEach(function(w){var v=$('video',w),pb=$('.apause',w),tabs=$$('.atab',w.closest('.act'));if(!v||!pb)return;
  function lab(){pb.textContent=v.paused?T.play:T.pause}
  function src(k){return tabs.length?tabs[k].dataset.src:v.dataset.src}
  function go(k){tabs.forEach(function(t,j){t.setAttribute('aria-selected',String(j===k))});v.src=src(k);v.play().catch(function(){});lab()}
  tabs.forEach(function(t,k){on(t,'click',function(){go(k)});on(t,'keydown',function(e){var d=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();tabs[(k+d+tabs.length)%tabs.length].focus()}})});
  on(pb,'click',function(){if(!v.getAttribute('src'))v.src=src(0);v.paused?v.play().catch(function(){}):v.pause()});on(v,'play',lab);on(v,'pause',lab);
  if('IntersectionObserver'in window)new IntersectionObserver(function(e){if(e[0].isIntersecting){if(calm)return;if(!v.getAttribute('src'))v.src=src(0);v.play().catch(function(){})}else v.pause()},{threshold:.35}).observe(v);lab()});
/* carte du showroom : chargée quand elle approche de l'écran, le plan dessiné reste dessous */
$$('iframe[data-src]').forEach(function(f){if('IntersectionObserver'in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();f.src=f.dataset.src;f.hidden=false}},{rootMargin:'300px'});o.observe(f.parentNode)}else{f.src=f.dataset.src;f.hidden=false}});
/* questions fréquentes : les suivantes */
on($('#faqMore'),'click',function(){$$('.faq details[hidden]').forEach(function(d){d.hidden=false});var b=$('#faqMore'),d=$$('.faq details')[8];b.parentNode.remove();d&&$('summary',d).focus()});
/* caractéristiques : la suite du tableau */
$$('.spec-more').forEach(function(b){on(b,'click',function(){b.closest('section').classList.add('all');b.remove()})});

/* galerie produit : vignettes, glissement, agrandissement */
function zoom(src,alt){var z=D.createElement('div');z.className='zoombox';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label',T.zoom);var i=D.createElement('img');i.src=src;i.alt=alt||'';var b=D.createElement('button');b.type='button';b.setAttribute('aria-label',T.close);b.textContent='×';z.appendChild(i);z.appendChild(b);function c(){untrap(z);z.remove()}on(z,'click',c);B.appendChild(z);trap(z,c)}
window.contessaZoom=window.contessaZoom||zoom;
function mes(t,v,m){if(window.ctEvt)window.ctEvt(t,v,m)}
var pc=$('.pd .pic'),m=pc&&$('img',pc);
if(m){var S=[{s:m.getAttribute('src'),a:m.alt,o:true}].concat($$('.pd .gallery img').map(function(i){return{s:i.getAttribute('src'),a:i.alt}})),k=0;
  var zb=D.createElement('button');zb.type='button';zb.className='zoom';zb.setAttribute('aria-label',T.zoom);zb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/></svg>';pc.appendChild(zb);on(pc,'click',function(){zoom(S[k].s,S[k].a)});
  if(S.length>1){var th=D.createElement('div');th.className='thumbs';th.innerHTML=S.map(function(x,i){return'<button type="button" aria-label="'+T.photo+' '+(i+1)+'"><img src="'+x.s+'" alt="" width="76" height="88"></button>'}).join('');pc.after(th);
    var show=function(i){k=(i+S.length)%S.length;m.src=S[k].s;m.alt=S[k].a;pc.classList.toggle('photo',!S[k].o);$$('button',th).forEach(function(b,j){b.setAttribute('aria-current',String(j===k))})};$$('button',th).forEach(function(b,i){on(b,'click',function(){show(i)})});show(0);
    var x0=null;pc.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});pc.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)show(k+(d<0?1:-1)*(D.documentElement.dir==='rtl'?-1:1));x0=null})}}
$$('.gallery img').forEach(function(i){on(i,'click',function(){zoom(i.getAttribute('src'),i.alt)})});
/* une ancre peut viser une ligne repliée */
function opn(){var t=location.hash.length>1&&D.getElementById(decodeURIComponent(location.hash.slice(1)));if(!t)return;var d=t.closest('details');if(d){d.hidden=false;d.open=true;setTimeout(function(){d.scrollIntoView()},60)}}opn();on(window,'hashchange',opn);
if(location.hash==='#devis')setTimeout(openCart,300);
render();
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
})();
