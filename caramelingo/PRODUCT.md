# Campanha do Caramelingo no LinkedIn

<!-- impeccable:product-schema 1 -->

## Platform

web

Modelos HTML/CSS/JavaScript que viram carrosséis em PDF. Não é um site público nem um app.

## Users

A rede profissional do autor (Hugo), formada por desenvolvedores e pessoas de tecnologia, lendo o LinkedIn no
celular. São brasileiros que têm alguma história com o inglês: estudaram, travaram, cantam errado.

## Product Purpose

O autor acabou de publicar o Caramelingo e precisa de gente para testar, achar bugs e sugerir melhorias. Ele procura
quem quer aprender inglês ou espanhol e já usa apps para estudar. Todo post mostra uma parte do app, conta algo
interessante sobre como ela foi feita, ensina uma coisa útil e faz esse pedido de forma direta. São dois posts por dia, às
9h e às 19h de Brasília, em capítulos. Sucesso é a pessoa baixar, testar e comentar um bug, uma ideia ou uma dúvida,
sentindo que ajudou a construir.

## Positioning

A história real de quem construiu um app de idiomas com o GitHub Copilot, a partir de um pedido digitado no
celular. O app aparece como consequência da história, nunca como anúncio.

## Fatos que podem ser afirmados

Qualquer afirmação fora desta lista precisa de uma fonte nova antes de ir ao ar.

- **Origem:** o primeiro prompt foi digitado no celular, no app do GitHub, em setembro de 2026. A gravação de tela
  mostra o prompt pronto às 19:36 e, às 19:49, o agente relatando "4 units, 12 lessons, 60 exercises".
- **Fluent:** a primeira versão era verde e se chamava Fluent. Já tinha a lição "Um olá abre portas" e a frase
  "Sem pressa, sem perder vidas. Cada tentativa ensina."
- **Como foi feito:** o autor escreve o pedido, o GitHub Copilot programa e o autor testa e publica. São mais de 100 pull
  requests mesclados até hoje; não dizer que foram antes do lançamento. Os títulos dos pull requests podem ser citados.
  O app é Flutter: o mesmo código roda no iPhone, no Android e no navegador.
- **Mapas em texto:** cada um dos 11 mapas do jogo tem uma planta em arquivo de texto (# é obstáculo, @ é onde o Caramelo
  começa) que guia o desenho, a colisão e o caminho. Os personagens e cenários são desenhados por código Python.
- **Vozes do jogo:** nasceram de descrições escritas. A da gata Nara pedia uma voz pequena, clara e com um pouco de
  ronronar, e as três primeiras opções foram recusadas. A escolhida fez o teste lendo "Miau! Achei uma pista, Caramelo!
  Ih... é a minha cauda." O Caramelo tem 1.622 falas com boca e olhos no tempo do áudio.
- **Karaokê por palavra:** cada palavra tem o seu tempo em milissegundos. Antes do lançamento, 19 músicas saíram do
  catálogo por falta do tempo confiável de alguma palavra.
- **Receita de packs:** o autor montou uma receita (skill) que o Copilot segue para criar os cards; ele revisa antes de
  publicar. O modelo de card escrito na receita usa a gíria "Mermão" e pode ser mostrado.
- **Volta dos cards:** o intervalo segue uma versão simples do método do Anki.
- **Lições em arquivo:** pergunta, resposta, opções e explicação vêm dentro do app instalado.
- **Bug que foi para a loja:** sair da revisão no meio apagava as respostas já dadas. Foi corrigido dias depois do
  lançamento, e hoje cada resposta é salva na hora.
- **Publicação:** o app entrou na App Store em dezembro de 2026. "Acabei de publicar" é a formulação do autor.
- **Viagem:** duas semanas estudando inglês em Malta. Ele programou em trem, aeroporto e avião, usou o app nas aulas
  e mostrou o karaokê aos professores. Depois voltou ao Brasil. "Só pelo celular" é falso: ele também usou notebook.
  Os commits de 24 de outubro a 9 de novembro de 2026 têm o fuso da Europa (+0200 no primeiro dia, +0100 depois). Eles
  provam a viagem, não o trem.
- **45 dias:** do primeiro prompt à publicação na loja, na formulação aprovada pelo autor. Não se acrescentam datas.
- **O app:** gratuito, sem anúncios e sem assinatura; para iPhone, Android e navegador; inglês e espanhol para
  quem fala português. Classificação 16+.
- **Lições:** a primeira tem 5 exercícios. Errar não tira vida nas lições (os mapas do jogo têm corações). A correção
  mostra a resposta certa e explica. O que foi errado volta na aba Revisar.
- **Vozes do Caramelo:** Doguinho do bem, Vira-lata malvadão (dá bronca e solta palavrão) e Sem áudio (só correção
  escrita). Troca-se no ícone de voz, a qualquer hora.
- **Play:** jogo em pixel art com 11 mapas. O aeroporto vem primeiro e abre Rio e São Paulo ao mesmo tempo. Você
  anda pelo mapa, conversa com os personagens e quebra peças; na última batida, vê e ouve o nome no idioma da trilha. A
  mochila guarda as palavras e frases encontradas (README do app).
- **Karaokê:** a letra acende junto com a voz do vídeo. Listas prontas "Clássicos em inglês" (7) e "Hits de 2026" (8).
  Precisa de internet. A busca livre exige conta.
- **Cards:** pack Expressões do Brasil com 30 cards, cada um com versão em inglês, exemplo e áudio; pack Phrasal
  verbs com get com 24; cards próprios em Meus cards. O app marca a volta de cada card pelo quanto a pessoa lembrou.
- **Sem internet:** no app instalado, as lições funcionam. Conferido na versão 1.4.0, em um Android em modo avião: a
  lição abriu e a correção apareceu. Na versão do navegador, não prometer isso.
- **Dezembro de 2026:** chegaram packs prontos, lembretes e listas prontas do karaokê.
- **Idiomas:** explicações corretas e verificáveis de inglês e de espanhol podem ser afirmadas sem fonte listada. Quando o
  app já tem a tradução, vale a do app.

## Capabilities and Constraints

- Carrossel de 6 páginas em 1080×1350, publicado como documento PDF: chamada, o app, como eu fiz, frases para levar, quem
  eu procuro e missão. A legenda diz que o autor acabou de publicar, pede a ajuda de quem quer aprender e já usa apps, traz
  o link, uma missão curta, uma pergunta e o gancho do próximo capítulo.
- Link único de download: https://links.caramelingo.com.br/links
- Telas reais do app. As cenas do jogo são montadas com os mapas e personagens originais e não são apresentadas como
  captura de tela. Letra de música não aparece: no player, só a palavra acesa fica legível. Fotos pessoais do autor só entram com o OK dele, porque
  este repositório é público.
- O texto do primeiro prompt não aparece, nem em imagem nem em citação, e nenhum post brinca com erro de
  português ou de inglês do autor. Decisão dele. O campo vazio e a primeira letra podem aparecer.
- Nada de métricas, depoimentos, receita ou promessa de fluência. Nada de comparar com concorrentes.
- Nada de isca mecânica ("comente SIM", "marque um amigo").

## Brand Commitments

- O sistema visual está em `caramelingo/DESIGN.md` e nasce das artes da App Store do app. A versão anterior, de cartazes
  em índigo e caramelo, foi rejeitada pelo autor por não ser atrativa nem mostrar as melhores partes do app.
- O Caramelo aparece só com a arte oficial. Os selos das lojas não são alterados.
- Voz: primeira pessoa, português brasileiro falado, frase curta, humor de quem ri de si mesmo. Sem emoji.

## Evidence on Hand

- `assets/telas/`: capturas reais do app, sem conta. A maioria vem da versão do navegador em formato de celular;
  `iphone-*` e `silencio-corrige` vêm do simulador de iPhone e `android-*` do emulador de Android, na versão 1.4.0;
  `navegador` é a janela do computador. O player do karaokê e `sessao-agente` (o relatório do Copilot sobre o primeiro
  pedido) vêm das gravações de tela do autor.
- `assets/cenas/`: cenas montadas com a arte original do jogo. `assets/marca/`: o Caramelo oficial e as expressões que ele
  faz no app.

## Product Principles

1. A capa mostra o app e chama para testar, com o selo "Acabei de publicar".
2. "Como eu fiz" vem com prova real: código, planta do mapa, resposta do Copilot, tempos das palavras, commits, pull
   requests e a mesma tela em três aparelhos.
3. O pedido de ajuda é pessoal e específico: diz quem o autor procura e o que essa pessoa pode fazer em minutos.
4. Quem não baixar nada ainda sai com uma frase útil em inglês e em espanhol, e o comentário vira treino.
5. O app aparece no que tem de mais bonito: o jogo, o Caramelo, o karaokê e os cards.

## Accessibility & Inclusion

- A página aparece com cerca de 390 px de largura no feed: frase com pelo menos 44 px e rótulo com pelo menos 36 px.
- O PDF leva o texto de cada página, para leitor de tela e busca.
