// Monta as páginas de um capítulo (CARROSSEL.monta) e confere o layout (CARROSSEL.audita).
// Coordenadas de "arte" em px da página (1080×1350); recortes e marcas em px da captura original.
window.CARROSSEL = (() => {
  const W = 1080, H = 1350, M = 72;
  const TELAS = '../assets/telas/', MARCA = '../assets/marca/', SELOS = '../assets/selos/';
  // Material Symbols Rounded, preenchidos (Apache 2.0)
  const ICONES = {
    seta: 'M686-450H190q-13 0-21.5-8.5T160-480q0-13 8.5-21.5T190-510h496L459-737q-9-9-9-21t9-21q9-9 21-9t21 9l278 278q5 5 7 10t2 11q0 6-2 11t-7 10L501-181q-9 9-21 9t-21-9q-9-9-9-21t9-21l227-227Z',
    sol: 'M480-280q-83 0-141.5-58.5T280-480q0-83 58.5-141.5T480-680q83 0 141.5 58.5T680-480q0 83-58.5 141.5T480-280ZM80-440q-17 0-28.5-11.5T40-480q0-17 11.5-28.5T80-520h80q17 0 28.5 11.5T200-480q0 17-11.5 28.5T160-440H80Zm720 0q-17 0-28.5-11.5T760-480q0-17 11.5-28.5T800-520h80q17 0 28.5 11.5T920-480q0 17-11.5 28.5T880-440h-80ZM480-760q-17 0-28.5-11.5T440-800v-80q0-17 11.5-28.5T480-920q17 0 28.5 11.5T520-880v80q0 17-11.5 28.5T480-760Zm0 720q-17 0-28.5-11.5T440-80v-80q0-17 11.5-28.5T480-200q17 0 28.5 11.5T520-160v80q0 17-11.5 28.5T480-40ZM226-678l-43-42q-12-11-11.5-28t11.5-29q12-12 29-12t28 12l42 43q11 12 11 28t-11 28q-11 12-27.5 11.5T226-678Zm494 495-42-43q-11-12-11-28.5t11-27.5q11-12 27.5-11.5T734-282l43 42q12 11 11.5 28T777-183q-12 12-29 12t-28-12Zm-42-495q-12-11-11.5-27.5T678-734l42-43q11-12 28-11.5t29 11.5q12 12 12 29t-12 28l-43 42q-12 11-28 11t-28-11ZM183-183q-12-12-12-29t12-28l43-42q12-11 28.5-11t27.5 11q12 11 11.5 27.5T282-226l-42 43q-11 12-28 11.5T183-183Z',
    lua: 'M480-120q-151 0-255.500-104.500T120-480q0-138 90-239.500T440-838q13-2 23 3.500t16 14.500q6 9 6.500 21t-7.500 23q-17 26-25.500 55t-8.500 61q0 90 63 153t153 63q31 0 61.500-9t54.500-25q11-7 22.500-6.500T819-479q10 5 15.500 15t3.500 24q-14 138-117.500 229T480-120Z',
  };

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // **forte**, *ênfase*, ~risco à mão~, _palavra apagada_, [] lacuna para o leitor completar
  const RISCO = '<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M1 13 C18 5, 38 16, 58 8 S88 9, 99 6"/></svg>';
  const rico = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/~(.+?)~/g, `<s>$1${RISCO}</s>`).replace(/_(.+?)_/g, '<i>$1</i>').replace(/\[\]/g, `<b class="lacuna">${RISCO}</b>`);
  const icone = (n) => `<svg class="ic" viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICONES[n]}"/></svg>`;
  const px = (e, o) => { for (const k in o) if (o[k] != null) e.style[k] = typeof o[k] === 'number' && k !== 'zIndex' ? `${o[k]}px` : o[k]; return e; };

  function titulo(t) {
    const h = el('h2', `titulo ${t.voz || 'manchete'}`, t.t.split('|').map((l) => `<span class="l">${rico(l)}</span>`).join(''));
    Object.assign(h.dataset, { max: t.max || (t.voz === 'afirmacao' ? 150 : 96), alt: t.alt || 620, larg: t.larg || W - 2 * M });
    return h;
  }

  function ajusta(h) { // maior corpo em que toda linha cabe na medida e o bloco cabe na altura
    const larg = +h.dataset.larg, alt = +h.dataset.alt;
    let a = 40, b = +h.dataset.max;
    const cabe = (f) => { h.style.fontSize = `${f}px`; return [...h.children].every((l) => l.offsetWidth <= larg) && h.offsetHeight <= alt; };
    if (cabe(b)) return;
    while (b - a > 0.5) { const m = (a + b) / 2; if (cabe(m)) a = m; else b = m; }
    cabe(Math.floor(a));
  }

  function imagem(tela, escala, rx = 0, ry = 0) {
    const i = el('img'); i.src = `${TELAS}${tela}.webp`; i.alt = '';
    i.addEventListener('load', () => { i.style.width = `${i.naturalWidth * escala(i)}px`; i.style.left = `${-rx * escala(i)}px`; i.style.top = `${-ry * escala(i)}px`; });
    return i;
  }

  // Marcas à mão sobre a tela real, em px da captura
  function camada(marcas, esc, rx = 0, ry = 0) {
    const g = (marcas || []).map((m) => {
      const [x, y, w, h] = m.em.map((v, i) => (v - (i === 0 ? rx : i === 1 ? ry : 0)) * esc);
      if (m.tipo === 'grifo') return `<rect class="grifo" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * 0.12}"/>`;
      if (m.tipo === 'letra') return `<g class="letra"><circle cx="${x}" cy="${y}" r="46" stroke-width="7"/><text x="${x}" y="${y + 2}" font-size="54">${m.letra}</text></g>`;
      if (m.tipo === 'rabisco') { // esconde a resposta até a página seguinte
        const n = Math.round(w / (h * 0.3)), passo = w / n; let d = `M${x} ${y + h * 0.86}`;
        for (let i = 1; i <= n; i++) d += ` L${x + passo * i} ${y + h * (i % 2 ? 0.1 + (i % 3) * 0.04 : 0.9 - (i % 3) * 0.05)}`;
        return `<path class="traco" stroke-width="${h * 0.4}" d="${d}"/>`;
      }
      if (m.tipo === 'cursor') return `<path class="traco" stroke-width="9" d="M${x} ${y} L${x + 2} ${y + h}"/>`;
      const cx = x + w / 2, cy = y + h / 2, a = w / 2, b = h / 2; // círculo de caneta: duas voltas que não fecham
      return `<path class="traco" stroke-width="${m.t || 8}" d="M${cx - a * 0.72} ${cy - b * 0.9} C${cx - a * 0.1} ${cy - b * 1.28}, ${cx + a * 1.06} ${cy - b * 1.12}, ${cx + a} ${cy + b * 0.06} C${cx + a * 0.94} ${cy + b * 1.16}, ${cx - a * 0.5} ${cy + b * 1.24}, ${cx - a * 0.94} ${cy + b * 0.52} C${cx - a * 1.2} ${cy - b * 0.24}, ${cx - a * 0.6} ${cy - b * 1.12}, ${cx + a * 0.34} ${cy - b * 1.04}"/>`;
    });
    return `<svg class="camada" aria-hidden="true">${g.join('')}</svg>`;
  }

  const LARG = {}; // largura natural de cada captura, preenchida antes de montar
  const ARTES = {
    aparelho(a) {
      const f = px(el('figure', 'aparelho'), { left: a.x, top: a.y }); f.style.setProperty('--w', `${a.w}px`);
      const util = a.w * 0.94, k = util / LARG[a.tela], v = px(el('div', 'visor'), { height: a.h || H - a.y + 60 });
      v.append(imagem(a.tela, () => k, 0, a.rola || 0)); f.append(v); f.insertAdjacentHTML('beforeend', camada(a.marcas, k, 0, a.rola || 0)); return f;
    },
    objeto(a) {
      const [rx, ry, rw, rh] = a.r, k = a.w / rw;
      const d = px(el('figure', `objeto ${a.pixel ? 'pixel' : ''} ${a.plano ? 'plano' : ''}`), { left: a.x, top: a.y, width: a.w, height: rh * k, borderRadius: (a.raio || 0) * k, transform: a.gira ? `rotate(${a.gira}deg)` : null, zIndex: a.z });
      d.append(imagem(a.tela, () => k, rx, ry)); d.insertAdjacentHTML('beforeend', camada(a.marcas, k, rx, ry)); return d;
    },
    folha(a) {
      const [rx, ry, rw, rh] = a.r, k = W / rw, r = (a.raio || 60) * k;
      const d = px(el('figure', 'folha'), { height: rh * k, borderRadius: `${r}px ${r}px 0 0` });
      d.append(imagem(a.tela, () => k, rx, ry)); d.insertAdjacentHTML('beforeend', camada(a.marcas, k, rx, ry)); return d;
    },
    cena(a) {
      const w = a.w || W, h = a.h || H, [rx, ry, rw] = a.r, k = w / rw;
      const d = px(el('figure', `cena ${a.liso ? '' : 'pixel'}`), { left: a.x || 0, top: a.y || 0, width: w, height: h });
      d.append(imagem(a.tela, () => k, rx, ry)); d.insertAdjacentHTML('beforeend', camada(a.marcas, k, rx, ry)); return d;
    },
    caramelo(a) {
      const i = el('img', 'cao'); i.src = `${MARCA}${a.pose === 'rosto' ? 'caramelo-rosto' : 'caramelo'}.webp`; i.alt = 'Caramelo, o vira-lata do Caramelingo';
      return px(i, { height: a.h, left: a.x, right: a.dir, top: a.y, bottom: a.base, zIndex: a.z, transform: a.gira ? `rotate(${a.gira}deg)` : null });
    },
    balao(a) { const p = px(el('p', 'balao', rico(a.t)), { left: a.x, right: a.dir, top: a.y, bottom: a.base, width: a.w }); if (a.cauda) p.style.setProperty('--cauda', a.cauda); return p; },
    rotulo(a) { return px(el('p', `rotulo ${a.seta ? 'deslize' : ''} ${a.nota ? 'nota' : ''}`, rico(a.t) + (a.seta ? icone('seta') : '')), { left: a.x, right: a.dir, top: a.y }); },
    frase(a) { return px(el('p', 'texto frase', rico(a.t)), { left: a.x || M, top: a.y, width: a.w || W - 2 * M, fontSize: a.corpo }); },
    selos(a) {
      const d = px(el('div', `selos ${a.linha ? '' : 'coluna'}`, `<img class="selo-apple" src="${SELOS}app-store-pt-br.svg" alt="Baixar na App Store"><img class="selo-google" src="${SELOS}google-play-pt-br.png" alt="Disponível no Google Play">`), { left: a.x || M, top: a.y });
      d.style.setProperty('--h', `${a.h || 132}px`); return d;
    },
    endereco(a) { return px(el('p', 'endereco', esc(a.t)), { top: a.y, left: a.x }); },
    metade(a) {
      const d = px(el('div', `metade ${a.lado}`), { top: a.y, height: a.h }); d.append(el('p', 'quem', rico(a.quem)));
      const f = el('p', 'fala titulo', a.t.split('|').map((l) => `<span class="l">${rico(l)}</span>`).join('')); Object.assign(f.dataset, { max: a.max || 92, alt: a.alt || a.h - 150, larg: W - 2 * M }); d.append(f); return d;
    },
  };

  function percurso(i, n) {
    const L = 176, passo = L / (n - 1); let s = `<svg class="percurso" viewBox="-13 -13 ${L + 26} 26" width="${L + 26}" height="26" aria-hidden="true"><line class="resto" x1="0" y1="0" x2="${L}" y2="0"/>`;
    if (i) s += `<line class="feito" x1="0" y1="0" x2="${i * passo}" y2="0"/>`;
    for (let k = 0; k < n; k++) s += `<circle class="${k < i ? 'estacao-feita' : k === i ? 'estacao-atual' : 'estacao-futura'}" cx="${k * passo}" cy="0" r="${k === i ? 9 : 5}"/>`;
    return s + '</svg>';
  }

  // A última página é sempre a mesma: pergunta, selos, endereço e o Caramelo
  function fecho(f, link) {
    return {
      campo: 'marca', titulos: [{ voz: 'afirmacao', t: f.titulo, max: 128, alt: 330 }], frase: f.frase,
      arte: [{ tipo: 'selos', y: 676, h: 132 }, { tipo: 'endereco', t: link, y: 1024 }, { tipo: 'rotulo', t: 'O link está na legenda.', x: M, y: 1084, nota: true },
        { tipo: 'caramelo', h: 540, dir: 24, base: 30 }, { tipo: 'balao', t: f.balao, base: 588, dir: 72, w: f.balaoW || 420, cauda: '56%' }],
    };
  }

  function pagina(p, i, n, cap) {
    const s = el('section', `pagina ${p.campo || 'tinta'} ${p.trilhoClaro ? 'trilho-claro' : ''}`);
    s.dataset.pagina = i + 1;
    for (const a of p.arte || []) s.append(ARTES[a.tipo](a));
    if (p.titulos || p.frase) {
      const t = px(el('div', 'texto'), { top: p.y == null ? (i ? 112 : 132) : p.y, left: p.x });
      (p.titulos || []).forEach((x) => t.append(titulo(x)));
      if (p.frase) t.append(px(el('p', 'frase', rico(p.frase).replace(/\|/g, '<br>')), { width: p.larguraFrase, fontSize: p.corpoFrase }));
      s.append(t);
    }
    if (i === 0) s.append(el('p', 'rotulo capitulo', icone(cap.turno === 'manha' ? 'sol' : 'lua') + `Capítulo ${cap.cap} de ${cap.total}`));
    s.insertAdjacentHTML('beforeend', percurso(i, n));
    return s;
  }

  async function monta(cap) {
    const paginas = [...cap.paginas, fecho(cap.fecho, cap.endereco)], nomes = new Set();
    paginas.forEach((p) => (p.arte || []).forEach((a) => a.tela && nomes.add(a.tela)));
    await Promise.all([...nomes].map((n) => new Promise((ok, erro) => { const i = new Image(); i.onload = () => { LARG[n] = i.naturalWidth; ok(); }; i.onerror = () => erro(new Error(`tela não encontrada: ${n}`)); i.src = `${TELAS}${n}.webp`; })));
    const main = document.querySelector('.baralho'); main.replaceChildren(...paginas.map((p, i) => pagina(p, i, paginas.length, cap)));
    await document.fonts.load('900 100px "Mona Sans"'); await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.complete ? null : new Promise((ok, erro) => { i.onload = ok; i.onerror = () => erro(new Error(`imagem não carregou: ${i.src}`)); })));
    document.querySelectorAll('.titulo').forEach(ajusta);
    return paginas.length;
  }

  // Problemas que impedem a publicação: texto fora da margem, pequeno demais ou coberto
  function audita() {
    const erros = [];
    if (!document.fonts.check('900 100px "Mona Sans"')) erros.push('a fonte Mona Sans não carregou');
    document.querySelectorAll('.pagina').forEach((s) => {
      const n = s.dataset.pagina, o = s.getBoundingClientRect(), textos = [...s.querySelectorAll('.titulo .l, .frase, .rotulo, .balao, .endereco, .quem')];
      const caixa = (e) => { const r = document.createRange(); r.selectNodeContents(e); const b = (e.matches('.l') ? e : r).getBoundingClientRect(); return { x: b.left - o.left, y: b.top - o.top, d: b.right - o.left, b: b.bottom - o.top }; };
      const cx = textos.map((e) => ({ e, c: caixa(e), f: parseFloat(getComputedStyle(e).fontSize), t: e.textContent.trim().slice(0, 40) }));
      cx.forEach(({ e, c, f, t }) => {
        const folga = e.matches('.titulo .l') ? 10 : 2;
        if (c.x < M - folga || c.d > W - M + folga) erros.push(`página ${n}: "${t}" passa da margem lateral (${Math.round(c.x)}–${Math.round(c.d)})`);
        if (c.y < 40 || c.b > H - 40) erros.push(`página ${n}: "${t}" encosta na borda (${Math.round(c.y)}–${Math.round(c.b)})`);
        const piso = e.matches('.titulo .l') ? 60 : e.matches('.frase') ? 44 : 36;
        if (f < piso) erros.push(`página ${n}: "${t}" tem ${Math.round(f)}px (mínimo ${piso})`);
      });
      for (let i = 0; i < cx.length; i++) for (let j = i + 1; j < cx.length; j++) {
        const a = cx[i], b = cx[j]; if (a.e.parentElement === b.e.parentElement && a.e.matches('.l')) continue;
        const h = Math.min(a.c.d, b.c.d) - Math.max(a.c.x, b.c.x), v = Math.min(a.c.b, b.c.b) - Math.max(a.c.y, b.c.y);
        if (h > 4 && v > 10) erros.push(`página ${n}: "${a.t}" sobre "${b.t}"`);
      }
      // objetos (aparelho, folha, cartas, Caramelo, selos) não podem cobrir texto
      s.querySelectorAll('.aparelho, .folha, .objeto, .cao, .selos').forEach((k) => {
        const r = k.getBoundingClientRect(), q = { x: r.left - o.left, y: r.top - o.top, d: r.right - o.left, b: r.bottom - o.top };
        cx.forEach(({ e, c, t }) => {
          if (e.matches('.balao') && k.matches('.cao')) return; // o balão fala por cima da orelha
          const h = Math.min(c.d, q.d) - Math.max(c.x, q.x), v = Math.min(c.b, q.b) - Math.max(c.y, q.y);
          if (h > 6 && v > 6) erros.push(`página ${n}: "${t}" encosta em ${k.className.split(' ')[0]} (${Math.round(h)}×${Math.round(v)})`);
        });
      });
    });
    return erros;
  }

  const texto = () => [...document.querySelectorAll('.pagina')].map((s) => [...s.querySelectorAll('.titulo, .frase, .rotulo, .balao, .endereco, .quem')].map((e) => [...(e.children.length && e.matches('.titulo') ? e.children : [e])].map((x) => x.textContent.trim()).join(' ')).join('\n'));

  return { monta, audita, texto };
})();
