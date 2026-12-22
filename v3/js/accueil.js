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

const quizQuestions = [
  {
    title: 'Pour quel type de bien ?',
    options: [
      { label: 'Villa ou maison familiale', scores: { i:3, k:2 }, property: 'villa' },
      { label: 'Appartement', scores: { x:2, d:2 }, property: 'appartement' },
      { label: 'Airbnb / location courte', scores: { m1:3, d:2, lockbox:2 }, property: 'airbnb' },
      { label: 'Bureau ou espace pro', scores: { m1:2, i:2, tags:1 }, property: 'bureau' }
    ]
  },
  {
    title: 'Combien de portes à équiper ?',
    options: [
      { label: 'Une seule porte', scores: { i:1, x:1, m1:1, k:1, d:1 } },
      { label: '2 à 3 portes', scores: { x:2, d:2 } },
      { label: '4 à 5 portes', scores: { x:3, d:2, tags:2 } },
      { label: '6 portes ou plus', scores: { x:3, d:2, tags:3 } }
    ]
  },
  {
    title: 'Votre priorité absolue ?',
    options: [
      { label: 'Luxe & design éditorial', scores: { i:3, k:2 } },
      { label: 'Sécurité maximale + caméra', scores: { i:2, m1:3 } },
      { label: 'Gestion à distance Airbnb', scores: { m1:3, d:2, lockbox:2 } },
      { label: 'Prix juste, simplicité', scores: { x:3, d:1 } }
    ]
  },
  {
    title: 'Quel type de porte d’entrée ?',
    options: [
      { label: 'Bois ou blindée', scores: { i:2, x:2, m1:2, k:2 } },
      { label: 'Métallique', scores: { d:3, x:1 } },
      { label: 'Aluminium fine ou verre', scores: { d:2, x:2 } },
      { label: 'Je ne suis pas sûr·e', scores: { i:1, x:1, m1:1, k:1, d:1 } }
    ]
  },
  {
    title: 'Votre budget par porte ?',
    options: [
      { label: 'Moins de 2 000 Dhs', scores: { x:3 } },
      { label: '2 000 – 3 000 Dhs', scores: { m1:2, d:3 } },
      { label: '3 000 – 4 000 Dhs', scores: { i:2, k:3 } },
      { label: '4 000 Dhs ou plus', scores: { i:3 } }
    ]
  },
  {
    title: 'Accessoires souhaités ?',
    options: [
      { label: 'Coffre à clé sécurisé', scores: { lockbox:3 } },
      { label: 'Tags supplémentaires', scores: { tags:3 } },
      { label: 'Caméra / sonnette', scores: { m1:2 } },
      { label: 'Aucun, juste la serrure', scores: {} }
    ]
  }
];

const quizFamilies = {
  i: {
    name: 'Série I',
    title: "Reconnaissance faciale",
    desc: "Reconnaissance faciale, empreinte, paume — pour villas et portes principales. Inclut aussi l'A30 (grand écran) et l'Urus (commande vocale). L'I50, en titane, résiste à la pluie, embarque une caméra UHD 4K et fait office d'interphone.",
    models: [{n:'I30', p:3500},{n:'A30', p:3400},{n:'I40', p:4000},{n:'I50 — Titane', p:5000},{n:'Urus', p:3500}],
    pickPrice: 4000
  },
  x: {
    name: 'Série X',
    title: "Empreinte digitale",
    desc: "Cinq modèles — de la X1 à poignée à la X5 Cam avec caméra. Empreinte digitale et code sur toute la série, de 1 100 à 1 900 Dhs.",
    models: [{n:'X1', p:1100},{n:'X5 Mini', p:1450},{n:'X5', p:1600},{n:'X5 Cam', p:1800},{n:'X5 Plus', p:1900}],
    pickPrice: 1800
  },
  m1: {
    name: 'Série M1',
    title: 'Caméra & audio bidirectionnel',
    desc: "La M1 Pro FC associe caméra, reconnaissance faciale et audio bidirectionnel — vous parlez à vos visiteurs depuis l'app Tuya, où que vous soyez. Pour les locations Airbnb et les villas.",
    models: [{n:'M1 Pro', p:2400},{n:'M1 Pro FC', p:2700}],
    pickPrice: 2700
  },
  k: {
    name: 'Série K',
    title: "L'audace, le mouvement",
    desc: "La K10 — grand écran, reconnaissance faciale, empreinte et code, alerte quand quelqu'un reste 3 secondes devant la porte. Pour une porte qui se remarque.",
    models: [{n:'K10', p:3400}],
    pickPrice: 3400
  },
  d: {
    name: 'Série D5',
    title: 'Aluminium pour portes métalliques',
    desc: "Pour les portes métalliques uniquement — coque en aluminium fine, codes temporaires, app Tuya. Une serrure discrète pour les portes en métal.",
    models: [{n:'D5 Slim', p:2600},{n:'D5 Prime', p:2700}],
    pickPrice: 2700
  }
};

const quizState = { idx: 0, scores: {}, doors: 1, history: [], answers: [], property: null, top: null, total: 0 };

const _q = id => document.getElementById(id);
const introScreen = _q('quizIntroScreen');
const qScreen = _q('quizQuestionScreen');
const resScreen = _q('quizResultScreen');
const contactScreen = _q('quizContactScreen');
const successScreen = _q('quizSuccessScreen');

function showQuizScreen(name){
  [introScreen, qScreen, resScreen, contactScreen, successScreen].forEach(el => el && el.classList.remove('active'));
  if (name === 'intro') introScreen.classList.add('active');
  if (name === 'q') qScreen.classList.add('active');
  if (name === 'res') resScreen.classList.add('active');
  if (name === 'contact') contactScreen.classList.add('active');
  if (name === 'success') successScreen.classList.add('active');
}

function resetQuiz(){
  quizState.idx = 0;
  quizState.scores = { i:0, x:0, m1:0, k:0, d:0, lockbox:0, tags:0 };
  quizState.doors = 1;
  quizState.history = [];
  quizState.answers = [];
  quizState.property = null;
  quizState.top = null;
  quizState.total = 0;
}

function renderQuizQuestion(){
  const q = quizQuestions[quizState.idx];
  const letters = ['A','B','C','D'];
  _q('quizQuestionTitle').textContent = q.title;
  _q('quizStepNum').textContent = `Question ${quizState.idx+1} / ${quizQuestions.length}`;
  _q('quizBarFill').style.width = ((quizState.idx + 1) / quizQuestions.length * 100) + '%';
  _q('quizBack').toggleAttribute('disabled', quizState.idx === 0);
  const optsEl = _q('quizOptions');
  optsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-option';
    b.innerHTML = `<span class="quiz-letter">${letters[i]}</span><span class="quiz-text">${opt.label}</span>`;
    b.addEventListener('click', () => {
      if (quizState.idx === 0 && opt.property) quizState.property = opt.property;
      if (quizState.idx === 1) {
        quizState.doors = [1, 2.5, 4.5, 7][i] || 1;
      }
      Object.entries(opt.scores).forEach(([k,v]) => {
        quizState.scores[k] = (quizState.scores[k] || 0) + v;
      });
      quizState.history[quizState.idx] = { scores: opt.scores, doors: quizState.doors, label: opt.label, property: opt.property };
      quizState.answers[quizState.idx] = { q: q.title, a: opt.label, idx: i };
      quizState.idx++;
      if (quizState.idx >= quizQuestions.length) renderQuizResult();
      else renderQuizQuestion();
    });
    optsEl.appendChild(b);
  });
}

function renderQuizResult(){
  showQuizScreen('res');
  const fams = ['i','x','m1','k','d'];
  const ranked = fams.map(k => ({k, s: quizState.scores[k] || 0})).sort((a,b) => b.s - a.s);
  const top = ranked[0];
  const fam = quizFamilies[top.k];

  _q('quizResultTitle').innerHTML = `${fam.name} — <em>${fam.title}</em>.`;
  _q('quizResultDesc').textContent = fam.desc;

  _q('quizPick').innerHTML = `
    <h4>Famille recommandée</h4>
    <span class="pick-name">${fam.name}</span>
    <p class="pick-desc">${fam.title}</p>
    <ul>
      ${fam.models.map(m => `<li><span>${m.n}</span><span>${m.p.toLocaleString('fr-FR').replace(/,/g, ' ')} Dhs</span></li>`).join('')}
    </ul>
  `;

  const doors = quizState.doors;
  const extras = [];
  extras.push({ label: `${fam.name} × ${Math.round(doors)} porte${doors>1?'s':''}`, value: `${(fam.pickPrice * doors).toLocaleString('fr-FR').replace(/,/g, ' ')} Dhs` });
  extras.push({ label: 'Installation', value: 'Gratuite' });
  extras.push({ label: 'Tags inclus', value: '4 par serrure' });
  extras.push({ label: 'Clés non-reproductibles', value: '2 par serrure' });
  if ((quizState.scores.lockbox||0) >= 2) extras.push({ label: 'Lockbox Pro', value: '1 500 Dhs' });
  if ((quizState.scores.tags||0) >= 2) extras.push({ label: 'Tags supplémentaires (×4)', value: '100 Dhs' });
  _q('quizExtras').innerHTML = extras.map(e =>
    `<div class="quiz-extra-row"><span>${e.label}</span><span>${e.value}</span></div>`
  ).join('');

  let total = fam.pickPrice * doors;
  if ((quizState.scores.lockbox||0) >= 2) total += 1500;
  if ((quizState.scores.tags||0) >= 2) total += 100;
  _q('quizEstimate').textContent = `${Math.round(total).toLocaleString('fr-FR').replace(/,/g, ' ')} Dhs`;

  // store result for the contact step / submission
  quizState.top = top.k;
  quizState.total = Math.round(total);
}

_q('quizStart').addEventListener('click', () => {
  resetQuiz();
  showQuizScreen('q');
  renderQuizQuestion();
});

/* result → contact step */
_q('quizGoToContact').addEventListener('click', () => {
  showQuizScreen('contact');
  setTimeout(() => _q('quizName').focus(), 200);
});
_q('quizContactBack').addEventListener('click', () => showQuizScreen('res'));

_q('quizBack').addEventListener('click', () => {
  if (quizState.idx === 0) return;
  quizState.idx--;
  const last = quizState.history[quizState.idx];
  if (last) {
    Object.entries(last.scores).forEach(([k,v]) => {
      quizState.scores[k] = Math.max(0, (quizState.scores[k] || 0) - v);
    });
  }
  renderQuizQuestion();
});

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
        note: 'Bien : ' + (quizState.property||'') + ' · Reco : ' + (quizState.top||'') + ' · Estimation : ' + (quizState.total||0) + ' Dhs',
        quiz: { property: quizState.property, reco: quizState.top, total: quizState.total, answers: quiz_answers }, cart_total: quizState.total||0 });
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
      const fam = quizFamilies[quizState.top];
      const items = fam ? [{
        product_slug: fam.models[0]?.n.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        name: `${fam.name} × ${Math.round(quizState.doors)} porte${quizState.doors > 1 ? 's' : ''}`,
        qty: Math.round(quizState.doors),
        unit_price_dhs: fam.pickPrice,
        total_dhs: fam.pickPrice * Math.round(quizState.doors)
      }] : [];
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
  const famLabel = quizFamilies[quizState.top]?.name || quizState.top;
  const famTitle = quizFamilies[quizState.top]?.title || '';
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
    `• Famille : ${famLabel}${famTitle ? ' — ' + famTitle : ''}`,
    `• Portes : ${doorsLabel}`,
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
  const waMsg = encodeURIComponent(`Bonjour Contessa Management, je viens de remplir le quiz mais l'envoi a échoué. Je suis ${name} (${phone}, ${city}). Famille recommandée : ${quizFamilies[quizState.top]?.name || quizState.top}. Estimation : ${quizState.total.toLocaleString('fr-FR').replace(/,/g, ' ')} Dhs.`);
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

