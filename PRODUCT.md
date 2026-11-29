# Agent Field Notes

<!-- impeccable:product-schema 1 -->

## Platform

web

HTML/CSS/JavaScript templates generate media for LinkedIn. This repository is
not a public website or a native application.

## Users

Software developers who build, test and review software, reading LinkedIn on
their phones and looking for useful AI changes they can try in their work.

## Product Purpose

A daily English-language LinkedIn series about useful AI advances for
developers. Each edition gives the reader one experiment to try and one reason
the result matters. Success requires useful, source-supported content,
legible media and real debate in the comments, started by provocative
questions, never by mechanical engagement bait.

## Positioning

Turn a documented product change into an actionable experiment, with setup,
a copy-ready prompt and an honest comparison grounded in primary sources.
The editorial focus is maintained in `EDITORIAL.md`; a temporary weekly theme
is not a permanent limit on the series.

## Operating Context

- GitHub Actions handles planning, research, writing, review, rendering,
  scheduling and saving. Production must not depend on a computer being on.
- Copilot writes an edition and a separate, fresh session reviews its claims
  and rendered scenes. Source quotes and layout constraints are also checked
  programmatically.
- Zernio schedules publication at 10:00 America/Sao_Paulo using this project's
  separate account and LinkedIn connection, never Caramelingo's account.
- Edition content lives in `issues/NNN-slug/`: `spec.json`, `caption.txt` and
  `meta.json`. Shared template changes apply to scheduled editions through
  the online refresh workflow.
- Repository changes are the durable input to the online workflow. Local
  rendering or uploading is not a replacement for that workflow.

## Capabilities and Constraints

- One looping 1080 x 1350, 4:5 GIF per edition, at most 250 frames and under
  8 MB, with scene duration sufficient to read the content.
- The current five-scene format is teaser, what's new, setup, a prompt to try
  and a side-by-side comparison, each readable at a glance. Both sources sit
  at the end of the caption; the media carries no sources, dates or fine
  print.
- English only. Captions are 120-220 words, open with the teaser's question
  and close with a pick-a-side question, with at most one emoji and zero to
  three hashtags; GIFs have no emojis.
- Claims require primary-source support. Name relevant plans, preview/beta
  status and defaults. Do not infer a competitor's missing capability from
  silence in its documentation.
- Compare like with like; represent equal capabilities honestly. Skip an
  edition rather than invent news or force an unfair comparison.
- Experiments are proposed, not reported as performed. Do not invent
  observations, time savings or numerical results.
- Microsoft 365 Copilot and Office productivity are outside the current
  editorial scope.
- The static PDF carousel is a legacy format retained for issue 001.

## Brand Commitments

- Preserve the Agent Field Notes name and the existing identity defined in
  `EDITORIAL.md` and the shared templates; do not vary it between editions.
- Informal, first-person developer voice: contractions and short sentences,
  with genuine enthusiasm, not corporate copy, sales language or hype.
- Preserve the "Wait, but..." signature question. Rivalry is provocative:
  hooks take the Copilot app's side and dare readers to disagree, never
  insulting or mocking.
- Schematic UI must not masquerade as a real screenshot. No official logos,
  robots or glowing brains.
- Provocative, pick-a-side questions that start a real debate, yes;
  mechanical engagement bait (comment a keyword, react to vote, tag a
  friend), no.

## Evidence on Hand

- `README.md`: pipeline, scheduling behavior and repository structure.
- `EDITORIAL.md`: confirmed editorial rules, voice, format and identity.
- `issues/`: existing edition specifications, captions and source metadata.
- `sources.py` and `claude_docs.py`: source retrieval and comparison research.
- `prompts/writer.md` and `prompts/reviewer.md`: writing and review criteria.
- `template/anim.html`, `template/anim.css`, `template/anim.js`,
  `template/field-notes.css` and `template/icons.js`: existing media templates.
- `fonts/`: existing font assets.

Existing editions are content examples, not proof of measured outcomes.
Customer testimonials, performance benchmarks and experimental results must
not be fabricated.

## Product Principles

- Give readers a concrete experiment, not just a news summary.
- Prefer verifiable accuracy and fair comparisons over publishing frequency.
- Make every scene readable at a glance on a phone; the caption carries the
  details.
- Preserve a consistent series identity while changing the story.
- Keep the full production and refresh workflow online and reproducible.

## Accessibility & Inclusion

Use English content with text large enough to read on a phone, adequate reading
time and no clipping, overlap or content hidden by decorative elements.
No additional product-specific accessibility standard has been established.
