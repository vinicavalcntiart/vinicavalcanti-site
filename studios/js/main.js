/* Vini Cavalcanti Studios — mini site
   Vanilla JS only: EN/PT (same vc_lang key as the rest of the site), mobile menu, waitlist via
   FormSubmit AJAX (same service and inbox as the site's contact form; without JS the form POSTs
   normally and comes back with ?joined=1). Every visible text lives in STR (EN and PT) and in the
   HTML (EN). Edit both. */
(function () {
  'use strict';

  var KEY = 'vc_lang';
  var ENDPOINT = 'https://formsubmit.co/ajax/contact@vinicavalcanti.art';

  var STR = {
    en: {
      htmlLang: 'en', langLabel: 'Switch language to Portuguese', langBtn: '<strong>EN</strong> | PT', menuOpen: 'Open menu', menuClose: 'Close menu',
      navFilm: 'Film', navLog: 'Production Log', navTraining: 'Training', navWork: 'Work', navAbout: 'About', navFaq: 'FAQ', navSchool: 'School &nearr;',
      ctaJoin: 'Join the waitlist',
      heroLabel: 'Project 01 &middot; In production',
      heroTitle: 'An independent animation studio by Vini Cavalcanti.',
      heroSub: 'Our first 3D short film is in production. Follow every step.',
      heroNote: 'Be the first to see the production log.', heroSoon: 'Soon.',
      logT1: 'Latest', logT2: 'updates.',
      logText: 'The studio announcement, and the <strong>production log of the first film</strong>: each entry unlocks when that part of the production is ready to be shown. The waitlist sees it first.',
      c0kicker: 'Studio', c0title: 'Vini Cavalcanti Studios is born', c0text: 'An independent animation studio, built from scratch by Vini Cavalcanti. One film to start, and the whole process shared in the open.', c0date: 'Nov 29th, 2026', c0pill: 'Announcement',
      cLogKicker: 'Short film #1', c1title: 'Production log #1', c1text: 'The first entry of the production log. It opens when the first stage of the film is ready to be shown.',
      c2title: 'Production log #2', c2text: 'The second entry. Same rule: it unlocks as the production moves forward, never before.',
      c3title: 'Production log #3', c3text: 'The third entry. Join the waitlist and you will know the moment it goes live.',
      locked: 'Locked', soon: 'Soon', logMore: 'Want to see it first?', logMoreLink: 'Join the waitlist.',
      trT1: 'Learn while', trT2: 'we make it.',
      trText: 'The same pipeline the film is built with, <strong>taught step by step at the Vini Cavalcanti School</strong>: sculpting, retopology, character design and a one-on-one mentorship.',
      t1text: 'Your first steps in ZBrush. Finish your first complete character: sculpted, painted and rendered.',
      t2text: 'From concept to finished sculpt: the complete process for designing and sculpting original stylized characters.',
      t3text: 'Clean, animation-ready topology without the pain. The retopology stage explained from start to finish.',
      t4text: 'Design and sculpt an appealing creature from scratch, balancing anatomy, charm and strong shape language.',
      mTitle: 'One-on-One Mentorship', mText: 'One complete character, from blockout to portfolio-ready render, with a Senior Character Artist reviewing every step.',
      course: 'Course', mentorship: 'Mentorship', lvBeginner: 'Beginner', lvInter: 'Intermediate', lvOne: 'One-on-one',
      allTitle: 'All courses', allText: 'Every course of the school, with lifetime access.',
      wkT1: 'Selected', wkT2: 'work.',
      wkText: 'Characters by Vini Cavalcanti, from <strong>shipped games and studio productions</strong> to personal pieces. The same hands, and the same standard, behind the first film.',
      w1title: 'The Adventure Maker', w1text: 'Character art for a shipped game.', w2title: 'Slide Stars creatures', w2text: 'Creature design and sculpt for a shipped game.',
      w3title: 'The Alchemist', w3text: 'Stylized character, from concept to final render.', w4title: 'The Fox', w4text: 'Grooming and lookdev study.',
      released: 'Released', portfolio: 'Portfolio', personal: 'Personal work', wkMore: 'More on',
      ppT1: 'It&rsquo;s all about', ppT2: 'people.',
      ppText: 'Vini Cavalcanti Studios is a separate project from the school. <strong>It starts with one artist, one film and one rule:</strong> the whole process is shown, stage by stage, as it happens.',
      ppRole: 'Founder &middot; Senior 3D Character Artist',
      ppBio: '10+ years in games and animation, with credits on The Wingfeather Saga (Angel Studios), Endstar (E-Line Media) and games at PUGA Studios. Also the teacher behind the Vini Cavalcanti School.',
      jnT1: 'Join the', jnT2: 'waitlist.', jnText: '<strong>One email when the production log opens.</strong> No spam, and your address is never shared.',
      glassTitle: 'Be the first to see the film take shape.',
      g1: '<strong>Production log</strong> entries, the moment they unlock', g2: 'From the <strong>first sketch to the final render</strong>', g3: 'One email. <strong>No spam</strong>, no sharing your address',
      emailLabel: 'Your email', emailPh: 'you@email.com', sending: 'Sending&hellip;',
      doneTitle: 'You are on the list.', doneText: 'We will write once, when the first entry goes live.',
      error: 'Something went wrong. Please try again, or write to contact@vinicavalcanti.art.',
      fqT1: 'Frequently', fqT2: 'asked', fqT3: 'questions.', fqG1: 'The studio', fqG2: 'The film',
      q1: 'What is Vini Cavalcanti Studios?', a1: 'The independent animation studio of Vini Cavalcanti, Senior 3D Character Artist. It is a separate project from the school, built from scratch and made in the open.',
      q2: 'Who is behind it?', a2: 'Vini Cavalcanti, with 10+ years in games and animation and credits on The Wingfeather Saga, Endstar and games at PUGA Studios. The studio starts with one artist and grows with the film.',
      q3: 'Is this part of the school?', a3: 'No. The school teaches the pipeline; the studio uses it to make films. They share the same artist and the same standard.',
      q4: 'What is the first project?', a4: 'A 3D short film, already in production. Title, story and characters stay under wraps until the right moment.',
      q5: 'Can I follow the production?', a5: 'Yes. Every stage, from the first sketch to the final render, is shared in the production log. Each entry unlocks when that part of the film is ready to be shown.',
      q6: 'When does it open?', a6: 'Soon. The waitlist hears first, with a single email when the first entry goes live.',
      footBy: 'A studio by Vini Cavalcanti.', footSchool: 'Vini Cavalcanti School', footCourses: 'Courses', footMentorship: 'Mentorship', footContact: 'Contact'
    },
    pt: {
      htmlLang: 'pt-BR', langLabel: 'Mudar idioma para inglês', langBtn: 'EN | <strong>PT</strong>', menuOpen: 'Abrir menu', menuClose: 'Fechar menu',
      navFilm: 'Filme', navLog: 'Diário de Produção', navTraining: 'Cursos', navWork: 'Trabalhos', navAbout: 'Sobre', navFaq: 'FAQ', navSchool: 'School &nearr;',
      ctaJoin: 'Entrar na lista de espera',
      heroLabel: 'Projeto 01 &middot; Em produção',
      heroTitle: 'Um estúdio de animação independente, de Vini Cavalcanti.',
      heroSub: 'Nosso primeiro curta em 3D está em produção. Acompanhe cada etapa.',
      heroNote: 'Seja o primeiro a ver o diário de produção.', heroSoon: 'Em breve.',
      logT1: 'Últimas', logT2: 'novidades.',
      logText: 'O anúncio do estúdio e o <strong>diário de produção do primeiro filme</strong>: cada entrada abre quando aquela parte da produção estiver pronta para ser mostrada. A lista de espera vê primeiro.',
      c0kicker: 'Estúdio', c0title: 'Nasce o Vini Cavalcanti Studios', c0text: 'Um estúdio de animação independente, construído do zero por Vini Cavalcanti. Um filme para começar, e o processo inteiro compartilhado às claras.', c0date: '29 de nov de 2026', c0pill: 'Anúncio',
      cLogKicker: 'Curta #1', c1title: 'Diário de produção #1', c1text: 'A primeira entrada do diário de produção. Abre quando a primeira etapa do filme estiver pronta para ser mostrada.',
      c2title: 'Diário de produção #2', c2text: 'A segunda entrada. Mesma regra: abre conforme a produção avança, nunca antes.',
      c3title: 'Diário de produção #3', c3text: 'A terceira entrada. Entre na lista de espera e você saberá no momento em que for ao ar.',
      locked: 'Bloqueado', soon: 'Em breve', logMore: 'Quer ver primeiro?', logMoreLink: 'Entre na lista de espera.',
      trT1: 'Aprenda enquanto', trT2: 'a gente faz.',
      trText: 'O mesmo pipeline com que o filme é feito, <strong>ensinado passo a passo na Vini Cavalcanti School</strong>: escultura, retopologia, design de personagem e uma mentoria individual.',
      t1text: 'Seus primeiros passos no ZBrush. Termine seu primeiro personagem completo: esculpido, pintado e renderizado.',
      t2text: 'Do conceito à escultura final: o processo completo para desenhar e esculpir personagens estilizados originais.',
      t3text: 'Topologia limpa e pronta para animação, sem sofrimento. A etapa de retopologia explicada do início ao fim.',
      t4text: 'Desenhe e esculpa uma criatura cativante do zero, equilibrando anatomia, charme e uma linguagem de formas forte.',
      mTitle: 'Mentoria Individual', mText: 'Um personagem completo, do blockout ao render de portfólio, com um Senior Character Artist revisando cada etapa.',
      course: 'Curso', mentorship: 'Mentoria', lvBeginner: 'Iniciante', lvInter: 'Intermediário', lvOne: 'Individual',
      allTitle: 'Todos os cursos', allText: 'Todos os cursos da escola, com acesso vitalício.',
      wkT1: 'Trabalhos', wkT2: 'selecionados.',
      wkText: 'Personagens de Vini Cavalcanti, de <strong>games lançados e produções de estúdio</strong> a peças pessoais. As mesmas mãos, e o mesmo padrão, por trás do primeiro filme.',
      w1title: 'The Adventure Maker', w1text: 'Arte de personagem para um game lançado.', w2title: 'Criaturas de Slide Stars', w2text: 'Design e escultura de criatura para um game lançado.',
      w3title: 'A Alquimista', w3text: 'Personagem estilizada, do conceito ao render final.', w4title: 'A Raposa', w4text: 'Estudo de grooming e lookdev.',
      released: 'Lançado', portfolio: 'Portfólio', personal: 'Trabalho pessoal', wkMore: 'Mais no',
      ppT1: 'Tudo gira em torno de', ppT2: 'pessoas.',
      ppText: 'O Vini Cavalcanti Studios é um projeto separado da escola. <strong>Começa com um artista, um filme e uma regra:</strong> o processo inteiro é mostrado, etapa por etapa, enquanto acontece.',
      ppRole: 'Fundador &middot; Senior 3D Character Artist',
      ppBio: 'Mais de 10 anos em games e animação, com créditos em The Wingfeather Saga (Angel Studios), Endstar (E-Line Media) e games na PUGA Studios. Também o professor por trás da Vini Cavalcanti School.',
      jnT1: 'Entre na', jnT2: 'lista de espera.', jnText: '<strong>Um e-mail quando o diário de produção abrir.</strong> Sem spam, e seu endereço nunca é repassado.',
      glassTitle: 'Veja o filme tomar forma antes de todo mundo.',
      g1: 'Entradas do <strong>diário de produção</strong>, no momento em que abrirem', g2: 'Do <strong>primeiro esboço ao render final</strong>', g3: 'Um e-mail. <strong>Sem spam</strong>, sem repassar seu endereço',
      emailLabel: 'Seu e-mail', emailPh: 'voce@email.com', sending: 'Enviando&hellip;',
      doneTitle: 'Você está na lista.', doneText: 'Vamos escrever uma vez, quando a primeira entrada for ao ar.',
      error: 'Algo deu errado. Tente de novo ou escreva para contact@vinicavalcanti.art.',
      fqT1: 'Perguntas', fqT2: 'frequentes', fqT3: '.', fqG1: 'O estúdio', fqG2: 'O filme',
      q1: 'O que é o Vini Cavalcanti Studios?', a1: 'O estúdio de animação independente de Vini Cavalcanti, Senior 3D Character Artist. É um projeto separado da escola, construído do zero e feito às claras.',
      q2: 'Quem está por trás?', a2: 'Vini Cavalcanti, com mais de 10 anos em games e animação e créditos em The Wingfeather Saga, Endstar e games na PUGA Studios. O estúdio começa com um artista e cresce com o filme.',
      q3: 'Faz parte da escola?', a3: 'Não. A escola ensina o pipeline; o estúdio usa o pipeline para fazer filmes. Os dois têm o mesmo artista e o mesmo padrão.',
      q4: 'Qual é o primeiro projeto?', a4: 'Um curta em 3D, já em produção. Título, história e personagens ficam guardados até a hora certa.',
      q5: 'Posso acompanhar a produção?', a5: 'Sim. Cada etapa, do primeiro esboço ao render final, é compartilhada no diário de produção. Cada entrada abre quando aquela parte do filme estiver pronta para ser mostrada.',
      q6: 'Quando abre?', a6: 'Em breve. A lista de espera fica sabendo primeiro, com um único e-mail quando a primeira entrada for ao ar.',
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
