/* Comparatif Contessa : le HTML de départ vient du serveur ; ce fichier le refait quand le visiteur change de modèle.
   Textes et caractéristiques sont dans #cxData, dans la langue de la page. Prix promo : ContessaOffres (retour au prix normal en fin de campagne). */
(function(){
'use strict';
var D=document,$=function(i){return D.getElementById(i)},box=$('cx');if(!box||!$('cxData'))return;
var A=JSON.parse($('cxData').textContent),T=A.T,P=A.p,tb=$('cxT'),mq=matchMedia('(max-width:760px)'),K='contessa_comparatif_v1';
var S={sel:A.def.slice(),need:'empreinte',bud:'',door:'',diff:false,all:false},msg='';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function f(s,o){return s.replace(/\{(\w)\}/g,function(m,k){return o[k]})}
function ok(k){return A.av.indexOf(k)>-1}
function uniq(l){return l.filter(function(k,i){return ok(k)&&l.indexOf(k)===i})}
function vis(){return S.sel.slice(0,mq.matches?2:3)}
/* mesure : même canal GA4 que le reste du site (js/tags.js) ; modèles et choix seulement, rien de personnel */
var vus={};
function ens(){var m=vis().slice().sort(),k=m.join();if(m.length>1&&!vus[k]){vus[k]=1;W2('cmp_ensemble',{m:m})}}
function W2(t,v,m){if(window.ctEvt)window.ctEvt(t,v,m)}
var CT={compare_budget:['cmp_budget','budget'],compare_door:['cmp_porte','door'],compare_diff:['cmp_diff','state']};
function ev(n,p){if(CT[n])W2(CT[n][0],n==='compare_diff'?{on:p.state==='on'}:{a:p[CT[n][1]]});else if(n==='compare_open')W2('cmp_ouvert',{m:vis()});ens();try{if(window.gtag)gtag('event',n,Object.assign({page:location.pathname},p||{}))}catch(e){}}
function noms(){return vis().join(',')}
/* prix */
function num(n){var s=String(n);return A.L==='ar'?s:s.replace(/\B(?=(\d{3})+$)/g,A.L==='en'?',':'\u00a0')}
var U=A.L==='ar'?'درهم':'Dhs',O=window.ContessaOffres;
function prix(k){return O?O.prix(k,P[k].p):P[k].p}
function prixH(k){var n=num(P[k].p)+' '+U,c=O&&O.promo(k);return c?'<span class="pro" data-pf="'+(c.f||8e15)+'" data-pd="'+(c.d||0)+'" data-pr="'+n+'"><s>'+n+'</s> <em>'+num(c.r)+' '+U+'</em></span>':n}
/* filtres : la dernière demande du visiteur gagne, les autres s'élargissent au lieu d'afficher une page vide */
function okBud(k){if(!S.bud)return true;var b=S.bud.split('-'),p=prix(k);return p>=+b[0]&&p<+b[1]}
function okDoor(k){return !S.door||S.door==='nsp'||P[k].d.indexOf(S.door)>-1}
function pool(){return A.g[S.need].filter(function(k){return okBud(k)&&okDoor(k)})}
function filtrer(qui){
  msg='';var essais={need:[['bud',''],['door','']],bud:[['need','tous'],['door','']],door:[['need','tous'],['bud','']]}[qui];
  for(var i=0;i<essais.length&&!pool().length;i++){S[essais[i][0]]=essais[i][1];msg=T['w'+essais[i][0]]}
  var l=pool();S.sel=(qui==='need'?l:uniq(S.sel.filter(function(k){return l.indexOf(k)>-1}).concat(l))).slice(0,3);
}
/* rendu : identique à comp3.py */
function use(i){return '<svg aria-hidden="true"><use href="#cx-'+i+'"></use></svg>'}
function val(v){
  if(v===null)return '<span class="cx-q">'+T.tbc+'</span>';
  if(v===1)return '<span class="cx-y">'+use('ok')+'<span class="cx-sr">'+T.yes+'</span></span>';
  if(v===0)return '<span class="cx-n"><span aria-hidden="true">–</span><span class="cx-sr">'+T.no+'</span></span>';
  if(Array.isArray(v))return '<ul class="cx-w">'+v.map(function(i){return '<li>'+use(A.w[i][0])+A.w[i][1]+'</li>'}).join('')+'</ul>';
  return v}
function rien(v){return v===null||v===0||(Array.isArray(v)&&!v.length)}
function opts(cur,l){
  var o=function(k){return '<option value="'+k+'"'+(k===cur?' selected':'')+(k!==cur&&vis().indexOf(k)>-1?' disabled':'')+'>'+P[k].n+'</option>'};
  var a=A.av.filter(function(k){return l.indexOf(k)>-1}),b=A.av.filter(function(k){return l.indexOf(k)<0}),g=function(t,x){return x.length?'<optgroup label="'+t+'">'+x.map(o).join('')+'</optgroup>':''};
  return (cur?'':'<option value="" selected>'+T.add+'</option>')+g(T.match,a)+g(T.oth,b)+(cur&&S.sel.length>2?'<option value="-">'+T.rem+'</option>':'')}
function photo(k,i,l){return '<td role="cell" class="cx-ph c'+i+'"><div class="cx-im m-'+k+'"><img src="img/produits/'+k+'-w.webp" alt="'+f(T.alt,{n:P[k].n})+'" width="720" height="960" decoding="async"'+(i?' loading="lazy"':'')+'></div><div class="cx-ch"><span aria-hidden="true">'+T.chg+use('dn')+'</span><select data-i="'+i+'" aria-label="'+f(T.rep,{n:P[k].n})+'">'+opts(k,l)+'</select></div></td>'}
function vide(i,l){return '<td role="cell" class="cx-ph cx-add c'+i+'"><div class="cx-im"></div><div class="cx-ch"><span aria-hidden="true"><b>+</b>'+T.add+'</span><select data-i="'+i+'" aria-label="'+T.addl+'">'+opts('',l)+'</select></div></td>'}
function det(k,i){return '<td role="cell" class="cx-d c'+i+'"><p class="cx-tag">'+esc(P[k].t)+'</p><p class="cx-av">'+T.av+'</p><a class="btn btn-ink" href="'+P[k].u+'"'+(A.L!=='fr'&&P[k].u.indexOf('/serrure/')===0?' hreflang="fr"':'')+' data-k="'+k+'">'+T.see+(A.L!=='fr'&&P[k].u.indexOf('/serrure/')===0?' <small class="cx-fr">('+T.fr+')</small>':'')+'<span class="cx-sr"> : '+P[k].n+'</span></a></td>'}
function identiques(v){var c=v.filter(function(x){return x!==null}).map(function(x){return JSON.stringify(x)});return c.every(function(x){return x===c[0]})}
var nbId=0,nbPlus=0;
function lignes(g,m,n){
  return A.r.filter(function(r){return r[1]===g}).map(function(r){
    var v=m.map(function(k){return r[3][A.av.indexOf(k)]});if(v.every(rien)||(r[0]==='construction'&&v.filter(function(x){return x!==null}).length<2))return '';
    if(S.diff&&identiques(v)){nbId++;return ''}
    if(g!=='0')nbPlus++;
    return '<tr role="row" class="cx-r'+(v.slice(0,2).every(rien)?' cx-m0':'')+'" data-r="'+r[0]+'"><th role="rowheader" scope="row">'+r[2]+'</th>'+v.map(function(x,i){return '<td role="cell" class="c'+i+'">'+val(x)+'</td>'}).join('')+Array(n-m.length+1).join('<td role="cell" class="cx-e"></td>')+'</tr>'}).join('')}
function ligneTete(c,h){var r=tb.querySelector(c),q=r.firstElementChild;while(q.nextSibling)r.removeChild(q.nextSibling);q.insertAdjacentHTML('afterend',h)}
function wa(m,quoi){
  var n=m.map(function(k){return P[k].w}),j=n.length<2?n[0]:n.slice(0,-1).join(T.sep)+T.and_+n[n.length-1];
  return 'https://wa.me/212660112915?text='+encodeURIComponent(quoi?T.c.replace('{d}',T.door[S.door]||'').replace('{m}',j):T[n.length<2?'a1':'a2'].replace('{m}',j))}
function dessine(){
  var m=vis(),l=pool(),n=Math.max(2,m.length);if(!mq.matches&&m.length<3)n=m.length+1;
  tb.style.setProperty('--n',n);
  ligneTete('.cx-h1',m.map(function(k,i){return photo(k,i,l)}).join('')+(n>m.length?vide(m.length,l):''));
  ligneTete('.cx-h2',m.map(function(k,i){return '<th role="columnheader" scope="col" class="c'+i+'"><b><bdi>'+P[k].n+'</bdi></b><span class="cx-p">'+prixH(k)+'</span></th>'}).join('')+(n>m.length?'<td role="cell" class="cx-e"></td>':''));
  ligneTete('.cx-h3',m.map(det).join('')+(n>m.length?'<td role="cell" class="cx-e"></td>':''));
  nbId=nbPlus=0;var h='<tbody role="rowgroup" class="cx-b0">'+lignes('0',m,n)+'</tbody>';
  A.gr.forEach(function(g){var x=lignes(g[0],m,n);if(x)h+='<tbody role="rowgroup" class="cx-mo"'+(S.all?'':' hidden')+'><tr role="row" class="cx-g"><th role="rowheader" scope="rowgroup">'+g[1]+'</th></tr>'+x+'</tbody>'});
  [].forEach.call(tb.querySelectorAll('tbody'),function(b){b.remove()});tb.insertAdjacentHTML('beforeend',h);
}
function etat(){
  var m=vis(),l=pool().length;
  [].forEach.call($('cxNeed').children,function(b){b.setAttribute('aria-pressed',String(b.dataset.g===S.need))});
  $('cxBud').value=S.bud;$('cxDoor').value=S.door;$('cxDiff').checked=S.diff;
  $('cxSt').textContent=(S.bud||S.door||msg)?(msg?msg+' ':'')+(l===1?T.n1:f(T.nn,{n:l})):'';
  $('cxHid').textContent=S.diff&&nbId?f(T.same,{n:nbId}):'';
  var b=$('cxMore');b.textContent=S.all?T.less:S.diff?T.mored:T.more;b.setAttribute('aria-expanded',String(S.all));b.parentNode.hidden=!nbPlus;
  $('cxDn').hidden=!S.door;if(S.door)$('cxDn').firstElementChild.innerHTML=S.door==='nsp'?T.du:S.door==='grande'?T.dg:T.dn;
  $('cxAsk').href=$('cxBar').href=wa(m);[].forEach.call(D.querySelectorAll('[data-c]'),function(a){a.href=wa(m,1)});
  $('cxNm').innerHTML=m.map(function(k){return '<bdi>'+P[k].n+'</bdi>'}).join(' · ');
}
function garde(){
  try{sessionStorage.setItem(K,JSON.stringify(S))}catch(e){}
  try{history.replaceState(history.state,'',location.pathname+location.search+'#'+S.sel.join(','))}catch(e){}
}
function maj(){var a=D.activeElement,i=a&&a.dataset?a.dataset.i:null;dessine();etat();garde();if(i!=null){var s=tb.querySelector('select[data-i="'+i+'"]')||tb.querySelector('select[data-i]');s&&s.focus({preventScroll:true})}}
/* retour sur la page : la comparaison est dans l'adresse (#x5,x5-plus) et dans la session */
function lire(){
  var s=null,h=uniq(decodeURIComponent(location.hash.slice(1)).split(','));
  try{s=JSON.parse(sessionStorage.getItem(K))}catch(e){}
  if(s&&A.g[s.need]&&(!h.length||h.join()===uniq(s.sel||[]).join()))['need','bud','door','diff','all'].forEach(function(k){if(typeof s[k]===typeof S[k])S[k]=s[k]});
  var l=h.length?h:s?uniq(s.sel||[]):[];if(l.length){S.sel=l.slice(0,3);if(h.length&&!s)S.need='tous'}
  return l.length>0}
if(!pool().length)S.need='tous';
if(lire()){dessine()}else{nbPlus=1;
  /* téléphone : le tableau du serveur reste en place, seule la 3e colonne part (rien n'est redessiné) */
  if(mq.matches){[].forEach.call(tb.querySelectorAll('.c2'),function(c){c.remove()});[].forEach.call(tb.querySelectorAll('option[value="'+S.sel[2]+'"]'),function(o){o.disabled=false});tb.style.setProperty('--n',2)}}
if(!$('cxBud').querySelector('[value="'+S.bud+'"]'))S.bud='';
etat();
(mq.addEventListener?mq.addEventListener.bind(mq,'change'):mq.addListener.bind(mq))(function(){dessine();etat()});
addEventListener('hashchange',function(){var h=uniq(decodeURIComponent(location.hash.slice(1)).split(','));if(h.length&&h.join()!==S.sel.join()){S.sel=h.slice(0,3);dessine();etat();garde()}});
/* gestes */
$('cxNeed').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;S.need=b.dataset.g;filtrer('need');maj();W2('cmp_besoin',{a:S.need});ev('compare_select',{models:noms(),method:'need',need:S.need})});
$('cxBud').addEventListener('change',function(){S.bud=this.value;filtrer('bud');maj();ev('compare_budget',{budget:this.value||'all',models:noms()})});
$('cxDoor').addEventListener('change',function(){S.door=this.value;filtrer('door');maj();ev('compare_door',{door:this.value||'all',models:noms()})});
$('cxDiff').addEventListener('change',function(){S.diff=this.checked;maj();ev('compare_diff',{state:S.diff?'on':'off'})});
$('cxMore').addEventListener('click',function(){S.all=!S.all;maj();if(S.all)W2('cmp_details',{});if(!S.all)$('cxMore').scrollIntoView({block:'center'})});
tb.addEventListener('change',function(e){
  var i=e.target.dataset.i;if(i==null)return;var v=e.target.value,av=S.sel[+i];
  if(v==='-')S.sel.splice(+i,1);else if(ok(v)&&vis().indexOf(v)<0){var j=S.sel.indexOf(v);if(j>-1)S.sel[j]=av;S.sel[+i]=v}else return;
  if(av)W2('cmp_retrait',{},av);if(v!=='-')W2('cmp_ajout',{},v);msg='';maj();ev('compare_select',{models:noms(),method:v==='-'?'remove':'replace'})});
D.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a');if(!a)return;
  if(a.dataset.k&&box.contains(a)){garde();ev('compare_product',{model:a.dataset.k})}
  else if(a.dataset.c)ev('compare_door_check',{models:noms(),door:S.door||'none'});
  else if(a.id==='cxAsk'||a.id==='cxBar')ev('compare_whatsapp',{models:noms(),place:a.id==='cxBar'?'bar':'page'})});
ev('compare_open',{models:noms()});
})();
