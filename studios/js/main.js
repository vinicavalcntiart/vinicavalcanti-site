/* Vini Cavalcanti Studios — teaser page
   Vanilla JS only: EN/PT toggle (same vc_lang key as the rest of the site) and the waitlist
   form via FormSubmit AJAX (same service and inbox as the site's contact form). Without JS the
   form still POSTs normally and FormSubmit redirects back here with ?joined=1. */
(function () {
  'use strict';

  var KEY = 'vc_lang';
  var ENDPOINT = 'https://formsubmit.co/ajax/contact@vinicavalcanti.art';

  var STR = {
    en: {
      title: 'so, what&rsquo;s <em>coming</em>?',
      line1: 'it&rsquo;s my own animation studio. <span class="st-blue">independent</span>, from scratch.',
      line2: 'the first project is a 3D short film, already in production.',
      line3: 'and it&rsquo;s made in the open. you&rsquo;ll see every step.',
      wlTitle: 'want to be the first to know?',
      emailLabel: 'your email',
      emailPh: 'you@email.com',
      submit: 'join the waitlist',
      sending: 'sending&hellip;',
      note: 'one email when it opens. no spam, no sharing your address.',
      ok: 'you&rsquo;re on the list. see you soon.',
      error: 'something went wrong. try again, or write to contact@vinicavalcanti.art.',
      soon: 'soon.',
      back: '&larr; School',
      by: 'a studio by <a href="../">Vini Cavalcanti</a>',
      langLabel: 'Switch language to Portuguese',
      langBtn: '<strong>EN</strong> | PT',
      htmlLang: 'en'
    },
    pt: {
      title: 'então, o que vem <em>por aí</em>?',
      line1: 'é o meu próprio estúdio de animação. <span class="st-blue">independente</span>, do zero.',
      line2: 'o primeiro projeto é um curta em 3D, já em produção.',
      line3: 'e é feito às claras. você vai ver cada etapa.',
      wlTitle: 'quer saber antes de todo mundo?',
      emailLabel: 'seu e-mail',
      emailPh: 'voce@email.com',
      submit: 'entrar na lista de espera',
      sending: 'enviando&hellip;',
      note: 'um e-mail quando abrir. sem spam, sem repassar seu endereço.',
      ok: 'você está na lista. até breve.',
      error: 'algo deu errado. tente de novo ou escreva para contact@vinicavalcanti.art.',
      soon: 'em breve.',
      back: '&larr; School',
      by: 'um estúdio de <a href="../">Vini Cavalcanti</a>',
      langLabel: 'Mudar idioma para inglês',
      langBtn: 'EN | <strong>PT</strong>',
      htmlLang: 'pt-BR'
    }
  };

  var lang = 'en';
  try { if (localStorage.getItem(KEY) === 'pt') lang = 'pt'; } catch (e) { /* private mode */ }

  function setHTML(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }
  function t(key) { return STR[lang][key]; }

  function apply() {
    document.documentElement.setAttribute('lang', t('htmlLang'));
    setHTML('st-title', t('title'));
    setHTML('st-line-1', t('line1'));
    setHTML('st-line-2', t('line2'));
    setHTML('st-line-3', t('line3'));
    setHTML('st-wl-title', t('wlTitle'));
    setHTML('st-email-label', t('emailLabel'));
    setHTML('st-note', t('note'));
    setHTML('st-soon', t('soon'));
    setHTML('st-back', t('back'));
    setHTML('st-foot-by', t('by'));
    var email = document.getElementById('st-email'); if (email) email.placeholder = t('emailPh');
    var submit = document.getElementById('st-submit'); if (submit && !submit.disabled) submit.innerHTML = t('submit');
    var btn = document.getElementById('st-lang'); if (btn) { btn.innerHTML = t('langBtn'); btn.setAttribute('aria-label', t('langLabel')); }
    var status = document.getElementById('st-status'); if (status && status.getAttribute('data-key')) status.innerHTML = t(status.getAttribute('data-key'));
    try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
  }

  var langBtn = document.getElementById('st-lang');
  if (langBtn) langBtn.addEventListener('click', function () { lang = lang === 'pt' ? 'en' : 'pt'; apply(); });

  /* waitlist */
  var form = document.getElementById('st-form');
  var status = document.getElementById('st-status');
  var submitBtn = document.getElementById('st-submit');

  function setStatus(key, ok) {
    if (!status) return;
    status.setAttribute('data-key', key);
    status.innerHTML = t(key);
    status.classList.remove('is-ok', 'is-error');
    status.classList.add(ok ? 'is-ok' : 'is-error');
  }

  if (form) {
    if (/[?&]joined=1/.test(location.search)) { form.classList.add('is-done'); setStatus('ok', true); }
    form.addEventListener('submit', function (event) {
      if (!window.fetch) return; /* very old browser: normal POST */
      event.preventDefault();
      var email = form.elements.email ? form.elements.email.value.trim() : '';
      if (!email) return;
      if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = t('sending'); }
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: email, _subject: 'Studios waitlist', _template: 'table', source: 'vinicavalcanti.com/studios', language: lang, _honey: form.elements._honey ? form.elements._honey.value : '' })
      })
        .then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); })
        .then(function () { form.reset(); form.classList.add('is-done'); setStatus('ok', true); })
        .catch(function () { setStatus('error', false); })
        .finally(function () { if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = t('submit'); } });
    });
  }

  apply();
})();
