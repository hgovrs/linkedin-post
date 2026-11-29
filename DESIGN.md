---
name: Agent Field Notes
description: "Field Notes XP: a Windows XP Luna-style desktop recoloured in Aubergine & Mint, rendered as a looping 1080 × 1350 LinkedIn GIF."
colors:
  xp-ink: "#1C1229"
  xp-ink-2: "#3B2D52"
  xp-ink-3: "#5F5079"
  xp-face: "#E9E1F4"
  xp-paper: "#FBF8FF"
  white: "#FFFFFF"
  xp-edge: "#C4B4DC"
  xp-edge-2: "#8F7BB5"
  xp-sel: "#5B2CCB"
  aubergine-deep: "#2B1752"
  bg: "#170F22"
  starlight: "#EDE4FF"
  mint: "#7DF0C6"
  on-mint: "#06281C"
  mint-edge: "#1E9E6E"
  tick-green: "#13925F"
  lilac: "#C3A2FF"
  on-lilac: "#1B0B33"
  hl: "#FFE066"
  balloon-paper: "#FFF8D6"
  balloon-edge: "#C9A62A"
  pink: "#FF7EB3"
typography:
  shout: {fontFamily: "Instrument Sans", fontSize: "180px", fontWeight: 700, lineHeight: 0.94, letterSpacing: "-0.04em"}
  headline: {fontFamily: "Instrument Sans", fontSize: "88px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.035em"}
  payoff: {fontFamily: "Instrument Sans", fontSize: "72px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.035em"}
  tease: {fontFamily: "Instrument Sans", fontSize: "54px", fontWeight: 600, lineHeight: 1.16, letterSpacing: "-0.025em"}
  balloon: {fontFamily: "Instrument Sans", fontSize: "50px", fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.02em"}
  step: {fontFamily: "Instrument Sans", fontSize: "36px", fontWeight: 500, lineHeight: 1.28}
  flow-name: {fontFamily: "Instrument Sans", fontSize: "34px", fontWeight: 700, lineHeight: 1.15}
  via: {fontFamily: "Instrument Sans", fontSize: "28px", fontWeight: 600}
  chip: {fontFamily: "Instrument Sans", fontSize: "28px", fontWeight: 600}
  prompt: {fontFamily: "DM Mono", fontSize: "36px", fontWeight: 400, lineHeight: 1.4, letterSpacing: "-0.01em"}
  title-bar: {fontFamily: "Instrument Sans", fontSize: "32px", fontWeight: 700, letterSpacing: "-0.01em"}
  start: {fontFamily: "Instrument Sans", fontSize: "44px", fontWeight: 700, letterSpacing: "-0.01em"}
  button: {fontFamily: "Instrument Sans", fontSize: "32px", fontWeight: 600}
  taskbar: {fontFamily: "Instrument Sans", fontSize: "27px", fontWeight: 600}
  list-row: {fontFamily: "Instrument Sans", fontSize: "29px", fontWeight: 400}
  list-head: {fontFamily: "Instrument Sans", fontSize: "26px", fontWeight: 700}
  label: {fontFamily: "Instrument Sans", fontSize: "25px", fontWeight: 600}
  menu: {fontFamily: "Instrument Sans", fontSize: "22px", fontWeight: 500}
rounded:
  tile: "30px"
  window: "18px"
  inner-window: "14px"
  control: "10px"
  caption: "9px"
  base: "8px"
  chip: "6px"
  start: "36px"
spacing:
  bezel: "6px"
  desktop: "24px"
  page-inset: "36px"
components:
  title-bar: {textColor: "{colors.white}", typography: "{typography.title-bar}", rounded: "{rounded.window}", height: "72px", padding: "0 12px 0 16px"}
  tab: {textColor: "{colors.xp-ink-3}", typography: "{typography.label}", rounded: "{rounded.control}", height: "50px", padding: "0 26px"}
  tab-active: {backgroundColor: "{colors.xp-paper}", textColor: "{colors.xp-ink}", typography: "{typography.label}", rounded: "{rounded.control}", height: "60px", padding: "0 26px"}
  page: {backgroundColor: "{colors.xp-paper}", rounded: "{rounded.control}"}
  dialog: {backgroundColor: "{colors.xp-face}", textColor: "{colors.xp-ink}", rounded: "{rounded.window}", width: "1000px", padding: "40px 40px 32px"}
  button: {textColor: "{colors.xp-ink}", typography: "{typography.button}", rounded: "{rounded.control}", width: "188px", height: "72px"}
  taskbar: {textColor: "{colors.white}", typography: "{typography.taskbar}", width: "1080px", height: "88px"}
  start-button: {textColor: "{colors.white}", typography: "{typography.start}", rounded: "{rounded.start}", padding: "0 46px 0 26px"}
  chip: {backgroundColor: "{colors.white}", textColor: "{colors.xp-ink}", typography: "{typography.chip}", rounded: "{rounded.chip}", height: "60px", padding: "0 22px"}
  chip-status: {textColor: "{colors.on-mint}", typography: "{typography.chip}", rounded: "{rounded.chip}", height: "60px", padding: "0 22px"}
  flow-tile: {textColor: "{colors.white}", rounded: "{rounded.tile}", width: "150px", height: "150px"}
  checkbox-step: {textColor: "{colors.xp-ink}", typography: "{typography.step}", padding: "26px 4px"}
  editor-sheet: {backgroundColor: "{colors.white}", textColor: "{colors.xp-ink}", typography: "{typography.prompt}", padding: "24px 30px 30px"}
  balloon: {backgroundColor: "{colors.balloon-paper}", textColor: "{colors.xp-ink}", typography: "{typography.balloon}", rounded: "{rounded.window}", padding: "20px 22px 24px 24px"}
  list-head-copilot: {textColor: "{colors.on-mint}", typography: "{typography.list-head}", height: "64px", padding: "0 20px"}
  list-head-claude: {textColor: "{colors.on-lilac}", typography: "{typography.list-head}", height: "64px", padding: "0 20px"}
  list-row: {textColor: "{colors.xp-ink}", typography: "{typography.list-row}", height: "72px"}
  edge-pill: {textColor: "{colors.on-mint}", rounded: "{rounded.base}", padding: "2px 12px"}
  selection: {backgroundColor: "{colors.xp-sel}", textColor: "{colors.white}", padding: "0 0.07em"}
  highlighter: {backgroundColor: "{colors.hl}", padding: "0 0.05em"}
---

# Design System: Agent Field Notes

## Overview

**Creative North Star: "The Aubergine Luna Desktop"**

Every edition is one session on a Windows XP Luna-style desktop recoloured in Aubergine & Mint (the world is called Field Notes XP): a question dialog over the night wallpaper, then one tabbed window whose tabs are the steps. The GIF is 1080 × 1350 and is read on a phone at about a third of that size, so familiar chrome carries the structure (title bar, tabs, taskbar), all reading happens on light lilac and white faces in aubergine ink, and every scene is read at a glance: one headline, one picture, a few short labels. Sources, dates, full product names and fine print live in the post's caption, never on screen.

The material is glossy and bevelled, lit from above: vertical gloss gradients, white bevel lines, sunken trays and soft aubergine-tinted shadows, all drawn in CSS and SVG. It stays schematic, never a screenshot, carries no Windows or Microsoft marks, and replaces the earlier dark editorial-card look for good.

Motion is XP behaviour. Tab pages swap in one frame; the dialog closes into the window through a zoom outline; inside a page, things arrive the way XP things do: chips and the balloon pop, rows rise, boxes tick, the prompt types itself. Frames are captured at 12.5 fps and identical frames merge, so holds are free and motion costs frames. The loop ends by rebuilding the dialog, so frame 0 is the finished teaser and doubles as the thumbnail.

**Key Characteristics:**
- A question dialog, then one window whose tabs are the steps.
- Light faces and aubergine ink; the night sky and the mint hill are wallpaper.
- Violet Luna gloss, a mint start button, mint progress blocks, a pink close button.
- Instrument Sans throughout; DM Mono only for the prompt.
- Emphasis is text selection; the author's voice is yellow.
- Taskbar on every frame; sources, dates and fine print only in the caption.
- Every scene reads in about three seconds.

## Colors

Luna's blue rebuilt in violet over an aubergine night; mint, lilac, yellow and pink carry meaning.

### Primary
- **Selection Violet** (#5B2CCB): the band behind selected text, the caret, the dotted flow arrow, the = and ≠ signs, the info icon; the core of the window frame.
- **Luna Violet chrome** (gradients, stops in the sidecar): title bars (`--xp-title`, a #C2A2FF highlight over #7140E6–#5A2BCB), frames (`--xp-frame`, #7C4BEE → #4E22B5), the taskbar (#9D74F8 → #4A21AE), minimize and maximize buttons (#B794FF → #6233D6).
- **Deep Aubergine** (#2B1752): push-button borders, the wallpaper's horizon, the tint of the shadows.

### Secondary
- **Copilot Mint** (#7DF0C6, core of the `--xp-mint` gloss): in content, the GitHub Copilot app and where it is ahead (status chip, its list window head, edge pills, the prompt.txt feature chip); in chrome, XP's green (title-bar icon tiles, progress blocks, the start button's deeper green gloss, the hill).
- **Mint Ink** (#06281C) on mint; **Mint Rim** (#1E9E6E) around mint chips and pills; **Tick Green** (#13925F) for checkbox ticks.

### Tertiary
- **Claude Lilac** (#C3A2FF, core of the `--xp-lilac` gloss) with **Lilac Ink** (#1B0B33): the Claude product's list window head.
- **Marker Yellow** (#FFE066): the highlighter band, at 95%. **Balloon Paper / Balloon Edge** (#FFF8D6 / #C9A62A): the balloon.
- **Close Pink** (#FF7EB3, core of the close-button gloss): the close caption button and problem marks (the strike line).

### Neutral
- **Aubergine Ink** (#1C1229): shout, headlines, steps, list rows, prompt. **Plum Ink** (#3B2D52): tease, menu bar, flow label. **Dusk Ink** (#5F5079): inactive tabs, row icons.
- **Lilac Face** (#E9E1F4): XP's 3D face (dialog body, window client, menu bar). **Page Paper** (#FBF8FF): the tab page and active tab. **Window White** (#FFFFFF): list windows, the prompt sheet, chips, checkboxes, the progress trough, chrome lettering.
- **Soft Edge** (#C4B4DC): inactive tabs, plain chips, the menu rule. **Strong Edge** (#8F7BB5): page border, active tab, list windows, checkboxes, progress trough.
- **Night Aubergine** (#170F22): the wallpaper (#0D0716 → #170F22 → #2B1752, with a #965AFF glow at 50% rising from the horizon). **Starlight** (#EDE4FF): ten 4 px stars at 70% and the zoom outline.

### Named Rules
**The Colour-Meaning Rule.** In content, hue is meaning: mint is the GitHub Copilot app and where it's ahead, lilac the Claude product, yellow the author's question (highlighter, balloon), pink the close button and problems; violet is chrome and selection. In chrome, mint also plays XP's green.

**The Light Window Rule.** The night is only wallpaper. Everything the reader reads sits on Lilac Face, Page Paper or Window White in aubergine ink; white lettering belongs to violet and mint chrome and to the selection band.

**The Shared Palette Rule.** One GIF palette of at most 256 colours serves every frame, so the world keeps to violet, mint, lilac, yellow and pink over aubergine neutrals; a new hue or a photograph competes with the gloss gradients for the same slots.

## Typography

**Display Font:** Instrument Sans 700 (self-hosted, with system-ui, sans-serif)
**Body Font:** Instrument Sans 400–600
**Label/Mono Font:** DM Mono 400, in prompt.txt only

**Character:** One friendly grotesque plays both XP's interface lettering and the editorial voice. The start button uses its Bold Italic (a self-hosted latin-subset woff2), the way XP set "start". Instrument Serif is still loaded by the shared stylesheet for the legacy carousel; the GIF never uses it.

### Hierarchy
Sizes are at the 1080 px canvas.
- **Shout** (700, 180 px at most, 0.94, -0.04em, uppercase): the dialog's question. All lines share one size, stepping down 4 px (to 100 px at least) until the widest fits; 004 and 005 landed at 112 and 140 px.
- **Headline** (700, 88 px, 1.1, -0.035em, balanced): one per tab page; the compare payoff uses 72 px.
- **Tease** (600, 54 px, 1.16, -0.025em, Plum Ink, balanced): under the shout, ending in the progress bar.
- **Balloon** (700, 50 px, 1.12, -0.02em): the "Wait, but…" question.
- **Labels:** steps 500 at 36 px / 1.28, one line each; chips 600 at 28 px; flow names 700 at 34 px under their tiles, the via label 600 at 28 px. No paragraphs: no lead, note or takeaway.
- **Prompt** (DM Mono 400, 36 px, 1.4, -0.01em), 120 characters at most.
- **Chrome:** title bars 700 at 32 px (dialog 28, prompt.txt 26); start 700 italic at 44 px; task 27 px and tray 28 px at 600; buttons 600 at 32 px; list heads 700 at 26 px over 29 px rows, values at 700; tabs 600 at 25 px; menu bar 22 px.

### Named Rules
**The One Grotesque Rule.** Instrument Sans sets everything from the shout to the taskbar; DM Mono appears only in prompt.txt, the text the reader copies. No serif, and no system stand-in (Tahoma, Trebuchet) for XP's lettering.

**The Selection Rule.** `*x*` in the shout or a headline is drawn as text selection: same face, weight and size, white on a Selection Violet band, at most one per headline. `==x==` is the yellow highlighter, a band across the lower part of the line that sweeps in when the dialog rebuilds and on the last tab; `**x**` is Aubergine Ink at 700.

## Layout

A fixed 1080 × 1350 canvas, no breakpoints, layered like a desktop:
- **Desktop:** the wallpaper, ten stars across the top 140 px, a mint hill over a violet ridge just above the taskbar.
- **Window:** 24 px from the canvas edges (1032 × 1214): title bar 72, client padding 16/18/14, tab strip 58, the page, a 6 px bezel; no status bar.
- **Taskbar:** 88 px at y 1262, 24 px below the window: start, then the task, the tray on the right.
- **Content box:** 912 × 978 px (x 84–996, y 204–1182), 36 px inside the page's side borders; each scene is centred vertically in it.
- **Dialog:** 1000 px wide, centred on the bare desktop: a 96 px icon column and a 30 px gutter inside 40 px padding; Yes and No bottom right.
- **Rhythm:** about 34 px from a headline to its chips, steps or prompt.txt; 48–64 px before the flow, the list windows and the payoff.

### Named Rules
**The One Window Rule.** Scene 1 is a dialog on the bare desktop; scenes 2–5 are the tabs of one window. The tab strip is the only scene indicator: no step counter, folio number or timeline.

**The Furniture Rule.** The taskbar (start, Agent Field Notes, No. NNN) belongs on every frame. Sources, dates, links and fine print never appear in the GIF: the post's caption carries them. A scene whose content doesn't fit shrinks uniformly (to 0.78 at most).

**The Glance Rule.** Every scene reads in about three seconds on a phone: one headline, one picture (the dialog, the flow, the checklist, prompt.txt, the two list windows) and a few short labels, never a paragraph. `writer.py` enforces the character limits; whatever needs more words goes in the caption.

## Elevation & Depth

Chrome is Luna gloss lit from above; reading surfaces are flat. Depth comes from vertical gradients, white bevel lines, sunken insets and soft drop shadows tinted aubergine.

### Shadow Vocabulary
- **Window drop** (`0 28px 70px rgba(6,2,14,.62)` plus an `inset 0 0 0 1px rgba(30,8,72,.55)` rim): the window and the dialog.
- **Inner drops** (`0 12px 28px rgba(43,23,82,.28)` under prompt.txt): smaller versions of the same tint sit under the balloon, list windows and flow tiles.
- **Bevel line** (`inset 0 2px 0 rgba(255,255,255,.42)`): the top edge of title bars; caption buttons and the start button carry it at 40% and 50%.
- **Sunken** (`inset 1px 2px 4px rgba(10,2,30,.65)`): the task button; the progress trough is sunken more gently.
- **Default ring** (`inset 0 0 0 3px #B794FF`): the default push button.
- **Emboss** (`text-shadow: 1px 2px 0 rgba(30,8,72,.7)`): white title-bar lettering; the start label and tray use softer, blurred versions.

### Named Rules
**The Luna Gloss Rule.** Violet and mint chrome is a vertical gloss gradient with a white bevel line along its top; reading surfaces stay flat. Drop shadows always have an offset, a blur and an aubergine tint; crisp, blur-free lines are reserved for bevels and rims, the default-button ring, the caret and the embossed chrome lettering.

## Shapes

Small, even radii on everything that isn't a window: 30 px flow tiles, 18 px balloon, 10 px buttons and title-bar icon tiles, 9 px caption buttons, 8 px task button, progress trough and edge pills, 7 px checkboxes, 6 px chips. The page is square at its top-left corner, where the first tab joins it; the start button is a pill on its right end only (36 px). Edges are 2 px; caption buttons wear a 2.5 px white rim; a 3 px groove splits the checklist; the flow arrow is a 5 px dotted line with a solid head.

### Named Rules
**The XP Corner Rule.** Windows round their top corners and stay nearly square at the base (18 over 8 px; nested windows 14 over 8); tabs round only their top; everything else rounds evenly, from 30 px for flow tiles down to 6 px for chips.

## Components

### Window
Scenes 2–5 share one window titled with the edition: a violet gloss title bar with a bevel line, a mint icon tile holding the receipt icon, the embossed white title, and caption buttons drawn in CSS (minimize, maximize, close in pink). Tabs read What's new, Set up, Try it, Compare (What I'd check without a comparison); inactive tabs are a white to #ECE5F5 gloss in Dusk Ink, the active one is taller, Page Paper with a Strong Edge, merged with the page. The window has no status bar. The window appears when the zoom outline lands; tab and page change in the same frame.

### Question dialog
Scene 1: the same frame and title bar, titled with the topic. On Lilac Face: a drawn violet question icon, the shout, the tease with its highlighter ending in a progress bar (a sunken white trough, three mint blocks), Yes and No bottom right. Frame 0 is complete; then the shout's lines bump to 110% on a 240 ms beat, the icon kicks, the progress bar fills block by block twice on a 360 ms "wait for it" beat (empty blocks at 20%) and Yes pulses. The dialog closes and a 4 px Starlight outline grows from its bounds to the window's in 480 ms (ease-out); then the window appears. At the loop's end the outline shrinks back (ease-in) and the dialog rebuilds: lines drop in from 132%, the tease rises, the highlighter sweeps, the icon spins in.

### Buttons
A 2 px Deep Aubergine border on a white to #E3D9F0 gloss (`--xp-button`); the default (Yes) adds a 3 px #B794FF inner ring. A GIF has no pointer: no hover or focus states.

### Taskbar
Violet gloss. Start: a green gloss pill rounded on its right end, the receipt icon and "start" in white Bold Italic. Task: sunken violet (#3B158A → #4A1DA8), a mint receipt icon, "Agent Field Notes". Tray: lighter violet behind a #3B158A divider, a clock and "No. NNN".

### Chips and flow
Scene 2. One or two chips, white with a Soft Edge; the first (status) chip is mint gloss with a Mint Rim and a dark green dot; they pop in one by one. Below, the flow is the scene's picture: two 150 px violet-gloss tiles (the title bar's gradient, white 80 px icons) with their names centred underneath, joined left to right by a 5 px dotted Selection Violet arrow under an optional Plum Ink 600 label. The tiles slide in from either side, the arrow draws, the label rises.

### Checklist
Scene 3. Two or three one-line steps, each a white checkbox (Strong Edge) and the step at 36 px; groove rules separate them. Steps rise 640 ms apart; each box then pops and its Tick Green check draws itself. No numbers and no tip.

### prompt.txt
Scene 4: a window inside the window (5 px violet bezel; a 58 px title bar with a mint document tile, "prompt.txt", an optional mint feature chip, smaller caption buttons), a Lilac Face menu bar (File, Edit, Format, View, Help) and a white sheet with the prompt in DM Mono (the caption quotes it, for copying). It grows in from 96%, then the prompt types itself at 80 characters a second or faster (2 s at most), trailed by a steady 4 px Selection Violet caret.

### Balloon and list windows
Scene 5. The balloon (Balloon Paper and Edge, a tail at its lower left, the info icon, a small close box) holds the "Wait, but…" question; markers in the question are dropped, as the balloon is already the author's yellow. It pops from its tail (overshoot, 420 ms). Below, two white list windows: the Copilot app under a mint head, the Claude product under a lilac head; rows hold a Dusk Ink icon, the name and the value in 700, split by #E6DDF2 rules, and where the Copilot app is ahead its value sits in a mint edge pill. Between them, = (same) or ≠ (different) in Selection Violet 700 at 52 px. The windows slide in from either side, rows rise in turn, signs pop, edge pills bump; the payoff headline rises last.

### Named Rules
**The Instant Tab Rule.** A tab page swaps in one frame, like a real tab control. Motion belongs to what arrives inside the page (pops, rises, ticks, typing), never to the page itself; only the dialog-to-window change gets the zoom outline.

## Do's and Don'ts

### Do:
- **Do** keep each GIF at ≤ 250 frames and under 8 MB in one global palette of at most 256 colours (gif.py drops to 10 or 8⅓ fps and 224 or 160 colours before it gives up).
- **Do** hold each scene for its reading time (22 characters a second after a 1 s lead, capped at 12.5 s) and at least 3 s after its last element lands.
- **Do** keep the taskbar on every frame and every scene readable at a glance; sources, dates, full product names and fine print go in the caption.
- **Do** build any new piece the XP way, in CSS or SVG: gloss and a bevel line for chrome, Lilac Face, Page Paper or white for content, icons from the shared sprite.

### Don't:
- **Don't** bring back the replaced editorial-card world: dark aubergine cards, Instrument Serif italic mint emphasis, eyebrow or kicker labels above headlines, a step counter, folio numbers or a timeline footer.
- **Don't** put paragraphs, dates, sources, links or full product names in the GIF: a scene that needs more words sends them to the caption.
- **Don't** draw Windows or Microsoft logos or the Windows flag; the start button carries the series' receipt icon. Every window stays schematic, never a screenshot presented as real, with no robots or glowing brains.
- **Don't** use emoji or text glyphs as icons or controls: caption buttons, checkboxes and the question and info icons are drawn.
- **Don't** add idle motion to a settled scene (blinking, shimmer, looping pulses): static holds are free, and every changed frame spends the frame budget.
