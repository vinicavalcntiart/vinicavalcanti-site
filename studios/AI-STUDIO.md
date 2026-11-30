# AI-STUDIO.md — Vini Cavalcanti Studios (/studios/)

Mini site do estúdio de animação do Vini, pedido em 30/11/2026 (via chat dos stories) e refeito no mesmo dia após o retorno dele ("não está ficando muito Blender Studio", "fonte escrita com cuidado", "linguagem de site, não de Instagram", "fundo chapado não funciona"). Referência de estrutura: studio.blender.org. Link discreto no rodapé da home ("Studios").

## Identidade e layout (v6, 30/11, pedido do Vini: "a v2 foi um dos melhores designs, blendear com a última versão")
- DESIGN da v2 + CONTEÚDO da v4 + Outfit no lugar da Space Grotesk (que ele achou "horrível e genérica"). A v5 ("parede de estúdio", papel e pincel) ficou no ar por minutos e foi substituída.
- Paleta v2: preto profundo `--st-bg0` #0B0B0C, cartões #17171A / #121214 com borda fina rgba(244,241,236,.08) e sombra, texto #F4F1EC, cinza #9C9AA3, laranja #EF7722 como única cor de destaque. Grão sutil só no hero e no pôster.
- Cabeçalho SIMPLES e estático (pedido do Vini, 30/11: "prefiro o header anterior", o da versão de papel): logo oficial 52px, menu com sublinhado laranja no hover, EN|PT em pílula, SEM botão; hambúrguer abaixo de 980px. O botão de waitlist fica no hero e na seção 05.
- RABISCOS À MÃO (pedido do Vini, 30/11: "elementos de sketches como se alguém tivesse desenhado no site, com setas"): SVGs inline laranja com filtro áspero `#st-rough` (feTurbulence + feDisplacementMap, definido no topo do body), traço 2.6, que se desenham quando entram na tela (`.is-drawn` via IntersectionObserver no `js/main.js`). Lugares: seta "no spoilers yet" apontando para o pôster (some no empilhado), seta "start here" para o cartão 01, círculo em volta de "In production" (ancorado no texto), seta do "Soon." para o formulário (some no empilhado) e rabisco laranja sob "animation studio" no h1 (`.st-scribble`, dentro da string do i18n). Anotações em Mansalva 1.25rem (chaves sk1/sk2/sk3 no i18n). Não multiplicar: são seis e bastam.
- Hero em duas colunas: esquerda logo (360px), selo em pílula com ponto laranja, título Outfit 700, parágrafo, botão laranja + botão fantasma; direita o PÔSTER MISTERIOSO (`.st-poster`: moldura 2:3 escura com grão, "01" no canto, "?" gigante quase invisível, barra "Project 01 · In production"; flutua 8px). Nada do filme aparece porque nada é público.
- Seções com borda superior fina, alternando #0B0B0C / #121214 / #17171A: 01 O estúdio (três fatos em cartões numerados 01/02/03), 02 Project 01 (cinco cartões de status: formato, status, diário "Soon", título/história/personagens, lançamento), 03 People (Vini, 30/11: "minha foto está com muito destaque, principalmente no mobile, já falei que não quero isso": texto primeiro e depois uma BYLINE com miniatura P&B de 96px na moldura, raposa pequena, nome, cargo, titulações e pílulas School/ArtStation; nunca foto grande, nunca antes do texto), 04 FAQ (barras escuras com "+"), 05 Waitlist (título, frase, "Soon." GRANDE em Mansalva, formulário em cartão escuro). Rodapé preto.
- Tipografia: Outfit 700 nos títulos, botões, rótulos e cartões; Inter no corpo. Mansalva em UM lugar: o "Soon." da waitlist.
- Linguagem de site, frases curtas, sem travessão. `inter-800.woff2` e `space-grotesk.woff2` continuam em `fonts/` mas não são usadas aqui.
- LOGO: oficial em `images/logo-studios.svg`. FAVICON: `images/favicon-studios.svg` + `favicon-studios-32.png` + `apple-touch-icon.png` (180x180, fundo #0B0B0C, raposa a 80%). OG: `images/og-studios.png`. Não usar a raposa antiga do School.
- O que SAIU na v4 e não deve voltar sem pedido do Vini: portfólio pessoal com selo "Released", cartões de cursos e mentoria (são da School), "Production log" trancados por etapa, arte da mentoria no hero, cartões de imagem no estilo Blender.

## O que pode e o que não pode aparecer
- PODE: estúdio independente do Vini; primeiro projeto é um curta 3D já em produção; feito às claras, do primeiro esboço ao render final; fatos do Vini já publicados na home.
- NÃO PODE: preço, assinatura, plataforma de pagamento, história, personagem inteiro, data, cronograma, referências de modelo de negócio, equipe que não existe. Qualquer frase nova precisa de aprovação do Vini.

## i18n e regras
- EN/PT no `js/main.js` (`STR`), aplicado por `data-i18n` / `data-i18n-ph`; mesma chave `vc_lang` do resto do site. Toda edição de texto: HTML (EN) + as duas entradas de `STR`.
- Sem bibliotecas; `main.js` cuida de idioma, header, menu, reveal e formulário. Imagens reutilizadas de `../images/`. Pixel da Meta e GA4 iguais às outras páginas.
