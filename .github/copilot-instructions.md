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
