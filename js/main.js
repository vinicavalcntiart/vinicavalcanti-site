/* Vini Cavalcanti School — ZBrush for Stylized Characters LP
   Vanilla JS only: scroll reveal, mobile menu, video autoplay guard,
   sticky mobile CTA. Respects prefers-reduced-motion. */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Scroll-triggered reveal --------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* --- Mobile menu ----------------------------------------------------- */
  var burger = document.getElementById('nav-burger');
  var mobileMenu = document.getElementById('mobile-menu');
  if (burger && mobileMenu) {
    var setMenuOpen = function (open) {
      mobileMenu.hidden = !open;
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    burger.addEventListener('click', function () {
      setMenuOpen(mobileMenu.hidden);
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenuOpen(false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.hidden) setMenuOpen(false);
    });
  }

  /* --- Turntable autoplay guard ----------------------------------------
     Some mobile browsers (iOS low-power mode) block autoplay even when
     muted; retry playback on first user interaction. If the user prefers
     reduced motion, keep the poster frame instead of auto-spinning.     */
  var heroVideo = document.querySelector('.video-frame--hero video');
  if (heroVideo) {
    if (prefersReducedMotion) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
      heroVideo.setAttribute('controls', '');
    } else {
      var tryPlay = function () {
        var p = heroVideo.play();
        if (p && typeof p.catch === 'function') { p.catch(function () {}); }
      };
      tryPlay();
      var resume = function () {
        if (heroVideo.paused) { tryPlay(); }
        document.removeEventListener('touchstart', resume);
        document.removeEventListener('click', resume);
      };
      document.addEventListener('touchstart', resume, { passive: true });
      document.addEventListener('click', resume);
    }
  }

  /* --- Sticky mobile CTA -------------------------------------------------
     Appears after the hero scrolls out of view; hides while the pricing
     card (which has its own CTA) is on screen.                            */
  var stickyCta = document.getElementById('sticky-cta');
  var hero = document.querySelector('.hero');
  var pricing = document.getElementById('pricing');
  if (stickyCta && hero && pricing && 'IntersectionObserver' in window) {
    stickyCta.hidden = false;
    var heroVisible = true;
    var pricingVisible = false;
    var update = function () {
      stickyCta.classList.toggle('is-visible', !heroVisible && !pricingVisible);
    };
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      update();
    }, { threshold: 0.15 }).observe(hero);
    new IntersectionObserver(function (entries) {
      pricingVisible = entries[0].isIntersecting;
      update();
    }, { threshold: 0.2 }).observe(pricing);
  }
})();

/* Black Friday (real date: 2026-11-27, 00:00 BRT = 03:00 UTC; sale runs until END). Top bar: day counter. BF hero: live DD:HH:MM:SS, "today" state while the sale runs, hidden after END. */
(function () {
  'use strict';
  var TARGET = Date.UTC(2026, 10, 27, 3, 0, 0);
  var END = Date.UTC(2026, 10, 30, 3, 0, 0); /* sale extended through the weekend; normal site returns Monday 00:00 BRT */
  var DAY = 86400000;
  var hero = document.querySelector('.bf-hero');
  var nums = {};
  document.querySelectorAll('.bf-hero__num').forEach(function (el) { nums[el.getAttribute('data-unit')] = el; });
  var barDays = document.querySelectorAll('.promo-bar__days');
  var pad = function (n) { return n < 10 ? '0' + n : String(n); };
  function tick() {
    var diff = TARGET - Date.now();
    if (document.documentElement.classList.contains('bf-live') && Date.now() < END) { diff = -1; } /* preview or sale day: show the "today" state */
    if (diff > 0) {
      var d = Math.floor(diff / DAY), h = Math.floor(diff % DAY / 3600000), mi = Math.floor(diff % 3600000 / 60000), s = Math.floor(diff % 60000 / 1000);
      if (nums.d) { nums.d.textContent = String(d); nums.h.textContent = pad(h); nums.m.textContent = pad(mi); nums.s.textContent = pad(s); }
      barDays.forEach(function (el) { el.textContent = String(d); if (d < 1) { var w = el.closest('.promo-bar__count'); if (w) { w.hidden = true; w.style.display = 'none'; } } });
      return true;
    }
    document.querySelectorAll('.promo-bar__count').forEach(function (el) { el.hidden = true; el.style.display = 'none'; var nx = el.nextElementSibling; if (nx && nx.classList.contains('promo-bar__sep')) { nx.style.display = 'none'; } });
    if (hero) { if (Date.now() < END) { hero.classList.add('is-today'); } else { hero.hidden = true; } }
    if (Date.now() >= END) { document.querySelectorAll('.mship-billboard__bf').forEach(function (el) { el.style.display = 'none'; }); } /* after the sale: hide the billboard badge until the markup is removed (the top bar went back to the Season 2 announcement on 2026-11-30) */
    return false;
  }
  if (tick()) { var id = setInterval(function () { if (!tick()) clearInterval(id); }, 1000); }
})();

/* --- Copy coupon buttons (2026-11-12) --------------------------------
   Any .copy-code button copies its data-code to the clipboard. Delegated
   on document so buttons re-rendered by i18n keep working. Feedback: icon
   becomes a check and the text reads "copied!" / "copiado!" for 1.5s. */
(function () {
  'use strict';
  var COPY = '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>';
  var CHECK = '<path d="M20 6 9 17l-5-5"/>';
  function write(text) {
    if (navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(text); }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-100px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) { resolve(); } else { reject(new Error('copy failed')); }
    });
  }
  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('.copy-code') : null;
    if (!btn || btn.classList.contains('is-copied')) return;
    var code = btn.getAttribute('data-code') || btn.textContent.trim();
    write(code).then(function () {
      var txt = btn.querySelector('.copy-code__text');
      var ico = btn.querySelector('.copy-code__ico');
      var pt = (document.documentElement.getAttribute('lang') || '').indexOf('pt') === 0;
      var label = btn.getAttribute('aria-label');
      btn.style.minWidth = btn.offsetWidth + 'px';
      btn.classList.add('is-copied');
      btn.setAttribute('aria-label', pt ? 'Cupom copiado' : 'Coupon copied');
      if (txt) txt.textContent = pt ? 'copiado!' : 'copied!';
      if (ico) ico.innerHTML = CHECK;
      setTimeout(function () {
        if (txt) txt.textContent = code;
        if (ico) ico.innerHTML = COPY;
        if (label) btn.setAttribute('aria-label', label);
        btn.classList.remove('is-copied');
        btn.style.minWidth = '';
      }, 1500);
    }).catch(function () { /* clipboard blocked: the code stays visible to select by hand */ });
  });
})();
