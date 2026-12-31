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

  /* --- Promo bar: alternate the two announcements every 6s (paused on hover/focus) --- */
  var promoBar = document.getElementById('promo-bar');
  if (promoBar) {
    var msgs = promoBar.querySelectorAll('.promo-bar__msg');
    if (msgs.length > 1) {
      var cur = 0, paused = false;
      promoBar.addEventListener('mouseenter', function () { paused = true; });
      promoBar.addEventListener('mouseleave', function () { paused = false; });
      promoBar.addEventListener('focusin', function () { paused = true; });
      promoBar.addEventListener('focusout', function () { paused = false; });
      setInterval(function () {
        if (paused || document.hidden) return;
        msgs[cur].classList.remove('is-active');
        cur = (cur + 1) % msgs.length;
        msgs[cur].classList.add('is-active');
      }, 6000);
    }
  }

  /* --- The fox in the corner: FAQ as a speech bubble (questions cloned from #faq at open time) --- */
  var foxFab = document.getElementById('fox-fab');
  var foxPop = document.getElementById('fox-pop');
  var foxList = document.getElementById('fox-pop-list');
  var faqSource = document.querySelector('#faq .faq__list');
  var foxLastFocus = null;
  var foxShowWrite = null;
  function foxOpen() {
    if (!foxPop) return;
    if (foxList && window.FoxChat) {
      var items = faqSource ? Array.prototype.map.call(faqSource.querySelectorAll('.faq-item'), function (d) { var q = d.querySelector('summary span'); var b = d.querySelector('.faq-item__body'); return { q: q ? q.textContent.replace(/\s+/g, ' ').trim() : '', a: b ? b.innerHTML : '' }; }).filter(function (f) { return f.q; }) : [];
      var pt = (document.documentElement.getAttribute('lang') || '').indexOf('pt') === 0;
      foxPop.setAttribute('aria-label', pt ? 'Conversa com a raposa' : 'Chat with the fox');
      window.FoxChat.mount(foxList, { site: 'school', lang: function () { return pt ? 'pt' : 'en'; }, faq: function () { return items; }, links: { courses: '#courses', mentorship: '#mentorship', discord: 'https://discord.gg/MuEwrCS46r', studios: './studios/' }, onTalk: function () { if (foxShowWrite) foxShowWrite(true); } });
    }
    foxLastFocus = document.activeElement;
    foxPop.hidden = false; document.body.classList.add('fox-pop-open');
    if (foxFab) foxFab.setAttribute('aria-expanded', 'true');
    var first = foxPop.querySelector('.fxc__input'); if (first && window.innerWidth > 600) first.focus();
    foxList.addEventListener('click', function (ev) { if (ev.target.closest('a[href^="#"]')) foxClose(); });
  }
  function foxClose() {
    if (!foxPop || foxPop.hidden) return;
    foxPop.hidden = true; document.body.classList.remove('fox-pop-open');
    if (foxFab) foxFab.setAttribute('aria-expanded', 'false');
    if (foxLastFocus && foxLastFocus.focus) foxLastFocus.focus();
  }
  if (foxFab && foxPop) {
    foxFab.hidden = false;
    foxFab.addEventListener('click', function () { foxPop.hidden ? foxOpen() : foxClose(); });
    document.querySelectorAll('a[href="#faq"]').forEach(function (a) { a.addEventListener('click', function (ev) { ev.preventDefault(); foxOpen(); }); });
    foxPop.querySelectorAll('.fox-pop__close, .fox-pop__backdrop').forEach(function (el) { el.addEventListener('click', function (ev) { ev.preventDefault(); foxClose(); }); });
    /* write to Vini inside the bubble (same inbox as the contact form) */
    var wForm = document.getElementById('fox-write'), wDone = document.getElementById('fox-w-done'), wStatus = document.getElementById('fox-w-status'), wSend = document.getElementById('fox-w-send');
    var wSay = foxPop.querySelector('#fox-pop-say'), wFoot = foxPop.querySelector('.fox-pop__foot');
    var isPt = function () { return (document.documentElement.getAttribute('lang') || '').indexOf('pt') === 0; };
    function showWrite(on) {
      if (!wForm) return;
      wForm.hidden = !on; if (foxList) foxList.hidden = on; if (wFoot) wFoot.hidden = true; if (wSay) wSay.hidden = true; if (wDone) wDone.hidden = true;
      if (on) { var f = wForm.querySelector('input[name="name"]'); if (f) f.focus(); }
    }
    foxShowWrite = showWrite;
    var wOpen = document.getElementById('fox-pop-write'), wBack = document.getElementById('fox-w-back');
    if (wOpen) wOpen.addEventListener('click', function () { showWrite(true); });
    if (wBack) wBack.addEventListener('click', function () { showWrite(false); });
    foxFab.addEventListener('click', function () { if (!foxPop.hidden) showWrite(false); });
    if (wForm) {
      wForm.addEventListener('submit', function (event) {
        if (!window.fetch) return;
        event.preventDefault();
        var payload = { name: wForm.elements.name.value.trim(), email: wForm.elements.email.value.trim(), message: wForm.elements.message.value.trim(), _subject: 'Message from the School fox', _template: 'table', source: 'vinicavalcanti.com (fox)', _honey: wForm.elements._honey ? wForm.elements._honey.value : '' };
        if (!payload.name || !payload.email || !payload.message) return;
        var pt = isPt();
        if (wSend) { wSend.disabled = true; wSend.textContent = pt ? 'Enviando\u2026' : 'Sending\u2026'; }
        if (wStatus) { wStatus.textContent = pt ? 'Enviando. Pode levar até um minuto.' : 'Sending. This can take up to a minute.'; wStatus.className = 'fox-write__status is-wait'; }
        var post = function () { return fetch('https://formsubmit.co/ajax/contact@vinicavalcanti.art', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) }).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }); };
        post().catch(post)
          .then(function () { wForm.reset(); wForm.hidden = true; if (wDone) wDone.hidden = false; if (wStatus) { wStatus.textContent = ''; wStatus.className = 'fox-write__status'; } })
          .catch(function () { if (wStatus) { wStatus.textContent = pt ? 'Algo deu errado. Tente de novo ou escreva para contact@vinicavalcanti.art.' : 'Something went wrong. Please try again, or write to contact@vinicavalcanti.art.'; wStatus.className = 'fox-write__status is-error'; } })
          .finally(function () { if (wSend) { wSend.disabled = false; wSend.textContent = pt ? 'Enviar' : 'Send'; } });
      });
    }
    if (/[?&]sent=1/.test(location.search)) { foxOpen(); showWrite(true); wForm.hidden = true; if (wDone) wDone.hidden = false; }
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') foxClose(); });
  }
  /* All Access (31/12/2026): Checkout Elements da Hotmart nos dois botoes da assinatura (mesmas ofertas do Studios).
     Se o script nao carregou (bloqueador, rede), nada acontece aqui e o js/checkout.js abre o link por cima da pagina.
     Os codigos estao tambem no href dos dois botoes em index.html; trocar sempre nos dois lugares. */
  try {
    if (window.checkoutElements && typeof window.checkoutElements.init === 'function') {
      [['aa-buy-yearly', 'xecxklbk'], ['aa-buy-monthly', 'xzqh6wwv']].forEach(function (pair) {
        var btn = document.getElementById(pair[0]);
        if (btn) window.checkoutElements.init('overlayCheckout', { off: pair[1] }).attach(btn);
      });
    }
  } catch (e) { /* o link direto continua funcionando */ }
})();
