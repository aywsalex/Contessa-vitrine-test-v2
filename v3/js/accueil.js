/* Accueil : code du site actuel (quiz, envoi des demandes dans Supabase et le CRM, message de bienvenue), sans modification de logique. */
const SUPABASE_URL  = 'https://ziczsslkzkudxaueqizn.supabase.co';
const SUPABASE_ANON = '__SUPABASE_ANON_KEY__';
/* vitesse : la bibliothèque Supabase (jsDelivr) n'est plus chargée en bloquant la page.
   Elle est demandée quand on en a besoin : après le chargement (temps libre), quand la galerie
   des installations approche de l'écran, ou à l'envoi d'un formulaire. Même fichier, même version. */
const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.0/dist/umd/supabase.min.js';
let sb = null; window.sb = null;
let sbPromise = null, sbFailed = false;
function loadSb(retry){
  if (sb) return Promise.resolve(sb);
  if (sbFailed && !retry) return Promise.resolve(null);
  if (sbPromise) return sbPromise;
  sbPromise = new Promise(resolve => {
    const done = () => {
      try { if (window.supabase && !sb) { sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON); window.sb = sb; } }
      catch (e) { console.warn('[Contessa] Supabase init:', e && e.message); }
      if (!sb) { sbPromise = null; sbFailed = true; } // un formulaire pourra réessayer : loadSb(true)
      resolve(sb);
    };
    if (window.supabase) return done();
    const tag = document.createElement('script');
    tag.src = SUPABASE_JS; tag.async = true;
    tag.onload = done; tag.onerror = () => { tag.remove(); done(); };
    document.head.appendChild(tag);
  });
  return sbPromise;
}
window.loadSb = loadSb;
/* ce qui lit la base attend le premier de : temps libre après chargement, ou galerie proche de l'écran */
const sbJobs = []; let sbJobsRun = false;
function runSbJobs(){ if (sbJobsRun) return; sbJobsRun = true; loadSb().then(() => sbJobs.splice(0).forEach(f => { try { f(); } catch (e) { console.warn(e); } })); }
function whenSbNeeded(fn){ if (sbJobsRun) { loadSb().then(fn); } else { sbJobs.push(fn); } }
(function(){
  const idle = () => (window.requestIdleCallback ? requestIdleCallback(runSbJobs, { timeout: 3000 }) : setTimeout(runSbJobs, 1500));
  if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
  const g = document.getElementById('installationsGrid');
  if (g && 'IntersectionObserver' in window) {
    const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { o.disconnect(); runSbJobs(); } }, { rootMargin: '800px 0px' });
    o.observe(g.closest('section') || g);
  }
})();


const quizSheet = document.getElementById('quizSheet');
let quizFocus = null;
function openQuiz(){ quizFocus = document.activeElement; quizSheet.removeAttribute('hidden'); document.body.style.overflow = 'hidden'; setTimeout(() => quizSheet.querySelector('.quiz-screen.active button, .quiz-sheet-close').focus(), 50); }
function closeQuiz(){ quizSheet.setAttribute('hidden', ''); document.body.style.overflow = ''; if (quizFocus) quizFocus.focus(); if (location.hash === '#quiz') history.replaceState(null, '', location.pathname); }
document.querySelectorAll('[data-quiz-close]').forEach(el => el.addEventListener('click', closeQuiz));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !quizSheet.hidden) closeQuiz(); });
document.querySelectorAll('a[href="#quiz"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openQuiz(); }));
if (location.hash === '#quiz') setTimeout(openQuiz, 300);
function showWelcomeModal(customerName){
  const overlay = document.getElementById('welcomeOverlay');
  if (!overlay) return;
  const greeting = document.getElementById('welcomeGreeting');
  if (greeting && customerName) {
    greeting.textContent = customerName + ', bienvenue dans la ';
  }
  overlay.hidden = false;
}
function closeWelcomeModal(){
  document.getElementById('welcomeOverlay').hidden = true;
}
document.getElementById('welcomeClose')?.addEventListener('click', closeWelcomeModal);
document.getElementById('welcomeOverlay')?.addEventListener('click', e => {
  if (e.target.id === 'welcomeOverlay') closeWelcomeModal();
});

// Auto-show if redirected from a successful checkout
(function checkWelcome(){
  const params = new URLSearchParams(location.search);
  const fromCheckout = params.get('welcome') === '1' || localStorage.getItem('contessa_welcome') === '1';
  if (fromCheckout) {
    const name = params.get('name') || localStorage.getItem('contessa_welcome_name') || '';
    localStorage.removeItem('contessa_welcome');
    localStorage.removeItem('contessa_welcome_name');
    setTimeout(() => showWelcomeModal(name), 400);
    // Clean URL
    if (history.replaceState) history.replaceState({}, '', location.pathname);
  }
})();

const _q = id => document.getElementById(id);
const introScreen = _q('quizIntroScreen'), qScreen = _q('quizQuestionScreen'), resScreen = _q('quizResultScreen'), contactScreen = _q('quizContactScreen'), successScreen = _q('quizSuccessScreen');
function showQuizScreen(name){
  [introScreen, qScreen, resScreen, contactScreen, successScreen].forEach(el => el && el.classList.remove('active'));
  ({ intro: introScreen, q: qScreen, res: resScreen, contact: contactScreen, success: successScreen })[name].classList.add('active');
  const c = document.querySelector('.quiz-sheet-card'); if (c) c.scrollTop = 0;
}
const quizState = { idx: 0, scores: {}, doors: 1, answers: [], property: null, top: null, total: 0, res: null };
const fmtQ = ContessaQuiz.fmt;
const quizRun = new ContessaQuiz({ title: _q('quizQuestionTitle'), sub: _q('quizSub'), step: _q('quizStepNum'), bar: _q('quizBarFill'), opts: _q('quizOptions'), back: _q('quizBack') }, r => {
  showQuizScreen('res');
  const t = r.top;
  Object.assign(quizState, { res: r, top: t.fam, total: r.total, doors: r.nb, property: r.a.bien, answers: r.answers.map((x, i) => ({ q: x.q, a: x.label, idx: i })), scores: {} });
  _q('quizResultTitle').textContent = t.n + ' : ' + fmtQ(t.p);
  _q('quizResultDesc').textContent = r.why(t) + '. Pose par notre équipe, garantie 2 ans, paiement à la pose.' + (r.door === 'nsp' ? ' Envoyez-nous une photo de la porte pour confirmer.' : '');
  _q('quizPick').innerHTML = '<h4>Les modèles qui correspondent</h4><ul>' + r.models.map(m => `<li><a href="/serrure/${m.s}/"><b>${m.n}</b></a><span>${fmtQ(m.p)}</span></li>`).join('') + '</ul>';
  _q('quizExtras').innerHTML = [[`${t.n} × ${r.nbLabel}`, (r.from ? 'dès ' : '') + fmtQ(t.p * r.nb)], ['Installation', 'Selon la ville et la porte'], ['Garantie', '2 ans']].concat(r.extras).map(e => `<div class="quiz-extra-row"><span>${e[0]}</span><span>${e[1]}</span></div>`).join('');
  _q('quizEstimate').textContent = (r.from ? 'dès ' : '') + fmtQ(r.total);
});
function resetQuiz(){ quizState.res = null; }
_q('quizStart').addEventListener('click', () => { showQuizScreen('q'); quizRun.start(); });

/* result → contact step */
_q('quizGoToContact').addEventListener('click', () => {
  showQuizScreen('contact');
  setTimeout(() => _q('quizName').focus(), 200);
});
_q('quizContactBack').addEventListener('click', () => showQuizScreen('res'));

_q('quizBack').addEventListener('click', () => quizRun.back());

_q('quizRestart').addEventListener('click', () => {
  resetQuiz();
  showQuizScreen('intro');
});

/* contact form → Supabase lead + draft devis */
_q('quizContactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = _q('quizContactError');
  errEl.setAttribute('hidden', '');

  const name = _q('quizName').value.trim();
  const phone = _q('quizPhone').value.trim();
  const city = _q('quizCity').value.trim();
  const email = _q('quizEmail').value.trim();

  if (!name || !phone || !city) {
    errEl.textContent = 'Nom, téléphone et ville requis.';
    errEl.removeAttribute('hidden');
    return;
  }
  // basic phone validation: at least 8 digits
  if ((phone.replace(/\D/g, '')).length < 8) {
    errEl.textContent = 'Numéro de téléphone invalide.';
    errEl.removeAttribute('hidden');
    return;
  }

  const submitBtn = _q('quizContactSubmit');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Envoi en cours…';

  // Map answers to a JSON payload for the dashboard
  const quiz_answers = {
    answers: quizState.answers,
    scores: quizState.scores,
    doors: quizState.doors,
    recommended: quizState.top,
    recommended_models: quizState.res.models.map(m => m.n),
    estimated_total_dhs: quizState.total
  };

  let leadId = null;
  let leadError = null;

  await loadSb(true);
  if (sb) {
    try {
      const { data, error } = await sb.from('leads').insert({
        name,
        phone,
        email: email || null,
        city,
        property_type: quizState.property,
        source: 'quiz',
        quiz_answers,
        recommended_family: quizState.top,
        estimated_total_dhs: quizState.total,
        status: 'new'
      }).select().single();
      if (error) { leadError = error.message; }
      else { leadId = data?.id; }
      crmLead({ kind:'quiz', page:'accueil/quiz', name, phone, email, city,
        note: 'Bien : ' + (quizState.property||'') + ' · Reco : ' + quizState.res.top.n + ' · Estimation : ' + (quizState.total||0) + ' Dhs',
        quiz: { property: quizState.property, reco: quizState.res.top.n, total: quizState.total, answers: quiz_answers }, cart_total: quizState.total||0 });
    } catch (err) {
      leadError = err.message || 'Erreur réseau.';
    }
  } else {
    leadError = 'Service indisponible. Veuillez nous contacter directement sur WhatsApp.';
  }

  // even if lead insert fails, we let the user reach success with WA fallback
  // but show the error so they know
  submitBtn.disabled = false;
  submitBtn.textContent = 'Envoyer mon devis';

  if (leadError) {
    errEl.textContent = 'Erreur d\'envoi : ' + leadError + ' Vous pouvez nous contacter sur WhatsApp.';
    errEl.removeAttribute('hidden');
    // still show success-with-WA-fallback after a short pause
    setTimeout(showSuccessFallback, 600);
    return;
  }

  // try to create a draft devis with the lead's items/total too — non-blocking
  try {
    if (sb && leadId) {
      const t = quizState.res.top;
      const items = [{ product_slug: t.s, name: `${t.n} × ${quizState.doors} porte${quizState.doors > 1 ? 's' : ''}`, qty: quizState.doors, unit_price_dhs: t.p, total_dhs: t.p * quizState.doors }];
      await sb.from('devis').insert({
        lead_id: leadId,
        client_name: name,
        client_phone: phone,
        client_email: email || null,
        client_city: city,
        property_type: quizState.property,
        items,
        subtotal_dhs: quizState.total,
        total_dhs: quizState.total,
        status: 'new',
        valid_until: new Date(Date.now() + 30*24*3600*1000).toISOString().slice(0,10),
        notes_to_client: 'Devis généré automatiquement depuis le quiz du site.'
      });
    }
  } catch (e) { /* draft devis is best-effort */ }

  // success
  localStorage.setItem('contessa_quiz_done', '1');
  
  // build personalised WA link with rich formatting
  const reco = quizState.res.models.map(m => m.n).join(', ');
  const propLabel = ({villa:'Villa', appartement:'Appartement', airbnb:'Airbnb', bureau:'Bureau'})[quizState.property] || quizState.property || '—';
  const refShort = leadId ? leadId.slice(0, 8).toUpperCase() : '—';
  const totalStr = quizState.total.toLocaleString('fr-FR').replace(/,/g, ' ');
  const doorsLabel = `${Math.round(quizState.doors)} porte${quizState.doors > 1 ? 's' : ''}`;

  const waLines = [
    `Bonjour Contessa Management,`,
    ``,
    `Je viens de compléter le quiz devis sur votre site (réf. ${refShort}).`,
    ``,
    `*Mon profil*`,
    `• Nom : ${name}`,
    `• Téléphone : ${phone}`,
    `• Ville : ${city}`,
    `• Type de bien : ${propLabel}`,
    email ? `• Email : ${email}` : null,
    ``,
    `*Recommandation*`,
    `• Modèles : ${reco}`,
    ...quizState.answers.slice(1).map(a => `• ${a.q.replace(' ?', '')} : ${a.a}`),
        `• Estimation : ${totalStr} Dhs`,
    ``,
    `J'aimerais recevoir mon devis personnalisé et discuter des prochaines étapes. Merci !`
  ].filter(Boolean);

  const waMsg = encodeURIComponent(waLines.join('\n'));
  _q('quizSuccessWa').href = `https://wa.me/212660112915?text=${waMsg}`;
  _q('quizSuccessRef').textContent = refShort;
  showQuizScreen('success');
});

function showSuccessFallback(){
  const name = _q('quizName').value.trim();
  const phone = _q('quizPhone').value.trim();
  const city = _q('quizCity').value.trim();
  const waMsg = encodeURIComponent(`Bonjour Contessa Management, je viens de remplir le quiz mais l'envoi a échoué. Je suis ${name} (${phone}, ${city}). Modèle recommandé : ${quizState.res.top.n}. Estimation : ${quizState.total.toLocaleString('fr-FR').replace(/,/g, ' ')} Dhs.`);
  _q('quizSuccessWa').href = `https://wa.me/212660112915?text=${waMsg}`;
  _q('quizSuccessRefWrap').setAttribute('hidden', '');
  showQuizScreen('success');
}

resetQuiz();

document.getElementById('cartSubmit').addEventListener('click', async () => {
  { const m = document.getElementById('cartMessage'), l = window.contessaPanier ? contessaPanier.liste() : ''; if (l && m.value.indexOf('• ') < 0) m.value = (m.value ? m.value + '\n' : '') + l; }
  const errEl = document.getElementById('cartError');
  errEl.setAttribute('hidden', '');
  const name = document.getElementById('cartName').value.trim();
  const phone = document.getElementById('cartPhone').value.trim();
  const email = document.getElementById('cartEmail').value.trim();
  const city = document.getElementById('cartCity').value;
  const property = document.getElementById('cartProperty').value;
  const message = document.getElementById('cartMessage').value.trim();

  if (!name || !phone || !city) {
    errEl.textContent = 'Nom, téléphone et ville requis.';
    errEl.removeAttribute('hidden');
    return;
  }
  if (phone.replace(/\D/g, '').length < 8) {
    errEl.textContent = 'Numéro de téléphone invalide.';
    errEl.removeAttribute('hidden');
    return;
  }

  const submitBtn = document.getElementById('cartSubmit');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Envoi en cours…';

  let leadError = null;
  await loadSb(true);
  if (sb) {
    try {
      const { error } = await sb.from('leads').insert({
        name, phone,
        email: email || null,
        city,
        property_type: property || null,
        source: 'cart-form',
        quiz_answers: message ? { message } : null,
        status: 'new'
      });
      if (error) leadError = error.message;
      try { if (window.fbq) fbq('track','Lead'); } catch(_){}
        crmLead({ kind:'rappel', page:'accueil/formulaire', name, phone, email, city, note: (property ? 'Bien : ' + property + ' · ' : '') + (message||'') });
    } catch (e) { leadError = e.message || 'Erreur réseau.'; }
  } else { leadError = 'Service indisponible.'; }

  submitBtn.disabled = false;
  submitBtn.textContent = 'Envoyer ma demande';

  if (leadError) {
    errEl.textContent = 'Erreur : ' + leadError + ' Vous pouvez nous écrire sur WhatsApp.';
    errEl.removeAttribute('hidden');
    return;
  }

  // success — replace body content with success state
  document.getElementById('cartBody').innerHTML = `
    <div class="cart-success">
      <div class="check-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></div>
      <h3>Demande envoyée !</h3>
      <p>Notre équipe vous contacte sous 24h. Vous préférez un suivi WhatsApp ?</p>
      <a href="https://wa.me/212660112915?text=${encodeURIComponent('Bonjour, je viens de soumettre ma demande sur le site (' + name + ').')}" target="_blank" rel="noopener" class="btn btn-gold u16">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 11a8 8 0 0 1-8 8h-1l-4 3v-3.5a8 8 0 1 1 13-7.5z"/></svg>
        WhatsApp
      </a>
    </div>
  `;
  
});

