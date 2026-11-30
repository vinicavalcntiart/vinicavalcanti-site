# AI-STUDIO.md — Vini Cavalcanti Studios (/studios/)

Mini site do estúdio de animação do Vini, pedido em 30/11/2026 (via chat dos stories) e refeito no mesmo dia após o retorno dele ("não está ficando muito Blender Studio", "fonte escrita com cuidado", "linguagem de site, não de Instagram", "fundo chapado não funciona"). Referência de estrutura: studio.blender.org. Link discreto no rodapé da home ("Studios").

## Identidade e layout (v4, 30/11, após o retorno do Vini: "plágio do Blender Studio", "conteúdo lorem ipsum", "produções que não existem", "cursos da School")
Layout próprio, sem a anatomia do Blender Studio e sem conteúdo emprestado:
- Menu fixo de 64px em #1C1E22: logo, Studio · Project 01 · About · FAQ · School ↗, EN|PT, botão laranja "Join the waitlist"; hambúrguer abaixo de 980px.
- Hero tipográfico centralizado em #121416: logo grande (`images/logo-studios.svg`, 520px / 320px no celular), selo "Project 01 · In production", título Inter 800, uma frase, botão + link. Brilho laranja radial, textura de papel a 5% e a raposa do favicon como marca d'água (7%) no canto. SEM arte de personagem (a arte da mentoria saiu).
- Seções numeradas (01 a 05) alternando CLARAS (#F2F2F3 + textura `--st-noise`) e ESCURAS (#121416 / #1C1E22): 01 O estúdio (três fatos numerados), 02 Project 01 (quadro de status: formato, status, diário "Soon.", título/história/personagens "não públicos", lançamento "sem data"), 03 People (pedido do Vini, 30/11: "o estúdio é menos eu", "diminuir meu destaque"; bloco pequeno, título "Starting small.", uma frase, foto em P&B `images/founder-bw.webp` (recorte da foto da home sem a faixa de logos, gerada com canvas do Chromium) dentro de uma moldura branca inclinada com a raposa do favicon colada no canto; nome, cargo, titulações ("MA, Game Art Specialist", pedido do Vini em 30/11) e links School/ArtStation só na legenda; sem bio longa, sem créditos, que ficam na home), 04 Waitlist (FormSubmit), 05 FAQ em uma coluna (5 perguntas com resposta real). Rodapé com School e Contato.
- Tipografia: Inter 800 (self-hosted `fonts/inter-800.woff2`) nos títulos, Inter 400/500/600/700 no resto. Mansalva em UM detalhe: o "Soon." do quadro de status. Laranja #EF7722 = cor de ação.
- Linguagem de site, frases curtas, sem travessão. Fontes `space-grotesk.woff2` e `mansalva-400.woff2` continuam em `fonts/` (Space Grotesk não é usada aqui).
- LOGO: oficial em `images/logo-studios.svg` (enviada pelo chat dos stories em 30/11). FAVICON (30/11): `images/favicon-studios.svg` (raposa com contorno mais grosso; só nas páginas do Studios), com `favicon-studios-32.png` e `apple-touch-icon.png` (180x180, fundo #0B0B0C, raposa a 80%), gerados com canvas do Chromium. OG: `images/og-studios.png` (1200x630, logo sobre escuro). Não usar a raposa antiga do School.
- O que SAIU na v4 e não deve voltar sem pedido do Vini: portfólio pessoal com selo "Released" (não são produções do Studios), cartões de cursos e mentoria (são da School), "Production log" trancados, arte da mentoria no hero, cartões de imagem no estilo Blender.

## O que pode e o que não pode aparecer
- PODE: estúdio independente do Vini; primeiro projeto é um curta 3D já em produção; feito às claras, do primeiro esboço ao render final; fatos do Vini já publicados na home.
- NÃO PODE: preço, assinatura, plataforma de pagamento, história, personagem inteiro, data, cronograma, referências de modelo de negócio, equipe que não existe. Qualquer frase nova precisa de aprovação do Vini.

## i18n e regras
- EN/PT no `js/main.js` (`STR`), aplicado por `data-i18n` / `data-i18n-ph`; mesma chave `vc_lang` do resto do site. Toda edição de texto: HTML (EN) + as duas entradas de `STR`.
- Sem bibliotecas; `main.js` cuida de idioma, header, menu, reveal e formulário. Imagens reutilizadas de `../images/`. Pixel da Meta e GA4 iguais às outras páginas.
