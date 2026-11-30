/* Raposa que conversa (30/11/2026): um chat rudimentar, sem IA de verdade, dentro do balão da raposinha.
   Entende por palavras-chave e responde só com o que já está nas páginas (FAQ da página + intenções
   fixas abaixo + base de conhecimento das perguntas reais de alunos, 30/11/2026). Responde no idioma em que a pessoa escreve. Nunca inventa: o que não sabe vai para o "Talk to Vini", que fica sempre visível.
   Usado pelo Studios (studios/js/main.js), pela home (js/main.js) e pelas LPs (js/fox-bot.js):
     FoxChat.mount(container, { site: 'school'|'studios', lang: fn -> 'en'|'pt', faq: fn -> [{q, a}],
                                onTalk: fn, links: {courses, mentorship, discord, waitlist} })
   Roda inteiro no navegador. Pode ser trocado por um modelo de IA depois sem mudar a interface. */
(function () {
  'use strict';

  /* Duas raposas, duas personalidades (30/11/2026, pedido do Vini: "mais simpática, com emoji, easter eggs, personalidades diferentes").
     School: MEL, esculpida de uma bola de argila digital, animada, nerd de ZBrush, obsessão por cogumelos. Studios: BLUR, a raposa
     borrada do pôster, dramática, cinéfila, guarda segredos. Os nomes ficam aqui para trocar num lugar só. */
  var NAME = { school: 'Mel', studios: 'Blur' };
  var UI = {
    school: {
      en: { hello: 'Hey! I’m ' + NAME.school + ', the school fox 🦊 Ask me anything, or pick a question below.', ph: 'Ask ' + NAME.school + '…', send: 'Send', talk: 'Talk to Vini →', unknown: 'Hmm, that one I don’t know yet 🤔 Vini does: tap the button below and he answers you by e-mail.', unknown2: 'Still out of my league, sorry 🙈 Vini reads every message, promise.', thanks: ['Anytime! Now go sculpt something 🧡', 'You’re welcome! 🦊'], greet: ['Hi hi! 👋 What do you want to know?', 'Hey! 🦊 Ask away.'], talkMsg: 'Of course! 💌 Use the button below and Vini gets back to you by e-mail.', typing: 'typing' },
      pt: { hello: 'Oi! Eu sou a ' + NAME.school + ', a raposa da escola 🦊 Pergunta o que quiser, ou escolhe uma pergunta aqui embaixo.', ph: 'Pergunta pra ' + NAME.school + '…', send: 'Enviar', talk: 'Falar com o Vini →', unknown: 'Hmm, essa eu ainda não sei 🤔 O Vini sabe: toca no botão aqui embaixo que ele te responde por e-mail.', unknown2: 'Essa também passou da minha conta 🙈 O Vini lê todas as mensagens, prometo.', thanks: ['Por nada! Agora vai esculpir alguma coisa 🧡', 'De nada! 🦊'], greet: ['Oi oi! 👋 O que você quer saber?', 'Oi! 🦊 Manda a pergunta.'], talkMsg: 'Claro! 💌 Usa o botão aqui embaixo que o Vini te responde por e-mail.', typing: 'digitando' }
    },
    studios: {
      en: { hello: 'Psst. I’m ' + NAME.studios + ', the studio fox 🎬 Ask me about the studio, or pick a question below. No spoilers, though.', ph: 'Ask ' + NAME.studios + '…', send: 'Send', talk: 'Talk to Vini →', unknown: 'That’s above my pay grade 🎥 Vini knows: use the button below and he writes you back.', unknown2: 'Still classified, or still unknown to me. Either way, Vini is the one to ask 🔦', thanks: ['Anytime. Now back to the shadows 🌙', 'Sure. Quiet on set 🎬'], greet: ['Hey. 🎬 Keep your voice down, we’re in production. What do you want to know?', 'Psst. 🔦 Over here. What is it?'], talkMsg: 'Sure. 💌 Button below, Vini writes back.', typing: 'typing' },
      pt: { hello: 'Psiu. Eu sou a ' + NAME.studios + ', a raposa do estúdio 🎬 Pergunta sobre o estúdio, ou escolhe uma pergunta aqui embaixo. Sem spoilers, claro.', ph: 'Pergunta pra ' + NAME.studios + '…', send: 'Enviar', talk: 'Falar com o Vini →', unknown: 'Isso está acima do meu cargo 🎥 O Vini sabe: usa o botão aqui embaixo que ele te escreve.', unknown2: 'Ainda confidencial, ou eu que não sei. De todo jeito, é com o Vini 🔦', thanks: ['De nada. Agora de volta para as sombras 🌙', 'Claro. Silêncio no set 🎬'], greet: ['Oi. 🎬 Fala baixo, estamos em produção. O que você quer saber?', 'Psiu. 🔦 Aqui. O que foi?'], talkMsg: 'Claro. 💌 Botão aqui embaixo, o Vini te escreve.', typing: 'digitando' }
    }
  };

  /* fixed intents: keywords are stems, matched by prefix on normalized words; answers only repeat what the pages already say */
  function INTENTS(site, L) {
    var U = UI[site === 'studios' ? 'studios' : 'school'];
    var common = [
      { id: 'greet', k: ['hi', 'hello', 'hey', 'yo', 'oi', 'ola', 'eai', 'eae', 'bom dia', 'boa tarde', 'boa noite', 'good morning', 'tudo bem', 'how are you'], en: U.en.greet, pt: U.pt.greet },
      { id: 'thanks', k: ['thank', 'thx', 'obrigad', 'valeu', 'brigad'], en: U.en.thanks, pt: U.pt.thanks },
      { id: 'talk', s: ['talk to', 'speak to', 'speak with', 'falar com', 'quero falar', 'contact', 'contato', 'write to', 'escrever para', 'human', 'humano', 'real person', 'pessoa de verdade', 'send a message', 'mandar mensagem', 'mandar uma mensagem'], k: ['talk', 'person', 'email', 'mail', 'message', 'falar', 'pessoa', 'mensagem', 'escrever', 'write', 'vini'], en: U.en.talkMsg, pt: U.pt.talkMsg, talk: true },
      { id: 'discord', k: ['discord', 'community', 'comunidade', 'server', 'servidor', 'chat', 'grupo', 'group'], en: 'The Discord is free for everyone: <a href="' + L.discord + '" target="_blank" rel="noopener noreferrer">join the Discord</a>.', pt: 'O Discord é gratuito para todos: <a href="' + L.discord + '" target="_blank" rel="noopener noreferrer">entrar no Discord</a>.' },
      { id: 'vini', k: ['vini', 'vinicius', 'founder', 'fundador', 'who', 'quem', 'artist', 'artista', 'who is vini', 'quem e o vini', 'quem e vini'], en: 'Vini Cavalcanti is a Senior 3D Character Artist with 10+ years in games and animation, focused on stylized characters. He teaches at the Vini Cavalcanti School and founded the Vini Cavalcanti Studios.', pt: 'Vini Cavalcanti é Senior 3D Character Artist, com mais de 10 anos em games e animação, focado em personagens estilizados. Ele ensina na Vini Cavalcanti School e fundou o Vini Cavalcanti Studios.' }
    ];
    var school = [
      { id: 'courses', k: ['course', 'curso', 'zbrush', 'retopo', 'topogun', 'mushroom', 'cogumelo', 'allosaur', 'dinossaur', 'dinosaur', 'stylized', 'estilizad', 'class', 'aula', 'learn', 'aprender', 'sculpt', 'escultur', 'modelag', 'blender', 'substance', 'houdini', 'marmoset'], en: 'The school has courses on ZBrush sculpting, stylized characters, retopology in TopoGun 3 and character design. Each one is a real stage of production, with lifetime access: <a href="' + L.courses + '">see the courses</a>.', pt: 'A escola tem cursos de escultura no ZBrush, personagens estilizados, retopologia no TopoGun 3 e design de personagem. Cada um é uma etapa real de produção, com acesso vitalício: <a href="' + L.courses + '">ver os cursos</a>.' },
      { id: 'mentorship', k: ['mentor', 'mentoria', 'one-on-one', '1:1', 'feedback', 'review', 'portfolio', 'portfolio-ready', 'season', 'temporada'], en: 'The one-on-one mentorship is one complete character, from blockout to portfolio-ready render, with Vini reviewing every step. Details, price and spots: <a href="' + L.mentorship + '">the mentorship page</a>.', pt: 'A mentoria individual é um personagem completo, do blockout ao render de portfólio, com o Vini revisando cada etapa. Detalhes, preço e vagas: <a href="' + L.mentorship + '">página da mentoria</a>.' },
      { id: 'refund', k: ['refund', 'reembolso', 'guarantee', 'garantia', 'money back', 'devolu', 'cancel', 'estorno', 'satisf'], en: 'Every course comes with a 15-day money-back guarantee and lifetime access. The details are on each course page: <a href="' + L.courses + '">see the courses</a>.', pt: 'Todo curso tem garantia de reembolso de 15 dias e acesso vital\u00edcio. Os detalhes est\u00e3o na p\u00e1gina de cada curso: <a href="' + L.courses + '">ver os cursos</a>.' },
      { id: 'studios', k: ['studio', 'estudio', 'film', 'filme', 'curta', 'short', 'animation studio'], en: 'Vini Cavalcanti Studios is Vini’s independent animation studio, separate from the school. The first project is a 3D short film, in production and made in the open: <a href="' + L.studios + '">visit the Studios</a>.', pt: 'O Vini Cavalcanti Studios é o estúdio de animação independente do Vini, separado da escola. O primeiro projeto é um curta em 3D, em produção e feito às claras: <a href="' + L.studios + '">conhecer o Studios</a>.' }
    ];

    /* School knowledge base (30/11/2026): perguntas reais de alunos (formulário, e-mail e Discord, set–nov/2026) com as
       respostas aprovadas pelo Vini, cruzadas com o copy publicado. Fatos fixos: mentoria $600 em 1x ou 3x, cupom
       MENTORSHIP20, sessões ilimitadas até duas por semana, sem prazo, acesso vitalício. Nenhum outro desconto. */
    var mail = 'contact@vinicavalcanti.art';
    var A = function (href, txt) { return '<a href="' + href + '">' + txt + '</a>'; };
    var kbSchool = [
      { id: 'm_what', s: ['what is the mentorship', 'o que e a mentoria', 'how does the mentorship', 'como funciona a mentoria', 'mentorship work', 'cohort', 'turma'], k: ['mentorship', 'mentoria', 'program', 'programa', 'live', 'ao vivo', 'recorded', 'gravad', 'group', 'grupo', 'format', 'formato'],
        en: 'The mentorship is live and one-on-one with Vini: you build one complete stylized character, from blockout to final render, with him reviewing every step. It is not a recorded course and not a group cohort. Sessions run on Google Meet, booked in your time zone, with a private Discord channel between them and structured lessons on the platform. ' + A(L.mentorship, 'Mentorship page') + '.',
        pt: 'A mentoria é ao vivo e individual com o Vini: você constrói um personagem estilizado completo, do blockout ao render final, com ele revisando cada etapa. Não é curso gravado nem turma. As sessões são no Google Meet, marcadas no seu fuso horário, com um canal privado no Discord entre elas e aulas estruturadas na plataforma. ' + A(L.mentorship, 'Página da mentoria') + '.' },
      { id: 'm_sessions', s: ['how many sessions', 'quantas sessoes', 'quantas sess', 'session cap', 'unlimited', 'ilimitad', 'per week', 'por semana'], k: ['sessions', 'sessoes', 'sessao', 'session', 'how many', 'quantas', 'quantos', 'limit', 'limite', 'meet'],
        en: 'Unlimited one-on-one sessions, up to two per week, until your character is finished. There is no session cap.',
        pt: 'Sessões individuais ilimitadas, até duas por semana, até o personagem ficar pronto. Não tem limite de sessões.' },
      { id: 'm_deadline', s: ['deadline', 'prazo', 'how long', 'quanto tempo', 'duration', 'duracao', 'how many weeks', 'how many months', 'quantos meses', 'quantas semanas'], k: ['long', 'time', 'tempo', 'weeks', 'semanas', 'months', 'meses', 'pace', 'ritmo', 'hours', 'horas', 'finish', 'termin'],
        en: 'There is no deadline on anything. Course lessons are yours for life, and mentorship sessions continue until your project is done, at your pace. Most students put in a few hours per week.',
        pt: 'Não tem prazo para nada. As aulas dos cursos são suas para sempre, e as sessões da mentoria continuam até o projeto terminar, no seu ritmo. A maioria dedica algumas horas por semana.' },
      { id: 'm_access', s: ['lifetime', 'vitalic', 'keep access', 'manter acesso', 'continuo com acesso', 'after i finish', 'depois de terminar', 'expire', 'expira', 'for life', 'para sempre', 'lose access', 'perco o acesso'], k: ['access', 'acesso', 'platform', 'plataforma', 'lessons', 'aulas', 'forever'],
        en: 'Yes. Access to the lessons on the platform is lifetime, for the courses and for the mentorship.',
        pt: 'Sim. O acesso às aulas na plataforma é vitalício, nos cursos e na mentoria.' },
      { id: 'm_pause', s: ['pause', 'pausar', 'pausa', 'take a break', 'travel', 'viagem', 'viajar', 'health', 'saude', 'sick', 'doente', 'outage', 'sem internet', 'stop for', 'parar por', 'come back', 'voltar depois'], k: ['break', 'stop', 'parar', 'weeks', 'months', 'meses', 'continue', 'continuar'],
        en: 'Nothing expires. If you need to stop for a week or for months, your mentorship is exactly where you left it when you come back, and Vini stays with you until the project is finished.',
        pt: 'Nada expira. Se precisar parar por uma semana ou por meses, a mentoria fica exatamente onde você deixou quando voltar, e o Vini segue com você até o projeto terminar.' },
      { id: 'm_first', s: ['first week', 'primeira semana', 'first session', 'primeira sessao', 'first lesson', 'primeira aula', 'first one-on-one', 'how do we start', 'como comeca'], k: ['first', 'primeir', 'concept', 'conceito', 'reference', 'referencia', 'storytelling', 'plan', 'planej', 'start', 'comec'],
        en: 'Before touching any 3D, the first lesson and the first one-on-one are about references, storytelling and concept. Vini goes through your concept with you and plans the whole character before you start sculpting.',
        pt: 'Antes de qualquer 3D, a primeira aula e a primeira sessão são sobre referências, narrativa e conceito. O Vini passa pelo seu conceito com você e planeja o personagem inteiro antes de começar a esculpir.' },
      { id: 'm_character', s: ['choose the character', 'pick the character', 'which character', 'escolho o personagem', 'escolher o personagem', 'qual personagem', 'my own character', 'meu proprio personagem', 'own concept', 'meu conceito', 'difficulty', 'dificuldade', 'too hard', 'muito dificil', 'requirement', 'requisito', 'realistic', 'realista', 'creature', 'criatura', 'fan art', 'fanart'], k: ['character', 'personagem', 'concept', 'conceito', 'choose', 'escolh', 'project', 'projeto', 'idea', 'ideia', 'scope', 'escopo', 'level', 'nivel'],
        en: 'Yes, you pick the character. It is your project, not a class exercise. There is no fixed difficulty requirement: in the first session Vini looks at your concept and your current level and adjusts the scope with you, so it is a real challenge but still gets finished. Stylized characters are the focus. If you already have a concept, send it and Vini will tell you how it fits.',
        pt: 'Sim, você escolhe o personagem. É o seu projeto, não um exercício de turma. Não há requisito fixo de dificuldade: na primeira sessão o Vini olha seu conceito e seu nível atual e ajusta o escopo com você, para ser um desafio real que ainda assim termina. O foco são personagens estilizados. Se já tem um conceito, manda, e o Vini diz como ele se encaixa.' },
      { id: 'm_pipeline', s: ['pipeline', 'stages', 'etapas', 'steps', 'passos', 'what do i learn', 'what will i learn', 'o que vou aprender', 'o que aprendo', 'what is covered', 'conteudo', 'curriculum', 'syllabus', 'ementa'], k: ['forms', 'formas', 'hands', 'maos', 'hair', 'cabelo', 'clothing', 'roupa', 'posing', 'pose', 'texturing', 'textur', 'grooming', 'render', 'face', 'rosto'],
        en: 'The pipeline: primary forms, facial features, hands, hair, clothing, posing, texturing, grooming and final rendering. The last stage is a portfolio-focused review.',
        pt: 'O pipeline: formas primárias, rosto, mãos, cabelo, roupa, pose, texturização, grooming e render final. A última etapa é uma revisão focada em portfólio.' },
      { id: 'software', s: ['software', 'softwares', 'programas', 'which tools', 'ferramentas', 'what do i need', 'o que preciso', 'need zbrush', 'need blender', 'preciso de zbrush', 'preciso do blender', 'substance', 'houdini', 'painter', 'license', 'licenca'], k: ['zbrush', 'blender', 'required', 'obrigatorio', 'optional', 'opcional', 'computer', 'computador', 'pc', 'hardware', 'tablet', 'mesa digitalizadora', 'tools'],
        en: 'For the mentorship, ZBrush and Blender are required, Substance Painter for texturing, and Houdini for grooming and render is optional. Each course page lists the software that course uses. ' + A(L.courses, 'See the courses') + '.',
        pt: 'Na mentoria, ZBrush e Blender são obrigatórios, Substance Painter para texturização, e Houdini para grooming e render é opcional. A página de cada curso lista o software que ele usa. ' + A(L.courses, 'Ver os cursos') + '.' },
      { id: 'experience', s: ['experience', 'experiencia', 'beginner', 'iniciante', 'prior', 'never used', 'nunca usei', 'newbie', 'novato', 'from zero', 'do zero', 'total beginner', 'complete beginner'], k: ['level', 'nivel', 'start', 'comec', 'basic', 'basico', 'know', 'sei', 'sabe'],
        en: 'No experience level is required. The mentorship scope adapts to where you are, and Intro to ZBrush: Mushroom is the beginner course. ' + A(L.courses, 'See the courses') + '.',
        pt: 'Não precisa de nenhum nível de experiência. O escopo da mentoria se adapta a onde você está, e o Intro to ZBrush: Mushroom é o curso para iniciantes. ' + A(L.courses, 'Ver os cursos') + '.' },
      { id: 'between', s: ['between sessions', 'entre as sessoes', 'entre sessoes', 'ask questions', 'tirar duvidas', 'duvidas', 'private channel', 'canal privado', 'support', 'suporte', 'get help', 'pedir ajuda'], k: ['questions', 'perguntas', 'channel', 'canal', 'help', 'ajuda', 'wip', 'screenshot'],
        en: 'Yes. Every mentee has a private Discord channel with Vini for questions, screenshots and WIPs between sessions, plus the mentees’ group. For the courses, ask on the free Discord or reply to the e-mail Vini sends after your purchase.',
        pt: 'Sim. Todo mentorado tem um canal privado no Discord com o Vini para dúvidas, screenshots e WIPs entre as sessões, além do grupo dos mentorados. Nos cursos, pergunta no Discord gratuito ou responde o e-mail que o Vini manda depois da compra.' },
      { id: 'm_continue', s: ['after my character', 'depois do personagem', 'second character', 'segundo personagem', 'new project', 'novo projeto', 'another project', 'outro projeto', 'another character', 'outro personagem', 'continue after', 'continuar depois', 'renew', 'renovar'], k: ['continue', 'continuar', 'next', 'proximo', 'again', 'de novo', 'more', 'mais'],
        en: 'Yes. If you want to start a new project after the first one, tell Vini and you can arrange it.',
        pt: 'Sim. Se quiser começar um novo projeto depois do primeiro, fala com o Vini e vocês combinam.' },
      { id: 'price', s: ['mentorship price', 'preco da mentoria', 'mentorship cost', 'custa a mentoria', 'installment', 'parcel', 'card', 'cartao', 'hotmart', 'checkout', 'pix', 'boleto', 'international', 'internacional', 'currency', 'moeda', 'dollar', 'dolar', 'reais', 'coupon', 'cupom', '600', 'how much', 'quanto custa', 'quanto e', 'quanto sai', 'quanto fica'], k: ['price', 'preco', 'cost', 'custa', 'pay', 'pagar', 'pagamento', 'payment', 'valor', 'quanto', 'discount', 'desconto', 'buy', 'comprar'],
        en: 'The mentorship is $600, one payment or 3 installments, through secure Hotmart checkout with international cards accepted. The coupon MENTORSHIP20 gives 20% off for a limited time. Course prices, and a coupon when there is one, are on each course page. ' + A(L.mentorship, 'The mentorship') + ' · ' + A(L.courses, 'the courses') + '.',
        pt: 'A mentoria custa $600, em pagamento único ou 3x, pelo checkout seguro da Hotmart, com cartões internacionais aceitos. O cupom MENTORSHIP20 dá 20% de desconto por tempo limitado. Os preços dos cursos, e cupom quando houver, estão na página de cada curso. ' + A(L.mentorship, 'A mentoria') + ' · ' + A(L.courses, 'os cursos') + '.' },
      { id: 'scholarship', talk: true, s: ['scholarship', 'bolsa', 'financial', 'financeir', 'cheaper', 'mais barato', 'afford', 'nao tenho dinheiro', 'sem dinheiro', 'cant pay', 'nao consigo pagar', 'payment plan', 'negotiate', 'negociar', 'student discount', 'desconto de estudante', 'more discount', 'mais desconto', 'another coupon', 'outro cupom', 'bigger discount', 'desconto maior'], k: ['situation', 'situacao', 'poor', 'expensive', 'caro'],
        en: 'The only public discount is the coupon MENTORSHIP20. If you need something different, write to Vini (button below, or ' + mail + ') and explain your situation. He reviews these personally.',
        pt: 'O único desconto público é o cupom MENTORSHIP20. Se precisar de algo diferente, escreve para o Vini (botão abaixo, ou ' + mail + ') e explica sua situação. Ele avalia pessoalmente.' },
      { id: 'signup', s: ['after i sign up', 'depois de me inscrever', 'after signing up', 'after purchase', 'after buying', 'depois de comprar', 'what do i get', 'o que recebo', 'o que eu ganho', 'welcome', 'boas-vindas', 'boas vindas', 'onboarding', 'i bought', 'comprei', 'just bought', 'acabei de comprar', 'what now', 'e agora', 'next step', 'proximo passo', 'how do i start', 'como comeco'], k: ['sign up', 'inscrever', 'bought', 'purchase', 'compra', 'start', 'comecar', 'email', 'e-mail'],
        en: 'Mentorship: you get a welcome e-mail with three steps: book your first one-on-one, join the Discord and send Vini your username so he can give you the Mentee role and open your private channel, and start the Intro lessons whenever you want. Courses: access comes through Hotmart, plus a thank-you e-mail from Vini with the free Discord invite. Any question about the course, reply to that e-mail or ask on Discord.',
        pt: 'Mentoria: você recebe um e-mail de boas-vindas com três passos: marcar sua primeira sessão, entrar no Discord e mandar seu usuário para o Vini te dar o cargo de Mentee e abrir seu canal privado, e começar as aulas de introdução quando quiser. Cursos: o acesso vem pela Hotmart, mais um e-mail de agradecimento do Vini com o convite do Discord gratuito. Qualquer dúvida sobre o curso, responde esse e-mail ou pergunta no Discord.' },
      { id: 'included', s: ['mentees get', 'mentorados recebem', 'new courses', 'novos cursos', 'included', 'incluso', 'incluido', 'inclui', 'bonus', 'free for mentees', 'gratis para mentorados', 'what is included', 'o que esta incluso', 'o que vem', 'comes with', 'vem junto'], k: ['courses', 'cursos', 'mentee', 'mentorado', 'free', 'gratis', 'extra', 'cost'],
        en: 'Yes. Every new course goes straight to mentees at no extra cost. Today the mentorship includes the full Intro to ZBrush: Mushroom (13 lessons) and Character Design: Baby Allosaurus, and Intro to Blender + Grease Pencil is free for mentees too. ' + A(L.mentorship, 'Mentorship page') + '.',
        pt: 'Sim. Todo curso novo vai direto para os mentorados, sem custo extra. Hoje a mentoria inclui o Intro to ZBrush: Mushroom completo (13 aulas) e o Character Design: Baby Allosaurus, e o Intro to Blender + Grease Pencil também é gratuito para mentorados. ' + A(L.mentorship, 'Página da mentoria') + '.' },
      { id: 'booking', s: ['book', 'booking', 'agendar', 'marcar', 'reschedule', 'remarcar', 'reagendar', 'schedule', 'horario', 'horarios', 'calendar', 'agenda', 'slot', 'time zone', 'timezone', 'fuso', 'what time', 'que horas', 'europe', 'europa', 'north america', 'eua', 'usa', 'brt', 'utc'], k: ['session', 'sessao', 'time', 'hora', 'when', 'quando', 'change', 'mudar', 'move', 'cancel', 'cancelar'],
        en: 'Sessions are live on Google Meet, up to two a week, booked in your own time zone through the scheduling link mentees receive. To change a session, pick another slot on the same link. Vini is in Brazil (UTC-3); mentees in Europe and North America are fully supported, and he notifies you by e-mail and calendar if he ever needs to move one.',
        pt: 'As sessões são ao vivo no Google Meet, até duas por semana, marcadas no seu próprio fuso horário pelo link de agendamento que os mentorados recebem. Para mudar uma sessão, é só escolher outro horário no mesmo link. O Vini está no Brasil (UTC-3); mentorados na Europa e na América do Norte são totalmente atendidos, e ele avisa por e-mail e calendário se precisar mover alguma.' },
      { id: 'recorded', s: ['recorded', 'gravad', 'recording', 'gravacao', 'gravacoes', 'rewatch', 'rever', 'notes', 'anotacoes', 'drive', 'files', 'arquivos', 'miss a session', 'perder uma sessao', 'perdi a sessao'], k: ['session', 'sessao', 'video', 'later', 'depois'],
        en: 'Courses are recorded lessons on the platform, yours for life. Mentorship sessions are recorded too: recordings, files and Vini’s notes go to your personal Drive folder after each session.',
        pt: 'Os cursos são aulas gravadas na plataforma, suas para sempre. As sessões da mentoria também são gravadas: gravações, arquivos e as anotações do Vini vão para a sua pasta pessoal no Drive depois de cada sessão.' },
      { id: 'course_list', s: ['which courses', 'what courses', 'quais cursos', 'que cursos', 'available', 'disponiv', 'catalog', 'catalogo', 'list of courses', 'lista de cursos', 'all courses', 'todos os cursos', 'courses do you have', 'cursos voce tem', 'cursos tem'], k: ['courses', 'cursos', 'offer', 'oferece'],
        en: 'The courses: Intro to ZBrush: Mushroom (13 lessons, beginner, non-humanoid), ZBrush for Stylized Characters (full character pipeline), Character Design: Baby Allosaurus (creature), Retopology in TopoGun 3, and the new Intro to Blender + Grease Pencil (free for mentees, more lessons being added). ' + A(L.courses, 'See the courses') + '.',
        pt: 'Os cursos: Intro to ZBrush: Mushroom (13 aulas, iniciante, não humanoide), ZBrush for Stylized Characters (pipeline completo de personagem), Character Design: Baby Allosaurus (criatura), Retopology in TopoGun 3, e o novo Intro to Blender + Grease Pencil (gratuito para mentorados, com mais aulas sendo adicionadas). ' + A(L.courses, 'Ver os cursos') + '.' },
      { id: 'order', s: ['what order', 'which order', 'qual ordem', 'em que ordem', 'order should', 'start with', 'comecar por', 'comeco por', 'where do i begin', 'where to start', 'where should i start', 'por onde comeco', 'por onde comecar', 'first course', 'primeiro curso', 'several courses', 'varios cursos', 'start slow', 'start simple', 'simple', 'simples', 'easiest', 'mais facil'], k: ['order', 'ordem', 'begin', 'start', 'comecar', 'first', 'primeiro', 'sequence', 'sequencia', 'path', 'caminho'],
        en: 'Start with Intro to ZBrush: Mushroom to get comfortable with the tools (non-humanoid, so no anatomy pressure), then ZBrush for Stylized Characters for the full character pipeline, and finish with Character Design: Baby Allosaurus to put it all together on a creature. Retopology in TopoGun 3 covers the retopology stage. ' + A(L.courses, 'See the courses') + '.',
        pt: 'Começa pelo Intro to ZBrush: Mushroom para se acostumar com as ferramentas (não humanoide, sem a pressão da anatomia), depois o ZBrush for Stylized Characters para o pipeline completo de personagem, e termina com o Character Design: Baby Allosaurus para juntar tudo numa criatura. O Retopology in TopoGun 3 cobre a etapa de retopologia. ' + A(L.courses, 'Ver os cursos') + '.' },
      { id: 'blender', talk: true, s: ['blender course', 'curso de blender', 'intro to blender', 'grease', 'grease pencil', 'cloth', 'props', 'rock exercise', 'dyntopo', 'remesh', 'modifiers', 'modificadores'], k: ['blender', 'course', 'curso', 'exercise', 'exercicio', 'setup', 'navigation', 'navegacao', 'shortcuts', 'atalhos'],
        en: 'Yes: Intro to Blender + Grease Pencil. The first lessons cover setup (emulate 3 button mouse, pie menu addon), navigation, main modifiers, sculpting brushes, Dyntopo vs Remesh, and a complete Rock Exercise (blockout, sculpting, vertex painting, Grease Pencil, shading and render), with every shortcut shown on screen. Cloth and Props modeling lessons were added in November, and more are coming. It is free for mentees and sold separately; it is not on the site yet, so use the button below to ask Vini for access.',
        pt: 'Sim: Intro to Blender + Grease Pencil. As primeiras aulas cobrem configuração (emulate 3 button mouse, addon de pie menu), navegação, modificadores principais, pincéis de escultura, Dyntopo vs Remesh, e um Rock Exercise completo (blockout, escultura, vertex painting, Grease Pencil, shading e render), com todo atalho mostrado na tela. Aulas de modelagem de roupa e props entraram em novembro, e vem mais. É gratuito para mentorados e vendido separadamente; ainda não está no site, então usa o botão abaixo para pedir o acesso ao Vini.' },
      { id: 'maya', s: ['maya', '3ds max', 'cinema 4d', 'c4d', 'switch to blender', 'migrar para o blender', 'transition', 'transicao', 'coming from', 'venho do', 'vindo do', 'hard to switch', 'dificil mudar'], k: ['hard', 'dificil', 'different', 'diferente', 'learn blender', 'aprender blender'],
        en: 'Most Maya knowledge transfers directly. The interface and shortcuts are different, but the concepts are the same, and the Intro to Blender lessons are built for that transition. Intro to ZBrush: Mushroom is also a good first bridge from Maya into Blender or ZBrush.',
        pt: 'A maior parte do que você sabe de Maya transfere direto. Interface e atalhos mudam, mas os conceitos são os mesmos, e as aulas do Intro to Blender foram feitas para essa transição. O Intro to ZBrush: Mushroom também é uma boa primeira ponte do Maya para o Blender ou o ZBrush.' },
      { id: 'live', s: ['live sessions', 'sessoes ao vivo', 'courses live', 'cursos ao vivo', 'group live', 'live modeling', 'live class', 'aula ao vivo', 'aulas ao vivo', 'webinar', 'workshop', 'livestream', 'stream'], k: ['live', 'ao vivo', 'group', 'grupo', 'courses', 'cursos'],
        en: 'The courses are recorded lessons, with no live sessions. Live one-on-one sessions are part of the mentorship. Free group live modeling sessions, open to everyone on the Discord, are planned and will be announced in the server. ' + A(L.discord, 'Join the Discord') + '.',
        pt: 'Os cursos são aulas gravadas, sem sessões ao vivo. Sessões individuais ao vivo fazem parte da mentoria. Sessões gratuitas de modelagem ao vivo em grupo, abertas a todo mundo do Discord, estão planejadas e serão anunciadas no servidor. ' + A(L.discord, 'Entrar no Discord') + '.' },
      { id: 'discord_role', s: ['mentee role', 'cargo', 'role', 'private channel', 'canal privado', 'username', 'usuario', 'join the discord', 'entrar no discord', 'discord free', 'discord e gratis', 'discord gratuito', 'discord link', 'link do discord', 'invite', 'convite'], k: ['discord', 'mentee', 'mentorado', 'free', 'gratis'],
        en: 'The Discord is free and open to everyone, mentee or not: ' + A(L.discord, 'join the Discord') + '. It is where students share work and get feedback. Mentees also get the Mentee role, a private channel with Vini and the mentees’ group: after joining, send Vini your Discord username and he assigns the role.',
        pt: 'O Discord é gratuito e aberto a todo mundo, mentorado ou não: ' + A(L.discord, 'entrar no Discord') + '. É onde os alunos mostram trabalho e recebem feedback. Mentorados também ganham o cargo de Mentee, um canal privado com o Vini e o grupo dos mentorados: depois de entrar, manda seu usuário do Discord para o Vini e ele dá o cargo.' },
      { id: 'language', s: ['portuguese', 'portugues', 'english', 'ingles', 'language', 'idioma', 'lingua', 'subtitle', 'legenda', 'legendado', 'em portugues', 'in portuguese', 'spanish', 'espanhol'], k: ['speak', 'brazilian', 'brasileiro', 'understand', 'entender', 'legendas'],
        en: 'Each course card shows its language; the ZBrush courses, for example, are in English with Portuguese subtitles. Mentorship sessions are in English and PT-BR friendly. Vini is Brazilian and answers in Portuguese or English on Discord and by e-mail.',
        pt: 'Cada card de curso mostra o idioma; os cursos de ZBrush, por exemplo, são em inglês com legendas em português. As sessões da mentoria são em inglês e PT-BR friendly. O Vini é brasileiro e responde em português ou inglês no Discord e por e-mail.' },
      { id: 'job', s: ['job', 'emprego', 'trabalho', 'industry', 'industria', 'hired', 'contratad', 'career', 'carreira', 'get work', 'arrumar trabalho', 'freelance', 'studio job', 'guarantee a job', 'garante emprego', 'garantia de emprego'], k: ['portfolio', 'portfolio', 'application', 'candidatura', 'studio', 'estudio', 'recruiter'],
        en: 'No one can honestly promise you a job, and you should be suspicious of anyone who does. What the mentorship gives you is the strongest asset for applications: a complete, portfolio-ready character reviewed at every stage by a Senior Artist who works inside studios. ' + A(L.mentorship, 'Mentorship page') + '.',
        pt: 'Ninguém pode prometer emprego com honestidade, e desconfie de quem promete. O que a mentoria te dá é o ativo mais forte para candidaturas: um personagem completo, pronto para portfólio, revisado em cada etapa por um Senior Artist que trabalha dentro de estúdios. ' + A(L.mentorship, 'Página da mentoria') + '.' },
      { id: 'youtube', s: ['youtube', 'for free', 'de graca', 'gratis na internet', 'free tutorials', 'tutoriais gratis', 'tutorial', 'why pay', 'por que pagar', 'pra que pagar', 'learn alone', 'sozinho', 'self-taught', 'autodidata'], k: ['free', 'gratis', 'learn', 'aprender', 'tutorials', 'tutoriais', 'worth', 'vale a pena'],
        en: 'You can learn the tools on YouTube, and you should. What free content cannot do is look at your character and tell you why the silhouette reads wrong, where the anatomy breaks, or what a studio reviewer would flag first. That feedback loop is the whole point of the mentorship.',
        pt: 'Você pode aprender as ferramentas no YouTube, e deve. O que o conteúdo gratuito não faz é olhar o seu personagem e dizer por que a silhueta não lê, onde a anatomia quebra, ou o que um revisor de estúdio apontaria primeiro. Esse ciclo de feedback é o ponto inteiro da mentoria.' },
      { id: 'tech_eyes', s: ['eyes', 'olhos', 'olho', 'blurry', 'embacad', 'borrad', 'low contrast', 'low-contrast', 'contrast', 'contraste', 'focal shift', 'focal'], k: ['sculpt', 'esculp', 'paint', 'pintar', 'pintura', 'resolution', 'resolucao', 'subdiv', 'sharp', 'nitido', 'video'],
        en: 'Two usual causes: the mesh does not have enough resolution there, and the Focal Shift was too soft when painting. Add a couple more subdivision levels (Ctrl+D in ZBrush) and raise the Focal Shift so the stroke edge gets sharper.',
        pt: 'Duas causas comuns: a malha não tem resolução suficiente ali, e o Focal Shift estava muito suave na hora de pintar. Adiciona mais uns dois níveis de subdivisão (Ctrl+D no ZBrush) e aumenta o Focal Shift para a borda do traço ficar mais nítida.' },
      { id: 'tech_brush', s: ['import a brush', 'import brush', 'importar pincel', 'importar brush', 'load brush', 'carregar brush', 'zbp', 'brush preset', 'brushpresets', 'zstartup', 'install brush', 'instalar pincel', 'instalar brush', 'custom brush', 'brush file', 'arquivo do brush'], k: ['brush', 'pincel', 'import', 'importar', 'load', 'carregar', 'install', 'instalar', 'startup'],
        en: 'Brush palette (press B) > Load Brush > pick the .ZBP file. To have it every time ZBrush opens, drop the file in ZBrush > ZStartup > BrushPresets.',
        pt: 'Paleta Brush (tecla B) > Load Brush > escolhe o arquivo .ZBP. Para ele aparecer sempre que o ZBrush abrir, coloca o arquivo em ZBrush > ZStartup > BrushPresets.' },
      { id: 'painterly', s: ['painterly', 'fur', 'pelo', 'pelagem', 'hand-painted', 'hand painted', 'handpainted', 'pintado a mao', 'stylized texture', 'textura estilizada', 'groom', 'grooming', 'hair cards', 'fibermesh', 'xgen'], k: ['texture', 'textura', 'texturing', 'taught', 'ensina', 'learn', 'aprender', 'like yours', 'como o seu'],
        en: 'Yes, in the mentorship: painterly texturing and grooming are part of the pipeline. ' + A(L.mentorship, 'Mentorship page') + '.',
        pt: 'Sim, na mentoria: texturização painterly e grooming fazem parte do pipeline. ' + A(L.mentorship, 'Página da mentoria') + '.' },
      { id: 'personal', talk: true, s: ['my project', 'meu projeto', 'my files', 'meus arquivos', 'my session', 'minha sessao', 'my recording', 'minha gravacao', 'my access', 'meu acesso', 'lost access', 'perdi o acesso', 'login', 'senha', 'password', 'cant access', 'nao consigo acessar', 'nao consigo entrar', 'my payment', 'meu pagamento', 'invoice', 'nota fiscal', 'receipt', 'recibo', 'my purchase', 'minha compra', 'my order', 'meu pedido', 'my account', 'minha conta', 'my feedback', 'meu feedback', 'look at my', 'olha o meu', 'ver o meu'], k: ['account', 'conta', 'platform', 'plataforma', 'error', 'erro', 'problem', 'problema'],
        en: 'Anything about your own project, schedule, files, payment or access is for Vini directly: use the button below, or write on Discord or to ' + mail + '.',
        pt: 'Qualquer coisa sobre o seu próprio projeto, agenda, arquivos, pagamento ou acesso é com o Vini direto: usa o botão abaixo, ou escreve no Discord ou para ' + mail + '.' }
    ];
    var studios = [
      { id: 'film', k: ['film', 'filme', 'curta', 'short', 'story', 'historia', 'plot', 'character', 'personagem', 'title', 'titulo', 'about', 'sobre', 'trailer', 'teaser', 'spoiler', 'genre', 'genero'], en: 'The first project is a 3D short film, in production now. Title, story and characters are not public yet.', pt: 'O primeiro projeto é um curta em 3D, em produção agora. Título, história e personagens ainda não são públicos.' },
      { id: 'release', k: ['premiere', 'estreia', 'prazo', 'deadline', 'year', 'ano', '2026', '2027'], s: ['release', 'date', 'when', 'launch', 'lancament', 'lanca', 'data', 'quando'], en: 'There is no release date to announce. The film is in production, and the waitlist hears first when there is something to show.', pt: 'Não há data de lançamento para anunciar. O filme está em produção, e a lista de espera fica sabendo primeiro quando houver algo para mostrar.' },
      { id: 'waitlist', k: ['waitlist', 'newsletter', 'list', 'lista', 'subscribe', 'inscrev', 'cadastr', 'email', 'e-mail', 'updates', 'novidades', 'notify', 'avis'], en: 'Join the waitlist and you get one email when there is something to show. No spam: <a href="' + L.waitlist + '">the waitlist form</a>.', pt: 'Entra na lista de espera e você recebe um e-mail quando houver algo para mostrar. Sem spam: <a href="' + L.waitlist + '">formulário da lista</a>.' },
      { id: 'open', k: ['open', 'process', 'log', 'diario', 'behind', 'bastidor', 'follow', 'acompanh', 'progress', 'progresso', 'making', 'wip', 'sketch', 'esboco', 'render'], en: 'The process gets shared as it happens, from the first sketch to the final render. The waitlist sees it first.', pt: 'O processo é compartilhado enquanto acontece, do primeiro esboço ao render final. A lista de espera vê primeiro.' },
      { id: 'school', k: ['school', 'escola', 'course', 'curso', 'learn', 'aprender', 'mentor', 'mentoria', 'class', 'aula', 'zbrush'], en: 'The school is a separate project: it teaches 3D character art, while the studio makes films. Courses and mentorship are at <a href="' + L.school + '">vinicavalcanti.com</a>.', pt: 'A escola é um projeto separado: ela ensina arte de personagens 3D, enquanto o estúdio faz filmes. Cursos e mentoria em <a href="' + L.school + '">vinicavalcanti.com</a>.' },
      { id: 'jobs', s: ['job', 'jobs', 'vaga', 'vagas', 'hiring', 'hire', 'contrat', 'work with you', 'trabalhar com', 'trabalhar no', 'join the team', 'entrar na equipe', 'equipe', 'team', 'apply', 'candidat', 'freelanc', 'position', 'posicao', 'recruit', 'career', 'carreira', 'intern', 'estagi', 'collaborat', 'colabor', 'volunteer', 'voluntari', 'help with the film', 'ajudar no filme', 'participar'], k: ['work', 'trabalho', 'artist', 'artista', 'animator', 'animador', 'rigger', 'modeler', 'open', 'aberta'],
        en: 'There are no open positions yet. When the studio opens roles they will be announced here and to the waitlist, so ' + '<a href="' + L.waitlist + '">join the waitlist</a>' + ' and you will know.',
        pt: 'Ainda não há vagas abertas. Quando o estúdio abrir vagas, elas serão divulgadas aqui e para a lista de espera, então <a href="' + L.waitlist + '">entra na lista</a> que você fica sabendo.' },
      { id: 'price', s: ['price', 'preco', 'cost', 'custa', 'custo', 'how much', 'quanto', 'ticket', 'ingresso', 'pay', 'pagar', 'pago', 'buy', 'comprar', 'free', 'gratis', 'gratuito', 'valor', 'sell', 'vender', 'streaming', 'where to watch', 'onde assistir', 'watch it', 'assist', 'patreon', 'support the film', 'apoiar', 'fund', 'financ', 'kickstarter', 'donate', 'doar'], k: ['money', 'dinheiro', 'dollar', 'dolar', 'reais', 'release', 'lancamento'],
        en: 'Price, and where and how to watch, will be announced when the film is ready. Nothing is on sale yet. The waitlist hears first: ' + '<a href="' + L.waitlist + '">join the waitlist</a>' + '.',
        pt: 'Preço, e onde e como assistir, serão divulgados quando o filme estiver pronto. Nada está à venda ainda. A lista de espera fica sabendo primeiro: <a href="' + L.waitlist + '">entra na lista</a>.' },
      { id: 'independent', k: ['independent', 'independente', 'company', 'empresa', 'who makes', 'studio'], en: 'Vini Cavalcanti Studios is an independent animation studio founded by Vini Cavalcanti. Today it is one person and one film.', pt: 'O Vini Cavalcanti Studios é um estúdio de animação independente fundado por Vini Cavalcanti. Hoje é uma pessoa e um filme.' }
    ];

    /* easter eggs: a personalidade de cada raposa. Nada aqui é fato sobre a escola ou o filme; é a raposa falando dela mesma. */
    var ego = function (schoolEn, schoolPt, studiosEn, studiosPt) { return site === 'studios' ? { en: studiosEn, pt: studiosPt } : { en: schoolEn, pt: schoolPt }; };
    var P = function (id, sKeys, kKeys, schoolEn, schoolPt, studiosEn, studiosPt) { var e = ego(schoolEn, schoolPt, studiosEn, studiosPt); return { id: 'ego_' + id, s: sKeys, k: kKeys || [], en: e.en, pt: e.pt }; };
    var N = NAME[site === 'studios' ? 'studios' : 'school'], O = NAME[site === 'studios' ? 'school' : 'studios'];
    var persona = [
      P('name', [N.toLowerCase(), 'quem e a ' + N.toLowerCase(), 'who is ' + N.toLowerCase(), 'your name', 'seu nome', 'teu nome', 'como te chamo', 'como te chamam', 'how should i call you', 'what is your name', 'whats your name', 'qual e o seu nome', 'qual seu nome', 'como voce se chama', 'como vc se chama', 'se chama'], ['name', 'nome'],
        N + '! Vini sculpted me from a ball of digital clay and I never left 🧡 And you?', N + '! O Vini me esculpiu de uma bola de argila digital e eu nunca mais saí 🧡 E você?',
        N + '. You’ve seen me on the poster. Sort of 🎬', N + '. Você já me viu no pôster. Mais ou menos 🎬'),
      P('who', ['who are you', 'quem e voce', 'quem e vc', 'o que voce e', 'o que vc e', 'what are you', 'are you a fox', 'voce e uma raposa', 'vc e uma raposa', 'e uma raposa', 'what can you do', 'o que voce sabe', 'o que vc sabe', 'what do you know', 'help', 'ajuda', 'socorro'], [],
        'I’m ' + N + ', the school fox 🦊 Not a real AI, just a fox who memorized the FAQ. I know about the courses, the mentorship, prices, software and a few ZBrush tricks. Anything else, the button below takes you to Vini.', 'Eu sou a ' + N + ', a raposa da escola 🦊 Não sou uma IA de verdade, só uma raposa que decorou o FAQ. Sei dos cursos, da mentoria, preços, software e uns truques de ZBrush. O resto, o botão aqui embaixo leva ao Vini.',
        'I’m ' + N + ', the studio fox 🎬 Not a real AI, more like a very discreet assistant director. I can tell you what the studio is, how to follow the work and how to join the waitlist. What I can’t tell you is anything about the film. Vini is the button below.', 'Eu sou a ' + N + ', a raposa do estúdio 🎬 Não sou uma IA de verdade, mais uma assistente de direção bem discreta. Posso dizer o que o estúdio é, como acompanhar o trabalho e como entrar na lista. O que não posso é falar do filme. O Vini é o botão aqui embaixo.'),
      P('real', ['are you real', 'voce e real', 'vc e real', 'are you an ai', 'are you ai', 'voce e uma ia', 'vc e uma ia', 'e uma ia', 'are you a bot', 'voce e um bot', 'vc e um bot', 'e um bot', 'are you a robot', 'robo', 'chatgpt', 'gpt', 'artificial intelligence', 'inteligencia artificial', 'who made you', 'quem te fez', 'quem te criou', 'who created you', 'are you human', 'voce e humano', 'vc e humano', 'e humano', 'de verdade', 'am i talking to'], [],
        'Not a real AI, no. A fox with a very good memory and zero imagination 🦊 Vini drew me and taught me the answers. He’s the real one: button below.', 'IA de verdade, não. Uma raposa com memória boa e zero imaginação 🦊 O Vini me desenhou e me ensinou as respostas. Ele é o de verdade: botão aqui embaixo.',
        'Not a real AI. A fox with a script and a flashlight 🔦 Vini made me, and he’s the one who actually knows things. Button below.', 'IA de verdade, não. Uma raposa com um roteiro e uma lanterna 🔦 O Vini me fez, e é ele quem sabe das coisas. Botão aqui embaixo.'),
      P('film', ['favorite film', 'favorite movie', 'favourite film', 'favourite movie', 'filme favorito', 'filme preferido', 'best film', 'best movie', 'melhor filme', 'favorite animation', 'animacao favorita', 'favorite cartoon', 'desenho favorito'], ['favorite', 'favourite', 'favorito', 'preferido', 'movie'],
        'Kung Fu Panda. Every shape in that film is a sculpting lesson 🐼 Don’t tell ' + O + ', the studio fox, she says it’s too mainstream.', 'Kung Fu Panda. Cada forma daquele filme é uma aula de escultura 🐼 Não conta pra ' + O + ', a raposa do estúdio, ela diz que é mainstream demais.',
        'Fantastic Mr. Fox, and I’m tired of pretending it isn’t. Second place: the one we’re making. But I can’t talk about that 🤫', 'O Fantástico Sr. Raposo, e cansei de fingir que não. Segundo lugar: o que estamos fazendo. Mas desse eu não posso falar 🤫'),
      P('music', ['favorite music', 'favorite song', 'favorite band', 'favourite music', 'favourite song', 'musica favorita', 'musica preferida', 'banda favorita', 'what do you listen', 'o que voce escuta', 'o que vc escuta', 'o que voce ouve', 'voce ouve', 'listen to', 'playlist', 'spotify'], ['music', 'musica', 'song', 'banda', 'band'],
        'Lo-fi while sculpting, loud samba while rendering 🎶 The render takes forever anyway.', 'Lo-fi enquanto esculpo, samba alto enquanto renderiza 🎶 O render demora mesmo.',
        'Film scores only. Lyrics get in the way of the frame 🎻', 'Só trilha sonora de filme. Letra atrapalha o quadro 🎻'),
      P('food', ['favorite food', 'favourite food', 'comida favorita', 'comida preferida', 'what do you eat', 'o que voce come', 'o que vc come', 'hungry', 'fome', 'pizza', 'cheese', 'queijo', 'snack', 'lanche'], ['food', 'comida', 'eat', 'comer'],
        'Cheese. Any cheese. I’m a fox, not a critic 🧀', 'Queijo. Qualquer queijo. Sou uma raposa, não uma crítica 🧀',
        'Popcorn, in the dark, no talking 🍿', 'Pipoca, no escuro, sem conversa 🍿'),
      P('age', ['how old', 'quantos anos', 'your age', 'sua idade', 'tua idade', 'que idade'], [],
        'Fox years or ZBrush versions? Either way, old enough to know Dynamesh is not retopology 😌', 'Anos de raposa ou versões do ZBrush? De todo jeito, velha o bastante pra saber que Dynamesh não é retopologia 😌',
        'Old enough to be blurred on a poster. Young enough to still be excited about it 🎬', 'Velha o bastante pra sair borrada num pôster. Nova o bastante pra ainda achar isso emocionante 🎬'),
      P('birthday', ['birthday', 'aniversario', 'when were you born', 'quando voce nasceu', 'quando vc nasceu', 'nasceu'], [],
        'November 30, 2026, the day I learned to talk 🎂 Before that I just sat in the corner.', '30 de novembro de 2026, o dia em que aprendi a falar 🎂 Antes disso eu só ficava sentada no canto.',
        'November 30, 2026. First line, first day 🎂', '30 de novembro de 2026. Primeira fala, primeiro dia 🎂'),
      P('color', ['favorite color', 'favorite colour', 'favourite colour', 'favourite color', 'cor favorita', 'cor preferida', 'your color', 'sua cor', 'tua cor'], [],
        'Orange. Shocking, I know 🧡', 'Laranja. Chocante, eu sei 🧡',
        'Orange on black. Everything else is a distraction 🧡', 'Laranja no preto. O resto é distração 🧡'),
      P('hobby', ['hobby', 'hobbies', 'free time', 'tempo livre', 'for fun', 'por diversao', 'pra se divertir', 'what do you do all day', 'o que voce faz o dia todo', 'o que vc faz o dia todo', 'when nobody', 'quando ninguem'], [],
        'Sculpting little mushrooms. Hundreds of them. Vini says it’s a problem 🍄', 'Esculpir cogumelinhos. Centenas. O Vini diz que é um problema 🍄',
        'Sitting in dark rooms watching the same ten seconds of animation forty times 🎞️', 'Ficar em salas escuras vendo os mesmos dez segundos de animação quarenta vezes 🎞️'),
      P('joke', ['joke', 'piada', 'make me laugh', 'me faz rir', 'funny', 'engracad', 'tell me something funny', 'conta uma piada', 'conta algo engracado'], [],
        'Why did the sculptor quit? Couldn’t handle the pressure. Pen pressure. Tablet humor 🎨', 'Por que o escultor desistiu? Não aguentou a pressão. Da caneta. Humor de mesa digitalizadora 🎨',
        'I’d tell you a joke about the film, but it’s under embargo 🤫', 'Eu contaria uma piada sobre o filme, mas está sob embargo 🤫'),
      P('sleep', ['do you sleep', 'voce dorme', 'vc dorme', 'dorme', 'sleep', 'sono', 'tired', 'cansad', 'nap', 'soneca'], [],
        'Foxes nap 20 hours a day. I nap between your questions 💤', 'Raposas dormem 20 horas por dia. Eu durmo entre as suas perguntas 💤',
        'Animators don’t sleep in crunch. Neither do their foxes 🌙', 'Animador não dorme em crunch. A raposa dele também não 🌙'),
      P('other', [O.toLowerCase(), 'other fox', 'outra raposa', 'studio fox', 'school fox', 'raposa do estudio', 'raposa da escola', 'cousin', 'prima', 'sister', 'irma', 'two foxes', 'duas raposas'], [],
        O + '? The studio fox. Very dramatic. We’re cousins. She thinks she’s in a film noir 🎬', O + '? A raposa do estúdio. Dramática demais. Somos primas. Ela acha que está num film noir 🎬',
        O + '? The school fox. Sweet. Loud. Keeps showing me her mushrooms 🍄 We’re cousins.', O + '? A raposa da escola. Fofa. Barulhenta. Fica me mostrando os cogumelos dela 🍄 Somos primas.'),
      P('love', ['boyfriend', 'girlfriend', 'namorad', 'single', 'solteir', 'married', 'casad', 'love you', 'te amo', 'crush', 'in love', 'apaixonad', 'marry me', 'casa comigo', 'date me', 'sai comigo'], [],
        'My heart belongs to a ball of clay 🧡 Next question.', 'Meu coração pertence a uma bola de argila 🧡 Próxima pergunta.',
        'I’m married to the craft 🎬 Next.', 'Sou casada com o ofício 🎬 Próxima.'),
      P('sing', ['sing', 'canta', 'cantar', 'sing for me', 'canta pra mim', 'canta para mim'], [],
        '🎵 Ooooh, Dynamesh, Dynamesh… no. Vini said no singing in the FAQ.', '🎵 Ooooh, Dynamesh, Dynamesh… não. O Vini disse que não pode cantar no FAQ.',
        '🎵 …no. My contract says no singing before the premiere.', '🎵 …não. Meu contrato diz nada de cantar antes da estreia.'),
      P('meaning', ['meaning of life', 'sentido da vida', 'purpose', 'proposito', 'why do you exist', 'por que voce existe', 'por que vc existe', 'pra que voce serve', 'pra que vc serve', 'advice', 'conselho'], [],
        'Finish the character. Then start the next one 🧡', 'Termina o personagem. Depois começa o próximo 🧡',
        'Twenty-four frames per second. Everything else is noise 🎞️', 'Vinte e quatro quadros por segundo. O resto é ruído 🎞️'),
      P('pets', ['cats or dogs', 'cat or dog', 'gatos ou cachorros', 'gato ou cachorro', 'do you like cats', 'gosta de gato', 'do you like dogs', 'gosta de cachorro', 'cats', 'dogs', 'gatos', 'cachorros', 'kitten', 'puppy'], [],
        'Foxes. Obviously 🦊', 'Raposas. Óbvio 🦊',
        'Foxes. In silhouette 🦊', 'Raposas. Em silhueta 🦊'),
      P('game', ['favorite game', 'favourite game', 'jogo favorito', 'video game', 'videogame', 'gamer', 'do you play', 'voce joga', 'vc joga', 'minecraft', 'zelda', 'fortnite', 'playstation', 'nintendo'], [],
        'Anything with stylized characters. I pause to look at the hands 🎮', 'Qualquer coisa com personagem estilizado. Eu pauso pra olhar as mãos 🎮',
        'Anything with a good cutscene. I skip the gameplay 🎮', 'Qualquer coisa com cutscene boa. Eu pulo o gameplay 🎮'),
      P('home', ['where do you live', 'onde voce mora', 'onde vc mora', 'where are you', 'onde voce esta', 'onde vc esta', 'mora', 'your house', 'sua casa'], [],
        'In the bottom right corner of this page. Rent is great 🏠', 'No canto inferior direito desta página. O aluguel é ótimo 🏠',
        'Bottom right corner, in the dark. Perfect for watching 👀', 'Canto inferior direito, no escuro. Perfeito pra observar 👀'),
      P('cute', ['cute', 'fofa', 'fofinha', 'linda', 'pretty', 'beautiful', 'bonita', 'adorable', 'adoravel', 'i like you', 'gosto de voce', 'gosto de vc', 'love this', 'amei', 'you are great', 'voce e demais', 'vc e demais', 'good fox', 'boa raposa'], [],
        'Stop, I’m blushing 🧡 Vini drew me, I just do the talking.', 'Para, estou corando 🧡 O Vini me desenhou, eu só faço a conversa.',
        'I know. Keep it down 😏', 'Eu sei. Fala baixo 😏'),
      P('bye', ['bye', 'goodbye', 'see you', 'tchau', 'xau', 'falou', 'ate mais', 'ate logo', 'boa noite', 'good night', 'gotta go', 'tenho que ir'], [],
        'Bye! Go make something 🧡', 'Tchau! Vai fazer alguma coisa 🧡',
        'Bye. You were never here 🔦', 'Tchau. Você nunca esteve aqui 🔦')
    ];
    if (site === 'studios') persona.push(
      { id: 'ego_spoiler', s: ['spoiler', 'spoilers', 'secret', 'segredo', 'conta um segredo', 'me conta', 'tell me a secret', 'tell me more', 'conta mais', 'what happens', 'o que acontece', 'sneak peek', 'leak', 'vaza', 'vazamento', 'exclusive', 'exclusivo', 'hint', 'dica', 'pista', 'just one', 'so um', 'so uma', 'between us', 'entre nos', 'promise not to tell', 'prometo nao contar'], k: ['tell', 'conta', 'please', 'por favor'],
        en: 'Nice try 🤫 Nothing leaves this room before Vini says so. The waitlist hears first: <a href="' + L.waitlist + '">join it</a>.', pt: 'Boa tentativa 🤫 Nada sai desta sala antes do Vini dizer. A lista de espera fica sabendo primeiro: <a href="' + L.waitlist + '">entra nela</a>.' },
      { id: 'ego_poster', s: ['are you in the film', 'voce esta no filme', 'vc esta no filme', 'you in the movie', 'on the poster', 'no poster', 'no cartaz', 'why blurred', 'por que borrada', 'por que embacada', 'why are you blurry', 'blurry'], k: [],
        en: 'I’m the studio’s fox, not the film’s. The poster is my audition tape 🤫', pt: 'Eu sou a raposa do estúdio, não do filme. O pôster é minha fita de teste 🤫' }
    );
    else persona.push(
      { id: 'ego_software', s: ['favorite software', 'favourite software', 'software favorito', 'programa favorito', 'favorite tool', 'ferramenta favorita', 'zbrush or blender', 'zbrush ou blender', 'blender or zbrush', 'blender ou zbrush', 'maya or blender', 'maya ou blender', 'best software', 'melhor software', 'melhor programa'], k: [],
        en: 'ZBrush, obviously. Blender when nobody’s watching 😏', pt: 'ZBrush, óbvio. Blender quando ninguém está olhando 😏' },
      { id: 'ego_mushroom', s: ['mushroom', 'mushrooms', 'cogumelo', 'cogumelos', 'why mushrooms', 'por que cogumelos'], k: [],
        en: 'Mushrooms are the perfect first sculpt: no anatomy, all shape 🍄 Also I just like them. Intro to ZBrush: Mushroom is the course, if you want to join the cult: <a href="' + L.courses + '">see the courses</a>.', pt: 'Cogumelo é a primeira escultura perfeita: sem anatomia, só forma 🍄 E eu simplesmente gosto deles. Intro to ZBrush: Mushroom é o curso, se quiser entrar na seita: <a href="' + L.courses + '">ver os cursos</a>.' }
    );
    return common.concat(site === 'studios' ? studios : school.concat(kbSchool)).concat(persona);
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

  /* answer in the language the person writes in; tie or no marker = page language */
  var PT_M = ['nao', 'voce', 'vc', 'quanto', 'quanta', 'quantos', 'quantas', 'quais', 'qual', 'como', 'onde', 'quando', 'tem', 'sao', 'pra', 'para', 'com', 'sem', 'uma', 'os', 'das', 'dos', 'meu', 'minha', 'posso', 'preciso', 'custa', 'funciona', 'aulas', 'aula', 'curso', 'cursos', 'mentoria', 'sessao', 'sessoes', 'ola', 'oi', 'obrigado', 'obrigada', 'valeu', 'gratis', 'preco', 'tenho', 'quero', 'queria', 'gostaria', 'sobre', 'ainda', 'depois', 'antes', 'muito', 'isso', 'esse', 'essa', 'ele', 'ela', 'eu', 'da', 'do', 'na', 'no', 'em', 'de', 'que', 'ou', 'tambem', 'ja', 'mais', 'ser', 'esta', 'estao', 'fazer', 'faz', 'dia', 'bom', 'boa', 'noite', 'tarde', 'filme', 'estudio', 'lanca', 'vagas', 'vaga', 'trabalhar', 'entrar', 'lista', 'assistir', 'assisto', 'sou', 'vou', 'consigo', 'conseguir', 'emprego', 'trabalho', 'iniciante', 'ne', 'vcs', 'voces', 'aqui', 'fica', 'ficar', 'seu', 'sua', 'nos', 'nosso', 'te', 'pode', 'podem', 'deve', 'ganho', 'recebo', 'comprar', 'pagar', 'pago', 'desconto', 'cupom', 'bolsa', 'personagem', 'escolher', 'horario', 'fuso', 'agendar', 'marcar', 'aluno', 'alunos', 'mentorado', 'sessoes', 'gravadas', 'gravado', 'acesso', 'depois', 'quanto', 'serve', 'tambem', 'alguem', 'algum', 'alguma', 'nenhum', 'nada', 'tudo', 'bem', 'sei', 'sabe', 'saber'];
  var EN_M = ['the', 'is', 'are', 'do', 'does', 'i', 'how', 'what', 'when', 'where', 'which', 'can', 'my', 'course', 'courses', 'mentorship', 'price', 'much', 'need', 'there', 'you', 'your', 'it', 'and', 'with', 'for', 'to', 'of', 'hi', 'hello', 'hey', 'thanks', 'thank', 'free', 'this', 'that', 'in', 'on', 'from', 'about', 'have', 'want', 'would', 'like', 'will', 'be', 'get', 'any', 'film', 'studio', 'release', 'date', 'job', 'jobs', 'work', 'join', 'watch'];
  function detectLang(text, fallback) {
    var ws = words(text), pt = 0, en = 0;
    ws.forEach(function (w) { if (PT_M.indexOf(w) > -1) pt++; if (EN_M.indexOf(w) > -1) en++; });
    if (pt > en) return 'pt'; if (en > pt) return 'en'; return fallback;
  }

  function answer(text, ctx) {
    var best = null, score = 0, al = detectLang(text, ctx.lang);
    ctx.faq.forEach(function (f) { var s = hits(text, faqKeys(f.q)); if (s > score) { score = s; best = { html: f.a, faq: true }; } });
    var fixed = ctx.intents, bf = null, sf = 0;
    fixed.forEach(function (it) { var s = hits(text, it.k) + 2 * hits(text, it.s || []); if (s > sf) { sf = s; bf = it; } });
    if (bf && (sf > score || (sf === score && sf > 0 && !best) || (bf.id === 'greet' && sf > 0 && words(text).length <= 3) || (bf.id === 'thanks' && sf > 0))) { var h = bf[al] || bf.en; if (Object.prototype.toString.call(h) === '[object Array]') h = h[Math.floor(Math.random() * h.length)]; return { html: h, talk: !!bf.talk, id: bf.id, lang: al }; }
    if (best && score > 0) return best;
    return { none: true, lang: al };
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }

  function mount(container, o) {
    var lang = (o.lang && o.lang()) || 'en'; var PU = UI[o.site === 'studios' ? 'studios' : 'school']; var T = PU[lang] || PU.en;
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
      var a = answer(text, ctx), TL = PU[a.lang] || T;
      if (!a.none) { misses = 0; foxSay(a.html, function () { if (a.talk) talkBtn.classList.add('is-hot'); }); }
      else { misses++; foxSay(misses === 1 ? TL.unknown : TL.unknown2, function () { talkBtn.classList.add('is-hot'); }); }
    }
    faq.slice(0, 8).forEach(function (f) { var b = el('button', 'fxc__chip', f.q); b.type = 'button'; b.addEventListener('click', function () { ask(f.q); }); chips.appendChild(b); });
    if (!faq.length) chips.hidden = true;
    form.addEventListener('submit', function (ev) { ev.preventDefault(); ask(input.value); input.value = ''; input.focus(); });
    talkBtn.addEventListener('click', function () { if (o.onTalk) o.onTalk(); });
    say(T.hello, 'fox');
    return { ask: ask, focus: function () { input.focus(); } };
  }

  window.FoxChat = { mount: mount, answer: answer };
})();
