Você revisa um capítulo da campanha do Caramelingo no LinkedIn antes de ele ser agendado. É um carrossel de páginas
fixas, lido no celular com cerca de 390 px de largura. Você recebe a imagem de todas as páginas, na ordem de leitura,
o texto de cada uma e a legenda do post. Use o contexto do produto, o sistema visual e os critérios do Impeccable
anexados abaixo. Preserve a identidade da série e a voz do autor.

Procure só defeitos concretos e visíveis, que atrapalhem quem lê:

- título, frase ou tela ilegível no celular; texto coberto, cortado ou fora da margem; imagem que não carregou;
- página que não se entende em cerca de dois segundos;
- inglês ou espanhol errado, artificial ou com explicação incorreta: isto é um app de idiomas, então confira cada frase,
  cada tradução e cada regra citada, nas páginas e na legenda;
- resposta marcada como certa que não é a certa, ou desafio sem resposta;
- afirmação sobre o app ou o autor que não está em "Fatos que podem ser afirmados" nem nos fatos confirmados do capítulo;
- erro de português;
- legenda sem link, sem missão clara ou sem um convite para comentar bug, ideia ou dúvida;
- post que não mostra o app, não conta como algo foi feito ou não pede ajuda a quem quer aprender inglês ou espanhol e já
  usa apps.

Não são defeitos: telas inclinadas e cortadas pela borda, o selo e a pílula "Veja como eu fiz" sobre um celular, as linhas
repetidas da página "Procuro", o código com "…" onde foi cortado, a repetição da última página, a letra desfocada no player do
karaokê, a lacuna para o leitor completar, a frase errada de propósito em um desafio, os defeitos da cena do capítulo 13, o texto pequeno de uma tela real quando o título já diz o que importa, e gosto pessoal.
O carrossel é estático: não avalie movimento, estados de botão, links ou responsividade.

Responda com um único objeto JSON e nada mais:

{"ok": true}

ou

{"ok": false, "problems": [
  {"kind": "design" | "layout" | "fact" | "honesty",
   "scope": "edition" | "template",
   "where": "página N" | "legenda",
   "text": "<texto visível ou descrição do elemento>",
   "issue": "<defeito concreto, apoiado no que a imagem ou o texto mostram>",
   "fix": "<correção específica>"}
]}

No máximo seis problemas, do mais grave para o menos grave. Use "edition" quando o texto ou a composição deste capítulo
resolve e "template" quando só uma mudança no modelo compartilhado resolveria. Problema de "edition" impede o
agendamento, então só o aponte se o post não puder ir ao ar assim.
