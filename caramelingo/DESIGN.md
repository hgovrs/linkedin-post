---
name: Caramelingo em cena
description: "Carrosséis jogáveis do Caramelingo: um campo saturado por feature, o Caramelo enorme, respostas em teclas creme e cenas do jogo em pixel art."
colors:
  cream: "#fff8ec"
  ink: "#1c1440"
  english: "#8ab5fb"
  spanish: "#fc9a8a"
  right: "#1f9d5a"
  right-field: "#dcfbe7"
  wrong: "#d8503f"
  wrong-field: "#ffe3de"
  lessons: "#7c5cff"
  lessons-deep: "#4327b8"
  night: "#42359c"
  night-deep: "#141137"
  game: "#13988c"
  game-deep: "#0a5262"
  karaoke: "#f0509b"
  karaoke-deep: "#8b2a9e"
  voices: "#ef5a4c"
  voices-deep: "#b32650"
  cards: "#ffcf4a"
  cards-deep: "#f8a51f"
  cards-accent: "#6a2fd0"
  false-friends: "#e23f6b"
  false-friends-deep: "#c92a63"
  mute: "#4a86ff"
  mute-deep: "#2a44b8"
  plane: "#1f97e4"
  plane-deep: "#0c5aa8"
  bugs: "#3b2a78"
  bugs-deep: "#150e30"
typography:
  title: {fontFamily: "Gabarito", fontSize: "164px", fontWeight: 900, lineHeight: 0.94, letterSpacing: "-0.028em"}
  key: {fontFamily: "Gabarito", fontSize: "62px", fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.02em"}
  phrase: {fontFamily: "Gabarito", fontSize: "56px", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.022em"}
  balloon: {fontFamily: "Gabarito", fontSize: "50px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.018em"}
  body: {fontFamily: "Gabarito", fontSize: "50px", fontWeight: 600, lineHeight: 1.16, letterSpacing: "-0.012em"}
  label: {fontFamily: "Gabarito", fontSize: "36px", fontWeight: 700, lineHeight: 1.1}
rounded:
  key: "36px"
  balloon: "44px"
  chip: "26px"
  tag: "20px"
spacing:
  margin: "60px"
  stack: "40px"
components:
  key: {backgroundColor: "{colors.cream}", textColor: "{colors.ink}", rounded: "{rounded.key}", padding: "18px 34px", width: "960px"}
  key-right: {backgroundColor: "{colors.right-field}", textColor: "{colors.ink}", rounded: "{rounded.key}"}
  key-wrong: {backgroundColor: "{colors.wrong-field}", textColor: "#6b2a34", rounded: "{rounded.key}"}
  balloon: {backgroundColor: "{colors.cream}", textColor: "{colors.ink}", rounded: "{rounded.balloon}", padding: "28px 38px"}
---

# Design System: Caramelingo em cena

## Overview

**Creative North Star: "Vem testar comigo"**

O autor abre a oficina do app e chama para ajudar. Seis telas: a chamada, o app em ação, como eu fiz, frases para levar,
quem eu procuro e a missão. A
identidade é a das artes da App Store do Caramelingo no volume máximo: cor cheia, Caramelo grande, telas inclinadas
com um pedaço saltando para fora e as cenas do jogo como imagem principal.

**A Regra dos Dois Segundos.** Cada página tem uma ação ou uma informação. O leitor sabe o que fazer antes de ler tudo.

## Colors

**A Regra da Cor da Feature.** Cada feature tem um campo próprio, sempre o mesmo, em gradiente radial com grade de
pontos: violeta (lições e próxima versão), índigo com ouro (inglês e espanhol, à noite), verde-água (jogo), magenta
(karaokê), coral (vozes), amarelo com tinta (cards), rosa (falsos amigos), azul (sem áudio), azul-céu (sem internet) e
índigo com rosa neon (caça aos bugs). A página de erro usa o coral.

O destaque do título muda com o campo e fica em uma ideia só. EN é sempre azul-claro e ES é sempre salmão, como nas
pílulas da App Store. Verde e vermelho só aparecem em certo e errado, sempre com ícone.

## Typography

Gabarito variável (OFL), hospedada em `assets/fontes/`: a voz arredondada e pesada das artes do app. DM Mono (OFL) só
para código e dados reais. O título usa o
maior corpo que cabe em 960 px, até 176 px. Frases em inglês e espanhol têm pelo menos 46 px; rótulos, 36 px.

## Layout

Página de 1080×1350, margem de 60 px. No alto, barras de progresso como as da lição, o nome da feature com sol (manhã)
ou lua (noite) e "N de 14". Os blocos se empilham a 40 px um do outro, na ordem da leitura. Opções ficam embaixo, perto
do polegar. O Caramelo ocupa entre um quarto e metade da página.

## Components

- **Selo "Acabei de publicar":** etiqueta amarela inclinada com um foguete, em toda capa, sem cobrir texto.
- **Prova de "como eu fiz":** painel escuro em DM Mono com código, planta do mapa, receita, commits, pull requests ou
  arquivo real; tempos do karaokê em barras, sem letra; a mesma tela no iPhone, no Android e no navegador. O trecho que
  importa vai em amarelo. O título já diz do que se trata, sem sobretítulo. Trecho cortado leva "…".
- **Procuro:** a frase diz a tarefa de poucos minutos ("para jogar a primeira fase") e três linhas com visto verde dizem
  quem. A primeira é sempre "Quer aprender inglês ou espanhol", a segunda fala de quem já usa apps e a terceira muda com a
  feature, com humor.
- **Tecla:** resposta em creme com borda inferior sólida, como os botões do app. A letra vai em um quadrado da cor do
  campo. No resultado, vira verde com certo ou vermelha com xis.
- **Par:** a frase em português pequena e, abaixo, EN e ES grandes. Com figura, vira cartão de vocabulário.
- **Balão:** a fala do Caramelo, com cauda apontando para ele.
- **Cena:** mapa e personagens originais do jogo, em escala inteira e pixels nítidos. É montagem com a arte do jogo,
  nunca apresentada como captura de tela. O título vai em um painel de cantos em degrau.
- **Celular e peça que salta:** telas reais inclinadas até 12 graus, com um recorte ampliado por cima. Etiqueta de
  aparelho (iPhone, Android) só em captura feita naquele sistema.
- **Comentário:** a missão escrita como um comentário em andamento, com lacuna à mão em inglês e em espanhol. Abaixo,
  "Comente também" e três convites em creme: bug, ideia, dúvida.
- **Caramelo:** só a arte oficial e as expressões capturadas do app (riso, sorriso, espanto, bico, fala, deboche).
- **Confete:** só quando o leitor acerta, e nunca sobre texto.

## Do's and Don'ts

- **Do** mostrar o app na capa e pedir ajuda com todas as letras.
- **Do** provar cada "como eu fiz" com material real do projeto.
- **Do** conferir cada frase em inglês e espanhol: é um app de idiomas.
- **Don't** abrir com frase solta sobre fundo chapado e tela escura embaixo. Foi o que o autor rejeitou.
- **Don't** usar emoji, sobretítulo, arte do OpenMoji sem crédito, letra de música ou o Caramelo antigo em 3D.
