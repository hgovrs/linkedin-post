---
name: Caramelingo Social
description: "Campanha do LinkedIn em capítulos: campos chapados de tinta índigo e caramelo, Mona Sans pesada e larga, telas reais do app marcadas à mão."
colors:
  caramel: "#f58a16"
  brand-glow: "#3a2c86"
  brand-dusk: "#231b5c"
  ink: "#141137"
  ink-deep: "#0e0c27"
  paper: "#f7f2ea"
  paper-2: "#d9d3ee"
  device-black: "#0b0b11"
typography:
  numeral: {fontFamily: "Mona Sans", fontSize: "260px", fontWeight: 900, lineHeight: 0.86, letterSpacing: "-0.02em", fontVariation: "'wdth' 114"}
  statement: {fontFamily: "Mona Sans", fontSize: "150px", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-0.03em", fontVariation: "'wdth' 114"}
  headline: {fontFamily: "Mona Sans", fontSize: "90px", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.026em", fontVariation: "'wdth' 106"}
  quote: {fontFamily: "Mona Sans", fontSize: "92px", fontWeight: 860, lineHeight: 1.02, letterSpacing: "-0.026em", fontVariation: "'wdth' 108"}
  body: {fontFamily: "Mona Sans", fontSize: "46px", fontWeight: 480, lineHeight: 1.22, letterSpacing: "-0.008em"}
  balloon: {fontFamily: "Mona Sans", fontSize: "40px", fontWeight: 760, lineHeight: 1.12, letterSpacing: "-0.012em", fontVariation: "'wdth' 104"}
  label: {fontFamily: "Mona Sans", fontSize: "36px", fontWeight: 720, lineHeight: 1.1, letterSpacing: "-0.012em", fontVariation: "'wdth' 106"}
rounded:
  bubble: "28px"
  device: "13.5%"
spacing:
  gutter: "12px"
  heading-gap: "30px"
  margin: "72px"
  headline-top: "112px"
components:
  page-ink: {backgroundColor: "{colors.ink}", textColor: "{colors.paper}", width: "1080px", height: "1350px"}
  page-caramel: {backgroundColor: "{colors.caramel}", textColor: "{colors.ink}", width: "1080px", height: "1350px"}
  page-brand: {backgroundColor: "{colors.brand-dusk}", textColor: "{colors.paper}", width: "1080px", height: "1350px"}
  device: {backgroundColor: "{colors.device-black}", rounded: "{rounded.device}", padding: "3%", width: "936px"}
  speech-bubble: {backgroundColor: "{colors.paper}", textColor: "{colors.ink}", rounded: "{rounded.bubble}", padding: "24px 30px", width: "420px"}
  store-badge: {height: "132px"}
---

# Design System: Caramelingo Social, campanha em capítulos

## Overview

**Creative North Star: "A Reportagem de Bolso"**

O sistema vem do carrossel da Europa, aprovado pelo autor: cada página é uma página de revista de tecnologia lida no
celular, com um título gigante, uma imagem real e, no máximo, uma frase curta. A campanha estende esse sistema para
uma história em 14 capítulos e acrescenta três peças: a marcação à mão sobre a tela real, a folha do app que sobe da
base e a cena do jogo sangrada como fotografia.

**A Regra do Relance.** Um título, uma imagem, no máximo uma frase. O que não couber nisso vai para a legenda.

## Colors

- **Caramelo** (#f58a16): campo das capas da manhã e das viradas; acento da frase de chegada sobre a tinta; tinta da
  marcação à mão. Sobre ele, todo texto é tinta (7.3:1) e não há destaque de cor.
- **Tinta** (#141137): campo das capas da noite e condutor da história. Texto em papel (#f7f2ea), frase em névoa
  (#d9d3ee).
- **Campo da marca**: gradiente violeta com grade de pontos, para o Caramelo nas páginas de dentro e para o fechamento.

**A Regra do Dia e da Noite.** Capítulo da manhã tem capa caramelo e um sol; capítulo da noite tem capa tinta e uma
lua. Nas páginas de dentro os dois campos se alternam.

## Typography

Uma família, a Mona Sans variável (OFL), hospedada em `assets/fontes/`. Peso e largura sobem juntos com a hierarquia.

- **Afirmação** (900, até 150px, largura 114%): o título de toda página. O modelo escolhe o maior corpo que cabe na
  medida de 936px; linhas curtas e quebradas à mão.
- **Numeral** (900, até 260px): só quando o número é a notícia ("45 dias").
- **Frase** (480, 46px): uma por página, com piso de 44px. **Rótulo** e balão: piso de 36px.
- Palavra apagada (42% de opacidade): só para mostrar a letra do karaokê que ainda vai acender.

## Layout

Página fixa de 1080×1350, margem de 72px, título a 112px do topo (132px na capa, abaixo de "Capítulo N de 14"). A
linha de percurso fica sozinha no canto superior direito, com uma estação por página. Fotos e cenas têm canto reto,
sangram até a borda e se separam por 12px. Quando a cena merece abrir a página, ela sobe para o topo, o título desce
para baixo dela e a linha de percurso ganha uma cápsula de papel para continuar legível. O corte de uma tela nunca passa no meio de uma linha de texto que importa.

O fechamento é sempre igual, de propósito: pergunta, missão, selos oficiais empilhados à esquerda, endereço de
download com o aviso de que o link está na legenda, e o Caramelo com um balão à direita.

## Elevation & Depth

Só objetos fazem sombra (aparelho, card, folha, balão), sempre com deslocamento, desfoque e a cor do campo. Campo,
cena, texto e selo são chapados.

## Components

- **Aparelho:** moldura neutra, sem marca, só com tela real, sempre cortado pela borda de baixo.
- **Objeto:** um pedaço contínuo da tela real, ampliado (card, opção, diálogo). Pode girar até 4 graus.
- **Folha:** a correção do app subindo da base, em largura total. O Caramelo pode espiar por trás dela.
- **Cena:** o mapa do jogo sangrado, em pixels nítidos, sem os controles da tela quando o recorte permite.
- **Marcação à mão**, sempre em caramelo: círculo para um erro ou uma escolha; marca-texto para a prova; rabisco para
  esconder a resposta até a página seguinte; risco para o falso amigo; cursor para o campo que espera o leitor. No
  máximo uma ideia marcada por página, sem atravessar as letras.
- **Lacuna:** um traço à mão no lugar da palavra que o leitor completa nos comentários.
- **Duelo:** duas faixas, A em caramelo e B em tinta, cada uma com uma fala do app.
- **Balão:** uma fala curta do Caramelo, com humor, só no fechamento.
- **Selos das lojas:** arte oficial em português, mesma altura, sem alteração.

## Do's and Don'ts

- **Do** abrir com uma frase que pare o dedo e provar na página seguinte.
- **Do** usar a mesma tela em outro capítulo só quando ela voltar com outro sentido.
- **Don't** pôr rótulo ou sobretítulo acima do título, emoji, itálico, seta decorativa ou lição numerada.
- **Don't** redesenhar o Caramelo, mudar os selos ou montar tela que o app não mostra.
- **Don't** mostrar letra de música: no player do karaokê, só a palavra acesa fica legível.
