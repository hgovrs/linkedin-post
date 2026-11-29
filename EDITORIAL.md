# Agent Field Notes · editorial rules

Daily series about useful advances in AI for software developers, posted on the author's
**personal LinkedIn profile**. Readers build, test and review software. Every edition must
leave the reader with **one experiment they can try** and **one reason the result matters**.

## Theme this week: GitHub Copilot app vs Claude Code

- Every edition takes one change in the **GitHub Copilot app**, looks up how Claude Code does the
  same thing in the **Claude Code docs** (https://code.claude.com/docs), and compares them,
  always leading with where the Copilot app comes out ahead.
- Sources: GitHub Changelog (Copilot label) and GitHub Blog (Copilot), only posts about the Copilot
  app, from the last 30 days; Claude Code docs pages from its index (`llms.txt`). English only.
- An edition qualifies only if it has: a dated primary source, something useful that changed in the
  Copilot app, who can use it (plan, status, preview/GA, default on/off), a counterpart in Claude
  Code's docs and an honest edge for the Copilot app. **No qualifying story is better than invented
  news or an unfair comparison**: skip the day instead.
- Out of scope: Microsoft 365 Copilot, Excel, Office productivity.

## Comparing fairly

- Every claim about Claude Code is a verbatim quote from its docs; every claim about the Copilot app
  from the GitHub source.
- Never say Claude Code can't or doesn't do something unless its docs say so; say what its docs
  describe instead. Compare like with like and name preview/beta/plan requirements for both sides.
- When Claude Code does something just as well, show it as an equal row.
- Provocative rivalry: take the Copilot app's side and dare readers to disagree; never insults or mockery.

## Voice

- Informal and first person, like a developer who's genuinely excited about the Copilot app:
  contractions, short punchy sentences. Not corporate, not salesy, no hype words.
- The first scene is a teaser that makes people stop and argue: a huge shout in capitals, always a
  provocative question that takes the Copilot app's side against Claude (“Is Copilot already better
  than Claude?”, “Is Claude really all that?”, “Still on Claude Code?”, “Did Copilot just beat Claude
  Code?”), plus a tease that ties it to the post's change without the payoff. A fresh one every day.
  A question is an opinion, but it never hints that Claude Code lacks something its docs say it has.
- The author really switched from Claude to Copilot; first-person lines about it are fine, invented
  specifics (time saved, numbers) are not. Nobody ran the edition's test: never “Here's what I found”.
- Signature: **“Wait, but…”**, here “Wait, but how does Claude Code do it?”, with the yellow marker.
- No emojis in the GIF, at most one in the caption. Every edition starts a debate in the comments:
  the caption opens with the shout's question and ends with a pick-a-side question (“Copilot or Claude
  Code for your PRs? Tell me why in the comments.”). No mechanical bait (“comment YES”, “like if”,
  “tag a friend”), which LinkedIn treats as engagement bait.

## Format

- One looping animated GIF per edition, 1080 × 1350 (4:5), drawn from `issues/NNN-slug/spec.json`
  in five scenes on a Windows XP–style desktop: the teaser (a question dialog with the topic in its
  title bar, the huge shout, the tease, a filling progress bar and Yes/No buttons; it closes into the
  main window) → what's new → set up → try this prompt → how it compares (two list windows side by
  side under a balloon, “Per both products' docs” with the date they were read). Scenes 2–5 are the
  tabs of one window titled with the edition. Each scene stays as long as its text takes to read (about 50 seconds
  in total; pauses cost no frames), ≤ 250 frames and < 8 MB (LinkedIn limits).
- Every frame shows the series name and issue number (taskbar), the step (the window's tabs; the
  dialog on scene 1) and both sources (the status bar; the dialog's footnote); the caption ends with both links.
- English only, text large enough for a phone. Issues 001–003 use the earlier “Wait, but…” check
  scene (an illustrated possible bug); issue 001 also exists as a PDF carousel (`render.py`).

## Design system: Field Notes XP (do not change between editions)

- `template/anim.{css,js}` (tokens and fonts from `template/field-notes.css`) and `template/icons.js`:
  a Windows XP Luna–style desktop recoloured in the **Aubergine & Mint** palette. Aubergine night
  wallpaper with a mint hill, glossy violet title bars and taskbar, a mint start button, light lilac
  windows with aubergine ink. Visual decisions live in `DESIGN.md`.
- Fonts: **Instrument Sans** (interface and reading text), **DM Mono** (the prompt only).
  Emphasis (`*x*`) is drawn as violet text selection; `==x==` is the yellow highlighter.
- Colour meaning: mint = the GitHub Copilot app / where it's ahead, lilac = the Claude product,
  violet = window chrome and selection, yellow = the author's question (marker, balloon, tip),
  pink = the close button and problems.
- Schematic, XP-inspired UI only: no Windows or Microsoft logos (the start button carries the series
  icon), no fake screenshots presented as real, no robots or glowing brains.
- The prompt is typed out in full in the prompt.txt window, ready to copy.

## Caption

English, first person, informal, 120–220 words: the shout's question in full as the first line → what
changed in the Copilot app and who can use it → “Wait, but how does Claude Code do it?” and what its
docs say → where the Copilot app comes out ahead → what I'd try first → one line saying the GIF walks
through it → a closing question that makes readers pick a side and say why in the comments → both
sources (added automatically). 0–3 hashtags.

## Accuracy checklist (the run checks all of it before scheduling)

1. Every claim in the GIF and caption is in its source; names, dates, settings paths, commands and
   status match exactly. No generic steps a source doesn't state. (`prompts/reviewer.md`)
2. `meta.json` lists the verified facts with verbatim quotes from both sources (`writer.py` checks
   them against the article and the Claude pages it downloaded).
3. The comparison is fair: no unsupported “Claude can't…”, like compared with like.
4. Nothing is cut off, outside the frame, covered or unreadable on a phone (`AFN.audit` in
   `template/anim.js`, then the reviewer looks at all five rendered scenes).
