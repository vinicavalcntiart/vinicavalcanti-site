/* Vini Cavalcanti Studios — mini site
   Vanilla JS only: EN/PT (same vc_lang key as the rest of the site), fixed header state, mobile
   menu, reveal on scroll, waitlist via FormSubmit AJAX (same service and inbox as the site's contact
   form; without JS the form POSTs normally and comes back with ?joined=1).
   Every visible text lives in STR (EN and PT) and in the HTML (EN). Edit both. */
(function () {
  'use strict';

  var KEY = 'vc_lang';
  var ENDPOINT = 'https://formsubmit.co/ajax/contact@vinicavalcanti.art';
  document.documentElement.classList.add('js');

  var STR = {
    en: {
      htmlLang: 'en', langLabel: 'Switch language to Portuguese', langBtn: '<strong>EN</strong> | PT',
      navFilm: 'The Film', navLog: 'Production Log', navTraining: 'Training', navAbout: 'About', navFaq: 'FAQ', navSchool: 'School &nearr;',
      ctaJoin: 'Join the waitlist', ctaLog: 'See the production log', menuOpen: 'Open menu', menuClose: 'Close menu',
      heroLabel: 'Project 01 &middot; In production',
      heroTitle: 'An independent animation studio by Vini Cavalcanti.',
      heroSub: 'Our first 3D short film is in production. And you can follow every step.',
      posterTitle: 'Short film #1', posterStatus: 'In production',
      filmEyebrow: 'The Film', filmTitle: 'The first project is a 3D short film, already in production.',
      filmLead: 'Title, story and characters stay under wraps until the right moment. The process will not: every stage is shared as it happens.',
      fact1k: 'Format', fact1v: '3D short film', fact2k: 'Status', fact2v: 'In production', fact3k: 'Made in the open', fact3v: 'From the first sketch to the final render', fact4k: 'Studio', fact4v: 'Independent, built from scratch',
      logEyebrow: 'Production Log', logTitle: 'Every stage of the film, unlocked as it happens.',
      logLead: 'Seven stages, from story to final render. Each entry opens when that part of the production is ready to be shown. The waitlist sees it first.',
      stage1: 'Story', stage2: 'Character design', stage3: 'Sculpt', stage4: 'Texture &amp; lookdev', stage5: 'Groom', stage6: 'Animation', stage7: 'Render',
      unlocks: 'Unlocks soon', stageHint: 'Join the waitlist to see it first',
      trainingEyebrow: 'Training', trainingTitle: 'Learn while you watch.',
      trainingLead: 'The same pipeline the film is built with, taught step by step at the Vini Cavalcanti School.',
      c1level: 'Absolute beginner', c2level: 'Beginner / Intermediate', c3level: 'Intermediate', c4level: 'Beginner / Intermediate', viewCourse: 'View course &rarr;', mLevel: 'One-on-one', mName: 'Mentorship Program', viewMentorship: 'See the mentorship &rarr;',
      aboutEyebrow: 'About the Studio', aboutTitle: 'Built from scratch. Made in the open.',
      aboutP1: 'Vini Cavalcanti Studios is the independent animation studio of Vini Cavalcanti, Senior 3D Character Artist with 10+ years in games and animation, and credits on The Wingfeather Saga (Angel Studios), Endstar (E-Line Media) and games at PUGA Studios.',
      aboutP2: 'The studio is a separate project from the Vini Cavalcanti School. It starts with one film and one rule: the whole process is shown, stage by stage, as it happens.',
      tagExp: '10+ years in games and animation',
      faqTitle: 'Questions, answered.',
      q1: 'What is Vini Cavalcanti Studios?', a1: 'The independent animation studio of Vini Cavalcanti, Senior 3D Character Artist. It is a separate project from the school, built from scratch and made in the open.',
      q2: 'What is the first project?', a2: 'A 3D short film, already in production. Title, story and characters stay under wraps until the right moment.',
      q3: 'Can I follow the production?', a3: 'Yes. Every stage, from the first sketch to the final render, is shared in the production log. Each entry unlocks when that part of the film is ready to be shown.',
      q4: 'When does it open?', a4: 'Soon. The waitlist hears first, with a single email when the first entry goes live.',
      joinEyebrow: 'Join the Waitlist', joinTitle: 'Be the first to see the film take shape.',
      joinLead: 'One email when the production log opens. No spam, and your address is never shared.',
      emailLabel: 'Your email', emailPh: 'you@email.com', sending: 'Sending&hellip;',
      doneTitle: 'You are on the list.', doneText: 'We will write once, when the first entry goes live.',
      error: 'Something went wrong. Please try again, or write to contact@vinicavalcanti.art.',
      sign: 'Soon.',
      footBy: 'A studio by Vini Cavalcanti.', footSchool: 'Vini Cavalcanti School', footCourses: 'Courses', footMentorship: 'Mentorship', footContact: 'Contact'
    },
    pt: {
      htmlLang: 'pt-BR', langLabel: 'Mudar idioma para inglês', langBtn: 'EN | <strong>PT</strong>',
      navFilm: 'O Filme', navLog: 'Diário de Produção', navTraining: 'Cursos', navAbout: 'Sobre', navFaq: 'FAQ', navSchool: 'School &nearr;',
      ctaJoin: 'Entrar na lista de espera', ctaLog: 'Ver o diário de produção', menuOpen: 'Abrir menu', menuClose: 'Fechar menu',
      heroLabel: 'Projeto 01 &middot; Em produção',
      heroTitle: 'Um estúdio de animação independente, de Vini Cavalcanti.',
      heroSub: 'Nosso primeiro curta em 3D está em produção. E você pode acompanhar cada etapa.',
      posterTitle: 'Curta #1', posterStatus: 'Em produção',
      filmEyebrow: 'O Filme', filmTitle: 'O primeiro projeto é um curta em 3D, já em produção.',
      filmLead: 'Título, história e personagens ficam guardados até a hora certa. O processo, não: cada etapa é compartilhada enquanto acontece.',
      fact1k: 'Formato', fact1v: 'Curta em 3D', fact2k: 'Status', fact2v: 'Em produção', fact3k: 'Feito às claras', fact3v: 'Do primeiro esboço ao render final', fact4k: 'Estúdio', fact4v: 'Independente, construído do zero',
      logEyebrow: 'Diário de Produção', logTitle: 'Cada etapa do filme, liberada enquanto acontece.',
      logLead: 'Sete etapas, da história ao render final. Cada entrada abre quando aquela parte da produção estiver pronta para ser mostrada. A lista de espera vê primeiro.',
      stage1: 'História', stage2: 'Design de personagem', stage3: 'Escultura', stage4: 'Textura &amp; lookdev', stage5: 'Groom', stage6: 'Animação', stage7: 'Render',
      unlocks: 'Abre em breve', stageHint: 'Entre na lista de espera para ver primeiro',
      trainingEyebrow: 'Cursos', trainingTitle: 'Aprenda enquanto acompanha.',
      trainingLead: 'O mesmo pipeline com que o filme é feito, ensinado passo a passo na Vini Cavalcanti School.',
      c1level: 'Iniciante absoluto', c2level: 'Iniciante / Intermediário', c3level: 'Intermediário', c4level: 'Iniciante / Intermediário', viewCourse: 'Ver curso &rarr;', mLevel: 'Individual', mName: 'Programa de Mentoria', viewMentorship: 'Ver a mentoria &rarr;',
      aboutEyebrow: 'Sobre o Estúdio', aboutTitle: 'Construído do zero. Feito às claras.',
      aboutP1: 'Vini Cavalcanti Studios é o estúdio de animação independente de Vini Cavalcanti, Senior 3D Character Artist com mais de 10 anos em games e animação e créditos em The Wingfeather Saga (Angel Studios), Endstar (E-Line Media) e games na PUGA Studios.',
      aboutP2: 'O estúdio é um projeto separado da Vini Cavalcanti School. Começa com um filme e uma regra: o processo inteiro é mostrado, etapa por etapa, enquanto acontece.',
      tagExp: 'Mais de 10 anos em games e animação',
      faqTitle: 'Perguntas, respondidas.',
      q1: 'O que é o Vini Cavalcanti Studios?', a1: 'O estúdio de animação independente de Vini Cavalcanti, Senior 3D Character Artist. É um projeto separado da escola, construído do zero e feito às claras.',
      q2: 'Qual é o primeiro projeto?', a2: 'Um curta em 3D, já em produção. Título, história e personagens ficam guardados até a hora certa.',
      q3: 'Posso acompanhar a produção?', a3: 'Sim. Cada etapa, do primeiro esboço ao render final, é compartilhada no diário de produção. Cada entrada abre quando aquela parte do filme estiver pronta para ser mostrada.',
      q4: 'Quando abre?', a4: 'Em breve. A lista de espera fica sabendo primeiro, com um único e-mail quando a primeira entrada for ao ar.',
      joinEyebrow: 'Lista de Espera', joinTitle: 'Veja o filme tomar forma antes de todo mundo.',
      joinLead: 'Um e-mail quando o diário de produção abrir. Sem spam, e seu endereço nunca é repassado.',
      emailLabel: 'Seu e-mail', emailPh: 'voce@email.com', sending: 'Enviando&hellip;',
      doneTitle: 'Você está na lista.', doneText: 'Vamos escrever uma vez, quando a primeira entrada for ao ar.',
      error: 'Algo deu errado. Tente de novo ou escreva para contact@vinicavalcanti.art.',
      sign: 'Em breve.',
      footBy: 'Um estúdio de Vini Cavalcanti.', footSchool: 'Vini Cavalcanti School', footCourses: 'Cursos', footMentorship: 'Mentoria', footContact: 'Contato'
    }
  };

  var lang = 'en';
  try { if (localStorage.getItem(KEY) === 'pt') lang = 'pt'; } catch (e) { /* private mode */ }
  function t(key) { return STR[lang][key] !== undefined ? STR[lang][key] : STR.en[key]; }

  function apply() {
    document.documentElement.setAttribute('lang', t('htmlLang'));
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el.id === 'st-submit' && el.disabled) return;
      el.innerHTML = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-ph')); });
    var btn = document.getElementById('st-lang'); if (btn) { btn.innerHTML = t('langBtn'); btn.setAttribute('aria-label', t('langLabel')); }
    var burger = document.getElementById('st-burger'); if (burger) burger.setAttribute('aria-label', burger.getAttribute('aria-expanded') === 'true' ? t('menuClose') : t('menuOpen'));
    var status = document.getElementById('st-status'); if (status && status.getAttribute('data-key')) status.innerHTML = t(status.getAttribute('data-key'));
    try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
  }
  var langBtn = document.getElementById('st-lang');
  if (langBtn) langBtn.addEventListener('click', function () { lang = lang === 'pt' ? 'en' : 'pt'; apply(); });

  /* header state + mobile menu */
  var header = document.getElementById('st-header');
  var nav = document.getElementById('st-nav');
  var burger = document.getElementById('st-burger');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? t('menuClose') : t('menuOpen'));
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  if (nav) nav.addEventListener('click', function (ev) { if (ev.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') setMenu(false); });

  /* reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* waitlist */
  var form = document.getElementById('st-form');
  var status = document.getElementById('st-status');
  var done = document.getElementById('st-done');
  var submitBtn = document.getElementById('st-submit');
  function setStatus(key) { if (!status) return; status.setAttribute('data-key', key); status.innerHTML = t(key); }
  function finish() { if (form) form.classList.add('is-done'); if (done) done.hidden = false; if (status) { status.removeAttribute('data-key'); status.innerHTML = ''; } }
  if (form) {
    if (/[?&]joined=1/.test(location.search)) finish();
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
        .then(function () { form.reset(); finish(); })
        .catch(function () { setStatus('error'); })
        .finally(function () { if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = t('ctaJoin'); } });
    });
  }

  apply();
})();
