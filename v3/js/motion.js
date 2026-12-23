/* Contessa — couche de mouvement.
   Un seul geste : les blocs montent en s'ouvrant quand ils entrent
   dans le champ. Pas d'écouteur de scroll, un IntersectionObserver.
   Sans effet si l'utilisateur a demandé moins d'animations. */
(function () {
  'use strict';

  var reduce = window.matchMedia &&
               window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mesure la luminance réelle du fond des conteneurs susceptibles
  // d'être sombres, et corrige la classe d'accent en conséquence.
  function tone() {
    var sel = '.topbar, footer, .kpis-section, .maison-section, .cities-section,' +
              ' .roi-section, .pack-section, .cta-section, .cta-block,' +
              ' .partenariat-section, .contact-cta, .map-section, .showroom,' +
              ' .cart-overlay, .cat-card.feature, .band-dark, .dark-section, .promo-card.dark';
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      var c = getComputedStyle(els[i]).backgroundColor;
      var m = c.match(/[\d.]+/g);
      if (!m) continue;
      if (m.length > 3 && parseFloat(m[3]) < 0.5) continue;
      var v = [m[0], m[1], m[2]].map(function (x) {
        x = x / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
      });
      var L = 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
      els[i].classList.toggle('on-dark', L <= 0.18);
      els[i].classList.toggle('on-light', L > 0.18);
    }
  }

  // Le film : la navigation reste transparente tant que l'écran d'ouverture
  // est visible, puis se pose. Un observateur, pas d'écouteur de scroll.
  function film() {
    var f = document.querySelector('.film');
    if (!f) return;
    document.body.classList.add('has-film');
    var head = document.querySelector('.site-header, header.sticky, header');
    if (head) {
      var h = head.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--header-h', Math.round(h) + 'px');
    }
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { document.body.classList.toggle('on-film', e.isIntersecting); });
    }, { rootMargin: '-72px 0px 0px 0px', threshold: 0.02 });
    io.observe(f);
    // Lecture économe : la vidéo s'arrête quand le film est hors champ.
    var v = f.querySelector('video');
    if (v) {
      // <source media> n'est pas honoré par les navigateurs pour <video> :
      // on choisit le fichier selon la largeur, avant le premier chargement.
      var portrait = window.matchMedia('(max-width: 767px)').matches;
      var srcs = v.querySelectorAll('source');
      var pick = null;
      srcs.forEach(function (s) { var md = s.getAttribute('media') || ''; if (portrait ? md.indexOf('max-width') > -1 : !md) pick = s.getAttribute('src'); });
      if (pick && v.currentSrc.indexOf(pick) === -1) {
        v.src = pick;
        if (portrait) v.poster = pick.replace('.mp4', '.jpg');
        v.load();
      }
      var vo = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { if (!v.dataset.userPaused) v.play().catch(function(){}); } else { v.pause(); } });
      }, { threshold: 0.05 });
      vo.observe(f);
    }
  }

  // Chaque vidéo automatique a son bouton lecture/pause.
  function controls() {
    document.querySelectorAll('.film-ctl, .geste-ctl').forEach(function (btn) {
      var wrap = btn.closest('.film, .geste-media');
      var v = wrap && wrap.querySelector('video');
      if (!v && wrap && wrap.querySelector('.film-slides')) {
        btn.addEventListener('click', function () {
          var paused = wrap.classList.toggle('paused');
          btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
          btn.setAttribute('aria-label', paused ? 'Relancer le diaporama' : 'Mettre le diaporama en pause');
        });
        return;
      }
      if (!v) return;
      btn.addEventListener('click', function () {
        var paused = btn.getAttribute('aria-pressed') === 'true';
        if (paused) { v.play().catch(function(){}); } else { v.pause(); }
        btn.setAttribute('aria-pressed', paused ? 'false' : 'true');
        btn.setAttribute('aria-label', paused ? 'Mettre la vidéo en pause' : 'Relancer la vidéo');
        v.dataset.userPaused = paused ? '' : '1';
      });
    });
  }

  // Le film complet s'ouvre dans une boîte ; le film d'ouverture se met
  // en pause pendant ce temps et reprend à la fermeture.
  function filmDialog() {
    var dlg = document.getElementById('filmDialog');
    if (!dlg || typeof dlg.showModal !== 'function') return;
    var full = dlg.querySelector('video');
    var hero = document.querySelector('.film-video');
    var portrait = window.matchMedia('(max-width: 767px)').matches;
    full.querySelectorAll('source').forEach(function (s) {
      var md = s.getAttribute('media') || '';
      if (portrait ? md.indexOf('max-width') > -1 : !md) full.src = s.getAttribute('src');
    });
    full.poster = portrait ? 'video/hero-portrait.jpg' : 'video/hero-landscape.jpg';
    document.querySelectorAll('[data-open-film]').forEach(function (b) {
      b.addEventListener('click', function () {
        dlg.showModal(); if (hero) hero.pause();
        full.currentTime = 0; full.play().catch(function(){});
        try { gtag('event', 'film_open', { page: location.pathname }); } catch(_){}
      });
    });
    function close() { full.pause(); dlg.close(); if (hero && !hero.dataset.userPaused) hero.play().catch(function(){}); }
    dlg.querySelectorAll('[data-close-film]').forEach(function (b) { b.addEventListener('click', close); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    full.addEventListener('ended', close);
  }

  // Menu latéral : un voile derrière, qui ferme au clic.
  function sideMenu() {
    var d = document.getElementById('mobileDrawer');
    var sc = document.getElementById('sideScrim');
    var close = document.getElementById('menuClose');
    if (!d || !sc) return;
    var sync = function () {
      var on = d.classList.contains('open');
      if (on) { sc.hidden = false; requestAnimationFrame(function () { sc.classList.add('on'); }); }
      else { sc.classList.remove('on'); setTimeout(function () { if (!d.classList.contains('open')) sc.hidden = true; }, 400); }
    };
    new MutationObserver(sync).observe(d, { attributes: true, attributeFilter: ['class'] });
    sc.addEventListener('click', function () { if (close) close.click(); });
  }

  // Gammes / portes : deux onglets, un seul panneau visible.
  function rangeTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.range-tabs [role="tab"]'));
    if (!tabs.length) return;
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        x.tabIndex = on ? 0 : -1;
        var pnl = document.getElementById(x.getAttribute('aria-controls'));
        if (pnl) {
          pnl.hidden = !on;
          if (on) pnl.querySelectorAll('.reveal').forEach(function (r) { r.classList.add('visible'); });
        }
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        select(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
      });
    });
    function fromHash() {
      if (location.hash !== '#categories') return;
      var r = document.getElementById('tab-rooms');
      if (r) { select(r); var sec = document.getElementById('families'); if (sec) sec.scrollIntoView(); }
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
  }

  // Séries : pastilles qui mènent au bon endroit du rail, et qui
  // suivent la série visible. Observateur borné au rail.
  function famRail() {
    var rail = document.getElementById('famRail');
    if (!rail) return;
    var pills = Array.prototype.slice.call(document.querySelectorAll('.fam-pills a'));
    var groups = Array.prototype.slice.call(rail.querySelectorAll('.fam-group'));
    function mark(k) { pills.forEach(function (p) { var on = p.dataset.fam === k; p.classList.toggle('on', on); if (on) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); }); }
    function go(g) {
      var pad = parseFloat(getComputedStyle(rail).paddingLeft) || 0;
      rail.scrollTo({ left: g.offsetLeft - rail.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
    }
    pills.forEach(function (p) {
      p.addEventListener('click', function (e) {
        e.preventDefault();
        var g = document.getElementById('fam-' + p.dataset.fam);
        if (g) { go(g); mark(p.dataset.fam); }
      });
    });
    mark(groups[0] && groups[0].dataset.fam);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) mark(e.target.dataset.fam); });
      }, { root: rail, rootMargin: '0px -70% 0px 0px', threshold: 0 });
      groups.forEach(function (g) { io.observe(g); });
    }
    document.querySelectorAll('.fam-arrow').forEach(function (b) {
      b.addEventListener('click', function () {
        rail.scrollBy({ left: Number(b.dataset.dir) * rail.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  }

  // La vidéo du geste ne se télécharge que lorsqu'elle approche de l'écran.
  function gesteVideo() {
    var v = document.querySelector('.geste-media video');
    if (!v) return;
    if (!('IntersectionObserver' in window)) { v.preload = 'auto'; v.play().catch(function(){}); return; }
    var vo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { if (!v.dataset.userPaused) v.play().catch(function(){}); }
        else if (!v.paused) v.pause();
      });
    }, { rootMargin: '200px 0px', threshold: 0 });
    vo.observe(v);
  }

  function run() {
    sideMenu();
    gesteVideo();
    rangeTabs();
    famRail();
    film();
    controls();
    filmDialog();
    tone();
    // Pages qui n'ont pas déjà leur propre observateur : on balise
    // les blocs de contenu de premier niveau.
    if (!document.querySelector('.reveal')) {
      var sel = 'main > section, main > article, .section, .legal-section,' +
                ' .family-block, .prose > h2, .prose > p, .faq-item';
      var blocks = document.querySelectorAll(sel);
      for (var i = 0; i < blocks.length; i++) {
        blocks[i].classList.add('reveal');
        if (i < 5) blocks[i].setAttribute('data-d', String(i));
      }
    }

    var items = document.querySelectorAll('.reveal:not(.visible)');
    if (!items.length) return;

    if (reduce || !('IntersectionObserver' in window)) {
      for (var j = 0; j < items.length; j++) items[j].classList.add('visible');
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('visible');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    for (var k = 0; k < items.length; k++) io.observe(items[k]);

    // Filet de sécurité : si quoi que ce soit empêche l'observateur
    // de se déclencher, le contenu doit rester lisible.
    setTimeout(function () {
      document.querySelectorAll('.reveal:not(.visible)').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add('visible');
      });
    }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
