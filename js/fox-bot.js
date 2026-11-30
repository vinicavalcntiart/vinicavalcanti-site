/* Raposinha de contato da School (widget compartilhado, 30/11/2026).
   Uma raposa oficial em repouso no canto inferior direito que, ao toque, abre um BALÃO DE FALA
   com as perguntas do FAQ da página (clonadas de #faq details, se houver) e um formulário
   "Write to Vini" dentro do próprio balão (FormSubmit, mesma caixa do contato).
   Usado nas LPs de curso e na mentoria via <script src="../../js/fox-bot.js" defer> +
   <link rel="stylesheet" href="../../css/fox-bot.css">. A home tem a própria cópia (fox-fab).
   Segue o idioma pelo atributo lang do <html> (o i18n de cada página troca esse atributo).
   Sobe quando a barra fixa de compra (.sticky-cta.is-visible) está na tela. */
(function () {
  'use strict';
  if (document.getElementById('fox-fab') || document.getElementById('fxb-fab')) return;
  var script = document.currentScript || (function () { var s = document.getElementsByTagName('script'); return s[s.length - 1]; })();
  var base = (script && script.src ? script.src : '').replace(/js\/fox-bot\.js.*$/, '');
  var ENDPOINT = 'https://formsubmit.co/ajax/contact@vinicavalcanti.art';

  var STR = {
    en: { hint: 'Hi!', label: 'Questions', close: 'Close', say: 'Hey! Anything you want to know?', sayNoFaq: 'Hey! Want to talk to Vini?', foot: 'Something else?', write: 'Write to Vini →', writeSay: 'Tell me. I will pass it on to Vini.', name: 'Your name', email: 'Email', emailPh: 'you@email.com', msg: 'Message', msgPh: 'What do you want to say?', send: 'Send', sending: 'Sending…', back: 'Back to the questions', backNoFaq: 'Back', waiting: 'Sending. This can take up to a minute. You can keep browsing, it finishes in the background.', still: 'Still sending. Almost there.', error: 'Something went wrong. Please try again, or write to contact@vinicavalcanti.art.', doneT: 'Sent!', doneX: 'Vini will get back to you by email.' },
    pt: { hint: 'Oi!', label: 'Dúvidas', close: 'Fechar', say: 'Oi! Quer saber alguma coisa?', sayNoFaq: 'Oi! Quer falar com o Vini?', foot: 'Mais alguma coisa?', write: 'Escreva para o Vini →', writeSay: 'Me conta. Eu passo para o Vini.', name: 'Seu nome', email: 'Email', emailPh: 'voce@email.com', msg: 'Mensagem', msgPh: 'O que você quer dizer?', send: 'Enviar', sending: 'Enviando…', back: 'Voltar para as perguntas', backNoFaq: 'Voltar', waiting: 'Enviando. Pode levar até um minuto. Pode continuar navegando, ele termina em segundo plano.', still: 'Ainda enviando. Falta pouco.', error: 'Algo deu errado. Tente de novo ou escreva para contact@vinicavalcanti.art.', doneT: 'Enviado!', doneX: 'O Vini te responde por e-mail.' }
  };
  function lang() { return (document.documentElement.getAttribute('lang') || 'en').indexOf('pt') === 0 ? 'pt' : 'en'; }
  function t(k) { return STR[lang()][k]; }

  var faqItems = Array.prototype.slice.call(document.querySelectorAll('#faq details'));
  var hasFaq = faqItems.length > 0;

  var root = document.createElement('div');
  root.innerHTML =
    '<button type="button" class="fxb-fab" id="fxb-fab" aria-haspopup="dialog" aria-controls="fxb-pop" aria-expanded="false">' +
      '<img class="fxb-fab__img" src="' + base + 'images/fox-idle.svg" alt="" width="780" height="940" decoding="async">' +
      '<img class="fxb-fab__img fxb-fab__img--talk" src="' + base + 'images/fox-happy-hop.svg" alt="" width="780" height="940" decoding="async">' +
      '<span class="fxb-fab__bubble" aria-hidden="true"><span class="fxb-fab__hint"></span></span>' +
    '</button>' +
    '<div class="fxb-pop" id="fxb-pop" role="dialog" aria-modal="true" aria-label="Chat with the fox" hidden>' +
      '<a href="#top" class="fxb-pop__backdrop"></a>' +
      '<div class="fxb-pop__panel">' +
        '<div class="fxb-pop__head"><p class="fxb-pop__say" id="fxb-say" hidden></p><a href="#top" class="fxb-pop__close" id="fxb-close"><span aria-hidden="true">&times;</span></a></div>' +
        '<div class="fxb-list" id="fxb-list"></div>' +
        '<p class="fxb-foot" id="fxb-foot" hidden><span class="fxb-foot__text"></span> <button type="button" class="fxb-write-btn" id="fxb-write-btn"></button></p>' +
        '<form class="fxb-form" id="fxb-form" action="https://formsubmit.co/contact@vinicavalcanti.art" method="POST" hidden>' +
          '<input type="hidden" name="_subject" value="Message from the School fox"><input type="hidden" name="_template" value="table"><input type="text" name="_honey" class="fxb-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
          '<p class="fxb-pop__say fxb-form__say"></p>' +
          '<label class="fxb-label" for="fxb-name"></label><input type="text" id="fxb-name" name="name" required autocomplete="name">' +
          '<label class="fxb-label" for="fxb-email"></label><input type="email" id="fxb-email" name="email" required autocomplete="email" inputmode="email">' +
          '<label class="fxb-label" for="fxb-msg"></label><textarea id="fxb-msg" name="message" required rows="4"></textarea>' +
          '<div class="fxb-row"><button type="submit" class="fxb-send" id="fxb-send"></button><button type="button" class="fxb-back" id="fxb-back"></button></div>' +
          '<p class="fxb-status" id="fxb-status" role="status" aria-live="polite"></p>' +
        '</form>' +
        '<div class="fxb-done" id="fxb-done" hidden><span class="fxb-done__check" aria-hidden="true">&#10003;</span><p><strong class="fxb-done__t"></strong><br><span class="fxb-done__x"></span></p></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(root);

  var $ = function (id) { return document.getElementById(id); };
  var fab = $('fxb-fab'), pop = $('fxb-pop'), list = $('fxb-list'), foot = $('fxb-foot'), say = $('fxb-say'), form = $('fxb-form'), done = $('fxb-done'), status = $('fxb-status'), sendBtn = $('fxb-send');
  var statusKey = '';

  function apply() {
    fab.setAttribute('aria-label', t('label'));
    fab.querySelector('.fxb-fab__hint').textContent = t('hint');
    say.textContent = hasFaq ? t('say') : t('sayNoFaq');
    foot.querySelector('.fxb-foot__text').textContent = t('foot');
    $('fxb-write-btn').textContent = t('write');
    form.querySelector('.fxb-form__say').textContent = t('writeSay');
    form.querySelector('label[for="fxb-name"]').textContent = t('name'); $('fxb-name').placeholder = t('name');
    form.querySelector('label[for="fxb-email"]').textContent = t('email'); $('fxb-email').placeholder = t('emailPh');
    form.querySelector('label[for="fxb-msg"]').textContent = t('msg'); $('fxb-msg').placeholder = t('msgPh');
    if (!sendBtn.disabled) sendBtn.textContent = t('send');
    $('fxb-back').textContent = t('back');
    done.querySelector('.fxb-done__t').textContent = t('doneT'); done.querySelector('.fxb-done__x').textContent = t('doneX');
    pop.querySelectorAll('.fxb-pop__close, .fxb-pop__backdrop').forEach(function (el) { el.setAttribute('aria-label', t('close')); });
    if (statusKey) status.textContent = t(statusKey);
  }
  if ('MutationObserver' in window) new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  function faqData() { return faqItems.map(function (d) { var sum = d.querySelector('summary'); var q = sum ? sum.cloneNode(true) : null; if (q) q.querySelectorAll('.faq__icon, .faq-item__icon').forEach(function (i) { i.remove(); }); var body = ''; Array.prototype.forEach.call(d.children, function (ch) { if (ch !== sum) body += ch.outerHTML; }); return { q: q ? q.textContent.replace(/\s+/g, ' ').trim() : '', a: body }; }).filter(function (f) { return f.q; }); }
  function mountChat() {
    if (!window.FoxChat) { cloneFaq(); return; }
    list.hidden = false; foot.hidden = true;
    pop.setAttribute('aria-label', lang() === 'pt' ? 'Conversa com a raposa' : 'Chat with the fox');
    window.FoxChat.mount(list, { site: 'school', lang: lang, faq: faqData, links: { courses: base + '#courses', mentorship: base + 'mentorship/one-on-one-mentorship/', discord: 'https://discord.gg/MuEwrCS46r', studios: base + 'studios/' }, onTalk: function () { showWrite(true); } });
  }
  function cloneFaq() {
    list.innerHTML = '';
    faqItems.forEach(function (d) {
      var sum = d.querySelector('summary'); if (!sum) return;
      var q = sum.cloneNode(true); q.querySelectorAll('.faq__icon, .faq-item__icon').forEach(function (i) { i.remove(); });
      var body = document.createElement('div'); body.className = 'fxb-item__body';
      Array.prototype.forEach.call(d.children, function (ch) { if (ch !== sum) body.appendChild(ch.cloneNode(true)); });
      var item = document.createElement('details'); item.className = 'fxb-item';
      var s = document.createElement('summary'); s.innerHTML = '<span>' + q.textContent.replace(/\s+/g, ' ').trim() + '</span><span class="fxb-plus" aria-hidden="true"></span>';
      item.appendChild(s); item.appendChild(body); list.appendChild(item);
    });
  }
  function showWrite(on) {
    form.hidden = !on; list.hidden = on; foot.hidden = true; say.hidden = true; done.hidden = true;
    if (on) { var f = $('fxb-name'); if (f) f.focus(); }
  }
  var lastFocus = null;
  function openPop() {
    apply(); lastFocus = document.activeElement;
    pop.hidden = false; document.body.classList.add('fxb-open'); fab.setAttribute('aria-expanded', 'true');
    showWrite(false); mountChat();
    var first = pop.querySelector('.fxc__input'); if (first && window.innerWidth > 600) first.focus();
  }
  function closePop() {
    if (pop.hidden) return;
    pop.hidden = true; document.body.classList.remove('fxb-open'); fab.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  fab.addEventListener('click', function () { pop.hidden ? openPop() : closePop(); });
  document.querySelectorAll('a[href="#faq"]').forEach(function (a) { a.addEventListener('click', function (ev) { ev.preventDefault(); openPop(); }); });
  pop.querySelectorAll('.fxb-pop__close, .fxb-pop__backdrop').forEach(function (el) { el.addEventListener('click', function (ev) { ev.preventDefault(); closePop(); }); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closePop(); });
  $('fxb-write-btn').addEventListener('click', function () { showWrite(true); });
  $('fxb-back').addEventListener('click', function () { showWrite(false); mountChat(); });
  list.addEventListener('click', function (ev) { if (ev.target.closest('a[href^="#"]')) closePop(); });

  function origin() { try { var tr = JSON.parse(sessionStorage.getItem('vc_track') || 'null'); return tr && tr.src ? tr.src + ' (' + tr.sck + ')' : 'direto'; } catch (e) { return 'direto'; } }
  function setStatus(key, cls) { statusKey = key; status.textContent = key ? t(key) : ''; status.className = 'fxb-status' + (cls ? ' ' + cls : ''); }
  function post(payload) { return fetch(ENDPOINT, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) }).then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); }); }
  form.addEventListener('submit', function (ev) {
    if (!window.fetch) return;
    ev.preventDefault();
    var payload = { name: $('fxb-name').value.trim(), email: $('fxb-email').value.trim(), message: $('fxb-msg').value.trim(), _subject: 'Message from the School fox (' + document.title + ')', _template: 'table', page: location.pathname, origin: origin(), language: lang(), _honey: form.elements._honey ? form.elements._honey.value : '' };
    if (!payload.name || !payload.email || !payload.message) return;
    sendBtn.disabled = true; sendBtn.textContent = t('sending');
    setStatus('waiting', 'is-wait');
    var slow = setTimeout(function () { setStatus('still', 'is-wait'); }, 20000);
    post(payload).catch(function () { return post(payload); })
      .then(function () { form.reset(); form.hidden = true; done.hidden = false; setStatus(''); })
      .catch(function () { setStatus('error', 'is-error'); })
      .finally(function () { clearTimeout(slow); sendBtn.disabled = false; sendBtn.textContent = t('send'); });
  });

  /* keep the fox above the sticky buy bar when it is on screen */
  var sticky = document.querySelector('.sticky-cta');
  function offset() { var h = sticky && sticky.classList.contains('is-visible') ? sticky.getBoundingClientRect().height : 0; document.documentElement.style.setProperty('--fxb-offset', h + 'px'); }
  if (sticky) { if ('MutationObserver' in window) new MutationObserver(offset).observe(sticky, { attributes: true, attributeFilter: ['class'] }); window.addEventListener('resize', offset); offset(); }

  apply();
})();
