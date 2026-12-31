# AI-STUDIO.md — Intro to ZBrush: Mushroom Landing Page

Guia para qualquer IA (Google AI Studio, Claude, etc.) editar este projeto sem quebrar a identidade visual de vinicavalcanti.com. Leia tudo antes de tocar em qualquer arquivo.

## 1. Visão geral

- **Página:** LP de venda do curso "Intro to ZBrush: Mushroom" — curso introdutório e produto de ENTRADA do funil da Vini Cavalcanti School.
- **Objetivo:** conversão direta para o checkout Hotmart próprio do produto.
- **Público:** iniciantes totais em ZBrush — nenhum conhecimento prévio.
- **Resultado do aluno:** um personagem cogumelo completo — esculpido, pintado (polypaint) e renderizado.
- **Método (ângulo pedagógico da escola):** um conceito por aula; cada aula declara O QUE / POR QUE / OBJETIVO e termina com autoavaliação — o aluno sabe se está pronto antes de avançar.
- **Preço:** $19 · one-time · lifetime · 15-day money-back guarantee.
- **Specs:** 13 videoaulas gravadas · áudio EN · legendas EN e PT · ZBrush (qualquer versão recente).
- **CTA único:** todos os botões de compra apontam para `https://pay.hotmart.com/O107028008C?sck=lp_mushroom`. Não adicionar outros destinos de conversão.
- **Posicionamento no funil:** vendido separadamente por $19 E incluído de graça no ZBrush for Stylized Characters e na Mentoria. Por isso esta LP tem, DE PROPÓSITO, a seção `next-steps` com links para essas duas páginas — é a única LP autorizada a ter destinos secundários (é a porta de entrada do funil). Não replicar esse padrão nas outras LPs.
- **Idioma da página:** EN por padrão, com toggle EN | PT funcional no header (`js/i18n.js`, mesma mecânica e chave `vc_lang` da homepage).

## 2. Currículo (13 aulas — fonte da verdade)

Fundamentos (1–8): 01 How ZBrush Works - Canvas, Edit Mode and Tools · 02 Advanced Navigation and Sculpting Setup · 03 Subdivision and Essential Brushes · 04 Masks and Polygroups · 05 Gizmo, Transpose and Canvas Setup · 06 SubTools and Symmetry · 07 DynaMesh and Resolution · 08 ZRemesher and Polypaint.
Projeto final (9–12): Cute Mushroom — Part 1 Blocking · Part 2 Shaping and Face · Part 3 Details and Polypaint · Part 4 Render and Export.
Bônus (13): The Cartoon Outline Look — acabamento de desenho 2D com contorno cartoon, direto no ZBrush (o look da arte de capa).

REGRA DE COPY (aula bônus): NUNCA descrever a técnica ou o workflow do outline em nenhum texto do site (nada de duplicação, normais ou qualquer passo). A copy vende o RESULTADO ("that hand-drawn cartoon look, straight inside ZBrush"); o como é segredo do curso.

## 3. Mapa de arquivos

```
intro-to-zbrush-mushroom/
├── index.html        ← página completa, seções com <!-- SECTION: nome -->
├── css/styles.css    ← tokens no :root; base copiada do template das LPs
├── js/main.js        ← reveal, menu mobile, sticky CTA, guard do vídeo. NÃO EDITAR (compartilhado).
├── js/i18n.js        ← toggle EN | PT: dicionário [seletor, EN, PT], localStorage (vc_lang)
├── js/inside.js       ← troca da imagem principal do "lesson player" da seção inside (só esta página). Pode editar.
├── js/tracking-params.js ← auto-tag de origem + repasse ao checkout. NÃO EDITAR (compartilhado).
├── images/           ← Hero_Mushroom.mp4 (turntable comprimido), poster 800x800, render 600x600
└── fonts/            ← Inter e Outfit woff2 (400/500/600/700)
```

Seções do index.html na ordem: header (réplica root, NÃO ALTERAR) · hero (banda vermelho-tijolo, vídeo turntable) · studios (NÃO ALTERAR) · modules (2 blocos: Foundations 8 cards + Final Project 4 cards + card bônus 13 full-width `module-card--bonus`) · inside (`#inside-player`: UMA moldura escura estilo reprodutor com as 3 screenshots ao mesmo tempo: a do cogumelo (Aula 09) é a principal, grande; as outras duas são miniaturas ao lado (desktop) ou abaixo (mobile) e trocam de lugar com a principal ao clicar. Decisão do Vini em 2026-10-07. SEM botão de play de propósito: não há vídeo real; se vier um clipe de aula, aí entra um play verdadeiro) · identity (banda vermelha: método para iniciantes) · instructor (NÃO ALTERAR, compartilhado) · pricing ($19) · next-steps (funil: stylized + mentoria, cards com arte de capa `next-steps__media`) · discord (banner da comunidade: banda azul + pattern, logo do Discord recolorida em `--color-blue`, link externo https://discord.gg/MuEwrCS46r — autorizado como exceção extra de destino, junto com next-steps) · faq (6 `<details>`) · final-cta · footer (réplica, NÃO ALTERAR) · sticky-cta mobile.

## 4. Design tokens (NUNCA alterar sem autorização do Vini)

Root vinicavalcanti.com (imutáveis): laranja `#EF7722`/hover `#d9661b`/soft `#FFF2E7`/grad `#F9A335`; azul `#0CA6DF`/hover `#0995c9`/soft `#EFF8FD`/grad `#7ACEEE`; bg `#FCFBF8`; texto `#060606`; body `#2b2b2b`. Inter (body) + Outfit (display) · radius 28/32px · botões pill.

Específicos deste curso (sampleados do chapéu vermelho-tijolo da arte do cogumelo):
- `--color-navy: #A63A2B` (base) · `--color-navy-deep: #7E2418` · `--color-navy-light: #C25441`
- Nota: os nomes continuam `--color-navy*` por compatibilidade com o CSS compartilhado entre cursos; os valores são do Mushroom.

## 5. O que NÃO pode ser alterado

- Paleta, tipografia, radius, sombras (tokens do :root). Header, footer, studios e instructor (réplicas compartilhadas). `js/main.js` e `js/tracking-params.js`.
- Estrutura de pastas e caminhos relativos.
- CTA: todo link de compra aponta para o checkout Hotmart deste produto (com `sck=lp_mushroom`) ou âncora `#pricing`.
- Honestidade: sem countdown, sem vagas falsas, sem garantia de emprego/renda. A FAQ que avisa que o curso está incluído no Stylized e na Mentoria é INTENCIONAL (evita compra duplicada) — não remover.
- REGRA CRÍTICA do i18n: qualquer edição de texto no `index.html` DEVE ser espelhada no valor EN correspondente do `js/i18n.js` (e a tradução PT atualizada), senão o toggle sobrescreve a edição. Nunca renomear a chave `vc_lang` nem reescrever o mecanismo.
- EXCEÇÃO DOCUMENTADA (analytics): a página NÃO carrega fbevents.js — o PageView do Meta Pixel sai por image pixel direto dentro da trava de domínio de produção (o motor de inferência do fbevents gerava InitiateCheckout falso). Todo evento de funil nasce na integração nativa da Hotmart. NÃO reintroduzir fbevents.js/fbq. GA4 (gtag.js) no head é a exceção padrão de analytics.

## 6. Promoção ativa

- Cupom **ZBRUSH10** (10% off, "por tempo limitado" — promoção REAL autorizada pelo Vini em 2026-08-09, não é urgência falsa). Elementos: `.hero__promo` (pill no hero) e `.promo-banner` (card no pricing) + 3 entradas i18n. Quando a promoção acabar, remover esses elementos E as entradas i18n correspondentes nas DUAS LPs (esta e a do ZBrush for Stylized Characters).

## 7. Pendências

- [x] Checkout real configurado: `O107028008C` em todos os CTAs (hero, identity, pricing, final-cta, sticky-cta). Página liberada para divulgação.
- [x] Artes oficiais aplicadas: capa quadrada 600x600 (identity + og:image + seções "Also included" das outras LPs) e capa wide 800x500 (card da home). O poster do vídeo segue sendo frame extraído (mesma proporção do vídeo, intencional).
- [x] Seção "inside" adicionada com os 3 screenshots anotados das aulas.
- [ ] OG image dedicada 1200×630 (gerar a partir da capa quadrada oficial).

## Ícones, rodada 2 (2026-10-15, padrão do site: ver seção 9 do AI-STUDIO.md da raiz)

- Hero: ícone direto nos badges (14px, 15px em 640px+) alternando laranja/azul via `.badge--ico-orange|blue`: chart-bar (nível), subtitles (EN/PT), play-circle (13 lessons), cube (ZBrush). Eyebrow "Course" sem ícone. Laranja sobre a banda vermelha ficou legível por causa do fundo claro do badge.
- Pricing: lista com check-circle laranja direto (20px) no lugar do "✓" via CSS; badges com infinity (Lifetime) e subtitles (EN · EN/PT).
- Já existiam: pills do instrutor, next-steps (bolhas md), Discord (marca oficial via Simple Icons), rodapé.
- Mantidos sem ícone: números dos 13 cards de aula, "+" do FAQ, studios, player de screenshots.
- REGRA i18n: texto que divide o elemento com um ícone fica em `span.pill__text` e o seletor do i18n.js aponta para ele (hero badges 2, 3 e 4, badges do pricing, 7 itens da lista).

## Header e foto (2026-10-22)
- Botão Members Area é LARANJA em todo o site (override `.btn--members` no fim do CSS); o header continua réplica do root. Motivo: o hero da home ficou azul e o botão azul ficava repetitivo.
- Foto do Vini limitada a 18rem (mobile) / 19rem (768px+) / 21rem (1024px+), centralizada na coluna (override no fim do CSS). Antes ocupava a coluna inteira.
- Preço promocional (2026-11-12): hero, pricing e sticky mostram `<s class="price-old">$19</s>$17.10` com a nota "with ZBRUSH10 · …" (i18n). Ao encerrar o cupom, remover o `<s>`, voltar $19 e as notas originais. Regra geral na seção 11 do AI-STUDIO.md da raiz.
- Botão copiar cupom (2026-11-12): ZBRUSH10 é `button.copy-code` na nota de preço do hero, no selo "Limited time" (`.hero__promo`, agora com flex-wrap), no banner e na nota do pricing e na barra fixa do celular (`.copy-code--xs` ao lado do rótulo). "One-time" usa hífen não separável (&#8209;) nas notas. Markup dentro das strings EN/PT do i18n; script no fim do `js/main.js`. Regra geral na seção 12 do AI-STUDIO.md da raiz.
- Checkout por cima da página (2026-11-28, links da Hotmart autorizados pelo Vini): os 5 links pay.hotmart.com levam `checkoutMode=2` e `offDiscount=ZBRUSH10` (cupom já aplicado no checkout; conferido no checkout real). No desktop o clique abre o checkout num overlay com iframe (`#checkout-modal`, fechar por botão, Esc ou fundo); no celular o link abre normalmente. `js/checkout.js` é o arquivo compartilhado (idêntico nas 5 LPs). Sem o widget oficial da Hotmart (apaga os links se o health check falhar). Regra geral na seção 14 do AI-STUDIO.md da raiz. Quando o cupom ZBRUSH10 acabar, remover `offDiscount=ZBRUSH10` dos links.

## 2026-12-29: mobile checkout overlay
`js/checkout.js` no longer skips phones: every `pay.hotmart.com` link opens the overlay on any screen; up to 600px it is a floating white card over a dimmed backdrop, same size as the Studios lightbox (styles at the end of `../../css/motion.css`) and the phone back button closes it. The Hotmart URLs, the coupon and `sck` did not change. See section 14 of the root AI-STUDIO.md.

## 2026-12-31: All Access card and menu link
Owner request ("colocar nas LPs e menu"). After the pricing card, inside `#pricing`, there is now the All Access subscription card (`#all-access`, `.allaccess.allaccess--narrow`): the same subscription sold on the home and on the Studios site (Hotmart product "Vini Cavalcanti Studios · All Access", checkout `S109317456P`; offers yearly `xecxklbk`, monthly `xzqh6wwv`). Its two links open through `js/checkout.js` like the course CTA. Styles live in `../../css/allaccess.css`; the 11 strings are mirrored in `js/i18n.js`. The header and the mobile menu gained an "All Access" link to `../../#all-access`. Only say what the owner said about it: every course in the school plus Vini Cavalcanti Studios. The course's own CTA, price and coupon did not change. See section 23 of the root AI-STUDIO.md.
