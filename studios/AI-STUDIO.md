# AI-STUDIO.md — Vini Cavalcanti Studios (/studios/)

Mini site do estúdio de animação do Vini, pedido em 30/11/2026 (via chat dos stories) e refeito no mesmo dia após o retorno dele ("não está ficando muito Blender Studio", "fonte escrita com cuidado", "linguagem de site, não de Instagram", "fundo chapado não funciona"). Referência de estrutura: studio.blender.org. Link discreto no rodapé da home ("Studios").

## Identidade e anatomia (v3, 30/11, após o retorno do Vini: "nada a ver com o Blender Studio", "fundo chapado feio")
Anatomia copiada do studio.blender.org (medida num navegador em 30/11), com a identidade do Studios por cima:
- Menu fixo de 64px em #1C1E22: logo, Film · Production Log · Training · Work · About · FAQ · School, EN|PT, botão laranja "Join the waitlist"; hambúrguer abaixo de 980px.
- Hero de largura cheia (600px) com UMA arte grande (`images/hero-art.webp` e `hero-art-mobile.webp`, recortes da arte da mentoria, feitos com canvas do Chromium a partir de `mentorship/.../NewBanner.webp`), degradê escuro da esquerda para a direita, título Inter 800, parágrafo 18px, botão laranja, nota pequena. Selo "Project 01 · In production".
- Faixas alternando CLARAS (#F2F2F3 com textura de papel em SVG, `--st-noise`) e ESCURAS (#121416 / #1C1E22). Nunca a página inteira preta.
- Cabeçalho de seção em 2 colunas: título Inter 800 ~42px com a 2ª parte em cinza (`.st-head__soft`), parágrafo 18px à direita com trecho em negrito.
- Cartões ricos: imagem 16:9 no topo, raio 8px, kicker em cinza, título 18px/700, resumo, rodapé com data e pílula. Nos cursos, avatar redondo do Vini (`images/vini-avatar.webp`) sobreposto na imagem e meta "COURSE · BEGINNER".
- Latest updates (clara): 1º cartão real "Vini Cavalcanti Studios is born" (29/11, imagem = espaço da logo), depois "Production log #1/#2/#3" com imagem escurecida e desfocada, cadeado (balança no hover) e pílula "SOON". Sem datas futuras, sem etapas com mês.
- Training (escura): 4 cursos + mentoria + cartão "All courses". Selected work (clara): 4 artes do portfólio com pílulas "RELEASED" só em trabalhos publicados (Wonderbox/PUGA, Slide Stars) e "PORTFOLIO" nas peças pessoais. People (escura): só o Vini (foto redonda em P&B, cargo, bio). Waitlist: arte desfocada e colorida ao fundo + cartão de vidro com o FormSubmit. FAQ (escura, #1C1E22) em 2 colunas, barras arredondadas que abrem. Rodapé escuro.
- Tipografia: Inter 800 (self-hosted em `fonts/inter-800.woff2`) nos títulos, Inter 400/500/600/700 no resto. Mansalva em UM detalhe: o "Soon." da nota do hero. Laranja #EF7722 = cor de ação (no lugar do azul do Blender). Verde só na pílula "Released".
- Linguagem de site, maiúsculas normais, frases institucionais curtas, sem travessão. Fontes `space-grotesk.woff2` e `mansalva-400.woff2` continuam em `fonts/` (Space Grotesk não é mais usada aqui).
- LOGO: oficial em `images/logo-studios.svg` (cópia compacta do `logo-completa-negativo.svg` do kit, enviada pelo chat dos stories em 30/11; raposa lapidada em preto com contorno branco + "Vini Cavalcanti studios" à mão, para fundo escuro). Usada no menu (200px, 150px no celular), no hero (420px, 300px no celular) e no cartão "Studios is born". FAVICON (30/11): `images/favicon-studios.svg` (raposa com contorno mais grosso, enviada pelo chat dos stories; só nas páginas do Studios), com `favicon-studios-32.png` (fallback) e `apple-touch-icon.png` (180x180, fundo #0B0B0C, raposa a 80%), os dois gerados com canvas do Chromium a partir do SVG. Não usar a raposa antiga do School.

## O que pode e o que não pode aparecer
- PODE: estúdio independente do Vini; primeiro projeto é um curta 3D já em produção; feito às claras, do primeiro esboço ao render final; fatos do Vini já publicados na home.
- NÃO PODE: preço, assinatura, plataforma de pagamento, história, personagem inteiro, data, cronograma, referências de modelo de negócio, equipe que não existe. Qualquer frase nova precisa de aprovação do Vini.

## i18n e regras
- EN/PT no `js/main.js` (`STR`), aplicado por `data-i18n` / `data-i18n-ph`; mesma chave `vc_lang` do resto do site. Toda edição de texto: HTML (EN) + as duas entradas de `STR`.
- Sem bibliotecas; `main.js` cuida de idioma, header, menu, reveal e formulário. Imagens reutilizadas de `../images/`. Pixel da Meta e GA4 iguais às outras páginas.
