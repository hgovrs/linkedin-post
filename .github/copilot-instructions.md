# Campanha do Caramelingo (`caramelingo/`)

É o que publica hoje neste perfil do LinkedIn. Toda geração ou mudança de design passa pela skill Impeccable em
`.github/skills/impeccable/SKILL.md`, com o contexto de `caramelingo/PRODUCT.md`, `caramelingo/DESIGN.md` e do contrato
em `.impeccable/surfaces/caramelingo-template-index-html.md`. Os arquivos `PRODUCT.md`, `DESIGN.md` e `EDITORIAL.md` da
raiz são da série Agent Field Notes e não valem para a campanha.

- Só entra no ar o que está em "Fatos que podem ser afirmados". Telas reais, nunca montadas. Sem letra de música.
- Todo post diz que o app acabou de ser publicado, mostra uma feature, conta com prova real como ela foi feita, ensina algo
  em inglês ou espanhol e pede ajuda para testar a quem quer aprender e já usa apps.
- Fotos pessoais do autor só com o OK dele: o repositório é público.
- Desenho, revisão e agendamento de produção são do workflow **Campanha Caramelingo**. Não envie nada ao Zernio daqui.
- Mudou texto, modelo ou tela? Rode `python3 caramelingo/render.py <capítulo>`, olhe o resultado e
  `python3 -m unittest test_campanha`.

# Agent Field Notes design work

Every design generation or change to the edition templates must follow the installed
Impeccable skill in `.github/skills/impeccable/SKILL.md`. Load the confirmed context in
`PRODUCT.md` and `EDITORIAL.md` (and `DESIGN.md` when present), follow the relevant
playbook, and review the rendered result before treating it as ready.

Preserve the series identity unless the user explicitly requests a redesign. Do not
invent results, sources or competitor limitations.

Production writing, review, rendering and Zernio updates belong in the online GitHub
Actions workflow. Change this repository to fix production; do not substitute local
renders or uploads. Focused unit tests may run locally.

The daily SDK sessions intentionally disable skill/config discovery and tools. Their
Impeccable criteria and product context are loaded explicitly by `design_context.py`;
do not enable unrestricted discovery or tools to implement design review.
