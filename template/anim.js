// Agent Field Notes · animated edition (GIF, 1080 × 1350).
// AFN.build(spec) lays out the five scenes and their choreography; AFN.seek(ms) draws any instant.
// Field Notes XP: scene 1 is a Yes/No question dialog on an XP-style desktop; scenes 2–5 are the tabs of one window.
// Frame 0 is the finished dialog (it doubles as the thumbnail) and the loop ends by rebuilding it.
(() => {
  const SCENES = ["hook", "new", "setup", "try", "check"];
  const TABS = ["What’s new", "Set up", "Try it", "What I’d check"];  // scenes 2–5 are the tabs of one window
  const STARS = [[42, 30], [138, 92], [236, 44], [352, 118], [470, 26], [596, 84], [708, 36], [826, 110], [930, 58], [1036, 132]];
  const QUESTION_ICON = `<svg class="dlg-ic" viewBox="0 0 96 96"><defs><linearGradient id="afn-q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDB4FF"/><stop offset=".55" stop-color="#7A4AEB"/><stop offset="1" stop-color="#5326C0"/></linearGradient></defs><circle cx="48" cy="48" r="44" fill="url(#afn-q)" stroke="#fff" stroke-width="4"/><ellipse cx="48" cy="27" rx="27" ry="13" fill="#fff" opacity=".22"/><path d="M35 38c0-8 6-13.5 13.5-13.5S62 29.5 62 37c0 6-4 8.6-8 11.2-3 2-4.5 3.6-4.5 7.6V59" fill="none" stroke="#fff" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="49.5" cy="72" r="5.8" fill="#fff"/></svg>`;
  const INFO_ICON = `<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="#5B2CCB" stroke="#fff" stroke-width="2.5"/><rect x="19" y="18.5" width="6" height="15" rx="2" fill="#fff"/><circle cx="22" cy="12.5" r="3.4" fill="#fff"/></svg>`;
  const TITLE_BUTTONS = `<span class="tb-btns"><i class="b-min"></i><i class="b-max"></i><i class="b-close"></i></span>`;
  const ROW_ICONS = new Set(["mug", "notebook", "i-doc", "i-box", "i-user", "i-key", "i-chart", "i-shield", "i-card", "i-bug", "i-clock", "i-lock", "i-chat", "i-cart", "i-globe", "i-desktop", "i-term", "i-spark", "i-puzzle"]);

  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const inline = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/==(.+?)==/g, "<mark>$1</mark>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
  const plain = s => String(s ?? "").replace(/\*\*|==|\*/g, "");
  const icon = (name, cls = "") => `<svg class="ic ${cls}"><use href="#${name}"/></svg>`;
  const rowIcon = name => (name && ROW_ICONS.has(name) ? icon(name) : "");  // icons named by the spec
  const pad = n => String(n).padStart(2, "0");

  // ---------- tween engine ----------
  const tracks = new Map(), hooks = [];
  const EASE = {
    lin: x => x,
    out: x => 1 - Math.pow(1 - x, 3),
    inout: x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    in: x => x * x * x,
    back: x => 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2),
  };
  function tw(node, start, dur, props, ease = "out") {
    if (!node) return;
    if (!tracks.has(node)) tracks.set(node, {});
    const t = tracks.get(node);
    for (const [p, [a, b]] of Object.entries(props)) (t[p] ||= []).push({start, dur, a, b, ease});
  }
  const set = (node, t, props) => tw(node, t, 0, Object.fromEntries(Object.entries(props).map(([k, v]) => [k, [v, v]])));
  function valueAt(segs, t) {
    let cur = null;
    for (const s of segs) { if (s.start <= t) cur = s; else break; }
    if (!cur) return segs[0].a;
    const p = cur.dur <= 0 ? 1 : Math.min(1, (t - cur.start) / cur.dur);
    return cur.a + (cur.b - cur.a) * EASE[cur.ease](p);
  }
  function seek(t) {
    for (const [node, props] of tracks) {
      const v = {};
      for (const p in props) v[p] = valueAt(props[p], t);
      let tr = "";
      if ("x" in v || "y" in v) tr += `translate(${v.x || 0}px,${v.y || 0}px) `;
      if ("s" in v) tr += `scale(${v.s}) `;
      if ("sx" in v) tr += `scaleX(${v.sx}) `;
      if ("sy" in v) tr += `scaleY(${v.sy}) `;
      if ("r" in v) tr += `rotate(${v.r}deg) `;
      if (tr) node.style.transform = tr;
      if ("o" in v) node.style.opacity = v.o;
      if ("mk" in v) node.style.backgroundSize = `${v.mk}% 100%`;
      if ("dash" in v) node.style.strokeDashoffset = v.dash;
      if ("w" in v) node.style.width = `${v.w}%`;
    }
    for (const f of hooks) f(t);
  }

  // ---------- builders ----------
  const shoutLines = arr => arr.map(l => `<span class="ln"><span class="lt">${inline(l)}</span></span>`).join("");
  function receipt(side, cls, extra = "") {
    const rows = side.rows.map(r => `<div class="r-row ${r.mark === "gone" ? "gone" : ""}">${rowIcon(r.icon)}<span class="nm"><span class="nm-t">${esc(r.name)}${r.mark === "gone" ? '<i class="strike"></i>' : ""}</span></span>
        ${r.mark === "gone" ? `<span class="miss">${esc(r.value)}</span>` : `<span class="q ${r.mark === "flag" || r.mark === "edge" ? r.mark : ""}">${esc(r.value)}</span>`}</div>`).join("");
    const total = side.total ? `<div class="r-total"><span>${esc(side.total[0])}</span><b>${esc(side.total[1])}</b></div>` : "";
    const head = side.icon && ROW_ICONS.has(side.icon) ? side.icon : cls === "ok" ? "i-check" : "i-alert";
    return `<div class="rcpt ${cls} ${extra}"><div class="r-head">${icon(head)}${esc(side.label)}</div>${rows}${total}</div>`;
  }
  // Comparison editions: the last scene puts the GitHub Copilot app next to a Claude product, row by row.
  function fromCompare(c) {
    const rows = c.rows || [], total = c.total;
    return {question: c.question, headline: c.headline, takeaway: c.takeaway,
      expected: {label: "GitHub Copilot app", icon: "i-desktop", total: total ? [total.name, total.copilot] : null,
        rows: rows.map(r => ({icon: r.icon, name: r.name, value: r.copilot, mark: r.edge ? "edge" : undefined}))},
      possible: {label: c.with, icon: c.with_icon || "i-term", total: total ? [total.name, total.claude] : null,
        rows: rows.map(r => ({icon: r.icon, name: r.name, value: r.claude}))}};
  }
  const tick = () => `<svg class="tick" viewBox="0 0 48 48"><rect x="3" y="3" width="42" height="42" rx="7"/><path pathLength="1" d="M13 24.5l7 7L35 16.5"/></svg>`;

  async function build(spec) {
    tracks.clear(); hooks.length = 0;
    const root = document.getElementById("gif");
    if (!document.getElementById("afn-icons")) document.body.insertAdjacentHTML("afterbegin", window.FIELD_NOTES_ICONS.replace("<svg ", '<svg id="afn-icons" '));
    const n = String(spec.issue).padStart(3, "0");
    const cmp = spec.compare, src2 = spec.compare_source;
    const ids = cmp ? [...SCENES.slice(0, 4), "compare"] : SCENES;
    const tabNames = cmp ? [...TABS.slice(0, 3), "Compare"] : TABS;
    const srcMain = `${esc(spec.source.name)} · ${esc(spec.source.date)}`;
    root.innerHTML = `
      <div class="desk">${STARS.map(([x, y]) => `<i class="star" style="left:${x}px;top:${y}px"></i>`).join("")}
        <svg class="hill" viewBox="0 0 1080 440" preserveAspectRatio="none"><defs><linearGradient id="afn-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#A6F6DA"/><stop offset=".32" stop-color="#4ED3A6"/><stop offset=".78" stop-color="#1B7A5C"/><stop offset="1" stop-color="#11463A"/></linearGradient></defs>
          <path d="M0 196C190 132 400 120 590 176S920 262 1080 196V440H0Z" fill="#3B2272"/><path d="M0 300C210 214 470 176 726 236S1004 328 1080 300V440H0Z" fill="url(#afn-hill)"/></svg></div>
      <section class="wnd"><div class="frame"><header class="tbar"><span class="tb-ic">${icon("i-receipt")}</span><b class="tb-t">${inline(spec.title)}</b>${TITLE_BUTTONS}</header>
        <div class="client"><nav class="tabs">${tabNames.map(t => `<span class="tab">${esc(t)}</span>`).join("")}</nav><div class="page"></div></div>
        <footer class="sbar"><span class="cell"><span class="k">${cmp && src2 ? "Sources" : "Source"}</span><span>${srcMain}</span></span>${cmp && src2 ? `<span class="cell">${esc(src2.name)}</span>` : ""}</footer></div></section>
      <section class="g-stage" id="stage"></section><i class="zoomrect"></i>
      <footer class="taskbar"><span class="start">${icon("i-receipt")}start</span><span class="task">${icon("i-receipt")}Agent Field Notes</span><span class="tray">${icon("i-clock")}No. ${n}</span></footer>`;
    const stage = root.querySelector("#stage");
    const hk = spec.hook, nw = spec.new, su = spec.setup, tr = spec.try, ck = cmp ? fromCompare(cmp) : spec.check;
    const tease = String(hk.tease ?? hk.question ?? "").replace(/\s*(…|\.{3})\s*$/, "");  // the progress bar is drawn and animated
    const illus = cmp ? `Per both products’ docs${src2 && src2.checked ? ` · ${esc(src2.checked)}` : ""}` : "Illustration / not an observed result.";
    const sourcesLine = cmp && src2 ? `<b>Sources</b> ${srcMain}<br>${esc(src2.name)}` : `<b>Source</b> ${srcMain}`;
    const flowNode = f => `<div class="node"><span class="n-ic">${rowIcon(f.icon) || icon("i-desktop")}</span><div><b>${esc(f.name)}</b><small>${esc(f.sub || "")}</small></div></div>`;
    stage.innerHTML = `
      <div class="scene s-hook"><div class="frame dlg"><header class="tbar"><span class="tb-ic">${icon("i-receipt")}</span><b class="tb-t">${esc(spec.topic)}</b>${TITLE_BUTTONS}</header>
        <div class="dlg-body">${QUESTION_ICON}<h2 class="shout">${shoutLines(hk.lines)}</h2>
          <div class="hk-row"><p class="hk-tease">${inline(tease)}<span class="dots3"><i></i><i></i><i></i></span></p></div>
          <div class="dlg-foot"><p class="dlg-src">${sourcesLine}</p><div class="btns"><span class="btn def">Yes</span><span class="btn">No</span></div></div></div></div></div>
      <div class="scene s-new"><h2 class="h">${inline(nw.headline)}</h2><p class="lead">${inline(nw.summary)}</p>
        <div class="chips">${nw.chips.map((c, i) => `<span class="chip ${i === 0 ? "mint" : ""}">${i === 0 ? '<span class="dot"></span>' : ""}${esc(c)}</span>`).join("")}</div>
        ${nw.flow ? `<div class="flow">${flowNode(nw.flow.from)}<div class="link"><i class="wire"></i><span>${esc(nw.flow.via)}</span></div>${flowNode(nw.flow.to)}</div>` : ""}</div>
      <div class="scene s-setup"><h2 class="h">${inline(su.headline)}</h2>
        <div class="steps">${su.steps.map((s, i) => `<div class="step">${tick()}<div class="step-body"><p><b class="sn">${i + 1}.</b> ${inline(s)}</p></div></div>`).join("")}</div>
        ${su.note ? `<div class="note">${INFO_ICON}<span>${inline(su.note)}</span></div>` : ""}</div>
      <div class="scene s-try"><h2 class="h">${inline(tr.headline)}</h2>
        <div class="prompt-wrap"><div class="p-top"><span class="tb-ic">${icon("i-doc")}</span><span class="p-name">prompt.txt</span>${(tr.chips || []).map(c => `<span class="chip">${esc(c)}</span>`).join("")}${TITLE_BUTTONS}</div>
          <div class="prompt-card"><div class="menu"><span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span></div>
            <div class="prompt">${tr.prompt.split(/\n\s*\n/).map(p => `<p>${[...p.trim()].map(ch => `<span class="ch">${esc(ch)}</span>`).join("")}</p>`).join("")}</div></div></div></div>
      <div class="scene s-check${cmp ? " s-compare" : ""}"><div class="ask"><div class="bh">${INFO_ICON}<b class="q">${inline(ck.question.replace(/==/g, ""))}</b><i class="bx"></i></div><span class="illus">${illus}</span></div>
        <div class="compare">${receipt(ck.expected, "ok")}<div class="mid"></div>${receipt(ck.possible, cmp ? "alt" : "bad")}</div>
        <h2 class="h pay">${inline(ck.headline)}</h2><p class="take">${inline(ck.takeaway)}</p></div>`;

    await Promise.all(['400 30px "Instrument Sans"', '500 30px "Instrument Sans"', '600 30px "Instrument Sans"', '700 30px "Instrument Sans"',
      'italic 700 30px "Instrument Sans"', '400 30px "DM Mono"', '500 30px "DM Mono"'].map(f => document.fonts.load(f)));
    await document.fonts.ready;

    // The shout: one size for all its lines, as big as the widest line allows (100 to 180 px).
    const shout = stage.querySelector(".shout"), shoutText = [...shout.querySelectorAll(".lt")];
    const widest = () => Math.max(...shoutText.map(x => x.getBoundingClientRect().width));
    for (let px = 180; px > 100 && widest() > shout.clientWidth; px -= 4) shout.style.fontSize = `${px - 4}px`;

    // Receipt names stay on one line: long ones shrink (to 76% at most), equally across both receipts.
    for (const group of stage.querySelectorAll(".compare")) {
      const names = [...group.querySelectorAll(".r-row .nm")];
      const over = () => names.some(nm => nm.firstElementChild.offsetWidth > nm.clientWidth + 1);
      const base = names.length ? parseFloat(getComputedStyle(names[0]).fontSize) : 0;
      for (let px = base - 1; names.length && over() && px >= base * .76; px--) names.forEach(nm => { nm.style.fontSize = px + "px"; });
    }

    // Sources stay at 20 px or more: a long pair wraps onto a second status-bar row and the page gives up the room.
    const cells = [...root.querySelectorAll(".sbar .cell")], sbar = root.querySelector(".sbar");
    const sbarOver = () => cells.some(c => c.scrollWidth > c.clientWidth + 1);
    for (let px = 21; sbarOver() && px >= 20; px--) sbar.style.fontSize = px + "px";
    if (sbarOver()) { sbar.classList.add("tall"); stage.style.height = `${stage.offsetHeight - 44}px`; }

    // Shrink a scene uniformly (CSS zoom) if its content would not fit its box (the window page; the desktop for the dialog).
    const sceneEls = [...stage.querySelectorAll(".scene")];
    const fits = sc => { const b = sc.getBoundingClientRect().bottom; return [...sc.children].every(c => c.getBoundingClientRect().bottom <= b + 1); };
    for (const sc of sceneEls) { let k = 1; while (!fits(sc) && k > .78) { k = Math.round((k - .02) * 100) / 100; sc.style.zoom = k; } }
    for (const title of root.querySelectorAll(".tbar .tb-t"))
      for (let px = parseFloat(getComputedStyle(title).fontSize) - 2; title.scrollWidth > title.clientWidth + 1 && px >= 22; px -= 2) title.style.fontSize = px + "px";

    // List windows: equal row heights and the = / ≠ column.
    const mid = stage.querySelector(".s-check .mid");
    const nRows = Math.max(ck.expected.rows.length, ck.possible.rows.length);
    mid.style.setProperty("--rows", `repeat(${nRows}, 72px)`);
    const syms = [];
    for (let i = 0; i < nRows; i++) {
      const a = ck.expected.rows[i], b = ck.possible.rows[i];
      const same = a && b && plain(a.value).toLowerCase() === plain(b.value).toLowerCase() && !b.mark && !a.mark;
      syms.push(Object.assign(document.createElement("span"), {textContent: same ? "=" : "≠"}));
    }
    const tA = ck.expected.total, tB = ck.possible.total;
    if (tA && tB) syms.push(Object.assign(document.createElement("span"), {textContent: plain(tA[1]) === plain(tB[1]) ? "=" : "≠"}));
    syms.forEach((s, i) => { s.style.gridRow = String(i + 2); if (i === nRows) s.style.color = "var(--text-2)"; mid.append(s); });
    mid.style.gridTemplateRows = `64px repeat(${nRows}, 72px) 80px`;

    // ---------- choreography ----------
    const OUT = 320;
    const [sHook, sNew, sSetup, sTry, sCheck] = sceneEls;
    const q = (sc, sel) => sc.querySelector(sel), qa = (sc, sel) => [...sc.querySelectorAll(sel)];
    // Pacing: a scene stays until its text can be read at a relaxed pace (READ_CPS characters a second for
    // sentences, LABEL of that weight for chips, cards and receipts), and at least HOLD after its last element
    // appears. Holds cost nothing in the GIF: identical frames merge into one long frame.
    const READ_CPS = 22, LABEL = .35, LEAD = 1000, HOLD = 3000, MAX_SCENE = 12500;
    const BODY = ".shout, .hk-tease, .h, .lead, .steps, .note, .prompt, .ask, .take", LABELS = ".chips, .flow, .illus, .compare";
    const textLen = (sc, sel) => qa(sc, sel).reduce((n, el) => n + el.textContent.replace(/\s+/g, " ").trim().length, 0);
    const readEnd = (sc, start, shown) => Math.round(Math.max(shown + HOLD, Math.min(start + MAX_SCENE,
      start + LEAD + (textLen(sc, BODY) + LABEL * textLen(sc, LABELS)) / READ_CPS * 1000)));
    const Z = 480;  // the XP zoom rectangle between the dialog and the window
    const enter = (sc, t) => { set(sc, 0, {o: 0}); set(sc, t, {o: 1}); };  // a tab switch swaps the page at once
    const leave = (sc, t) => set(sc, t + OUT, {o: 0});
    const rise = (node, t, d = 360, dy = 28) => { set(node, 0, {o: 0, y: dy}); tw(node, t, d, {o: [0, 1], y: [dy, 0]}); };
    const pop = (node, t, d = 380) => { set(node, 0, {o: 0, s: .6}); tw(node, t, d, {o: [0, 1], s: [.6, 1]}, "back"); };
    const sweep = (sc, t, d = 600) => qa(sc, "mark").forEach(m => { set(m, 0, {mk: 0}); tw(m, t, d, {mk: [0, 100]}, "inout"); });
    const starts = [0];
    let t = 0;

    // 1 · hook: the question dialog, complete at t = 0 (the thumbnail). Each line of the shout lands on a beat, the
    // question icon kicks, the progress bar fills twice ("wait for it"), Yes pulses, and a zoom rectangle carries the
    // dialog into the window.
    const hookEls = {lines: qa(sHook, ".shout .ln"), row: q(sHook, ".hk-row"),
      dots: qa(sHook, ".dots3 i"), next: q(sHook, ".dlg-ic"), yes: q(sHook, ".btn.def")};
    set(sHook, 0, {o: 1, y: 0, s: 1});
    set(hookEls.row, 0, {o: 1, y: 0});
    hookEls.lines.forEach(l => set(l, 0, {o: 1, s: 1}));
    qa(sHook, "mark").forEach(m => set(m, 0, {mk: 100}));
    hookEls.dots.forEach(d => set(d, 0, {o: 1}));
    set(hookEls.next, 0, {s: 1, r: 0, x: 0});
    hookEls.lines.forEach((l, i) => { const at = 520 + i * 240; tw(l, at, 120, {s: [1, 1.1]}); tw(l, at + 120, 260, {s: [1.1, 1]}, "back"); });
    const tBeat = 520 + hookEls.lines.length * 240;
    tw(hookEls.next, tBeat, 180, {s: [1, 1.2], r: [0, -16]}); tw(hookEls.next, tBeat + 180, 340, {s: [1.2, 1], r: [-16, 0]}, "back");
    const DOTS = [[1, .2, .2], [1, 1, .2], [1, 1, 1]], BEAT = 360;
    let td = tBeat + 420;
    for (let round = 0; round < 2; round++) for (const st of DOTS) { hookEls.dots.forEach((d, i) => set(d, td, {o: st[i]})); td += BEAT; }
    hookEls.dots.forEach(d => set(d, td, {o: 1}));
    set(hookEls.yes, 0, {s: 1});
    tw(hookEls.yes, td + 120, 180, {s: [1, 1.08]}); tw(hookEls.yes, td + 300, 280, {s: [1.08, 1]}, "inout");  // the answer is yours
    t = Math.max(td + 1100, readEnd(sHook, 0, 0));
    set(sHook, t, {o: 0});  // the zoom rectangle grows over the dialog; the window replaces it at once

    // 2 · what's new
    starts.push(t); enter(sNew, t);
    const chips = qa(sNew, ".chip");
    chips.forEach((c, i) => pop(c, t + 860 + i * 260));
    let shownNew = t + 860 + chips.length * 260 + 120;
    if (nw.flow) {
      const [na, nb] = qa(sNew, ".node"), wire = q(sNew, ".wire"), via = q(sNew, ".link span");
      const t0 = t + 860 + chips.length * 260 + 200;
      set(na, 0, {o: 0, x: -50}); tw(na, t0, 420, {o: [0, 1], x: [-50, 0]});
      set(wire, 0, {sy: 0}); tw(wire, t0 + 380, 420, {sy: [0, 1]}, "inout");
      rise(via, t0 + 560, 320, 10);
      set(nb, 0, {o: 0, x: 50}); tw(nb, t0 + 760, 420, {o: [0, 1], x: [50, 0]});
      shownNew = t0 + 760 + 420;
    }
    t = readEnd(sNew, t, shownNew); leave(sNew, t - OUT);

    // 3 · set up
    starts.push(t); enter(sSetup, t);
    const steps = qa(sSetup, ".step");
    steps.forEach((s, i) => {
      const t0 = t + 560 + i * 640;
      rise(s, t0, 400, 30);
      const c = s.querySelector(".tick circle"), p = s.querySelector(".tick path"), tk = s.querySelector(".tick");
      set(tk, 0, {s: 0}); tw(tk, t0 + 330, 300, {s: [0, 1]}, "back");
      set(p, 0, {dash: 1}); tw(p, t0 + 420, 320, {dash: [1, 0]}, "inout");
    });
    let tn = t + 560 + steps.length * 640 + 200;
    const note = q(sSetup, ".note");
    if (note) { rise(note, tn, 420, 18); tn += 420; }
    t = readEnd(sSetup, t, tn); leave(sSetup, t - OUT);

    // 4 · try it (typed prompt)
    starts.push(t); enter(sTry, t);
    const card = q(sTry, ".prompt-wrap"); set(card, 0, {o: 0, s: .96}); tw(card, t + 380, 420, {o: [0, 1], s: [.96, 1]});
    const chars = qa(sTry, ".ch"), CPS = Math.max(80, chars.length / 2), tType = t + 900, tTyped = tType + chars.length / CPS * 1000;
    const tryEnd = readEnd(sTry, t, tTyped);
    hooks.push(tt => {
      const n = Math.max(0, Math.min(chars.length, Math.floor((tt - tType) * CPS / 1000)));
      chars.forEach((c, i) => { c.classList.toggle("on", i < n); c.classList.remove("cur"); });
      if (n > 0 && tt < tryEnd) chars[n - 1].classList.add("cur");  // steady caret: no extra GIF frames
    });
    t = tryEnd; leave(sTry, t - OUT);

    // 5 · what I'd check
    starts.push(t); enter(sCheck, t);
    pop(q(sCheck, ".ask"), t - 80, 420); sweep(sCheck, t + 520, 700);
    const [ra, rb] = qa(sCheck, ".rcpt");
    set(ra, 0, {o: 0, x: -60}); tw(ra, t + 1200, 460, {o: [0, 1], x: [-60, 0]});
    set(rb, 0, {o: 0, x: 60}); tw(rb, t + 1450, 460, {o: [0, 1], x: [60, 0]});
    const rowsA = [...ra.querySelectorAll(".r-row")], rowsB = [...rb.querySelectorAll(".r-row")];
    rowsA.forEach((r, i) => rise(r, t + 1600 + i * 220, 300, 10));
    rowsB.forEach((r, i) => rise(r, t + 1850 + i * 220, 300, 10));
    const tTot = t + 1850 + nRows * 220 + 120;
    [ra, rb].forEach(r => rise(r.querySelector(".r-total"), tTot, 320, 10));
    syms.forEach((s, i) => pop(s, (i < nRows ? t + 1850 + i * 220 + 260 : tTot + 260), 420));
    let tFx = tTot + 600;
    sCheck.querySelectorAll(".flag, .edge").forEach(f => { set(f, 0, {s: 1}); tw(f, tFx, 220, {s: [1, 1.22]}); tw(f, tFx + 220, 320, {s: [1.22, 1]}, "back"); });
    rb.querySelectorAll(".strike").forEach(s => { set(s, 0, {sx: 0}); tw(s, tFx + 200, 380, {sx: [0, 1]}, "inout"); });
    rb.querySelectorAll(".miss").forEach(m => pop(m, tFx + 520, 380));
    rise(q(sCheck, ".pay"), tFx + 1100, 460, 30);
    rise(q(sCheck, ".take"), tFx + 1500, 420, 18);
    t = readEnd(sCheck, t, tFx + 1500 + 420); set(sCheck, t, {o: 0});

    // loop: rebuild the teaser so the last frame flows into frame 0
    const L = t;
    set(sHook, L, {o: 1, y: 0, s: 1});  // the dialog is back at once: its sources never leave the screen
    const hide = (node, props) => node && set(node, L, props);
    hookEls.lines.forEach((l, i) => { hide(l, {o: 0, s: 1.32}); tw(l, L + 140 + i * 160, 320, {o: [0, 1], s: [1.32, 1]}); });
    const tRow = L + 140 + hookEls.lines.length * 160 + 40;
    hide(hookEls.row, {o: 0, y: 22}); tw(hookEls.row, tRow, 360, {o: [0, 1], y: [22, 0]});
    qa(sHook, "mark").forEach(m => { hide(m, {mk: 0}); tw(m, tRow + 260, 440, {mk: [0, 100]}, "inout"); });
    hookEls.dots.forEach(d => set(d, L, {o: 1}));
    hide(hookEls.next, {s: 0, r: -40, x: 0}); tw(hookEls.next, tRow + 220, 400, {s: [0, 1], r: [-40, 0]}, "back");
    const total = tRow + 760;

    // ---------- chrome: the window opens after the dialog; its tabs are the steps ----------
    const wnd = root.querySelector(".wnd"), tabs = [...root.querySelectorAll(".tab")], zr = root.querySelector(".zoomrect");
    set(wnd, 0, {o: 0}); set(wnd, starts[1], {o: 1}); set(wnd, L, {o: 0});
    const dr = q(sHook, ".dlg").getBoundingClientRect(), wr = wnd.getBoundingClientRect();
    const dlgRect = {x: dr.left + dr.width / 2 - (wr.left + wr.width / 2), y: dr.top + dr.height / 2 - (wr.top + wr.height / 2),
      sx: dr.width / wr.width, sy: dr.height / wr.height};
    set(zr, 0, {o: 0, x: 0, y: 0, sx: 1, sy: 1});
    set(zr, starts[1] - Z, {o: 1}); set(zr, starts[1], {o: 0});
    tw(zr, starts[1] - Z, Z, {x: [dlgRect.x, 0], y: [dlgRect.y, 0], sx: [dlgRect.sx, 1], sy: [dlgRect.sy, 1]});
    set(zr, L - Z, {o: 1}); set(zr, L, {o: 0});
    tw(zr, L - Z, Z, {x: [0, dlgRect.x], y: [0, dlgRect.y], sx: [1, dlgRect.sx], sy: [1, dlgRect.sy]}, "in");
    hooks.push(tt => {
      let k = 0;
      starts.forEach((st, i) => { if (i && tt >= st) k = i; });
      if (tt >= L) k = 0;
      tabs.forEach((tab, i) => tab.classList.toggle("on", i === k - 1));
    });

    for (const props of tracks.values()) for (const p in props) props[p].sort((a, b) => a.start - b.start);
    const settle = [starts[1] - Z - 20, ...starts.slice(2).map(s => s - 20), L - Z - 20];
    return {total, fps: 12.5, scenes: ids.map((id, i) => ({id, start: starts[i], settled: settle[i]})), loop: L};
  }

  // Floating pieces (absolutely positioned labels) must not cover any visible text.
  function covered(scene) {
    const shown = el => {
      for (let n = el; n && n !== document.body; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < .5) return false;
      }
      return true;
    };
    const runs = [], walk = document.createTreeWalker(scene, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (!n.textContent.trim() || !shown(n.parentElement)) continue;
      const rg = document.createRange();
      rg.selectNodeContents(n);
      for (const b of rg.getClientRects()) if (b.width > 2 && b.height > 2) runs.push({el: n.parentElement, b, text: n.textContent.trim()});
    }
    const floats = [...scene.querySelectorAll("*")].filter(el => !el.matches(".cursor, .ripple, .strike, .paper, .paper *") && shown(el)
      && (el.matches(".sticker") || (getComputedStyle(el).position === "absolute" && el.textContent.trim())));
    const out = [];
    for (const f of floats) {
      const fb = f.getBoundingClientRect(), round = f.matches(".sticker");
      const cx = (fb.left + fb.right) / 2, cy = (fb.top + fb.bottom) / 2, rad = Math.min(fb.width, fb.height) / 2;
      const hit = r => {
        const b = r.b;
        if (round) return Math.hypot(Math.max(b.left - cx, 0, cx - b.right), Math.max(b.top - cy, 0, cy - b.bottom)) < rad - 4;
        return Math.min(fb.right, b.right) - Math.max(fb.left, b.left) > 3 && Math.min(fb.bottom, b.bottom) - Math.max(fb.top, b.top) > 3;
      };
      const victim = runs.find(r => !f.contains(r.el) && !r.el.contains(f) && hit(r));
      if (victim) out.push(`"${(f.textContent.trim() || f.className).slice(0, 20)}" covers the text "${victim.text.slice(0, 30)}"`);
    }
    return out;
  }

  // Layout audit at each scene's settled instant: anything outside its box (the window page, or the desktop for the
  // dialog), clipped or covered is a problem.
  function audit(info) {
    const problems = [];
    const frame = document.getElementById("gif").getBoundingClientRect();
    for (const sc of info.scenes) {
      seek(sc.settled);
      const el = document.querySelector(`.s-${sc.id}`), box = el.getBoundingClientRect();
      const zoom = parseFloat(el.style.zoom || 1);
      if (zoom < 1) problems.push(`note: ${sc.id} scaled to ${zoom}`);
      for (const c of el.querySelectorAll("*")) {
        const b = c.getBoundingClientRect();
        if (!b.width || c.closest(".paper") || c.matches(".cursor, .ripple, .sticker, .sticker *")) continue;
        if (b.bottom > box.bottom + 2 || b.right > frame.right - 40 || b.left < frame.left + 40) { problems.push(`${sc.id}: ${c.className || c.tagName} outside the stage`); break; }
      }
      for (const c of el.querySelectorAll(".chip, .r-row, .url, .b-tab, .ln, .nm")) {
        if (c.scrollWidth > c.clientWidth + 1 && getComputedStyle(c).overflow !== "visible") problems.push(`${sc.id}: ${c.className} clipped`);
      }
      for (const nm of el.querySelectorAll(".r-row .nm")) {
        if (nm.firstElementChild.offsetWidth > nm.clientWidth + 1) problems.push(`${sc.id}: receipt row name "${nm.textContent.trim()}" is too long`);
      }
      for (const msg of covered(el)) problems.push(`${sc.id}: ${msg}`);
      for (const lt of el.querySelectorAll(".shout .lt")) {
        if (lt.getBoundingClientRect().width > lt.parentElement.getBoundingClientRect().width + 1) problems.push(`${sc.id}: shout line "${lt.textContent}" is too long`);
      }
    }
    for (const t of document.querySelectorAll(".tbar .tb-t")) if (t.scrollWidth > t.clientWidth + 1) problems.push(`title bar text too long: "${t.textContent}"`);
    seek(0);
    return problems.filter(p => !p.startsWith("note:")).concat(problems.filter(p => p.startsWith("note:")));
  }

  window.AFN = {build, seek, audit};
})();
