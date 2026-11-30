# AI-STUDIO.md — Vini Cavalcanti Studios (/studios/)

Página teaser do estúdio de animação do Vini, pedida em 30/11/2026 (via chat dos stories): "soon", explicando como o estúdio vai funcionar sem contar demais, com lista de espera. Link discreto a partir do rodapé da home ("Studios").

## Identidade (própria do Studios, aprovada pelo Vini em 29/11; separada do School)
- Fundo preto chapado #0B0B0C, sem pattern de triângulos, sem brilho, sem creme.
- Título escrito à mão em Mansalva (self-hosted em `fonts/mansalva-400.woff2`, latino), grande e inclinado (-3°), uma palavra em laranja #EF7722.
- Texto em Inter, branco #F4F1EC com apoio cinza #9C9AA3; azul #0CA6DF só numa palavra-chave ("independent"/"independente").
- Frases soltas com seta laranja desenhada à mão (SVG inline, três setas levemente diferentes). Nada de pilha de cartões iguais.
- Fecho "soon." / "em breve." à mão, em laranja.
- Fonte da identidade: repositório `vinicavalcntiart/workbenchMA`, ramo `cerebro`, `stories/kit/logo-studios/IDENTIDADE-STUDIOS.md`; referência visual `stories/kit/logo-studios/story-anuncio/story-info.html`. Este chat não teve acesso ao repositório; a página seguiu o resumo passado pelo chat dos stories.
- LOGO: o SVG oficial (`lapidada-final/logo-completa-negativo.svg`) ainda não foi colocado. O cabeçalho usa um wordmark provisório em Mansalva (`.st-logo`). Quando o SVG chegar, trocar o conteúdo de `.st-logo` pelo SVG inline (ou `<img>`), mantendo o link para `./`.

## Estrutura (referência: studio.blender.org, pedida pelo Vini em 30/11)
Adaptada da home do Blender Studio: statement do estúdio no topo + convite; "films." com uma entrada (nome genérico "short film #1", selo de status "in production", frase aprovada, nota de que título/história/personagens ficam guardados); "made in the open." (frase aprovada + "do primeiro esboço ao render final" + "production log: first entry soon"); "who's behind it." (fatos já publicados na home); "want to be the first to know?" (lista de espera, o equivalente ao Join do Blender); fecho "soon.". Menu com âncoras films / made in the open / join (some no celular). Sem assinatura, sem preços, sem equipe inventada.

## O que pode e o que não pode aparecer
- PODE (frases aprovadas no story): "it's my own animation studio. independent, from scratch." / "the first project is a 3D short film, already in production." / "and it's made in the open. you'll see every step."
- NÃO PODE: preço, assinatura, plataforma de pagamento, história, personagem inteiro, data, cronograma, referências de modelo de negócio. Qualquer frase nova precisa de aprovação do Vini.

## Lista de espera
- Formulário FormSubmit, o mesmo serviço do formulário de contato da home, para `contact@vinicavalcanti.art` (assunto "Studios waitlist", template tabela, campos email, source, language). AJAX em `js/main.js`; sem JS o POST normal funciona e volta para `/studios/?joined=1`, que mostra o estado "você está na lista".
- Honeypot `_honey`. Sem serviço novo, sem cadastro.
- Para trocar o destino, editar o `action` do form e o `ENDPOINT` do js (o e-mail precisa estar ativado no FormSubmit).

## i18n
- EN/PT no próprio `js/main.js` (objeto `STR`), mesma chave `vc_lang` do resto do site, então o idioma escolhido na home vale aqui. Toda edição de texto precisa ser feita no HTML (EN) e nas duas entradas de `STR`.

## Regras
- Sem JS pesado, sem bibliotecas, sem imagens pesadas. Mansalva e Inter são self-hosted.
- Não reaproveitar tokens/pattern da home. O `../fonts/` é compartilhado.
- Pixel da Meta e GA4 iguais às outras páginas.
