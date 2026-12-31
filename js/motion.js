/* motion.js (17/12/2026): micro-interacoes compartilhadas (home, Studios e as cinco LPs). Vanilla, sem dependencias.
   Pede css/motion.css. Magnetico, tilt e spotlight tem duas versoes: mouse (hover + pointer fine) e toque (bloco TOQUE no fim,
   28/12/2026). Tudo desliga com prefers-reduced-motion; o scroll reveal e o estado do header valem para todos.
   As listas de alvos (BTN, CARD, SPOT) ficam logo antes das funcoes de mouse. */
(function () {
  'use strict';
  var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function qsa(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  /* 11. ancora vinda de outra pagina (31/12/2026): quem chega com #algo na URL (ex.: link "All Access" do menu de uma LP) parava um pouco
     fora do alvo, porque a pagina ainda muda de altura enquanto a rolagem suave inicial acontece.
     Aqui se espera a rolagem parar (220 ms sem evento de scroll depois do load) e, se o alvo ficou a mais de 8px do lugar certo
     (scroll-margin-top do alvo + scroll-padding-top da pagina), corrige UMA vez, sem animacao. Nao faz nada se a pessoa ja mexeu.
     Nao usar scrollIntoView no meio da rolagem suave: o navegador soma os dois movimentos e passa do ponto. */
  if (location.hash && location.hash.length > 1) {
    var moved = false, fixed = false, settle = 0, mark = function () { moved = true; };
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) { window.addEventListener(ev, mark, { passive: true, once: true }); });
    var fixAnchor = function () {
      if (moved || fixed) return; fixed = true;
      var t = null; try { t = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
      if (!t) return;
      var want = (parseFloat(getComputedStyle(t).scrollMarginTop) || 0) + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
      var off = t.getBoundingClientRect().top - want;
      if (Math.abs(off) < 8) return;
      try { window.scrollTo({ top: (window.pageYOffset || 0) + off, behavior: 'instant' }); } catch (e) { window.scrollTo(0, (window.pageYOffset || 0) + off); }
    };
    window.addEventListener('load', function () {
      var arm = function () { clearTimeout(settle); if (!fixed && !moved) settle = setTimeout(fixAnchor, 220); };
      window.addEventListener('scroll', arm, { passive: true }); arm();
    });
  }

  /* 10. celular (28/12/2026): os depoimentos da home deixam de entrar como um bloco so (a fileira tem uns 2000px empilhada);
     cada cartao vira um .reveal proprio. Precisa acontecer antes de montar a lista do scroll reveal. */
  var small = window.matchMedia && window.matchMedia('(max-width:767px)').matches;
  if (small && !reduce && 'IntersectionObserver' in window) {
    qsa('.tstm__row.reveal').forEach(function (row) {
      row.classList.remove('reveal');
      Array.prototype.forEach.call(row.children, function (c) { c.classList.add('reveal'); });
    });
  }

  /* 4. scroll reveal, com escalonamento entre irmaos (ate 5 x 70 ms) */
  var revealEls = qsa('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var seen = [];
    revealEls.forEach(function (el) {
      var p = el.parentNode, i = seen.indexOf(p);
      if (i < 0) { seen.push(p); p.__revealCount = 0; }
      var n = p.__revealCount++;
      if (n > 0) el.style.transitionDelay = Math.min(n, 5) * 70 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target; t.classList.add('is-visible'); io.unobserve(t);
        /* o atraso em cascata so vale para a entrada: se ficar no style, atrasa todo transform futuro (tilt, hover) */
        setTimeout(function () { t.style.transitionDelay = ''; }, 700 + (parseFloat(t.style.transitionDelay) || 0));
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* 5. header sticky: classe is-scrolled depois de 24 px */
  var header = document.querySelector('.site-header, .st-header');
  if (header) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { header.classList.toggle('is-scrolled', window.scrollY > 24); ticking = false; });
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* 9. wordmark gigante do rodape: enquanto ele esta na tela o <html> tem giant-in; no celular o CSS usa isso para tirar a raposa flutuante da frente */
  var giant = document.querySelector('.site-footer__giant, .st-footer__giant');
  if (giant && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('giant-io');
    new IntersectionObserver(function (es) { document.documentElement.classList.toggle('giant-in', es[es.length - 1].isIntersecting); }, { threshold: 0 }).observe(giant);
  }

  /* 7. titulos em cortina: [data-curtain] e dividido em linhas; cada linha sobe de dentro de uma mascara ao entrar na tela.
     Refeito quando o texto muda (troca de idioma) ou a largura muda. */
  function splitLines(el) {
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    el.__ct = true;
    el.innerHTML = text.split(' ').map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    var lines = [], last = null;
    Array.prototype.forEach.call(el.querySelectorAll('.w'), function (w) {
      var top = w.offsetTop;
      if (last === null || Math.abs(top - last) > 2) { lines.push([]); last = top; }
      lines[lines.length - 1].push(w.textContent);
    });
    el.innerHTML = lines.map(function (ws, i) { return '<span class="ln"><span class="ln__in" style="transition-delay:' + (i * 90) + 'ms">' + ws.join(' ') + '</span></span>'; }).join('');
    el.__ct = false;
  }
  var curtains = qsa('[data-curtain]');
  if (curtains.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      curtains.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); cio.unobserve(e.target); } });
      }, { threshold: 0.05, rootMargin: '0px 0px -4% 0px' });
      curtains.forEach(function (el) {
        el.classList.add('ct'); splitLines(el); cio.observe(el);
        new MutationObserver(function () {
          if (el.__ct) return;
          if (el.querySelector('.ln')) return;
          var vis = el.classList.contains('is-visible');
          el.classList.add('ct-still'); splitLines(el); if (vis) el.classList.add('is-visible');
          requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.remove('ct-still'); }); });
        }).observe(el, { childList: true });
      });
      var rw = window.innerWidth, rt;
      window.addEventListener('resize', function () {
        clearTimeout(rt);
        rt = setTimeout(function () {
          if (window.innerWidth === rw) return; rw = window.innerWidth;
          curtains.forEach(function (el) { el.classList.add('ct-still'); splitLines(el); requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.remove('ct-still'); }); }); });
        }, 150);
      });
    }
  }

  /* 8. parallax leve: [data-parallax="fator"] recebe --py = scrollY * fator enquanto estiver perto da tela */
  var plx = qsa('[data-parallax]');
  if ((plx.length || curtains.length) && !reduce) {
    var pticking = false;
    var onPlx = function () {
      if (pticking) return; pticking = true;
      requestAnimationFrame(function () {
        var sy = window.scrollY || window.pageYOffset;
        /* rede de seguranca para a cortina: se o observer perdeu a entrada (rolagem em salto), revela ao passar pela tela */
        curtains.forEach(function (el) { if (el.classList.contains('is-visible')) return; var cr = el.getBoundingClientRect(); if (cr.top < window.innerHeight * 0.96 && cr.bottom > 0) el.classList.add('is-visible'); });
        plx.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
          el.style.setProperty('--py', (sy * parseFloat(el.getAttribute('data-parallax') || '0')).toFixed(1) + 'px');
        });
        pticking = false;
      });
    };
    window.addEventListener('scroll', onPlx, { passive: true }); onPlx();
  }

  /* quem recebe o que (vale para mouse e para toque) */
  var BTN = '.btn--primary, .btn--inverse, .btn--secondary, .btn--members, .st-btn, .st-members';
  var CARD = '.course-card, .tstm-card, .module-card, .bonus-card, .how-card, .week-card, .st-plan, .st-poster__frame, .st-slate';
  var SPOT = '.hero--home, .section--pattern-light, .section--pattern-orange, .section--pattern-blue, .st-pattern';
  var touch = !fine && (('ontouchstart' in window) || (navigator.maxTouchPoints > 0));
  if (reduce || (!fine && !touch)) return;

  /* medida estavel: o rect e lido no pointerenter (antes de qualquer transform) e reaproveitado durante o hover.
     Ler o rect a cada movimento, com o elemento ja rotacionado/escalado, realimentava o angulo e fazia o cartao tremer. */
  var rects = new WeakMap(), gen = 0;
  function bump() { gen++; }
  window.addEventListener('scroll', bump, { passive: true }); window.addEventListener('resize', bump);
  function rectOf(el) {
    var c = rects.get(el);
    if (!c || c.gen !== gen) {
      /* mede a caixa na posicao de REPOUSO: sem o transform inline do tilt/magnetico, mas com o transform que o CSS
         da pagina ja da ao elemento (ex.: depoimentos pares da home ficam 1.5rem mais baixos), sem pintar nada no meio */
      var pt = el.style.transform, ptr = el.style.transition;
      el.style.transition = 'none'; el.style.transform = '';
      var r = el.getBoundingClientRect();
      el.style.transform = pt; void el.offsetWidth; el.style.transition = ptr;
      c = { gen: gen, left: r.left, top: r.top, width: r.width, height: r.height, right: r.right, bottom: r.bottom }; rects.set(el, c);
    }
    return c;
  }

  /* 1. botao magnetico */
  function magnet(el) {
    el.classList.add('mg');
    el.addEventListener('pointerenter', function () { rects.delete(el); rectOf(el); });
    el.addEventListener('pointermove', function (e) {
      var r = rectOf(el);
      var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.classList.add('is-mg');
      el.style.transform = 'translate(' + (dx * 6).toFixed(1) + 'px,' + (dy * 4).toFixed(1) + 'px) scale(var(--mg-scale,1.03))';
    });
    el.addEventListener('pointerleave', function () { el.classList.remove('is-mg'); el.style.transform = ''; });
  }

  /* 3. tilt leve (3 graus no maximo).
     29/12/2026 (Vini: "quando o mouse toca devia ter um leve smooth, parece que ta travando por ser brusco"): o cartao nao pula mais
     para o angulo do cursor. O JS guarda um alvo e a cada quadro aproxima o valor atual dele (suavizacao exponencial, ~85 ms);
     na entrada a forca ainda sobe de 0 a 1 em 320 ms, entao o cartao comeca devagar. A saida usa a mesma suavizacao e so entao
     limpa o style. Enquanto o JS dirige, a transicao CSS de transform fica desligada (.tilt.is-tilt), senao suavizaria duas vezes. */
  /* motor da suavizacao, usado pelo mouse e pelo toque: enter() comeca, aim(dx,dy) muda o alvo (-1..1), leave() solta */
  function smoothTilt(el) {
    var tx = 0, ty = 0, cx = 0, cy = 0, cp = 0, inside = false, t0 = 0, raf = 0, last = 0;
    function paint() {
      /* o levantar vem de --tilt-rise e o deslocamento de layout de --tilt-base (css/motion.css): em repouso (cp = 0) o transform
         inline e identico ao do CSS, entao nada pula ao entrar nem ao sair */
      el.style.transform = 'perspective(900px) rotateX(' + (-cy * 3).toFixed(3) + 'deg) rotateY(' + (cx * 3).toFixed(3) + 'deg) translateY(calc(var(--tilt-base,0px) + var(--tilt-rise,0px) * ' + cp.toFixed(3) + '))';
    }
    function frame(now) {
      raf = 0;
      var dt = Math.min(50, Math.max(1, now - last)); last = now;
      var k = 1 - Math.exp(-dt / 85);
      var u = inside ? Math.min(1, (now - t0) / 320) : 1, s = u * u * (3 - 2 * u);
      var gx = inside ? tx * s : 0, gy = inside ? ty * s : 0, gp = inside ? s : 0;
      cx += (gx - cx) * k; cy += (gy - cy) * k; cp += (gp - cp) * k;
      var settled = Math.abs(gx - cx) < 0.004 && Math.abs(gy - cy) < 0.004 && Math.abs(gp - cp) < 0.004;
      if (!inside && settled) { cx = cy = cp = 0; el.style.transform = ''; el.classList.remove('is-tilt'); return; }
      paint();
      if (inside && settled && u >= 1) return; /* parado sobre o cartao: o laco dorme ate o proximo movimento */
      raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    return {
      inside: function () { return inside; },
      enter: function () {
        if (cp < 0.05) t0 = performance.now(); /* entrada nova: a forca recomeca do zero; reentrada no meio da volta continua de onde esta */
        inside = true; el.classList.add('is-tilt'); paint(); kick();
      },
      aim: function (dx, dy) { tx = Math.max(-1, Math.min(1, dx)); ty = Math.max(-1, Math.min(1, dy)); kick(); },
      leave: function () { inside = false; kick(); }
    };
  }

  function tilt(el) {
    el.classList.add('tilt');
    var st = smoothTilt(el);
    function enter() { rects.delete(el); rectOf(el); st.enter(); }
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointermove', function (e) {
      if (!st.inside()) enter();
      var r = rectOf(el);
      /* zona morta de 6px nas bordas: a rotacao mexe a borda sob o cursor e causava entra-e-sai; ali o alvo fica como estava */
      if (e.clientX - r.left < 6 || r.right - e.clientX < 6 || e.clientY - r.top < 6 || r.bottom - e.clientY < 6) return;
      st.aim((e.clientX - (r.left + r.width / 2)) / (r.width / 2), (e.clientY - (r.top + r.height / 2)) / (r.height / 2));
    });
    el.addEventListener('pointerleave', function () { st.leave(); });
  }

  /* 2. spotlight do cursor sobre o pattern */
  function spot(sec) {
    sec.classList.add('spot');
    sec.addEventListener('pointermove', function (e) {
      var r = sec.getBoundingClientRect();
      sec.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      sec.style.setProperty('--my', (e.clientY - r.top) + 'px');
      sec.classList.add('is-spot');
    });
    sec.addEventListener('pointerleave', function () { sec.classList.remove('is-spot'); });
  }

  /* 12. wordmark gigante do rodape com "spotlight" (31/12/2026): uma copia do SVG com traco mais forte (.giant-hot) fica por cima do original
     e so aparece dentro de um circulo (mascara radial em --gx/--gy) que segue o cursor ou o dedo. A copia e feita aqui para nao duplicar
     o desenho das letras no HTML das sete paginas. */
  function giantHot() {
    var g = document.querySelector('.site-footer__giant, .st-footer__giant');
    if (!g || !g.parentNode) return null;
    var hot = g.cloneNode(true); hot.classList.add('giant-hot'); hot.setAttribute('aria-hidden', 'true');
    g.parentNode.insertBefore(hot, g.nextSibling);
    return { hot: hot, foot: g.parentNode };
  }

  if (fine) {
    qsa(BTN).forEach(magnet);
    qsa(CARD).forEach(tilt);
    qsa(SPOT).forEach(spot);
    var gm = giantHot();
    if (gm) {
      gm.foot.addEventListener('pointermove', function (e) {
        var r = gm.hot.getBoundingClientRect();
        gm.hot.style.setProperty('--gx', (e.clientX - r.left).toFixed(1) + 'px');
        gm.hot.style.setProperty('--gy', (e.clientY - r.top).toFixed(1) + 'px');
        gm.hot.classList.add('is-hot');
      });
      gm.foot.addEventListener('pointerleave', function () { gm.hot.classList.remove('is-hot'); });
    }
    return;
  }

  /* ===== TOQUE (28/12/2026, Vini: "os efeitos estao melhores no pc do que no mobile") =====
     Os tres efeitos de mouse ganham um equivalente para o dedo. Tudo com listeners passivos: nada aqui segura a rolagem. */
  var P = { passive: true };

  /* 1t. botao magnetico -> botao que afunda no toque e volta com mola (classes is-press / is-unpress; :active nao e confiavel no iOS).
     Delegado no document: a troca de idioma recria alguns botoes (cupons dentro de textos do i18n) e eles nao podem perder o efeito. */
  var PRESS = BTN + ', .copy-code', pressed = null, pt0;
  document.addEventListener('touchstart', function (e) {
    var el = e.target && e.target.closest ? e.target.closest(PRESS) : null;
    if (!el) return;
    clearTimeout(pt0); if (pressed && pressed !== el) pressed.classList.remove('is-press', 'is-unpress');
    pressed = el; el.classList.remove('is-unpress'); el.classList.add('is-press');
  }, P);
  var release = function () {
    var el = pressed; if (!el) return;
    clearTimeout(pt0);
    pt0 = setTimeout(function () {
      el.classList.remove('is-press'); el.classList.add('is-unpress');
      pt0 = setTimeout(function () { el.classList.remove('is-unpress'); if (pressed === el) pressed = null; }, 420);
    }, 110);
  };
  document.addEventListener('touchend', release, P); document.addEventListener('touchcancel', release, P);

  /* 3t. tilt -> o cartao inclina na direcao do dedo enquanto ele esta encostado (inclusive rolando) e volta ao soltar.
     A caixa e medida uma vez no touchstart; durante a rolagem so se desconta o quanto a pagina andou.
     Desde 29/12/2026 usa o mesmo motor de suavizacao do mouse (smoothTilt): entra devagar, e um toque rapido quase nao mexe o cartao. */
  qsa(CARD).forEach(function (el) {
    el.classList.add('tilt-t');
    var st = smoothTilt(el), r0 = null, sx0 = 0, sy0 = 0;
    function move(e) {
      var t = e.touches[0]; if (!t || !r0) return;
      var left = r0.left - (window.pageXOffset - sx0), top = r0.top - (window.pageYOffset - sy0);
      st.aim((t.clientX - (left + r0.width / 2)) / (r0.width / 2), (t.clientY - (top + r0.height / 2)) / (r0.height / 2));
    }
    el.addEventListener('touchstart', function (e) {
      if (el.classList.contains('reveal') && !el.classList.contains('is-visible')) return;
      rects.delete(el); r0 = rectOf(el); sx0 = window.pageXOffset; sy0 = window.pageYOffset;
      st.enter(); move(e);
    }, P);
    el.addEventListener('touchmove', move, P);
    var end = function () { if (!r0) return; r0 = null; st.leave(); };
    el.addEventListener('touchend', end, P); el.addEventListener('touchcancel', end, P);
  });

  /* 2t. spotlight -> uma mancha de pattern mais forte que fica parada na tela enquanto a pagina rola por baixo e acompanha o dedo.
     E uma caixa pequena (340px) movida por transform, nao uma camada do tamanho da secao: repintar a secao inteira a cada quadro pesa no celular.
     O centro fica sempre a pelo menos VIS px das bordas da secao, entao a parte visivel nunca vaza para a secao vizinha. */
  var spots = qsa(SPOT), VIS = 124;
  if (spots.length) {
    spots.forEach(function (s) { s.classList.add('spot', 'spot--touch'); });
    var fx = window.innerWidth * 0.72, fy = window.innerHeight * 0.4, sraf = 0;
    var place = function () {
      sraf = 0;
      var vh = window.innerHeight, rs = spots.map(function (s) { return s.getBoundingClientRect(); });
      spots.forEach(function (s, i) {
        var r = rs[i];
        if (r.bottom < 0 || r.top > vh || r.width < VIS * 2 || r.height < VIS * 2) { s.classList.remove('is-spot'); return; }
        var y = Math.round(fy - r.top);
        s.style.setProperty('--mx', Math.max(VIS, Math.min(Math.round(r.width) - VIS, Math.round(fx - r.left))) + 'px');
        s.style.setProperty('--my', Math.max(VIS, Math.min(Math.round(r.height) - VIS, y)) + 'px');
        s.classList.toggle('is-spot', y >= VIS && y <= r.height - VIS);
      });
    };
    var ask = function () { if (!sraf) sraf = requestAnimationFrame(place); };
    var finger = function (e) { var t = e.touches[0]; if (!t) return; fx = t.clientX; fy = t.clientY - 64; ask(); };
    window.addEventListener('scroll', ask, P); window.addEventListener('resize', ask);
    document.addEventListener('touchstart', finger, P); document.addEventListener('touchmove', finger, P);
    ask();
  }
  /* 13t. raposas do cartao All Access: paradas por padrao; um toque nelas liga o movimento por 4,5 s (no mouse e o :hover do CSS) */
  qsa('.allaccess__foxes').forEach(function (f) {
    var ft;
    f.addEventListener('touchstart', function () { f.classList.add('is-on'); clearTimeout(ft); ft = setTimeout(function () { f.classList.remove('is-on'); }, 4500); }, P);
  });

  /* 12t. no toque o circulo do wordmark comeca no meio da palavra e vai para onde o dedo encosta; so trabalha com o rodape na tela */
  var gt = giantHot();
  if (gt) {
    var gfx = window.innerWidth * 0.5, gfy = null, graf = 0;
    var gplace = function () {
      graf = 0;
      var r = gt.hot.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) { gt.hot.classList.remove('is-hot'); return; }
      gt.hot.style.setProperty('--gx', Math.round(gfx - r.left) + 'px');
      gt.hot.style.setProperty('--gy', Math.round(gfy === null ? r.height * 0.4 : gfy - r.top) + 'px');
      gt.hot.classList.add('is-hot');
    };
    var gask = function () { if (!graf) graf = requestAnimationFrame(gplace); };
    var gfinger = function (e) { var t = e.touches[0]; if (!t) return; gfx = t.clientX; gfy = t.clientY - 40; gask(); };
    window.addEventListener('scroll', gask, P); window.addEventListener('resize', gask);
    document.addEventListener('touchstart', gfinger, P); document.addEventListener('touchmove', gfinger, P);
    gask();
  }
})();
