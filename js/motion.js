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

  /* 1. botao magnetico */
  function magnet(el) {
    el.classList.add('mg');
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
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
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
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

  /* 6. cursor personalizado: ponto imediato + anel com atraso (lerp), estados hover / pressionado / texto */
  (function cursor() {
    var root = document.documentElement;
    var dot = document.createElement('div'), ring = document.createElement('div');
    dot.className = 'cur cur--dot'; ring.className = 'cur cur--ring'; dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring); document.body.appendChild(dot);
    root.classList.add('has-cursor');
    var x = -100, y = -100, rx = -100, ry = -100, raf = null;
    function frame() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.transform = 'translate(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px) translate(-50%,-50%)';
      if (Math.abs(x - rx) > 0.2 || Math.abs(y - ry) > 0.2) raf = requestAnimationFrame(frame); else raf = null;
    }
    var interactive = 'a, button, [role="button"], summary, label, .fxc__chip, .st-fab, .fox-fab';
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      dot.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)';
      root.classList.add('cur-on');
      var t = e.target;
      root.classList.toggle('cur-hover', !!(t && t.closest && t.closest(interactive)));
      root.classList.toggle('cur-text', !!(t && t.matches && t.matches('input, textarea, select, [contenteditable]')));
      if (!raf) raf = requestAnimationFrame(frame);
    }, { passive: true });
    document.addEventListener('pointerdown', function () { root.classList.add('cur-down'); });
    document.addEventListener('pointerup', function () { root.classList.remove('cur-down'); });
    document.addEventListener('pointerout', function (e) {
      var rel = e.relatedTarget;
      if (!rel || (rel.tagName && rel.tagName === 'IFRAME')) root.classList.remove('cur-on');
    });
    document.addEventListener('pointerover', function (e) { if (e.target && e.target.tagName === 'IFRAME') root.classList.remove('cur-on'); });
    window.addEventListener('blur', function () { root.classList.remove('cur-on'); });
  })();

  qsa('.btn--primary, .btn--inverse, .btn--secondary, .btn--members, .st-btn, .st-members').forEach(magnet);
  qsa('.course-card, .tstm-card, .module-card, .bonus-card, .how-card, .week-card, .st-plan, .st-poster__frame, .st-slate').forEach(tilt);
  qsa('.hero--home, .section--pattern-light, .section--pattern-orange, .section--pattern-blue, .st-pattern').forEach(spot);
})();
