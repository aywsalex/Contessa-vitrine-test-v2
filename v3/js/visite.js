/* Compteur de visites contessa.ma -> CRM Contessa (table crm_visits).
   - page "site" : une ligne par visite (session du navigateur), sans cookie ni donnée personnelle.
   - page "clic-wa" / "clic-tel" / "clic-maps" : un clic sur un bouton WhatsApp, téléphone ou itinéraire Google Maps (path = page du clic, ref = canal).
   - window.ctOrigine() : le canal par lequel le visiteur est arrivé la première fois (Google, Instagram, ChatGPT…),
     gardé 90 jours dans ce navigateur et joint aux demandes envoyées au CRM (extra.canal). (17/12/2026) */
(function(){
  if(/gestion-|\/admin|tracking/.test(location.pathname)) return;
  var U="https://ziczsslkzkudxaueqizn.supabase.co", K="__SUPABASE_ANON_KEY__";
  var ref=(document.referrer||"").slice(0,200), utm=(location.search||"").slice(0,200);
  var device=/Mobi|Android/i.test(navigator.userAgent)?"mobile":"desktop";
  function canalDe(r,u){
    if(/gclid|utm_medium=(cpc|paid|ads|paid_social)/i.test(u)) return "publicite";
    if(/utm_source=(chatgpt|perplexity|claude|gemini|copilot)/i.test(u)||/chatgpt|openai|perplexity|claude\.ai|gemini|copilot/i.test(r)) return "assistant-ia";
    if(/utm_source=gbp|utm_medium=maps/i.test(u)) return "google-maps";
    if(/google\./i.test(r)) return "google";
    if(/bing\.|duckduckgo|yahoo|ecosia/i.test(r)) return "autre-moteur";
    if(/instagram/i.test(r)||/utm_source=(ig|instagram)|igsh/i.test(u)) return "instagram";
    if(/facebook|fb\./i.test(r)||/fbclid|utm_source=(fb|facebook)/i.test(u)) return "facebook";
    if(/tiktok/i.test(r+u)) return "tiktok";
    if(/whatsapp|wa\.me/i.test(r)) return "whatsapp";
    if(!r||/contessa\.ma/i.test(r)) return "direct";
    return "autre-site";
  }
  var ici=canalDe(ref,utm), interne=/contessa\.ma/i.test(ref);
  var store; try{ store=window.localStorage; }catch(e){ store=null; }
  var orig=null;
  try{ orig=JSON.parse(store&&store.getItem("ct_origine")||"null"); }catch(e){ orig=null; }
  if(orig && (Date.now()-(+orig.t||0))>90*864e5) orig=null;
  if(!orig && !interne){
    var host=(ref.match(/^https?:\/\/([^\/]+)/)||[])[1]||"";
    orig={canal:ici, ref:host, landing:location.pathname.slice(0,120), t:Date.now()};
    try{ store&&store.setItem("ct_origine",JSON.stringify(orig)); }catch(e){}
  }
  var session=ici;
  try{ if(interne) session=sessionStorage.getItem("ct_canal")||ici; else sessionStorage.setItem("ct_canal",ici); }catch(e){}
  window.ctOrigine=function(){
    if(!orig) return null;
    return { canal: orig.canal, origine: { canal: orig.canal, ref: orig.ref, landing: orig.landing, date: new Date(+orig.t).toISOString().slice(0,10), session: session } };
  };
  function post(body){ try{ fetch(U+"/rest/v1/crm_visits",{method:"POST",headers:{"Content-Type":"application/json","apikey":K,"Authorization":"Bearer "+K,"Prefer":"return=minimal"},body:JSON.stringify(body),keepalive:true}).catch(function(){}); }catch(e){} }
  /* une visite par session, comme avant */
  var nouvelle=false;
  try{ if(!/^\/commander/.test(location.pathname) && !sessionStorage.getItem("ct_visit_site")){ sessionStorage.setItem("ct_visit_site","1"); nouvelle=true; } }catch(e){}
  if(nouvelle){
    var go=function(){ post({page:"site", ref:ref, path:location.pathname.slice(0,120), lang:(navigator.language||"").slice(0,10), device:device, utm:utm}); };
    if(document.readyState==="complete") go(); else window.addEventListener("load", go);
  }
  /* clics WhatsApp et téléphone */
  document.addEventListener("click",function(e){
    var a=e.target&&e.target.closest?e.target.closest("a"):null; if(!a) return;
    var h=a.getAttribute("href")||"", p=h.indexOf("wa.me")>-1?"clic-wa":(h.indexOf("tel:")===0?"clic-tel":((h.indexOf("maps.google")>-1||h.indexOf("google.com/maps")>-1)?"clic-maps":""));
    if(!p) return;
    post({page:p, ref:session, path:location.pathname.slice(0,120), lang:(document.documentElement.lang||"").slice(0,10), device:device, utm:(orig?orig.canal:"")});
  },true);
})();
