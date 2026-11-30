# AI-STUDIO.md — Vini Cavalcanti Studios (/studios/)

Mini site do estúdio de animação do Vini, pedido em 30/11/2026 (via chat dos stories) e refeito no mesmo dia após o retorno dele ("não está ficando muito Blender Studio", "fonte escrita com cuidado", "linguagem de site, não de Instagram", "fundo chapado não funciona"). Referência de estrutura: studio.blender.org. Link discreto no rodapé da home ("Studios").

## Identidade e layout (v5, 30/11, "parede de estúdio", depois do retorno do Vini: "ainda parece plágio do Blender, é o design")
- Nada de cabeçalho escuro fixo com botão, faixas cinza/escuro alternadas nem Inter pesada (as três coisas que lembravam o Blender Studio). O conteúdo da v4 ficou igual.
- Fundo: carvão QUENTE `--st-wall` #1B1917 com grão fixo (`body::before`, SVG feTurbulence a 6%). Seções alternam FOLHAS DE PAPEL (`.st-sheet`, #F4EEE3, raio 22px, sombra, grão multiply a 9%) e trechos direto na parede (`.st-wallsec`) com um cartão de papel dentro (quadro de status inclinado 1,2°, formulário inclinado -1°).
- Cabeçalho simples e estático (`.st-header`, z-index 5): logo 52px, menu com sublinhado laranja no hover, EN|PT em pílula, hambúrguer abaixo de 980px. Sem botão.
- Hero em duas colunas: texto à esquerda (selo, título com risco de pincel, parágrafo, botão pílula + link), logo grande à direita (520px, inclinada -3°) sobre um brilho laranja. No celular a logo vem antes do texto.
- Tipografia: Outfit 700 nos títulos, botões e números (fonte de display da marca, self-hosted em `fonts/outfit-700.woff2` e `outfit-500.woff2`), Inter 400/500/600/700 no corpo. Mansalva em UM detalhe: o "Soon." do quadro de status.
- Risco de pincel laranja (`--st-brush`, SVG com feDisplacementMap) como sublinhado dos títulos h1/h2 (`background-image` no `<span>` interno, `box-decoration-break: clone` para quebrar em linhas); separadores tracejados; numerais 1/2/3 grandes em laranja nos fatos; botões em pílula com sombra laranja.
- Seções: 01 O estúdio (folha), 02 Project 01 (parede + quadro de status em papel), 03 People (folha, foto P&B na moldura com a raposa), 04 Waitlist (parede + formulário em papel), 05 FAQ (folha, tracejados). Rodapé na parede.
- Linguagem de site, frases curtas, sem travessão. `inter-800.woff2` e `space-grotesk.woff2` continuam em `fonts/` mas não são usadas aqui.
- LOGO: oficial em `images/logo-studios.svg`. FAVICON: `images/favicon-studios.svg` + `favicon-studios-32.png` + `apple-touch-icon.png` (180x180, fundo #0B0B0C, raposa a 80%). OG: `images/og-studios.png`. Não usar a raposa antiga do School.
- O que SAIU na v4 e não deve voltar sem pedido do Vini: portfólio pessoal com selo "Released", cartões de cursos e mentoria (são da School), "Production log" trancados, arte da mentoria no hero, cartões de imagem no estilo Blender.

## O que pode e o que não pode aparecer
- PODE: estúdio independente do Vini; primeiro projeto é um curta 3D já em produção; feito às claras, do primeiro esboço ao render final; fatos do Vini já publicados na home.
- NÃO PODE: preço, assinatura, plataforma de pagamento, história, personagem inteiro, data, cronograma, referências de modelo de negócio, equipe que não existe. Qualquer frase nova precisa de aprovação do Vini.

## i18n e regras
- EN/PT no `js/main.js` (`STR`), aplicado por `data-i18n` / `data-i18n-ph`; mesma chave `vc_lang` do resto do site. Toda edição de texto: HTML (EN) + as duas entradas de `STR`.
- Sem bibliotecas; `main.js` cuida de idioma, header, menu, reveal e formulário. Imagens reutilizadas de `../images/`. Pixel da Meta e GA4 iguais às outras páginas.
