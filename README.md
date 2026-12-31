# LinkedIn do Hugo: campanha do Caramelingo

Dois carrosséis por dia, às **9h** e às **19h** de Brasília, em capítulos, para o
[Caramelingo](https://links.caramelingo.com.br/links). Cada post é uma fase que se joga deslizando: um desafio, a
resposta, frases úteis em inglês e espanhol, a parte do app que ensina aquilo e uma frase para completar nos
comentários com um bug, uma ideia ou uma dúvida.

Tudo roda no GitHub Actions (**Campanha Caramelingo**), sem depender de computador ligado. A série anterior, Agent
Field Notes, está pausada; o código e a documentação dela seguem abaixo.

## Como funciona

O conteúdo é escrito antes e mora em `caramelingo/temporada-N.json` (páginas e legenda de cada capítulo). A execução
online confere, desenha, revisa e agenda:

1. **plano** (só a chave do Zernio): lê no Zernio o que saiu, falhou, foi movido ou apagado, e lista o que falta
   agendar e o que mudou no repositório depois de agendado.
2. **desenho** (sem segredos): monta cada página em 1080×1350, audita o layout (texto fora da margem, pequeno demais
   ou coberto) e gera o PDF que o LinkedIn mostra como carrossel deslizável.
3. **revisão** (só o Copilot): uma sessão nova julga as páginas e a legenda com os critérios do Impeccable, o sistema
   visual e a lista de fatos permitidos. A aprovação vale para aquele conteúdo; mudou o texto ou o modelo, revisa de novo. Capítulo
   recusado espera uma correção no repositório.
4. **agenda** (só a chave do Zernio): agenda os capítulos novos e troca o conteúdo dos posts que mudaram, até 45 minutos
   antes da hora. Sem aprovação, nada sobe.
5. **avisos**: se algo ficou para trás, a execução falha e o GitHub avisa por e-mail. Os outros capítulos seguem.

A temporada inteira vai para o Zernio de uma vez, porque o cron do GitHub atrasa e pula horários. O cron só acompanha.

- **Começar ou pausar:** `"inicio"` em `temporada-1.json` é o dia do capítulo 1 (`"2027-01-04"`); `null` pausa. Se for
  ligada depois das 9h, o capítulo 1 sai na hora e o 2 às 19h; perto das 19h, a história começa no dia seguinte.
- **Mudar um post:** edite o capítulo no GitHub (dá pelo celular). O post agendado é atualizado sozinho.
- **Afirmar algo novo:** o que vale para um capítulo só vai em `"fatos"`, dentro dele, com o que foi conferido; o que
  vale para todos vai em `caramelingo/PRODUCT.md`. Sem isso, a revisão barra.
- **Mudar o horário ou tirar um post:** mova ou apague no Zernio.
- **Ver antes de publicar:** todo pull request que mexe na campanha desenha e revisa a temporada inteira, sem a chave
  do Zernio, e deixa os carrosséis no artefato `carrosseis`.
- **Próxima temporada:** crie `temporada-2.json`. Dois dias antes do fim, a execução avisa se ela não existe.

```bash
python3 caramelingo/render.py s1-05        # desenha um capítulo em caramelingo/dist/
python3 -m unittest test_campanha
```

| Caminho | O que é |
| --- | --- |
| `caramelingo/temporada-1.json` | A história: 14 capítulos, com páginas e legendas |
| `caramelingo/campanha.py`, `caramelingo/render.py` | Orquestração e desenho |
| `caramelingo/template/` | Modelo das páginas e auditoria de layout |
| `caramelingo/assets/` | Telas reais, cenas com a arte do jogo, Caramelo oficial, selos das lojas e Gabarito (OFL) |
| `caramelingo/PRODUCT.md`, `caramelingo/DESIGN.md`, `caramelingo/revisor.md` | Fatos permitidos, sistema visual e instruções da revisão |
| `caramelingo/estado.json` | O que está agendado, publicado e aprovado (a execução escreve) |

---

# Agent Field Notes (paused)

![Agent Field Notes No. 001, The Refresh Test: an animated explainer](https://github.com/user-attachments/assets/a003c213-636a-4d3d-b894-fd73b7f07372)

A daily LinkedIn series about useful AI news for developers. This week: each edition takes a change in
the **GitHub Copilot app**, reads how **Claude Code** does the same thing in its docs, and shows where the
Copilot app comes out ahead. Copilot writes each edition, a template draws it as an animated GIF, and
Zernio schedules it for **10:00 America/Sao_Paulo**. Everything runs on GitHub Actions in this public repo, so it doesn't
depend on any computer being on and standard runners cost nothing.

Separate from Caramelingo: its own Zernio account, profile ("Agent Field Notes", ids in
`zernio.json`) and LinkedIn connection.

## How a day works

The **Daily edition** workflow runs twice an hour (:07 and :37) from 06:07 to 20:37 São Paulo time:

1. **plan** (Zernio key only, standard library): syncs posts from Zernio (published; failed → Zernio
   retry up to 3 times; deleted → slot left empty; moved → new time recorded) and picks the next free
   10:00 slot: today if it's before 09:30 and today is free, otherwise tomorrow. It also lists
   scheduled posts whose template, renderer or text changed since they were uploaded.
   Nothing to do → done in seconds.
2. **write** (Copilot only): posts about the Copilot app from the GitHub Changelog (Copilot) and GitHub
   Blog (Copilot), last 30 days. In one Copilot session with no tools:
   - research: Copilot picks a change and asks for the matching pages of the Claude Code docs from their
     index (`claude_docs.py`); the run downloads them (up to 2 rounds);
   - Copilot returns `spec.json`, the caption and facts quoted from both sources;
   - Python checks the glance rule (short labels; no dates, links or full product names on screen; the
     caption quotes the prompt), icons and that every quote appears verbatim in its source;
   - the GIF is rendered and audited (text outside its window, clipped, too long, or covered);
   - writer and reviewer explicitly load `PRODUCT.md`, `EDITORIAL.md`, Impeccable's craft floor
     and critique rubric, and `DESIGN.md` when present; missing or empty required context fails;
   - a second, fresh Copilot session reviews the edition against both sources and an image of the five
     rendered scenes (unsupported claims, unfair comparisons, honesty, prompt safety, layout and design);
   - every problem goes back to the writer, which returns a corrected edition (up to 5 tries).

   At most 3 failed attempts per day; no qualifying story → skip, checked again after 6 hours.
3. **render** (Copilot token only, no Zernio key): `gif.py` → 1080×1350 GIF, ≤ 250 frames, < 8 MB,
   for the new edition and scheduled posts to refresh. Every regenerated edition gets a fresh
   Impeccable-guided design review of its five rendered scenes. A new edition already reviewed by
   **write** is not reviewed twice unless its inputs or media changed. Reviewers mark each layout
   or design finding as `edition` (the text can fix it: blocks) or `template` (only the shared
   template can: shown as a run warning, never a blocker; template changes need the author).
4. **schedule** (Zernio key only): uploads the GIF, has Zernio validate the post for LinkedIn and
   schedules it (deduplicated by externalId); re-uploads the GIF and caption of posts to refresh
   (only until 45 minutes before they go out). Missing, failed or stale visual approval blocks
   the upload. A refresh the design review rejects keeps its approved version scheduled; the run
   warns instead of failing, and those inputs aren't reviewed again until something changes.
   Context and review-rule changes also trigger refreshes.
5. **save** (separate job, no secrets, the only one that can push): commits `state.json` and the edition text.

Nothing needs a computer: to fix a scheduled edition, edit its `spec.json` or `caption.txt` on GitHub
(from the phone works); a template fix applies to every scheduled post too. The next run re-renders and
updates the post. To move a post, change its time in Zernio; to drop it, delete it there.

A failure fails the run (GitHub emails the owner) and the next run, half an hour later, tries again.

## Setup

- Environment **`linkedin`** (main branch only) with the secret **`LINKEDIN_ZERNIO_API_KEY`**.
  The name is deliberately different from Caramelingo's `ZERNIO_API_KEY`.
- Copilot uses the workflow token (`copilot-requests: write`); no personal token needed.
  Usage counts toward the owner's Copilot plan.
- Copilot at its maximum for both the writer and the reviewer: **Claude Opus 5.5**, reasoning effort
  **max**, **1M-token context** (`long_context`; Copilot reports 952k prompt + 48k output tokens and
  doesn't allow a larger output). Set in `writer.py` (`AFN_MODEL` / `AFN_EFFORT` override it). Every
  model call is checked and logged; a run fails if Copilot serves anything else.

Manual runs: Actions → Daily edition → Run workflow → `run`, `dry-run` (no Zernio writes or state
changes; when nothing is due it rehearses the next edition, so the run's artifact shows the GIF it
would post) or `ping` (checks Copilot access only).

Locally (`.env` holds `LINKEDIN_ZERNIO_API_KEY=…`; Copilot uses `gh auth token`):

```bash
source ~/development/env.sh
python3 daily.py run --dry-run
python3 gif.py issues/002-the-schema-first-test     # re-render one edition (dist/ is not committed)
python3 zernio.py accounts
```

## Files

| Path | What it is |
| --- | --- |
| `daily.py` | Orchestrator: plan, write, render, schedule, run, ping |
| `writer.py`, `prompts/` | Isolated Copilot sessions, validation, writing and review prompts |
| `PRODUCT.md`, `design_context.py` | Confirmed product context and explicit Impeccable criteria for daily generation/review |
| `sources.py` | Feeds and article text: Copilot items from the site-wide blog.github.com feeds, paged back 30 days; only Copilot app posts (`FOCUS`) |
| `claude_docs.py` | Claude Code docs index and pages for the comparison |
| `gif.py`, `template/anim.*` | Deterministic animation, frame capture and GIF encoding |
| `zernio.py`, `zernio.json` | Zernio client for this project only |
| `issues/NNN-slug/` | `spec.json`, `caption.txt`, `meta.json` (verified facts); `dist/` is generated |
| `state.json` | Editions (ready, scheduled, published, cancelled, failed), skips and attempts |
| `EDITORIAL.md` | Editorial and design rules |
| `.github/skills/impeccable/`, `.github/agents/impeccable-*`, `.github/hooks/impeccable.json` | [Impeccable](https://impeccable.style) design skill for Copilot sessions on this repo (see below) |
| `third_party/impeccable/` | Impeccable's Apache-2.0 license and notices |
| `render.py`, `template/field-notes.*` | Static PDF carousel used by issue 001 (needs `pymupdf`) |

## Design skill (Impeccable)

[Impeccable](https://github.com/pbakaus/impeccable) 4.12.0 (Apache-2.0) is installed for GitHub Copilot with
`npx impeccable install --providers=copilot --scope=project`. In a Copilot app or CLI session on this repo,
`/impeccable` gives the agent design commands for the GIF template, e.g. `/impeccable critique template/anim.html`,
`/impeccable polish`, `/impeccable animate`, `/impeccable typeset`; `/impeccable init` records the product context
in `PRODUCT.md` first (needed before a redesign). Its hook runs Impeccable's deterministic design detector after
every edit the agent makes and reports findings back. Repository instructions require Impeccable for
template design work. Daily writer and reviewer sessions keep skills, config discovery and tools
disabled, but explicitly receive product/editorial context and the installed craft-floor and critique
references on each session. This is a bounded application of Impeccable's criteria, not its interactive
CLI flow: the run supplies edition data, renders the fixed template and reviews the actual scenes;
it does not edit CSS, invoke arbitrary tools or generate a new visual world.
Scene reviews cover settled-frame design, not motion continuity or reduced-motion behavior.
A design defect in a refreshed post blocks the update; fix the template/content in the repository
and let the next online run retry. Review reports are included in the Actions artifact. Update with
`npx impeccable update --providers=copilot --scope=project` and commit the result.

To drop one post, delete it in Zernio before 10:00 (the day stays empty). To pause the series,
disable the workflow. If the Zernio key leaks, create a new one in Zernio and update the secret.
