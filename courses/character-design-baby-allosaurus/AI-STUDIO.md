# AI-STUDIO.md — Character Design: Baby Allosaurus Landing Page

Instructions for any AI (Google AI Studio, Claude, etc.) editing this project. Read fully before touching any file.

## 1. Overview

- **What**: Sales landing page for the course "Character Design: Baby Allosaurus" by Vini Cavalcanti (vinicavalcanti.com).
- **Goal**: Convert visitors into buyers via Hotmart checkout.
- **Audience**: Beginner and intermediate character artists (international, English-speaking).
- **Primary CTA**: `https://pay.hotmart.com/M105761103N` — every conversion link on the page points here. Do not add other destinations.
- **Offer**: $49, one-time, lifetime access, 15-day money-back guarantee.
- **Course facts**: 7h30min, 4 modules, EN with PT subtitles, ZBrush + Blender, Beginner/Intermediate.
- **Page language**: EN by default, with a working EN | PT toggle in the header (`js/i18n.js`, same mechanism and `vc_lang` localStorage key as the homepage — the language persists across pages). The HTML copy stays in English; PT lives only in the i18n dictionary.
- **Modules**: 01 Foundations — Storytelling and Character Design · 02 ZBrush — Blockout and Chibi Proportions · 03 ZBrush — Sculpting, Detailing, and Expression · 04 Final Render — Lighting, Scene, and Visual Storytelling.
- **Bonuses**: Reference sheet pack, Custom brush pack, HDRI lighting pack (sunset), 30% off TopoGun 3 Perpetual License.

## 2. File map

```
character-design-baby-allosaurus/
├── index.html      — all markup; sections marked with <!-- SECTION: name -->
├── css/styles.css  — all styles; sections marked with /* SECTION: name */
├── js/main.js      — scroll-reveal + sticky CTA + mobile menu (shared with other LPs; DO NOT EDIT)
├── js/i18n.js      — EN | PT toggle: [selector, EN, PT] dictionary, persists in localStorage (vc_lang)
├── images/         — webp assets + hero mp4
├── fonts/          — Inter + Outfit woff2 (400/500/600/700)
└── AI-STUDIO.md    — this file
```

HTML sections in order: header, hero, studios, modules, identity, bonuses, instructor, pricing, faq, final-cta, footer, sticky-cta.

## 3. Design tokens (IMMUTABLE)

Defined in `:root` of `css/styles.css`. **Never change these values without explicit authorization from Vini.**

Root palette (from vinicavalcanti.com): orange `#EF7722` / hover `#d9661b` / soft `#FFF2E7` / grad-end `#F9A335`; blue `#0CA6DF` / hover `#0995c9` / soft `#EFF8FD` / grad-end `#7ACEEE`; bg `#FCFBF8`; text `#060606`; body `#2b2b2b`.

Course-specific sunset tokens (sampled from the Baby Allosaurus ad set): `--color-navy: #7A4E62` (mauve), `--color-navy-deep: #443049` (dusk purple), `--color-navy-light: #C77A56` (sunset glow). Variable names are kept as "navy" for template compatibility; only the values are course-specific. Gradients run deep (top) to light (bottom), matching the ads.

Typography: Inter (sans), Outfit (display). Radii: 28px cards, 32px large cards, pill buttons. Fox logo always in header.

## 4. What CAN be edited

- Text copy inside sections (keeping tone: direct, confident, no hype).
- Image files in `images/` (keep same dimensions and relative paths `./images/...`).
- FAQ questions/answers.
- Order of the middle sections (modules, identity, bonuses) if requested.

## 5. What CANNOT be changed

- Design tokens, palette, typography, logo.
- Header, footer, studios strip, and instructor section (replicas of the root site).
- `js/main.js` (shared file).
- Folder structure and relative paths.
- CTA destination: all conversion links go to the Hotmart checkout above.
- Honesty rules: no fabricated urgency, no countdowns, no fake enrollment numbers, no job/income guarantees. Testimonials only if real and authorized.
- No inline CSS or JS. No base64 images. DOCUMENTED EXCEPTION: the Meta Pixel snippet in the `<head>` (analytics, id 999436976070756) is the standard exception to the no-inline-JS rule — do NOT remove it. The pages do NOT load fbevents.js: PageView is sent via a direct image pixel inside the production-hostname guard (fbevents' internal inference engine generated FALSE InitiateCheckout events on CTA clicks, immune to autoConfig=false and window.fbq wrappers). All funnel events (InitiateCheckout, Purchase) originate exclusively from Hotmart's native integration at pay.hotmart.com — do NOT reintroduce fbevents.js/fbq on the page.
- CRITICAL i18n RULE: any copy edit in `index.html` MUST be mirrored in the matching EN value in `js/i18n.js` (and its PT translation updated), otherwise the toggle silently overwrites the edit with the old string. Never rename the `vc_lang` key or rewrite the toggle mechanism.

## 6. Adding new sections

Copy the pattern:

```html
<!-- SECTION: my-section -->
<section class="section" id="my-section">
  <div class="container">
    <div class="section__head reveal">
      <span class="eyebrow eyebrow--orange">Eyebrow</span>
      <h2 class="h-display">Title</h2>
    </div>
    ...
  </div>
</section>
```

Available utilities: `.section`, `.section--compact`, `.section--orange`, `.section--navy`, `.section--pattern-light`, `.container`, `.grid-4`, `.card`, `.card--lg`, `.eyebrow--blue/--orange/--course`, `.badge--hero/--limited/--oneonone`, `.btn--primary/--inverse/--members/--sm`, `.reveal` (scroll animation), `.accent-orange`.

## 7. Pending items

- `images/Ad_Video_Timelapse.mp4` is ~90MB — must be compressed (H.264, CRF 26-28, no audio, `-movflags +faststart`, target 2-3MB) before launch.
- Real poster frame from the video (currently using `Cover.webp`).
- Dedicated OG image 1200×630 (currently using `Cover.webp`).

## Ícones (2026-10-15, padrão do site: ver seção 9 do AI-STUDIO.md da raiz)

Phosphor FILL inline (`svg.ph`), bolhas `.ico` laranja/azul alternadas. Nesta LP:
- Hero: ícone direto nos badges (14px, 15px em 640px+) alternando laranja/azul via `.badge--ico-orange|blue`: chart-bar (nível), subtitles (EN/PT), clock (7h30min), cube (ZBrush + Blender). Eyebrow "Course" sem ícone.
- Bônus: bolha `.bonus-card__icon ico ico--md`: images (reference sheets), paint-brush (brushes), lightbulb (HDRI lighting; NÃO usar sol com raios, motivo proibido), seal-percent (30% TopoGun). Laranja, azul, laranja, azul.
- Pricing: lista com check-circle laranja direto (20px) no lugar do "✓" via CSS; badges com infinity (Lifetime) e subtitles (EN · PT).
- Mantidos sem ícone: números 01-04 dos módulos, "+" do FAQ, studios.
- REGRA i18n: texto que divide o elemento com um ícone fica em `span.pill__text` e o seletor do i18n.js aponta para ele (hero badges 2 e 3, badges do pricing, 6 itens da lista).

## Header e foto (2026-10-22)
- Botão Members Area é LARANJA em todo o site (override `.btn--members` no fim do CSS); o header continua réplica do root. Motivo: o hero da home ficou azul e o botão azul ficava repetitivo.
- Foto do Vini limitada a 18rem (mobile) / 19rem (768px+) / 21rem (1024px+), centralizada na coluna (override no fim do CSS). Antes ocupava a coluna inteira.
- Checkout por cima da página (2026-11-28, links da Hotmart autorizados pelo Vini): os 5 links pay.hotmart.com levam `checkoutMode=2` (sem cupom nesta LP). No desktop o clique abre o checkout num overlay com iframe (`#checkout-modal`, fechar por botão, Esc ou fundo); no celular o link abre normalmente. `js/checkout.js` é o arquivo compartilhado (idêntico nas 5 LPs). Sem o widget oficial da Hotmart (apaga os links se o health check falhar). Regra geral na seção 14 do AI-STUDIO.md da raiz.

## 2026-12-29: mobile checkout overlay
`js/checkout.js` no longer skips phones: every `pay.hotmart.com` link opens the overlay on any screen; up to 600px it is a floating white card over a dimmed backdrop, same size as the Studios lightbox (styles at the end of `../../css/motion.css`) and the phone back button closes it. The Hotmart URLs, the coupon and `sck` did not change. See section 14 of the root AI-STUDIO.md.

## 2026-12-31: All Access card and menu link
Owner request ("colocar nas LPs e menu"). After the pricing card, inside `#pricing`, there is now the All Access subscription card (`#all-access`, `.allaccess.allaccess--narrow`): the same subscription sold on the home and on the Studios site (Hotmart product "Vini Cavalcanti Studios · All Access", checkout `S109317456P`; offers yearly `xecxklbk`, monthly `xzqh6wwv`). Its two links open through `js/checkout.js` like the course CTA. Styles live in `../../css/allaccess.css`; the 11 strings are mirrored in `js/i18n.js`. The header and the mobile menu gained an "All Access" link to `../../#all-access`. Only say what the owner said about it: every course in the school plus Vini Cavalcanti Studios. The course's own CTA, price and coupon did not change. See section 23 of the root AI-STUDIO.md.
