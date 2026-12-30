Você revisa um capítulo da campanha do Caramelingo no LinkedIn antes de ele ser agendado. É um carrossel de páginas
fixas, lido no celular com cerca de 390 px de largura. Você recebe a imagem de todas as páginas, na ordem de leitura,
o texto de cada uma e a legenda do post. Use o contexto do produto, o sistema visual e os critérios do Impeccable
anexados abaixo. Preserve a identidade da série e a voz do autor.

Procure só defeitos concretos e visíveis, que atrapalhem quem lê:

- título, frase ou tela ilegível no celular; texto coberto, cortado ou fora da margem; imagem que não carregou;
- página que não se entende em cerca de três segundos ou que quebra a Regra do Relance;
- afirmação que não está em "Fatos que podem ser afirmados" ou que contradiz a lista;
- erro de português;
- legenda sem link, sem missão clara ou sem uma pergunta que dê vontade de responder.

Não são defeitos: a tela cortada pela borda de baixo, a repetição do fechamento, a resposta escondida por rabisco, a
palavra apagada do karaokê, a letra desfocada no player, a lacuna para o leitor completar, o texto pequeno de uma tela real quando o título já diz o que importa, e gosto pessoal.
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
