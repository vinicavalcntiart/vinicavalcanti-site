# AI-STUDIO.md — Vini Cavalcanti Studios (/studios/)

Mini site do estúdio de animação do Vini, pedido em 30/11/2026 (via chat dos stories) e refeito no mesmo dia após o retorno dele ("não está ficando muito Blender Studio", "fonte escrita com cuidado", "linguagem de site, não de Instagram", "fundo chapado não funciona"). Referência de estrutura: studio.blender.org. Link discreto no rodapé da home ("Studios").

## Identidade (própria do Studios, separada do School)
- Fundos escuros em camadas: #0B0B0C, #121214, #17171A (seções alternadas, divisões finas), vinheta laranja discreta atrás do hero e da faixa final, grão sutil (SVG feTurbulence em `--st-grain`). Nada de preto chapado no site inteiro e nada do pattern de triângulos do School.
- Títulos em Space Grotesk 700 (variável, self-hosted em `fonts/space-grotesk.woff2`), texto em Inter. Mansalva (`fonts/mansalva-400.woff2`) em UM único momento: a assinatura "Soon." / "Em breve." na faixa da lista de espera. Não espalhar a letra à mão.
- Laranja #EF7722 = cor de ação (botões, eyebrows, destaques, status). Azul #0CA6DF só em detalhes (nível dos cursos). Branco #F4F1EC, cinza #9C9AA3 / #6F6D75.
- Linguagem de site: maiúsculas normais, frases institucionais curtas, sem tom de legenda de Instagram, sem travessões.
- LOGO: o SVG oficial (`logo-completa-negativo.svg`, raposa lapidada + nome, do repositório workbenchMA) ainda não chegou. Espaços reservados: `.st-logo` no menu (~200px) e `.st-hero__logo` no hero (~420px), hoje com wordmark em texto. Quando o SVG chegar, trocar o conteúdo desses dois elementos pelo SVG inline (ou `<img>`), mantendo o link `#top` no menu. Não usar a raposa antiga do School.

## Estrutura (studio.blender.org adaptado)
1. Header fixo: logo, links The Film / Production Log / Training / About / FAQ / School, EN|PT, botão "Join the waitlist"; hambúrguer abaixo de 980px.
2. Hero de largura cheia: logo grande, selo "Project 01 · In production", título "An independent animation studio by Vini Cavalcanti.", apoio "Our first 3D short film is in production. And you can follow every step.", botões; "pôster secreto" = moldura de cinema escura com grão, "01" e "?" (sem arte, sem a raposa).
3. The Film: frase aprovada + 4 fatos (formato, status, feito às claras, estúdio).
4. Production Log: 7 cartões (Story, Character design, Sculpt, Texture & lookdev, Groom, Animation, Render), todos com cadeado e "Unlocks soon"; hover: cadeado balança e aparece "Join the waitlist to see it first". Sem datas, sem meses, sem cronograma.
5. Training: cartões dos 4 cursos do site + mentoria, com link para as LPs. Título "Learn while you watch."
6. About the Studio: Vini (fatos já publicados na home: Senior 3D Character Artist, 10+ anos, Wingfeather Saga, Endstar, PUGA), foto `about_vini_photo.webp`, faixa rolante com as artes do portfólio da home. Sem equipe inventada.
7. FAQ em acordeão (`<details>`), 4 perguntas.
8. Faixa "Join the Waitlist": FormSubmit para contact@vinicavalcanti.art (assunto "Studios waitlist"), AJAX em `js/main.js`, sem JS volta com `?joined=1#join`; sucesso com check animado. Assinatura "Soon." em Mansalva.
9. Rodapé: nome, "A studio by Vini Cavalcanti.", links School/Courses/Mentorship/Contact, redes (Instagram, ArtStation, LinkedIn).

## O que pode e o que não pode aparecer
- PODE: estúdio independente do Vini; primeiro projeto é um curta 3D já em produção; feito às claras, do primeiro esboço ao render final; fatos do Vini já publicados na home.
- NÃO PODE: preço, assinatura, plataforma de pagamento, história, personagem inteiro, data, cronograma, referências de modelo de negócio, equipe que não existe. Qualquer frase nova precisa de aprovação do Vini.

## i18n e regras
- EN/PT no `js/main.js` (`STR`), aplicado por `data-i18n` / `data-i18n-ph`; mesma chave `vc_lang` do resto do site. Toda edição de texto: HTML (EN) + as duas entradas de `STR`.
- Sem bibliotecas; `main.js` cuida de idioma, header, menu, reveal e formulário. Imagens reutilizadas de `../images/`. Pixel da Meta e GA4 iguais às outras páginas.
