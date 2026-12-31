/* Vini Cavalcanti Studios — mini site
   Vanilla JS only: EN/PT (same vc_lang key as the rest of the site), mobile menu, (waitlist removed 09/12/2026; the fox's write form still posts via
   FormSubmit AJAX (same service and inbox as the site's contact form; without JS the form POSTs
   normally and comes back with ?joined=1). Every visible text lives in STR (EN and PT) and in the
   HTML (EN). Edit both. */
(function () {
  'use strict';

  var KEY = 'vc_lang';
  var ENDPOINT = 'https://formsubmit.co/ajax/contact@vinicavalcanti.art';
  var ENDPOINT_FILES = 'https://formsubmit.co/contact@vinicavalcanti.art';
  function send(payload) {
    var multipart = (typeof FormData !== 'undefined') && payload instanceof FormData;
    if (multipart) {
      /* the AJAX endpoint drops attachments (tested 09/12/2026); the standard endpoint keeps them but
         answers with a redirect we cannot read cross-origin, so the response is opaque: resolved = sent */
      return fetch(ENDPOINT_FILES, { method: 'POST', mode: 'no-cors', body: payload }).then(function () { return { success: true }; });
    }
    return fetch(ENDPOINT, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); });
  }
  function origin() { try { var t = JSON.parse(sessionStorage.getItem('vc_track') || 'null'); return t && t.src ? t.src + ' (' + t.sck + ')' : 'direto'; } catch (e) { return 'direto'; } }

  var STR = {
    en: {
      htmlLang: 'en', langLabel: 'Switch language to Portuguese', langBtn: '<strong>EN</strong> | PT', menuOpen: 'Open menu', menuClose: 'Close menu',
      navStudio: 'Studio', navProject: 'Project 01', navAbout: 'About', navSchool: 'School &nearr;', navMembers: 'Members Area', navMembership: 'Membership',
      mq1: 'Project 01', mq2: 'In production', mq3: 'Made in the open', mq4: 'Early bird open',
      mbKicker: 'All Access · Early bird', mbTitle: 'Join the studio early', mbLead: 'The membership is All Access: the studio plus every course in the Vini Cavalcanti School. The studio is at the very start of its first film, so it opens at early bird prices.', mbCourses: 'See the school courses ↗', mbIncluded: 'Included in All Access', mbMonthly: 'Monthly', mbYearly: 'Yearly', mbPerMonth: '/month', mbPerYear: '/year', mbMonthlyNote: 'Billed every month.', mbYearlyNote: 'US$144 billed once a year.', mbBest: 'Best offer', mbCta: 'Subscribe', mbFoot: 'Checkout by Hotmart, in US dollars.',
      ctaJoin: 'Join the studio',
      heroLabel: 'Project 01 &middot; In production',
      heroTitle: 'An independent animation studio, <span class="st-scribble">made in the open</span>.',
      sk1: 'no spoilers yet', sk2: 'start here', 
      heroSub: 'The first project is a 3D short film, in production now. Every step gets shared as it happens.',
      heroMore: 'What the studio is',
      posterTitle: 'Project 01', posterStatus: 'In production',
      stKicker: 'The studio', stTitle: 'What the studio is', stLead: 'Vini Cavalcanti Studios is where Vini makes his own films. It is independent, separate from the school, and it starts with one 3D short, already in production.',
      f1title: 'Independent', f1text: 'Founded by Vini Cavalcanti, Senior 3D Character Artist. The studio is a separate project from the Vini Cavalcanti School, which teaches the craft.',
      f2title: 'One film first', f2text: 'A 3D short film, in production now. Title, story and characters are not public yet.',
      f3title: 'Made in the open', f3text: 'The process gets shared as it happens, from the first sketch to the final render.',
      prKicker: 'Project 01', prTitle: 'A 3D short film, in production', prLead: 'Everything public about the film fits on one card. It grows as the film does.',
      s1k: 'Format', s1v: '3D short film', s2k: 'Status', s2v: 'In production', s3k: 'Production log', s3v: 'Soon', s4k: 'Title, story, characters', s4v: 'Not public yet', s5k: 'Release', s5v: 'No date to announce',
      abKicker: 'People', abTitle: 'Starting small', abLead: 'Founded by Vini Cavalcanti, Senior 3D Character Artist. Today the studio is one person and one film.', abRole: 'Founder &middot; Senior 3D Character Artist', abDegree: 'MA, Game Art Specialist',
      abSchool: 'School &nearr;',
      dcKicker: 'Discord', dcTitle: 'Talk to us on Discord', dcLead: 'The studio lives in the same server as the school. Questions, progress and other artists learning 3D. Free for everyone.', dcCta: 'Join the Discord',
      emailLabel: 'Your email', emailPh: 'you@email.com', sending: 'Sending&hellip;',
      waiting: 'Sending. Our form service can take up to a minute. You can keep browsing, it finishes in the background.', stillWaiting: 'Still sending. Almost there.',
      error: 'Something went wrong. Please try again, or write to contact@vinicavalcanti.art.',
      foxSay: 'Hey! Anything you want to know?', fabHint: 'Hi!', popFoot: 'Something else?', popContact: 'Write to Vini &rarr;', writeSay: 'Tell me. I will pass it on to Vini.', wName: 'Your name', wMsg: 'Message', wMsgPh: 'What do you want to say?', wSend: 'Send', wBack: 'Back to the questions', wPortfolioSay: 'Send your portfolio link, your CV if you like, and a few words about you. Vini reads every one.', wPortfolioMsg: 'Portfolio and a few words', wPortfolioPh: 'Link to your portfolio (ArtStation, LinkedIn, site) and what you do.', wFile: 'CV in PDF (optional, up to 5 MB)', wFileBig: 'The PDF needs to be under 5 MB.', wDoneTitle: 'Sent!', wDoneText: 'Vini will get back to you by email.', fabLabel: 'Questions', close: 'Close',
      q1: 'What is Vini Cavalcanti Studios?', a1: 'An independent animation studio founded by Vini Cavalcanti. It makes films. It is separate from the school, which teaches 3D character art.',
      q2: 'What is the first project?', a2: 'A 3D short film, in production now. Title, story and characters are not public yet.',
      q3: 'Is there a release date?', a3: 'No. The film is in production and there is no date to announce.',
      q4: 'How do I follow the production?', a4: 'The process gets shared as it happens. The Discord is free and open to everyone, and the membership is in the Early bird section.',
      q5: 'Is this part of the school?', a5: 'No. Same artist, two different projects. The school teaches 3D character art. The studio makes animation.',
      footBy: 'An independent animation studio, made in the open.', footSchool: 'Vini Cavalcanti School', footMembers: 'Members Area', footContact: 'Contact'
    },
    pt: {
      htmlLang: 'pt-BR', langLabel: 'Mudar idioma para inglês', langBtn: 'EN | <strong>PT</strong>', menuOpen: 'Abrir menu', menuClose: 'Fechar menu',
      navStudio: 'Estúdio', navProject: 'Projeto 01', navAbout: 'Sobre', navSchool: 'School &nearr;', navMembers: 'Área de Membros', navMembership: 'Assinatura',
      mq1: 'Projeto 01', mq2: 'Em produção', mq3: 'Feito às claras', mq4: 'Early bird aberto',
      mbKicker: 'All Access · Early bird', mbTitle: 'Entre no estúdio antes', mbLead: 'A assinatura é a All Access: o estúdio mais todos os cursos da Vini Cavalcanti School. O estúdio está no comecinho do primeiro filme, por isso ela abre com preço early bird.', mbCourses: 'Ver os cursos da escola ↗', mbIncluded: 'Incluso no All Access', mbMonthly: 'Mensal', mbYearly: 'Anual', mbPerMonth: '/mês', mbPerYear: '/ano', mbMonthlyNote: 'Cobrado todo mês.', mbYearlyNote: 'US$144 cobrado uma vez por ano.', mbBest: 'Melhor oferta', mbCta: 'Assinar', mbFoot: 'Pagamento pela Hotmart, em dólar.',
      ctaJoin: 'Entrar no estúdio',
      heroLabel: 'Projeto 01 &middot; Em produção',
      heroTitle: 'Um estúdio de animação independente, <span class="st-scribble">feito às claras</span>.',
      sk1: 'sem spoilers ainda', sk2: 'comece aqui', 
      heroSub: 'O primeiro projeto é um curta em 3D, em produção agora. Cada etapa é compartilhada enquanto acontece.',
      heroMore: 'O que é o estúdio',
      posterTitle: 'Projeto 01', posterStatus: 'Em produção',
      stKicker: 'O estúdio', stTitle: 'O que é o estúdio', stLead: 'O Vini Cavalcanti Studios é onde o Vini faz os próprios filmes. É independente, separado da escola, e começa com um curta em 3D, já em produção.',
      f1title: 'Independente', f1text: 'Fundado por Vini Cavalcanti, Senior 3D Character Artist. O estúdio é um projeto separado da Vini Cavalcanti School, que ensina o ofício.',
      f2title: 'Um filme primeiro', f2text: 'Um curta em 3D, em produção agora. Título, história e personagens ainda não são públicos.',
      f3title: 'Feito às claras', f3text: 'O processo é compartilhado enquanto acontece, do primeiro esboço ao render final.',
      prKicker: 'Projeto 01', prTitle: 'Um curta em 3D, em produção', prLead: 'Tudo o que é público sobre o filme cabe num cartão. Ele cresce junto com o filme.',
      s1k: 'Formato', s1v: 'Curta em 3D', s2k: 'Status', s2v: 'Em produção', s3k: 'Diário de produção', s3v: 'Em breve', s4k: 'Título, história, personagens', s4v: 'Ainda não públicos', s5k: 'Lançamento', s5v: 'Sem data para anunciar',
      abKicker: 'Pessoas', abTitle: 'Começando pequeno', abLead: 'Fundado por Vini Cavalcanti, Senior 3D Character Artist. Hoje o estúdio é uma pessoa e um filme.', abRole: 'Fundador &middot; Senior 3D Character Artist', abDegree: 'MA, Especialista em Game Art',
      abSchool: 'School &nearr;',
      dcKicker: 'Discord', dcTitle: 'Fale com a gente no Discord', dcLead: 'O estúdio vive no mesmo servidor da escola. Dúvidas, progresso e outros artistas aprendendo 3D. Gratuito para todos.', dcCta: 'Entrar no Discord',
      emailLabel: 'Seu e-mail', emailPh: 'voce@email.com', sending: 'Enviando&hellip;',
      waiting: 'Enviando. O serviço de formulário pode levar até um minuto. Pode continuar navegando, ele termina em segundo plano.', stillWaiting: 'Ainda enviando. Falta pouco.',
      error: 'Algo deu errado. Tente de novo ou escreva para contact@vinicavalcanti.art.',
      foxSay: 'Oi! Quer saber alguma coisa?', fabHint: 'Oi!', popFoot: 'Mais alguma coisa?', popContact: 'Escreva para o Vini &rarr;', writeSay: 'Me conta. Eu passo para o Vini.', wName: 'Seu nome', wMsg: 'Mensagem', wMsgPh: 'O que você quer dizer?', wSend: 'Enviar', wBack: 'Voltar para as perguntas', wPortfolioSay: 'Manda o link do seu portfólio, o currículo se quiser, e umas linhas sobre você. O Vini lê todos.', wPortfolioMsg: 'Portfólio e umas linhas', wPortfolioPh: 'Link do seu portfólio (ArtStation, LinkedIn, site) e o que você faz.', wFile: 'Currículo em PDF (opcional, até 5 MB)', wFileBig: 'O PDF precisa ter menos de 5 MB.', wDoneTitle: 'Enviado!', wDoneText: 'O Vini te responde por e-mail.', fabLabel: 'Dúvidas', close: 'Fechar',
      q1: 'O que é o Vini Cavalcanti Studios?', a1: 'Um estúdio de animação independente fundado por Vini Cavalcanti. Ele faz filmes. É separado da escola, que ensina arte de personagens 3D.',
      q2: 'Qual é o primeiro projeto?', a2: 'Um curta em 3D, em produção agora. Título, história e personagens ainda não são públicos.',
      q3: 'Tem data de lançamento?', a3: 'Não. O filme está em produção e não há data para anunciar.',
      q4: 'Como acompanho a produção?', a4: 'O processo é compartilhado enquanto acontece. O Discord é gratuito e aberto a todos, e a assinatura está na seção Early bird.',
      q5: 'Faz parte da escola?', a5: 'Não. Mesmo artista, dois projetos diferentes. A escola ensina arte de personagens 3D. O estúdio faz animação.',
      footBy: 'Um estúdio de animação independente, feito às claras.', footSchool: 'Vini Cavalcanti School', footMembers: 'Área de Membros', footContact: 'Contato'
    }
  };

  var lang = 'en';
  try { if (localStorage.getItem(KEY) === 'pt') lang = 'pt'; } catch (e) { /* private mode */ }
  function t(key) { return STR[lang][key] !== undefined ? STR[lang][key] : STR.en[key]; }

  function apply() {
    document.documentElement.setAttribute('lang', t('htmlLang'));
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el.id === 'st-w-send' && el.disabled) return;
      el.innerHTML = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-ph')); });
    document.querySelectorAll('.st-lang').forEach(function (btn) { btn.innerHTML = t('langBtn'); btn.setAttribute('aria-label', t('langLabel')); });
    var fab = document.getElementById('st-fab'); if (fab) fab.setAttribute('aria-label', t('fabLabel'));
    document.querySelectorAll('.st-pop__close, .st-pop__backdrop').forEach(function (el) { el.setAttribute('aria-label', t('close')); });
    var burger = document.getElementById('st-burger'); if (burger) burger.setAttribute('aria-label', burger.getAttribute('aria-expanded') === 'true' ? t('menuClose') : t('menuOpen'));
    if (typeof applyWriteMode === 'function') applyWriteMode();
    try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
  }
  document.querySelectorAll('.st-lang').forEach(function (langBtn) { langBtn.addEventListener('click', function () { lang = lang === 'pt' ? 'en' : 'pt'; apply(); }); });

  /* mobile menu */
  var nav = document.getElementById('st-nav');
  var burger = document.getElementById('st-burger');
  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? t('menuClose') : t('menuOpen'));
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  if (nav) nav.addEventListener('click', function (ev) { if (ev.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') setMenu(false); });

  /* Faixas dos cursos inclusos (31/12/2026): em tela de toque LARGA nao existe hover, entao o primeiro toque abre a faixa (mostra o nome)
     e o segundo toque na mesma faixa segue o link para a LP do curso. Com mouse o CSS resolve sozinho. */
  var incStrips = Array.prototype.slice.call(document.querySelectorAll('.st-inc__strip'));
  if (incStrips.length && window.matchMedia) {
    var tallTouch = window.matchMedia('(hover:none) and (min-width:1100px)');
    incStrips.forEach(function (a) {
      a.addEventListener('click', function (ev) {
        /* so vale para tela de toque larga (tablet deitado), onde as faixas ficam em pe; no celular sao linhas com o nome a vista e um toque basta */
        if (!tallTouch.matches || a.classList.contains('is-open')) return;
        ev.preventDefault();
        incStrips.forEach(function (x) { x.classList.remove('is-open'); });
        a.classList.add('is-open');
      });
    });
  }

  /* Hotmart Checkout Elements (10/12/2026): overlay oficial da Hotmart nos dois botoes de assinatura.
     Se o script nao carregou (bloqueador, rede), nada acontece aqui e o js/checkout.js segue como fallback.
     31/12/2026: ofertas novas do embed que o Vini mandou (produto All Access): anual xecxklbk, mensal xzqh6wwv.
     Os mesmos codigos estao no href dos dois botoes em index.html; trocar sempre nos dois lugares. */
  try {
    if (window.checkoutElements && typeof window.checkoutElements.init === 'function') {
      [['st-buy-yearly', 'xecxklbk'], ['st-buy-monthly', 'xzqh6wwv']].forEach(function (pair) {
        var btn = document.getElementById(pair[0]);
        if (btn) window.checkoutElements.init('overlayCheckout', { off: pair[1] }).attach(btn);
      });
    }
  } catch (e) { /* o link direto continua funcionando */ }

  apply();

  /* sketches: draw the strokes when they scroll into view */
  var sketches = document.querySelectorAll('.st-sketch, .st-status__card--live, .st-hero__title, .st-fact, .st-status__row');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-drawn'); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    sketches.forEach(function (el) { io.observe(el); });
  } else {
    sketches.forEach(function (el) { el.classList.add('is-drawn'); });
  }

  /* FAQ popup: the fox in the corner (and the FAQ link in the menu) open it; Esc, backdrop and the x close it */
  var pop = document.getElementById('st-faq-pop');
  var fabBtn = document.getElementById('st-fab');
  var lastFocus = null;
  function faqItems() { return Array.prototype.map.call(pop.querySelectorAll('.st-faq__item'), function (d) { var sum = d.querySelector('summary'); var body = d.querySelector('.st-faq__body'); return { q: sum ? sum.textContent.replace(/\s+/g, ' ').trim() : '', a: body ? body.innerHTML : '' }; }).filter(function (f) { return f.q; }); }
  var chatBox = document.getElementById('st-chat');
  function mountChat() {
    if (!chatBox || !window.FoxChat) return;
    pop.setAttribute('aria-label', lang === 'pt' ? 'Conversa com a raposa' : 'Chat with the fox');
    window.FoxChat.mount(chatBox, { site: 'studios', lang: function () { return lang; }, faq: faqItems, links: { discord: 'https://discord.gg/MuEwrCS46r', membership: '#membership', school: '../' }, onTalk: function (act) { showWrite(true, act); } });
  }
  if (chatBox) chatBox.addEventListener('click', function (ev) { var a = ev.target.closest('a[href^="#"]'); if (a && !a.classList.contains('fxc__act')) { closePop(); } });
  function openPop() {
    if (!pop) return;
    lastFocus = document.activeElement;
    pop.hidden = false; document.body.classList.add('st-pop-open');
    if (fabBtn) { fabBtn.setAttribute('aria-expanded', 'true'); fabBtn.classList.add('is-talking'); }
    mountChat();
    var first = pop.querySelector('.fxc__input'); if (first && window.innerWidth > 980) first.focus();
  }
  function closePop() {
    if (!pop || pop.hidden) return;
    pop.hidden = true; document.body.classList.remove('st-pop-open');
    if (fabBtn) { fabBtn.setAttribute('aria-expanded', 'false'); fabBtn.classList.remove('is-talking'); }
    if (location.hash === '#st-faq-pop') history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (pop) {
    if (fabBtn) fabBtn.addEventListener('click', function () { pop.hidden ? openPop() : closePop(); });
    document.querySelectorAll('a[href="#st-faq-pop"]').forEach(function (a) { a.addEventListener('click', function (ev) { ev.preventDefault(); setMenu(false); openPop(); }); });
    pop.querySelectorAll('.st-pop__close, .st-pop__backdrop').forEach(function (el) { el.addEventListener('click', function (ev) { ev.preventDefault(); closePop(); }); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closePop(); });
    if (location.hash === '#st-faq-pop') openPop();
  }

  /* write to Vini inside the bubble: swaps the questions for a small form, same FormSubmit inbox as the contact form */
  var wForm = document.getElementById('st-write');
  var wList = document.getElementById('st-chat');
  var wFoot = pop ? pop.querySelector('.st-pop__foot') : null;
  var wSayFaq = pop ? pop.querySelector('.st-pop__head .st-pop__say') : null;
  var wDone = document.getElementById('st-w-done');
  var wStatus = document.getElementById('st-w-status');
  var wSend = document.getElementById('st-w-send');
  function wSetStatus(key) { if (!wStatus) return; if (!key) { wStatus.removeAttribute('data-key'); wStatus.innerHTML = ''; wStatus.classList.remove('is-wait'); return; } wStatus.setAttribute('data-key', key); wStatus.innerHTML = t(key); wStatus.classList.toggle('is-wait', key === 'waiting' || key === 'stillWaiting'); }
  var wMode = '';
  function applyWriteMode() {
    if (!wForm) return;
    var say = wForm.querySelector('.st-pop__say'), lbl = wForm.querySelector('label[for="st-w-msg"]'), msg = document.getElementById('st-w-msg');
    var fw = document.getElementById('st-w-filewrap'), fi = document.getElementById('st-w-file');
    if (wMode === 'portfolio') { if (say) say.innerHTML = t('wPortfolioSay'); if (lbl) lbl.innerHTML = t('wPortfolioMsg'); if (msg) msg.placeholder = t('wPortfolioPh'); if (fw) fw.hidden = false; }
    else { if (say) say.innerHTML = t('writeSay'); if (lbl) lbl.innerHTML = t('wMsg'); if (msg) msg.placeholder = t('wMsgPh'); if (fw) fw.hidden = true; if (fi) fi.value = ''; }
  }
  function showWrite(on, mode) {
    if (!wForm) return;
    wMode = on && mode === 'portfolio' ? 'portfolio' : '';
    applyWriteMode();
    wForm.hidden = !on; if (wList) wList.hidden = on; if (wFoot) wFoot.hidden = true; if (wSayFaq) wSayFaq.hidden = true; if (wDone) wDone.hidden = true;
    if (on) { var f = wForm.querySelector('input[name="name"]'); if (f) f.focus(); }
  }
  var wOpenBtn = document.getElementById('st-pop-write');
  var wBackBtn = document.getElementById('st-w-back');
  if (wOpenBtn) wOpenBtn.addEventListener('click', function () { showWrite(true); });
  if (wBackBtn) wBackBtn.addEventListener('click', function () { showWrite(false); });
  if (pop) pop.addEventListener('transitionend', function () {});
  if (wForm) {
    wForm.addEventListener('submit', function (event) {
      if (!window.fetch) return;
      event.preventDefault();
      var payload = { name: wForm.elements.name.value.trim(), email: wForm.elements.email.value.trim(), message: wForm.elements.message.value.trim(), _subject: wMode === 'portfolio' ? 'Portfolio for the Studios' : 'Message from the Studios fox', _template: 'table', source: 'vinicavalcanti.com/studios (fox)', origin: origin(), language: lang, _honey: wForm.elements._honey ? wForm.elements._honey.value : '' };
      if (!payload.name || !payload.email || !payload.message) return;
      var fileInput = document.getElementById('st-w-file'), file = (wMode === 'portfolio' && fileInput && fileInput.files && fileInput.files[0]) || null;
      if (file) {
        if (file.size > 5 * 1024 * 1024) { wSetStatus('wFileBig'); return; }
        var fd = new FormData(); Object.keys(payload).forEach(function (k) { fd.append(k, payload[k]); }); fd.append('_captcha', 'false'); fd.append('attachment', file, file.name); payload = fd;
      }
      if (wSend) { wSend.disabled = true; wSend.innerHTML = t('sending'); }
      wSetStatus('waiting');
      var slow = setTimeout(function () { wSetStatus('stillWaiting'); }, 20000);
      send(payload)
        .catch(function () { return send(payload); })
        .then(function () { wForm.reset(); wForm.hidden = true; if (wDone) wDone.hidden = false; wSetStatus(''); })
        .catch(function () { wSetStatus('error'); })
        .finally(function () { clearTimeout(slow); if (wSend) { wSend.disabled = false; wSend.innerHTML = t('wSend'); } });
    });
  }
  /* reopening the bubble always starts at the questions */
  if (fabBtn) fabBtn.addEventListener('click', function () { if (pop && !pop.hidden) showWrite(false); });
  if (/[?&]sent=1/.test(location.search) && pop) { openPop(); showWrite(true); wForm.hidden = true; if (wDone) wDone.hidden = false; }
})();
