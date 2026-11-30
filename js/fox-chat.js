/* Raposa que conversa (30/11/2026): um chat rudimentar, sem IA de verdade, dentro do balão da raposinha.
   Entende por palavras-chave e responde só com o que já está nas páginas (FAQ da página + intenções
   fixas abaixo). Nunca inventa: o que não sabe vai para o "Talk to Vini", que fica sempre visível.
   Usado pelo Studios (studios/js/main.js), pela home (js/main.js) e pelas LPs (js/fox-bot.js):
     FoxChat.mount(container, { site: 'school'|'studios', lang: fn -> 'en'|'pt', faq: fn -> [{q, a}],
                                onTalk: fn, links: {courses, mentorship, discord, waitlist} })
   Roda inteiro no navegador. Pode ser trocado por um modelo de IA depois sem mudar a interface. */
(function () {
  'use strict';

  var UI = {
    en: { hello: 'Hey! Ask me anything, or pick a question below.', helloStudios: 'Hey! Ask me about the studio, or pick a question below.', ph: 'Ask the fox…', send: 'Send', talk: 'Talk to Vini →', unknown: 'That one I do not know yet. Vini does: use the button below and he will answer you by email.', unknown2: 'Still not something I can answer. Vini can, and he reads every message.', thanks: 'Anytime!', greet: 'Hi! What do you want to know?', chips: 'Questions', typing: 'typing' },
    pt: { hello: 'Oi! Pergunta o que quiser, ou escolhe uma pergunta aqui embaixo.', helloStudios: 'Oi! Pergunta sobre o estúdio, ou escolhe uma pergunta aqui embaixo.', ph: 'Pergunta para a raposa…', send: 'Enviar', talk: 'Falar com o Vini →', unknown: 'Essa eu ainda não sei. O Vini sabe: usa o botão aqui embaixo que ele te responde por e-mail.', unknown2: 'Essa também não consigo responder. O Vini consegue, e ele lê todas as mensagens.', thanks: 'Por nada!', greet: 'Oi! O que você quer saber?', chips: 'Perguntas', typing: 'digitando' }
  };

  /* fixed intents: keywords are stems, matched by prefix on normalized words; answers only repeat what the pages already say */
  function INTENTS(site, L) {
    var common = [
      { id: 'greet', k: ['hi', 'hello', 'hey', 'yo', 'oi', 'ola', 'eai', 'eae', 'bom dia', 'boa tarde', 'boa noite', 'good morning'], en: UI.en.greet, pt: UI.pt.greet },
      { id: 'thanks', k: ['thank', 'thx', 'obrigad', 'valeu', 'brigad'], en: UI.en.thanks, pt: UI.pt.thanks },
      { id: 'talk', k: ['talk', 'contact', 'human', 'person', 'email', 'mail', 'message', 'falar', 'contato', 'humano', 'pessoa', 'mensagem', 'escrever', 'write'], en: 'Sure. Use the button below and Vini will get back to you by email.', pt: 'Claro. Usa o botão aqui embaixo que o Vini te responde por e-mail.', talk: true },
      { id: 'discord', k: ['discord', 'community', 'comunidade', 'server', 'servidor', 'chat', 'grupo', 'group'], en: 'The Discord is free for everyone: <a href="' + L.discord + '" target="_blank" rel="noopener noreferrer">join the Discord</a>.', pt: 'O Discord é gratuito para todos: <a href="' + L.discord + '" target="_blank" rel="noopener noreferrer">entrar no Discord</a>.' },
      { id: 'vini', k: ['vini', 'vinicius', 'founder', 'fundador', 'who', 'quem', 'artist', 'artista', 'teacher', 'professor'], en: 'Vini Cavalcanti is a Senior 3D Character Artist with 10+ years in games and animation, focused on stylized characters. He teaches at the Vini Cavalcanti School and founded the Vini Cavalcanti Studios.', pt: 'Vini Cavalcanti é Senior 3D Character Artist, com mais de 10 anos em games e animação, focado em personagens estilizados. Ele ensina na Vini Cavalcanti School e fundou o Vini Cavalcanti Studios.' }
    ];
    var school = [
      { id: 'price', k: ['price', 'cost', 'pay', 'how much', 'discount', 'coupon', 'preco', 'valor', 'custa', 'quanto', 'desconto', 'cupom', 'pagamento', 'parcel', 'installment'], en: 'Prices, current coupons and payment options are on each course page and on the mentorship page: <a href="' + L.courses + '">see the courses</a> or <a href="' + L.mentorship + '">the mentorship</a>.', pt: 'Preços, cupons do momento e formas de pagamento estão na página de cada curso e na da mentoria: <a href="' + L.courses + '">ver os cursos</a> ou <a href="' + L.mentorship + '">a mentoria</a>.' },
      { id: 'courses', k: ['course', 'curso', 'zbrush', 'retopo', 'topogun', 'mushroom', 'cogumelo', 'allosaur', 'dinossaur', 'dinosaur', 'stylized', 'estilizad', 'class', 'aula', 'learn', 'aprender', 'sculpt', 'escultur', 'modelag', 'blender', 'substance', 'houdini', 'marmoset'], en: 'The school has courses on ZBrush sculpting, stylized characters, retopology in TopoGun 3 and character design. Each one is a real stage of production, with lifetime access: <a href="' + L.courses + '">see the courses</a>.', pt: 'A escola tem cursos de escultura no ZBrush, personagens estilizados, retopologia no TopoGun 3 e design de personagem. Cada um é uma etapa real de produção, com acesso vitalício: <a href="' + L.courses + '">ver os cursos</a>.' },
      { id: 'mentorship', k: ['mentor', 'mentoria', 'one-on-one', '1:1', 'feedback', 'review', 'portfolio', 'portfolio-ready', 'season', 'temporada'], en: 'The one-on-one mentorship is one complete character, from blockout to portfolio-ready render, with Vini reviewing every step. Details, price and spots: <a href="' + L.mentorship + '">the mentorship page</a>.', pt: 'A mentoria individual é um personagem completo, do blockout ao render de portfólio, com o Vini revisando cada etapa. Detalhes, preço e vagas: <a href="' + L.mentorship + '">página da mentoria</a>.' },
      { id: 'refund', k: ['refund', 'reembolso', 'guarantee', 'garantia', 'money back', 'devolu', 'cancel', 'estorno', 'satisf'], en: 'Every course comes with a 15-day money-back guarantee and lifetime access. The details are on each course page: <a href="' + L.courses + '">see the courses</a>.', pt: 'Todo curso tem garantia de reembolso de 15 dias e acesso vital\u00edcio. Os detalhes est\u00e3o na p\u00e1gina de cada curso: <a href="' + L.courses + '">ver os cursos</a>.' },
      { id: 'studios', k: ['studio', 'estudio', 'film', 'filme', 'curta', 'short', 'animation studio'], en: 'Vini Cavalcanti Studios is Vini’s independent animation studio, separate from the school. The first project is a 3D short film, in production and made in the open: <a href="' + L.studios + '">visit the Studios</a>.', pt: 'O Vini Cavalcanti Studios é o estúdio de animação independente do Vini, separado da escola. O primeiro projeto é um curta em 3D, em produção e feito às claras: <a href="' + L.studios + '">conhecer o Studios</a>.' }
    ];
    var studios = [
      { id: 'film', k: ['film', 'filme', 'curta', 'short', 'story', 'historia', 'plot', 'character', 'personagem', 'title', 'titulo', 'about', 'sobre', 'trailer', 'teaser', 'spoiler', 'genre', 'genero'], en: 'The first project is a 3D short film, in production now. Title, story and characters are not public yet.', pt: 'O primeiro projeto é um curta em 3D, em produção agora. Título, história e personagens ainda não são públicos.' },
      { id: 'release', k: ['premiere', 'estreia', 'prazo', 'deadline', 'year', 'ano', '2026', '2027'], s: ['release', 'date', 'when', 'launch', 'lancament', 'lanca', 'data', 'quando'], en: 'There is no release date to announce. The film is in production, and the waitlist hears first when there is something to show.', pt: 'Não há data de lançamento para anunciar. O filme está em produção, e a lista de espera fica sabendo primeiro quando houver algo para mostrar.' },
      { id: 'waitlist', k: ['waitlist', 'newsletter', 'list', 'lista', 'subscribe', 'inscrev', 'cadastr', 'email', 'e-mail', 'updates', 'novidades', 'notify', 'avis'], en: 'Join the waitlist and you get one email when there is something to show. No spam: <a href="' + L.waitlist + '">the waitlist form</a>.', pt: 'Entra na lista de espera e você recebe um e-mail quando houver algo para mostrar. Sem spam: <a href="' + L.waitlist + '">formulário da lista</a>.' },
      { id: 'open', k: ['open', 'process', 'log', 'diario', 'behind', 'bastidor', 'follow', 'acompanh', 'progress', 'progresso', 'making', 'wip', 'sketch', 'esboco', 'render'], en: 'The process gets shared as it happens, from the first sketch to the final render. The waitlist sees it first.', pt: 'O processo é compartilhado enquanto acontece, do primeiro esboço ao render final. A lista de espera vê primeiro.' },
      { id: 'school', k: ['school', 'escola', 'course', 'curso', 'learn', 'aprender', 'mentor', 'mentoria', 'class', 'aula', 'zbrush'], en: 'The school is a separate project: it teaches 3D character art, while the studio makes films. Courses and mentorship are at <a href="' + L.school + '">vinicavalcanti.com</a>.', pt: 'A escola é um projeto separado: ela ensina arte de personagens 3D, enquanto o estúdio faz filmes. Cursos e mentoria em <a href="' + L.school + '">vinicavalcanti.com</a>.' },
      { id: 'independent', k: ['independent', 'independente', 'company', 'empresa', 'who makes', 'studio'], en: 'Vini Cavalcanti Studios is an independent animation studio founded by Vini Cavalcanti. Today it is one person and one film.', pt: 'O Vini Cavalcanti Studios é um estúdio de animação independente fundado por Vini Cavalcanti. Hoje é uma pessoa e um filme.' }
    ];
    return common.concat(site === 'studios' ? studios : school);
  }

  var STOP = ['the', 'a', 'an', 'is', 'are', 'do', 'does', 'i', 'in', 'to', 'of', 'for', 'with', 'this', 'that', 'it', 'my', 'me', 'can', 'will', 'be', 'and', 'or', 'on', 'there', 'what', 'how', 'any', 'need', 'if', 'not', 'o', 'a', 'os', 'as', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'e', 'ou', 'que', 'com', 'para', 'pra', 'por', 'se', 'eu', 'meu', 'minha', 'esse', 'essa', 'isso', 'este', 'esta', 'tem', 'ha', 'vou', 'preciso', 'posso', 'como', 'qual', 'quais', 'sao', 'ser', 'faz', 'nao', 'sim', 'ja', 'mais', 'algum', 'alguma', 'voce', 'you', 'your', 'ele', 'ela'];
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9:\-\s]/g, ' '); }
  function words(s) { return norm(s).split(/\s+/).filter(Boolean); }
  function hits(text, keys) {
    var t = ' ' + norm(text) + ' ', ws = words(text), n = 0;
    keys.forEach(function (k) {
      var kk = norm(k).trim(); if (!kk) return;
      if (kk.indexOf(' ') > -1) { if (t.indexOf(' ' + kk + ' ') > -1 || t.indexOf(' ' + kk) > -1) n += 2; return; }
      if (ws.some(function (w) { return w === kk || (kk.length >= 4 && w.indexOf(kk) === 0) || (w.length >= 5 && kk.indexOf(w) === 0 && w.length >= kk.length - 2); })) n += 1;
    });
    return n;
  }
  function faqKeys(q) { return words(q).filter(function (w) { return w.length >= 3 && STOP.indexOf(w) === -1; }).map(function (w) { return w.length > 6 ? w.slice(0, 6) : w; }); }

  function answer(text, ctx) {
    var best = null, score = 0;
    ctx.faq.forEach(function (f) { var s = hits(text, faqKeys(f.q)); if (s > score) { score = s; best = { html: f.a, faq: true }; } });
    var fixed = ctx.intents, bf = null, sf = 0;
    fixed.forEach(function (it) { var s = hits(text, it.k) + 2 * hits(text, it.s || []); if (s > sf) { sf = s; bf = it; } });
    if (bf && (sf > score || (sf === score && sf > 0 && !best) || (bf.id === 'greet' && sf > 0 && words(text).length <= 3) || (bf.id === 'thanks' && sf > 0))) return { html: bf[ctx.lang] || bf.en, talk: !!bf.talk, id: bf.id };
    if (best && score > 0) return best;
    return null;
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }

  function mount(container, o) {
    var lang = (o.lang && o.lang()) || 'en'; var T = UI[lang] || UI.en;
    var faq = (o.faq && o.faq()) || [];
    var ctx = { lang: lang, faq: faq, intents: INTENTS(o.site, o.links || {}) };
    container.innerHTML = '';
    var root = el('div', 'fxc');
    var log = el('div', 'fxc__log'); log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite');
    var chips = el('div', 'fxc__chips');
    var form = el('form', 'fxc__form');
    var input = el('input', 'fxc__input'); input.type = 'text'; input.placeholder = T.ph; input.autocomplete = 'off'; input.setAttribute('aria-label', T.ph); input.maxLength = 300;
    var send = el('button', 'fxc__send', T.send); send.type = 'submit';
    form.appendChild(input); form.appendChild(send);
    var talk = el('p', 'fxc__talk'); var talkBtn = el('button', 'fxc__talk-btn', T.talk); talkBtn.type = 'button'; talk.appendChild(talkBtn);
    root.appendChild(log); root.appendChild(chips); root.appendChild(form); root.appendChild(talk);
    container.appendChild(root);

    var misses = 0;
    function scroll() { log.scrollTop = log.scrollHeight; }
    function say(html, who) { var m = el('div', 'fxc__msg fxc__msg--' + who, html); log.appendChild(m); scroll(); return m; }
    function foxSay(html, cb) {
      var t = el('div', 'fxc__msg fxc__msg--fox fxc__msg--typing', '<span></span><span></span><span></span>'); t.setAttribute('aria-label', T.typing); log.appendChild(t); scroll();
      setTimeout(function () { t.className = 'fxc__msg fxc__msg--fox'; t.removeAttribute('aria-label'); t.innerHTML = html; scroll(); if (cb) cb(); }, 450 + Math.min(600, html.length * 4));
    }
    function ask(text) {
      text = String(text || '').trim(); if (!text) return;
      say(text.replace(/[<>&]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]; }), 'me');
      var a = answer(text, ctx);
      if (a) { misses = 0; foxSay(a.html, function () { if (a.talk) talkBtn.classList.add('is-hot'); }); }
      else { misses++; foxSay(misses === 1 ? T.unknown : T.unknown2, function () { talkBtn.classList.add('is-hot'); }); }
    }
    faq.slice(0, 8).forEach(function (f) { var b = el('button', 'fxc__chip', f.q); b.type = 'button'; b.addEventListener('click', function () { ask(f.q); }); chips.appendChild(b); });
    if (!faq.length) chips.hidden = true;
    form.addEventListener('submit', function (ev) { ev.preventDefault(); ask(input.value); input.value = ''; input.focus(); });
    talkBtn.addEventListener('click', function () { if (o.onTalk) o.onTalk(); });
    say(o.site === 'studios' ? T.helloStudios : T.hello, 'fox');
    return { ask: ask, focus: function () { input.focus(); } };
  }

  window.FoxChat = { mount: mount, answer: answer };
})();
