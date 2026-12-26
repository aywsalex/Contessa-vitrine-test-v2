/* Carrousels de photos, visionneuse et film du showroom. Aucune dépendance.
   La rotation automatique n'est jamais comptée comme une action du visiteur. */
(function(){
'use strict';
var D=document,W=window,L=(D.documentElement.lang||'fr').slice(0,2),calm=W.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var T={fr:{prev:'Photo précédente',next:'Photo suivante',pause:'Arrêter le défilement',play:'Relancer le défilement',zoom:'Agrandir la photo',front:'Mettre cette photo devant',go:'Photo',sur:'sur',close:'Fermer',vue:'Photos agrandies',err:'La vidéo ne se charge pas. Réessayez ou venez nous voir au showroom.'},
en:{prev:'Previous photo',next:'Next photo',pause:'Stop the slideshow',play:'Start the slideshow',zoom:'Enlarge the photo',front:'Bring this photo to the front',go:'Photo',sur:'of',close:'Close',vue:'Enlarged photos',err:'The video cannot be loaded. Try again, or visit our showroom.'},
ar:{prev:'الصورة السابقة',next:'الصورة التالية',pause:'إيقاف العرض',play:'تشغيل العرض',zoom:'تكبير الصورة',front:'إظهار هذه الصورة في الأمام',go:'صورة',sur:'من',close:'إغلاق',vue:'صور مكبّرة',err:'تعذّر تحميل الفيديو. أعد المحاولة أو زرنا في صالة العرض.'}}[L]||{};
function ev(t,v){if(W.ctEvt)W.ctEvt(t,v)}
function el(t,c,a){var e=D.createElement(t);if(c)e.className=c;Object.keys(a||{}).forEach(function(k){e.setAttribute(k,a[k])});return e}
function svg(p){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var IG=svg('<path d="m15 5-7 7 7 7"/>'),ID=svg('<path d="m9 5 7 7-7 7"/>'),IP=svg('<path d="M9 6v12M15 6v12"/>'),IJ=svg('<path d="M8 5v14l11-7z"/>');

/* glisser du doigt ou de la souris : rend -1, 1 ou 0 */
function glisse(z,f){var x0=null,y0,id;
  z.addEventListener('pointerdown',function(e){if(e.button)return;x0=e.clientX;y0=e.clientY;id=e.pointerId});
  function fin(e){if(x0===null||e.pointerId!==id)return;var dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.3){z._g=Date.now();f(dx<0?1:-1)}}
  z.addEventListener('pointerup',fin);z.addEventListener('pointercancel',function(){x0=null});   /* la page défile : jamais un changement de photo */
  z.addEventListener('dragstart',function(e){e.preventDefault()});
  z.addEventListener('click',function(e){if(z._g&&Date.now()-z._g<350){e.preventDefault();e.stopPropagation()}},true)}

/* visionneuse : une seule pour tout le site */
var V=null;
function voir(S,i,id,apres){
  if(!V){V=el('dialog','pv',{'aria-label':T.vue});
    V.innerHTML='<div class="pv-i"><img alt=""></div><p class="pv-n" aria-live="polite"></p><button type="button" class="pv-x" aria-label="'+T.close+'">'+svg('<path d="M6 6l12 12M18 6 6 18"/>')+'</button><button type="button" class="pv-b pv-p" aria-label="'+T.prev+'">'+IG+'</button><button type="button" class="pv-b pv-s" aria-label="'+T.next+'">'+ID+'</button>';
    D.body.appendChild(V);
    V.addEventListener('click',function(e){if(e.target===V||e.target.classList.contains('pv-i')||e.target.closest('.pv-x'))V.close();else if(e.target.closest('.pv-p'))V.go(-1,'bouton');else if(e.target.closest('.pv-s'))V.go(1,'bouton')});
    V.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();V.go(1,'clavier')}else if(e.key==='ArrowLeft'){e.preventDefault();V.go(-1,'clavier')}});
    glisse(V.querySelector('.pv-i'),function(d){V.go(d,'glisse')});
    V.addEventListener('close',function(){D.documentElement.classList.remove('pv-on');var d=V.apres&&V.apres(V.k);if(d)V.d=d;if(V.d&&V.d.focus)V.d.focus({preventScroll:true})})}
  V.S=S;V.k=i;V.apres=apres;V.d=D.activeElement;
  V.go=function(d,par){if(S.length<2)return;V.k=(V.k+d+S.length)%S.length;V.mont();ev('photo_nav',{id:id,par:par})};
  V.mont=function(){var s=S[V.k],m=V.querySelector('img');m.src=s.s;m.alt=s.a||'';V.querySelector('.pv-n').textContent=S.length>1?T.go+' '+(V.k+1)+' '+T.sur+' '+S.length:''};
  V.classList.toggle('un',S.length<2);V.mont();D.documentElement.classList.add('pv-on');
  if(V.showModal)V.showModal();else V.setAttribute('open','');V.querySelector('.pv-x').focus({preventScroll:true});ev('photo_zoom',{id:id})}
W.contessaZoom=function(s,a){voir([{s:s,a:a}],0,'page')};

/* piles de photos */
[].forEach.call(D.querySelectorAll('.pstack[data-car]'),function(p){
  var c=[].slice.call(p.querySelectorAll('.vcard')),n=c.length,f=0,id=p.dataset.car,dur=Math.max(2,+p.dataset.s||5)*1000,h=null,arret=calm||p.dataset.s==='0',vu=false,tient=false,ouvert=false,z=c.map(function(x){return x.querySelector('img')});
  if(n<2)return;
  var S=z.map(function(m){return{s:m.getAttribute('src')||m.dataset.src,a:m.alt||m.dataset.alt||''}});
  var b=el('div','pc-b',{role:'group','aria-label':p.getAttribute('aria-label')||''});
  b.innerHTML='<button type="button" class="pc-f" data-d="-1" aria-label="'+T.prev+'">'+IG+'</button><span class="pc-d">'+S.map(function(_,i){return'<button type="button" data-i="'+i+'" aria-label="'+T.go+' '+(i+1)+' '+T.sur+' '+n+'"><i></i></button>'}).join('')+'</span><button type="button" class="pc-f" data-d="1" aria-label="'+T.next+'">'+ID+'</button><button type="button" class="pc-f pc-a"></button>';
  p.appendChild(b);var pa=b.querySelector('.pc-a'),pts=b.querySelectorAll('.pc-d button');
  function charge(i){var m=z[i];if(m&&!m.getAttribute('src')&&m.dataset.src){if(m.dataset.srcset){m.srcset=m.dataset.srcset;m.removeAttribute('data-srcset')}m.src=m.dataset.src;m.removeAttribute('data-src')}}
  function pose(){c.forEach(function(x,i){var q=(i-f+n)%n,d=q<3?q:q===n-1?'s':'c';x.dataset.pos=d;var k=x.querySelector('button');k.tabIndex=q===0?0:-1;k.setAttribute('aria-hidden',q>2?'true':'false');k.setAttribute('aria-label',(q===0?T.zoom:T.front)+' ('+(i+1)+' '+T.sur+' '+n+')'+(q===0&&S[i].a?' : '+S[i].a:''))});
    [].forEach.call(pts,function(x,i){if(i===f)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')});charge(f);charge((f+1)%n);charge((f+2)%n)}
  function va(i,par){f=(i+n)%n;pose();if(par)ev('photo_nav',{id:id,par:par});tour()}
  function peut(){return!arret&&vu&&!tient&&!D.hidden&&!(V&&V.open)}
  function tour(){clearTimeout(h);if(peut()&&ouvert)charge((f+3)%n);if(peut())h=setTimeout(function(){if(peut()){charge((f+3)%n);var g=z[(f+1)%n];if(g.complete&&g.naturalWidth)va(f+1);else tour()}},dur)}
  function lab(){pa.innerHTML=arret?IJ:IP;pa.setAttribute('aria-label',arret?T.play:T.pause)}
  b.addEventListener('click',function(e){var k=e.target.closest('button');if(!k)return;if(k===pa){arret=!arret;lab();tour()}else if(k.dataset.d)va(f+(+k.dataset.d),'bouton');else va(+k.dataset.i,'bouton')});
  c.forEach(function(x,i){x.querySelector('button').addEventListener('click',function(){if(i===f){clearTimeout(h);voir(S,f,id,function(k){f=k;pose();tour();return c[f].querySelector('button')})}else va(i,'clic')})});
  p.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();va(f+d,'clavier');if(D.activeElement&&D.activeElement.closest('.vcard'))c[f].querySelector('button').focus({preventScroll:true})}});
  glisse(p,function(d){va(f+d,'glisse')});
  p.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){tient=true;tour()}});p.addEventListener('pointerleave',function(){tient=false;tour()});
  p.addEventListener('pointerdown',function(){tient=true;clearTimeout(h)});['pointerup','pointercancel'].forEach(function(t){p.addEventListener(t,function(e){if(e.pointerType!=='mouse')tient=false;tour()})});
  p.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){tient=true;clearTimeout(h)}});p.addEventListener('focusout',function(e){if(!p.contains(e.relatedTarget)){tient=false;tour()}});
  D.addEventListener('visibilitychange',tour);
  if('IntersectionObserver'in W)new IntersectionObserver(function(e){vu=e[0].isIntersecting;tour()},{threshold:.35}).observe(p);else vu=true;
  c.forEach(function(x){x.querySelector('button').disabled=false});lab();
  f=0;pose0();
  function pose0(){var ch=charge;charge=function(){};pose();charge=ch;p.classList.add('pret')}   /* rien de plus à l'ouverture de la page */
  function suite(){ouvert=true;tour()}   /* la 4e photo n'arrive que si la pile est à l'écran et défile */
  if(D.readyState==='complete')suite();else W.addEventListener('load',function(){setTimeout(suite,600)});
});

/* bandes de photos : la visionneuse passe de l'une à l'autre */
[].forEach.call(D.querySelectorAll('.poses'),function(p){var t=[].slice.call(p.querySelectorAll('.install-tile'));t.forEach(function(b,i){b.setAttribute('aria-label',T.zoom+' ('+(i+1)+' '+T.sur+' '+t.length+')');b.addEventListener('click',function(){voir(t.map(function(x){var m=x.querySelector('img');return{s:m.getAttribute('src'),a:m.alt}}),i,'bande',function(k){return t[k]})})})});

/* film : rien n'est téléchargé avant le clic, à part l'affiche */
[].forEach.call(D.querySelectorAll('.film'),function(w){var v=w.querySelector('video'),b=w.querySelector('.film-b'),m=w.querySelector('.film-e'),id=w.dataset.film,q={},fini=false,son=false,reg=0,der=null;
  b.addEventListener('click',function(){w.classList.add('joue');m.hidden=true;v.controls=true;if(!v.getAttribute('src'))v.src=w.dataset.src;v.muted=false;var r=v.play();if(r&&r.catch)r.catch(function(e){if(e&&e.name==='NotAllowedError'){v.controls=true}});v.focus({preventScroll:true})});
  v.addEventListener('error',function(){if(!v.getAttribute('src'))return;m.textContent=T.err;m.hidden=false;w.classList.remove('joue');v.controls=false;v.removeAttribute('src');v.load()});
  v.addEventListener('play',function(){[].forEach.call(D.querySelectorAll('video'),function(o){if(o!==v&&!o.paused&&!o.muted)o.pause()});if(fini){fini=false;q={};ev('video_relecture',{id:id})}else if(!q[0]){q[0]=1;ev('video_lecture',{id:id,par:'visiteur'});if(!v.muted){son=true;ev('video_son',{id:id})}}});
  v.addEventListener('volumechange',function(){if(!v.muted&&v.volume>0&&!son&&q[0]){son=true;ev('video_son',{id:id})}});
  v.addEventListener('timeupdate',function(){if(!v.duration)return;var d=der===null?0:v.currentTime-der;der=v.currentTime;if(d>0&&d<1.5)reg+=d;var r=(reg+.4)/v.duration*100;   /* temps vraiment regardé : un saut ne compte pas */[25,50,75].forEach(function(k){if(r>=k&&!q[k]){q[k]=1;ev('video_'+k,{id:id,par:'visiteur'})}})});
  v.addEventListener('ended',function(){fini=true;var tout=reg>=v.duration*.9;reg=0;der=null;if(tout&&!q[100]){q[100]=1;ev('video_100',{id:id,par:'visiteur'})}});
  D.addEventListener('fullscreenchange',function(){if(D.fullscreenElement===v)ev('video_plein',{id:id})});v.addEventListener('webkitbeginfullscreen',function(){ev('video_plein',{id:id})});
  if('IntersectionObserver'in W){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();ev('video_vue',{id:id})}},{threshold:.5});o.observe(w)}
});
})();
