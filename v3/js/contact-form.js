/* Contessa — formulaire de rappel de /contact/.
   Même envoi que le formulaire du quiz (quiz.html) :
   1) table `leads` (supabase-js, même clé publique), source "contact_page" ;
   2) table `crm_leads` (lue par le CRM), même ligne que window.crmLead du quiz :
      source "site", kind "rappel", status "nouveau", note commençant par "[contact]".
   Anti-robot : champ caché (honeypot) + 3 secondes minimum avant l'envoi. */
(function(){
  "use strict";
  var SB_URL = "https://ziczsslkzkudxaueqizn.supabase.co";
  var SB_ANON = "__SUPABASE_ANON_KEY__";
  var WA_NUMBER = "212660112915";
  var MIN_MS = 3000;
  var sb = window.supabase ? window.supabase.createClient(SB_URL, SB_ANON) : null;

  var NEED_LABEL = { x:"Empreinte et code", i:"Reconnaissance faciale", m1:"Avec caméra", k:"K10", d:"Portes métalliques", lockbox:"Boîtes à clés (lockbox)", hotel:"Hôtel / projet" };
  var FAMILY = { x:"x", i:"i", m1:"m1", k:"k", d:"d", lockbox:"lockbox" }; /* clés de recommended_family, comme le quiz */

  var form = document.getElementById("ctForm");
  if (!form) return;
  var $ = function(id){ return document.getElementById(id); };
  var startedAt = Date.now();
  $("ctSend").disabled = false;

  function clean(v, max){ return String(v || "").trim().replace(/[<>]/g, "").slice(0, max); }

  /* téléphone : 06/07/05 + 8 chiffres, ou +212 / 00212 / 212 + 9 chiffres ; un numéro étranger en +XX est accepté */
  function phoneOk(raw){
    var s = String(raw || "").replace(/[\s.\-()\/]/g, "");
    if (/^(?:\+212|00212|212)0?[5-7]\d{8}$/.test(s)) return true;
    if (/^0[5-7]\d{8}$/.test(s)) return true;
    if (/^(?:\+|00)(?!212)\d{8,15}$/.test(s)) return true;
    return false;
  }

  function status(html, cls){
    var box = $("ctStatus");
    box.innerHTML = html ? '<p class="ct-msg ' + (cls || "") + '">' + html + "</p>" : "";
  }

  function values(){
    var need = $("ctNeed").value;
    return {
      name: clean($("ctName").value, 80),
      phone: clean($("ctPhone").value, 20),
      city: clean($("ctCity").value, 40),
      needKey: need,
      need: NEED_LABEL[need] || "Je ne sais pas encore",
      message: clean($("ctMsg").value, 400)
    };
  }

  function waLink(v){
    /* le numéro n'est pas mis dans le message : WhatsApp le connaît déjà */
    var lines = ["Bonjour Contessa, je souhaite être rappelé.", "", "Nom : " + v.name, "Ville : " + v.city, "Besoin : " + v.need];
    if (v.message) lines.push("Message : " + v.message);
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  /* même ligne que window.crmLead (quiz.html), mais on attend la réponse pour savoir si l'envoi a abouti */
  function crmRow(o){
    return { source: "site", kind: o.kind || "rappel", status: "nouveau",
      name: o.name || null, phone: o.phone || null, city: o.city || null, address: o.address || null,
      note: [o.page ? "[" + o.page + "]" : "", o.note || "", o.email ? "email : " + o.email : ""].filter(Boolean).join(" · ") || null,
      cart: o.cart || null, cart_total: o.cart_total || 0, install: !!o.install, quiz: o.quiz || null, lang: "fr",
      extra: (window.ctOrigine && window.ctOrigine()) || null };
  }

  async function send(v){
    if (!sb) return false;
    var answers = [{ q: "Modèle ou besoin", label: v.need }];
    if (v.message) answers.push({ q: "Message", label: v.message });
    var payload = {
      name: v.name, phone: v.phone, email: null, city: v.city || null,
      status: "new",
      recommended_family: FAMILY[v.needKey] || null,
      answers: answers,
      estimated_total_dhs: 0,
      source: "contact_page",
      created_at: new Date().toISOString()
    };
    var okLead = false, okCrm = false;
    try { var r1 = await sb.from("leads").insert(payload); okLead = !r1.error; } catch (e) { okLead = false; }
    try {
      var r2 = await sb.from("crm_leads").insert(crmRow({ kind: "rappel", page: "contact", name: v.name, phone: v.phone, city: v.city,
        note: "Demande de rappel · Besoin : " + v.need + (v.message ? " · " + v.message : "") }));
      okCrm = !r2.error;
    } catch (e) { okCrm = false; }
    return okCrm;
  }

  function success(){
    $("ctHost").innerHTML = '<div class="ct-ok" role="status"><span class="rond"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6.5 9.6 17 4 11.4"/></svg></span>' +
      "<h2>Merci.</h2><p>Une conseillère vous rappelle pendant nos horaires d’ouverture, de 10h à 21h.</p></div>";
    $("ctHost").setAttribute("tabindex", "-1");
    try { $("ctHost").focus({ preventScroll: true }); } catch (e) {}
  }

  function failure(v){
    status("L’envoi n’a pas abouti. Vos informations sont toujours dans le formulaire : vous pouvez réessayer, ou nous les envoyer sur WhatsApp." +
      '<br><a class="btn btn-ink" href="' + waLink(v).replace(/"/g, "&quot;") + '" target="_blank" rel="noopener">Envoyer sur WhatsApp</a>', "fail");
    var wa = $("ctStatus").querySelector("a"); if (wa) wa.focus();
  }

  $("ctPhone").addEventListener("blur", function(){
    var el = $("ctPhone"), help = $("ctPhoneHelp");
    if (!el.value.trim()) return;
    var ok = phoneOk(el.value);
    el.setAttribute("aria-invalid", ok ? "false" : "true");
    help.classList.toggle("err", !ok);
    help.textContent = ok ? "Mobile marocain, avec ou sans +212." : "Vérifiez le numéro : 06 XX XX XX XX ou +212 6 XX XX XX XX.";
  });

  form.addEventListener("submit", async function(e){
    e.preventDefault();
    var v = values();
    $("ctName").removeAttribute("aria-invalid"); $("ctCity").removeAttribute("aria-invalid");
    if (!v.name) { $("ctName").setAttribute("aria-invalid","true"); status("Indiquez votre nom.", "fail"); $("ctName").focus(); return; }
    if (!phoneOk(v.phone)) {
      $("ctPhone").setAttribute("aria-invalid", "true");
      status("Vérifiez le numéro : 06 XX XX XX XX ou +212 6 XX XX XX XX.", "fail"); $("ctPhone").focus(); return;
    }
    if (!v.city) { $("ctCity").setAttribute("aria-invalid","true"); status("Choisissez votre ville.", "fail"); $("ctCity").focus(); return; }
    /* robots : champ caché rempli → on affiche le merci sans rien envoyer */
    if ($("ctHp").value) { success(); return; }
    if (Date.now() - startedAt < MIN_MS) { status("Un instant, puis appuyez de nouveau sur « Demander un rappel ».", "wait"); return; }

    var btn = $("ctSend"), label = btn.textContent;
    btn.disabled = true; btn.textContent = "Envoi…"; status("");
    var ok = await send(v);
    btn.disabled = false; btn.textContent = label;
    if (ok) {
      try { if (window.fbq) fbq("track", "Lead"); } catch (_) {}
      try { if (window.gtag) gtag("event", "generate_lead", { form: "contact", page: location.pathname }); } catch (_) {}
      success();
    } else {
      failure(v);
    }
  });
})();
