/* Quiz Contessa : moteur commun à l'accueil et à /quiz.
   Le budget proposé dépend des fonctions et de la porte choisies : seules les fourchettes où il existe un modèle disponible s'affichent. */
(function(){
'use strict';
var M=[{"s":"x5","n":"X5","p":1600,"f":["empreinte","code","badge","app"],"metal":0,"fam":"x"},{"s":"x5-cam","n":"X5 Cam","p":1800,"f":["empreinte","code","badge","app","camera"],"metal":0,"fam":"x"},{"s":"x5-plus","n":"X5 Plus","p":1900,"f":["empreinte","code","badge","app"],"metal":0,"fam":"x"},{"s":"i30","n":"I30","p":3500,"f":["visage","empreinte","code","badge","app"],"metal":0,"fam":"i"},{"s":"urus","n":"Urus","p":3500,"f":["visage","empreinte","code","badge","app"],"metal":0,"fam":"i"},{"s":"i40","n":"I40","p":4000,"f":["visage","empreinte","code","badge","app"],"metal":0,"fam":"i"},{"s":"i50","n":"I50","p":5000,"f":["visage","empreinte","code","badge","app","camera"],"metal":0,"fam":"i"},{"s":"m1-pro","n":"M1 Pro","p":2400,"f":["empreinte","code","badge","app","camera"],"metal":0,"fam":"m1"},{"s":"k10","n":"K10","p":3400,"f":["visage","empreinte","code","badge","app"],"metal":0,"fam":"k"},{"s":"d5-slim","n":"D5 Slim","p":2600,"f":["empreinte","code","badge","app"],"metal":1,"fam":"d"},{"s":"d5-prime","n":"D5 Prime","p":2700,"f":["empreinte","code","badge","app"],"metal":1,"fam":"d"}];
var F=[['visage','Reconnaissance faciale (Face ID)'],['empreinte','Empreinte digitale'],['code','Code'],['badge','Badge NFC'],['app','Application mobile'],['camera','Caméra intégrée']];
var LAB={};F.forEach(function(f){LAB[f[0]]=f[1]});
var FB=[[0,2000,'Moins de 2 000 Dhs'],[2000,3000,'2 000 à 3 000 Dhs'],[3000,4000,'3 000 à 4 000 Dhs'],[4000,1e9,'4 000 Dhs et plus']];
var Q=[
 {k:'bien',t:'Pour quel type de bien ?',o:[['appartement','Appartement'],['villa','Villa ou maison'],['airbnb','Airbnb, location courte durée'],['bureau','Bureau ou commerce']]},
 {k:'porte',t:'Quel type de porte ?',o:[['bois','Bois ou blindée'],['metal','Métallique'],['alu','Aluminium'],['nsp','Je ne sais pas']]},
 {k:'nb',t:'Combien de portes à équiper ?',o:[[1,'1 porte'],[2,'2 portes'],[3,'3 à 5 portes'],[6,'6 portes ou plus']]},
 {k:'fonctions',t:'Que doit savoir faire votre serrure ?',s:'Plusieurs réponses possibles. Le budget s’adapte à vos choix.',multi:1},
 {k:'budget',t:'Votre budget par porte ?'},
 {k:'acc',t:'Des accessoires ?',s:'Plusieurs réponses possibles.',multi:1,o:[['lockbox','Boîte à clés connectée (Lockbox Pro, 1 500 Dhs)'],['tags','4 tags NFC de plus (100 Dhs)'],['sonnette','Caméra ou sonnette en plus, sur devis']]}
];
function fmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0Dhs'}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function match(a,fn){return M.filter(function(m){
  var d=a.porte==='metal'?m.metal:a.porte==='alu'?true:!m.metal;
  return d&&(fn||a.fonctions||[]).every(function(f){return m.f.indexOf(f)>-1})})}
function budgets(a){return FB.map(function(b){var l=match(a).filter(function(m){return m.p>=b[0]&&m.p<b[1]});return{b:b,l:l}}).filter(function(x){return x.l.length})}
function pick(a){
  var l=match(a),b=a.budget;
  if(b)l=l.filter(function(m){return m.p>=b[0]&&m.p<b[1]});
  var s=function(m){var v=0;if(a.bien==='airbnb'){if(m.f.indexOf('camera')>-1)v+=3;if(m.f.indexOf('app')>-1)v+=2;if(m.s==='m1-pro')v+=1}
    if((a.bien==='villa'||a.bien==='bureau')&&m.f.indexOf('visage')>-1)v+=1;
    if(m.s==='i30'||m.s==='x5')v+=.6;return v-m.p/20000};
  return l.slice().sort(function(x,y){return s(y)-s(x)}).slice(0,3)}
/* u : éléments de la page {title,sub,step,bar,opts,back}, done(resultat) */
function Quiz(u,done){
  var a={},i=0,log=[];
  function mes(t,v){if(window.ctEvt)window.ctEvt(t,v)}
  var MQ={budget:'budget',porte:'porte',fonctions:'fonction',nb:'portes'},mis=false,fini=false;
  addEventListener('pagehide',function(){if(mis&&!fini)mes('quiz_abandon',{etape:i+1})});
  function put(k,v,label){if(!mis){mis=true;mes('quiz_debut',{})}if(MQ[k])mes('quiz_reponse',{q:MQ[k],a:Array.isArray(v)&&k!=="budget"?v.join('+').slice(0,80):String(label).slice(0,80)});a[k]=v;log[i]={q:Q[i].t,label:label};i++;if(i>=Q.length)finish();else render()}
  function opt(l,txt,extra,on){return'<button type="button" class="quiz-option"'+(on===undefined?'':' aria-pressed="'+on+'"')+'><span class="quiz-letter">'+l+'</span><span class="quiz-text">'+esc(txt)+(extra?'<small>'+extra+'</small>':'')+'</span></button>'}
  function render(){
    var q=Q[i],L='ABCDEFG';u.title.textContent=q.t;if(u.sub){u.sub.textContent=q.s||'';u.sub.hidden=!q.s}
    u.step.textContent='Question '+(i+1)+' / '+Q.length;u.bar.style.width=((i+1)/Q.length*100)+'%';u.back.disabled=i===0;
    u.opts.classList.toggle('multi',!!q.multi);
    if(q.k==='budget'){
      var bs=budgets(a),all=match(a),min=Math.min.apply(0,all.map(function(m){return m.p})),gone=FB.length-bs.length;
      if(u.sub){u.sub.hidden=false;u.sub.textContent=gone?'Avec vos choix, nos modèles disponibles commencent à '+fmt(min)+'.':'Prix par serrure, pose comprise.'}
      u.opts.innerHTML=bs.map(function(x,n){return opt(L[n],x.b[2],x.l.map(function(m){return m.n}).join(', '))}).join('')+opt(L[bs.length],'Je ne sais pas encore','Voir tous les modèles qui correspondent');
      [].forEach.call(u.opts.children,function(b,n){b.onclick=function(){var x=bs[n];put('budget',x?x.b:null,x?x.b[2]:'Pas encore défini')}});return}
    if(q.multi){
      var sel=[],list=q.k==='fonctions'?F:q.o;
      var draw=function(){
        u.opts.innerHTML=list.map(function(o,n){return opt(L[n],o[1],'',sel.indexOf(o[0])>-1)}).join('')+'<button type="button" class="btn btn-gold quiz-next"></button>';
        var bt=u.opts.lastChild;bt.textContent=sel.length?'Continuer':(q.k==='acc'?'Aucun, juste la serrure':'Pas de préférence');
        [].forEach.call(u.opts.querySelectorAll('.quiz-option'),function(b,n){var k=list[n][0],on=sel.indexOf(k)>-1;
          if(q.k==='fonctions'&&!on&&!match(a,sel.concat(k)).length){b.disabled=true;b.querySelector('.quiz-text').insertAdjacentHTML('beforeend','<small>'+(match(a,[k]).length?'Pas avec vos autres choix':'Pas disponible pour cette porte')+'</small>')}
          b.onclick=function(){on?sel.splice(sel.indexOf(k),1):sel.push(k);draw();u.opts.children[n].focus()}});
        bt.onclick=function(){put(q.k,sel.slice(),sel.length?list.filter(function(o){return sel.indexOf(o[0])>-1}).map(function(o){return o[1]}).join(', '):bt.textContent)}};
      draw();return}
    u.opts.innerHTML=q.o.map(function(o,n){return opt(L[n],o[1])}).join('');
    [].forEach.call(u.opts.children,function(b,n){b.onclick=function(){put(q.k,q.o[n][0],q.o[n][1])}});
  }
  function finish(){
    var l=pick(a),t=l[0],n=a.nb,ex=[],tot=t.p*n;
    var R=ContessaOffres.calc([{s:t.s,n:t.n,p:t.p,q:n,g:1}]);if(R.choisie){ex.push([ContessaOffres.nom(R.choisie,'fr'),'−'+fmt(R.eco)]);tot-=R.eco}
    if(a.acc.indexOf('lockbox')>-1){ex.push(['Lockbox Pro','1 500 Dhs']);tot+=1500}
    if(a.acc.indexOf('tags')>-1){ex.push(['Tags supplémentaires (×4)','100 Dhs']);tot+=100}
    if(a.acc.indexOf('sonnette')>-1)ex.push(['Caméra ou sonnette','Sur devis']);
    fini=true;mes('quiz_fin',{reco:l.map(function(m){return m.s})});
    done({models:l,top:t,nb:n,nbLabel:log[2].label,from:n===3||n===6,extras:ex,total:tot,a:a,answers:log.slice(),fam:t.fam,door:a.porte,
      why:function(m){return m.f.map(function(f){return LAB[f]}).join(', ')}})}
  this.start=function(){a={};i=0;log=[];render()};
  this.back=function(){if(i>0){i--;delete a[Q[i].k];log.length=i;render()}};
  this.resume=function(){i=Q.length-1;delete a.acc;log.length=i;render()};
}
window.ContessaQuiz=Quiz;window.ContessaQuiz.models=M;window.ContessaQuiz.fmt=fmt;window.ContessaQuiz.budgets=budgets;
})();
