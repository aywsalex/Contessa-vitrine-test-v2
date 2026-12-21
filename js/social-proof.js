/* Contessa — preuve sociale Google : SOURCE UNIQUE.
   Mettre à jour la note, le nombre d'avis et les avis ICI, nulle part ailleurs.
   Utilisé par : index.html, avis/, apropos.html, airbnb.html.
   L’accueil, /apropos et /airbnb affichent les 6 premiers (data-max) ; /avis/ les affiche tous.
   index.html et avis/index.html contiennent une copie statique : la régénérer après chaque changement.
   s = nombre d’étoiles quand ce n’est pas 5. */
window.CONTESSA_REVIEWS = {
  rating: '5,0',        // FR / AR (virgule)
  ratingEn: '5.0',      // EN (point)
  count: 60,            // relevé le 08/12/2026 sur la fiche Google
  url: 'https://maps.google.com/?cid=13072115068624479604',
  items: [
    { n: 'Mehdi BOUISSEF', i: 'MB', age: 'il y a une semaine', t: 'Très bonne expérience ! Équipe d’installation avec un matériel adapté et une finition de découpe de la porte irréprochable et une équipe technique professionnelle qui teste le matériel avant et après installation. Le tout avec un prix défiant toute concurrence. Je recommande vivement de travailler avec Contessa.' },
    { n: 'Kaoutar SAID', i: 'KS', age: 'il y a un mois', t: 'C’était un très bon choix pour moi et pour ma sécurité..l’installation était vite fait...fini les crises d’oublier sa clé ,j’ai aussi apprécié la qualité du caméra je recommande vivement..' },
    { n: 'EL KAOUTIT MFEDAL', i: 'EK', age: 'il y a un mois', t: 'Excellent accueil et service très professionnel. Je tiens à remercier tout particulièrement Wassima pour sa gentillesse, son accueil chaleureux et son professionnalisme. Une très belle expérience, je recommande vivement !' },
    { n: 'Immomonfort Monfort', i: 'IM', age: 'il y a 3 semaines', t: 'Une équipe très professionnelle, dirigée par Monsieur Azedine, qui a été à l’écoute et très présent tout au long du projet. L’installation de notre système de contrôle d’accès avec identification faciale et empreinte digitale a été réalisée avec beaucoup de soin. Le suivi a été irréprochable du début à la fin. Nous sommes ravis du résultat et recommandons cette société sans hésitation !' },
    { n: 'inaam achgaf', i: 'IA', age: 'il y a 2 semaines', t: 'Excellent service, équipe ponctuelle et professionnelle' },
    { n: 'Yazid Tiazziti', i: 'YT', age: 'il y a 7 mois', t: 'Équipe professionnelle, service et produit de qualité. J’ai pris la m1 pro, l’équipe arrivée au rendez-vous et c’était rapide 1 heure. Je recommande vivement cette société.' },
    { n: 'Kawtar Akry', i: 'KA', age: 'il y a 4 jours', t: 'Tres satisfaite de l’expérience, je recommande vivement' },
    { n: 'soufiane Bindach', i: 'SB', age: 'il y a 3 semaines', t: 'Service tres profetionel personel aimable et serviable ! imane et wassima !! Tres bon suivi de la comande jusqu’a installation ! Je recomend vivement ! Produit de qualité !' },
    { n: 'Fatiha Kholti', i: 'FK', age: 'il y a 3 semaines', t: 'Je remercie l’équipe pour l’installation d’un poignée connectée ; la vendeuse wassima très disponible pour les informations sur le produit, et les techniciens très professionnels et réactifs pour l’installation', s: 4 },
    { n: 'chaymae mari', i: 'CM', age: 'il y a 3 semaines', t: 'Magnifique et très pratique,je vous conseille vivement de l’acheter ,vous ne serez paa déçus' },
    { n: 'Yassine Touili', i: 'YT', age: 'il y a 3 semaines', t: 'Service professionnel, rapide et sérieux. Je recommande vivement.' },
    { n: 'Master A', i: 'MA', age: 'il y a 3 semaines', t: 'Ces gens sont professionels et un très bon service' },
    { n: 'ilaf sefiani', i: 'IS', age: 'il y a 3 semaines', t: 'Tres bon service et de bonne qualité' },
    { n: 'Naima Salhi', i: 'NS', age: 'il y a un mois', t: 'Je tiens à remercier infiniment toute l’équipe de Contessa Management à Tanger pour son excellent travail et son professionnalisme. […] J’ai été accueillie par des personnes formidables, adorables, souriantes et très respectueuses. Du début jusqu’à la fin, tout s’est parfaitement bien passé. Le service est rapide, sérieux et de grande qualité. Le travail a été réalisé avec beaucoup de soin et de professionnalisme. […]' },
    { n: 'maahi aiman', i: 'MA', age: 'il y a 2 mois', t: 'bon service, personnel à la hauteur , produit de qualité et un service apres vente garanti' },
    { n: 'Mariam Chaat', i: 'MC', age: 'il y a 5 mois', t: 'Wassima a fait preuve d’un grand professionnalisme, d’une grande capacité d’écoute et d’une réactivité exemplaire.' },
    { n: 'Hatim Tamer', i: 'HT', age: 'il y a 5 mois', t: 'Excellent service, personnel accueillant et professionnel.' },
    { n: 'Proo gbt', i: 'PG', age: 'il y a 5 mois', t: 'Fivesystems. Bonjour, je tiens à vous remercier chaleureusement pour votre excellent service. J’ai beaucoup apprécié votre professionnalisme et la qualité de votre prestation. Au plaisir de retravailler avec vous ! Bonne journée.' },
    { n: 'Khaoula Benmimoun', i: 'KB', age: 'il y a 6 mois', t: 'Vendeuse professionnelle et a l’écoute je recommande vivement.' },
    { n: 'Sellami Safae', i: 'SS', age: 'il y a 6 mois', t: 'vendeur sérieux et installateur très compétent et prof' },
    { n: 'Misteryouss youss', i: 'MY', age: 'il y a 6 mois', t: 'Vendeur très sérieus et à l’écoute. Installation par un professionnel très compétent. Je recommande' },
    { n: 'Noreba', i: 'N', age: 'il y a 6 mois', t: 'Je vous remercie pour la qualité de vos produits et votre bon service. Tout était très satisfaisant.' },
    { n: 'Akram Akram', i: 'AA', age: 'il y a 7 mois', t: 'Service rapide et professionnel, un grand merci a l’equipe.' }
  ]
};

(function () {
  var R = window.CONTESSA_REVIEWS;
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg>';
  function stars(label, n) {
    return '<div class="stars" role="img" aria-label="' + label + '">' + STAR.repeat(n || 5) + '</div>';
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  /* variant "testimonial" = accueil (.testimonial-grid / article.testimonial)
     variant "testi"       = /apropos et /airbnb (.testi-grid / blockquote.testi-card) */
  function render(el) {
    var variant = el.getAttribute('data-variant') || 'testi';
    var max = parseInt(el.getAttribute('data-max'), 10) || R.items.length;
    var items = R.items.slice(0, max), html = '';
    if (variant === 'testimonial') {
      html += '<div class="testimonial-grid reveal">';
      items.forEach(function (r) {
        html += '<article class="testimonial">' + stars((r.s || 5) + ' étoiles sur 5', r.s) +
          '<blockquote>« ' + esc(r.t) + ' »</blockquote>' +
          '<div class="who"><span class="avatar" aria-hidden="true">' + esc(r.i) + '</span>' +
          '<div class="who-meta"><span class="who-name">' + esc(r.n) + '</span>' +
          '<span class="who-role">Avis Google · ' + esc(r.age) + '</span></div></div></article>';
      });
      html += '</div><div class="google-proof reveal">' + stars(R.rating + ' sur 5') +
        '<p><strong>' + R.rating + ' / 5</strong> · ' + R.count + ' avis clients sur Google</p>' +
        '<a class="btn btn-gold" href="' + R.url + '" target="_blank" rel="noopener">Lire tous les avis sur Google</a></div>';
    } else {
      html += '<div class="testi-grid">';
      items.forEach(function (r) {
        html += '<blockquote class="testi-card"><p>« ' + esc(r.t) + ' »</p>' +
          '<footer><strong>' + esc(r.n) + '</strong><span>Avis Google · ' + esc(r.age) + '</span></footer></blockquote>';
      });
      html += '</div><p class="google-proof-line" style="margin-top:22px; text-align:center;">' +
        '<strong>' + R.rating + ' / 5</strong> · ' + R.count + ' avis clients sur Google — ' +
        '<a href="' + R.url + '" target="_blank" rel="noopener">lire tous les avis</a></p>';
    }
    el.innerHTML = html;
  }
  function boot() {
    var nodes = document.querySelectorAll('[data-contessa-reviews]');
    for (var i = 0; i < nodes.length; i++) render(nodes[i]);
    var isEn = (document.documentElement.lang || 'fr').slice(0, 2) === 'en';
    document.querySelectorAll('[data-contessa-rating]').forEach(function (n) { n.textContent = isEn ? R.ratingEn : R.rating; });
    document.querySelectorAll('[data-contessa-count]').forEach(function (n) { n.textContent = R.count; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
