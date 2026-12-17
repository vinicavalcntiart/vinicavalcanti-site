/* motion.js (17/12/2026): micro-interacoes compartilhadas (home, Studios e as cinco LPs). Vanilla, sem dependencias.
   Pede css/motion.css. Mouse-only (hover + pointer fine) e desliga com prefers-reduced-motion;
   o scroll reveal e o estado do header valem para todos. Listas de alvos no fim do arquivo. */
(function () {
  'use strict';
  var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function qsa(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  /* 4. scroll reveal, com escalonamento entre irmaos (ate 5 x 70 ms) */
  var revealEls = qsa('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var seen = [];
    revealEls.forEach(function (el) {
      var p = el.parentNode, i = seen.indexOf(p);
      if (i < 0) { seen.push(p); p.__revealCount = 0; }
      var n = p.__revealCount++;
      if (n > 0) el.style.transitionDelay = Math.min(n, 5) * 70 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* 5. header sticky: classe is-scrolled depois de 24 px */
  var header = document.querySelector('.site-header, .st-header');
  if (header) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { header.classList.toggle('is-scrolled', window.scrollY > 24); ticking = false; });
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  if (!fine || reduce) return;

  /* medida estavel: o rect e lido no pointerenter (antes de qualquer transform) e reaproveitado durante o hover.
     Ler o rect a cada movimento, com o elemento ja rotacionado/escalado, realimentava o angulo e fazia o cartao tremer. */
  var rects = new WeakMap(), gen = 0;
  function bump() { gen++; }
  window.addEventListener('scroll', bump, { passive: true }); window.addEventListener('resize', bump);
  function rectOf(el) {
    var c = rects.get(el);
    if (!c || c.gen !== gen) { var r = el.getBoundingClientRect(); c = { gen: gen, left: r.left, top: r.top, width: r.width, height: r.height, right: r.right, bottom: r.bottom }; rects.set(el, c); }
    return c;
  }

  /* 1. botao magnetico */
  function magnet(el) {
    el.classList.add('mg');
    el.addEventListener('pointerenter', function () { rects.delete(el); rectOf(el); });
    el.addEventListener('pointermove', function (e) {
      var r = rectOf(el);
      var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.classList.add('is-mg');
      el.style.transform = 'translate(' + (dx * 6).toFixed(1) + 'px,' + (dy * 4).toFixed(1) + 'px) scale(var(--mg-scale,1.03))';
    });
    el.addEventListener('pointerleave', function () { el.classList.remove('is-mg'); el.style.transform = ''; });
  }

  /* 3. tilt leve (4 graus no maximo) */
  function tilt(el) {
    el.classList.add('tilt');
    el.addEventListener('pointerenter', function () { rects.delete(el); rectOf(el); });
    el.addEventListener('pointermove', function (e) {
      var r = rectOf(el);
      /* zona morta de 6px nas bordas: a rotacao mexe a borda sob o cursor e causava entra-e-sai */
      if (e.clientX - r.left < 6 || r.right - e.clientX < 6 || e.clientY - r.top < 6 || r.bottom - e.clientY < 6) return;
      var dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      var dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
      el.classList.add('is-tilt');
      /* o levantar vem de --tilt-lift (css/motion.css), igual ao :hover que o cartao ja tinha, para nao pular */
      el.style.transform = 'perspective(900px) rotateX(' + (-dy * 3).toFixed(2) + 'deg) rotateY(' + (dx * 3).toFixed(2) + 'deg) translateY(var(--tilt-lift,0px))';
    });
    el.addEventListener('pointerleave', function () { el.classList.remove('is-tilt'); el.style.transform = ''; });
  }

  /* 2. spotlight do cursor sobre o pattern */
  function spot(sec) {
    sec.classList.add('spot');
    sec.addEventListener('pointermove', function (e) {
      var r = sec.getBoundingClientRect();
      sec.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      sec.style.setProperty('--my', (e.clientY - r.top) + 'px');
      sec.classList.add('is-spot');
    });
    sec.addEventListener('pointerleave', function () { sec.classList.remove('is-spot'); });
  }

  qsa('.btn--primary, .btn--inverse, .btn--secondary, .btn--members, .st-btn, .st-members').forEach(magnet);
  qsa('.course-card, .tstm-card, .module-card, .bonus-card, .how-card, .week-card, .st-plan, .st-poster__frame, .st-slate').forEach(tilt);
  qsa('.hero--home, .section--pattern-light, .section--pattern-orange, .section--pattern-blue, .st-pattern').forEach(spot);
})();
