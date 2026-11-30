/* Vini Cavalcanti Studios — teaser page
   Vanilla JS only: EN/PT toggle (same vc_lang key as the rest of the site) and the waitlist
   form via FormSubmit AJAX (same service and inbox as the site's contact form). Without JS the
   form still POSTs normally and FormSubmit redirects back here with ?joined=1.
   Every visible text lives in STR (EN and PT) and in the HTML (EN). Edit both. */
(function () {
  'use strict';

  var KEY = 'vc_lang';
  var ENDPOINT = 'https://formsubmit.co/ajax/contact@vinicavalcanti.art';

  var STR = {
    en: {
      title: 'an animation studio, <em>made in the open</em>.',
      heroSub: 'it&rsquo;s my own animation studio. <span class="st-blue">independent</span>, from scratch.',
      heroCta: 'join the waitlist',
      heroMore: 'what&rsquo;s in production &darr;',
      navFilms: 'films', navOpen: 'made in the open', navJoin: 'join',
      filmsTitle: 'films.',
      filmName: 'short film #1',
      filmStatus: 'in production',
      filmLine: 'the first project is a 3D short film, already in production.',
      filmNote: 'title, story and characters stay under wraps until the right moment. the process won&rsquo;t.',
      openTitle: 'made in the open.',
      open1: 'and it&rsquo;s made in the open. you&rsquo;ll see every step.',
      open2: 'from the first sketch to the final render.',
      open3: 'production log: first entry <span class="st-orange">soon</span>.',
      peopleTitle: 'who&rsquo;s behind it.',
      peopleText: '<a href="../" class="st-people__name">Vini Cavalcanti</a>, Senior 3D Character Artist. 10+ years in games and animation, and the teacher behind the Vini Cavalcanti School.',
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
      title: 'um estúdio de animação, <em>feito às claras</em>.',
      heroSub: 'é o meu próprio estúdio de animação. <span class="st-blue">independente</span>, do zero.',
      heroCta: 'entrar na lista de espera',
      heroMore: 'o que está em produção &darr;',
      navFilms: 'filmes', navOpen: 'feito às claras', navJoin: 'entrar',
      filmsTitle: 'filmes.',
      filmName: 'curta #1',
      filmStatus: 'em produção',
      filmLine: 'o primeiro projeto é um curta em 3D, já em produção.',
      filmNote: 'título, história e personagens ficam guardados até a hora certa. o processo, não.',
      openTitle: 'feito às claras.',
      open1: 'e é feito às claras. você vai ver cada etapa.',
      open2: 'do primeiro esboço ao render final.',
      open3: 'diário de produção: primeira entrada <span class="st-orange">em breve</span>.',
      peopleTitle: 'quem está por trás.',
      peopleText: '<a href="../" class="st-people__name">Vini Cavalcanti</a>, Senior 3D Character Artist. Mais de 10 anos em games e animação, e o professor por trás da Vini Cavalcanti School.',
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
    ['title', 'hero-sub', 'hero-cta', 'hero-more', 'nav-films', 'nav-open', 'nav-join', 'films-title', 'film-name', 'film-status', 'film-line', 'film-note', 'open-title', 'open-1', 'open-2', 'open-3', 'people-title', 'people-text', 'wl-title', 'email-label', 'note', 'soon', 'back', 'foot-by'].forEach(function (id) {
      var key = id.replace(/-([a-z0-9])/g, function (m, c) { return c.toUpperCase(); });
      var map = { title: 'title', heroSub: 'heroSub', heroCta: 'heroCta', heroMore: 'heroMore', navFilms: 'navFilms', navOpen: 'navOpen', navJoin: 'navJoin', filmsTitle: 'filmsTitle', filmName: 'filmName', filmStatus: 'filmStatus', filmLine: 'filmLine', filmNote: 'filmNote', openTitle: 'openTitle', open1: 'open1', open2: 'open2', open3: 'open3', peopleTitle: 'peopleTitle', peopleText: 'peopleText', wlTitle: 'wlTitle', emailLabel: 'emailLabel', note: 'note', soon: 'soon', back: 'back', footBy: 'by' };
      if (map[key]) setHTML('st-' + id, t(map[key]));
    });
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
