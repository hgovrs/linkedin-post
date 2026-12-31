// Monta as páginas de um capítulo (CARROSSEL.monta) e confere o layout (CARROSSEL.audita).
// Posições em px da página (1080×1350); recortes de tela em px da captura; cenas em px do jogo.
window.CARROSSEL = (() => {
  const W = 1080, H = 1350, M = 60;
  const ASSETS = '../assets/';
  // Material Symbols Rounded, preenchidos (Apache 2.0)
  const ICONES = {
    sol: 'M480-280q-83 0-141.5-58.5T280-480q0-83 58.5-141.5T480-680q83 0 141.5 58.5T680-480q0 83-58.5 141.5T480-280ZM80-440q-17 0-28.5-11.5T40-480q0-17 11.5-28.5T80-520h80q17 0 28.5 11.5T200-480q0 17-11.5 28.5T160-440H80Zm720 0q-17 0-28.5-11.5T760-480q0-17 11.5-28.5T800-520h80q17 0 28.5 11.5T920-480q0 17-11.5 28.5T880-440h-80ZM480-760q-17 0-28.5-11.5T440-800v-80q0-17 11.5-28.5T480-920q17 0 28.5 11.5T520-880v80q0 17-11.5 28.5T480-760Zm0 720q-17 0-28.5-11.5T440-80v-80q0-17 11.5-28.5T480-200q17 0 28.5 11.5T520-160v80q0 17-11.5 28.5T480-40ZM226-678l-43-42q-12-11-11.5-28t11.5-29q12-12 29-12t28 12l42 43q11 12 11 28t-11 28q-11 12-27.5 11.5T226-678Zm494 495-42-43q-11-12-11-28.5t11-27.5q11-12 27.5-11.5T734-282l43 42q12 11 11.5 28T777-183q-12 12-29 12t-28-12Zm-42-495q-12-11-11.5-27.5T678-734l42-43q11-12 28-11.5t29 11.5q12 12 12 29t-12 28l-43 42q-12 11-28 11t-28-11ZM183-183q-12-12-12-29t12-28l43-42q12-11 28.5-11t27.5 11q12 11 11.5 27.5T282-226l-42 43q-11 12-28 11.5T183-183Z',
    lua: 'M480-120q-151 0-255.500-104.500T120-480q0-138 90-239.500T440-838q13-2 23 3.500t16 14.500q6 9 6.500 21t-7.500 23q-17 26-25.500 55t-8.500 61q0 90 63 153t153 63q31 0 61.500-9t54.500-25q11-7 22.500-6.500T819-479q10 5 15.500 15t3.500 24q-14 138-117.500 229T480-120Z',
    seta: 'M686-450H190q-13 0-21.5-8.5T160-480q0-13 8.5-21.5T190-510h496L459-737q-9-9-9-21t9-21q9-9 21-9t21 9l278 278q5 5 7 10t2 11q0 6-2 11t-7 10L501-181q-9 9-21 9t-21-9q-9-9-9-21t9-21l227-227Z',
    certo: 'M382-354l339-339q12-12 28.500-12t28.500 12q12 12 12 28.500T778-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.500-28.500T183-497q12-12 28.500-12t28.500 12l142 143Z',
    errado: 'M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z',
    bug: 'M480-120q-65 0-120.500-32T272-240h-72q-17 0-28.500-11.500T160-280q0-17 11.500-28.500T200-320h44q-3-20-3.500-40t-.500-40h-40q-17 0-28.500-11.500T160-440q0-17 11.500-28.500T200-480h40q0-20 .500-40t3.500-40h-44q-17 0-28.500-11.500T160-600q0-17 11.500-28.500T200-640h72q14-23 31.500-43t40.500-35l-37-38q-11-11-11-27.500t12-28.500q11-11 28-11t28 11l58 58q28-9 57-9t57 9l60-59q11-11 27.500-11t28.500 12q11 11 11 28t-11 28l-38 38q23 15 41.500 34.500T688-640h72q17 0 28.500 11.500T800-600q0 17-11.500 28.500T760-560h-44q3 20 3.500 40t.500 40h40q17 0 28.500 11.500T800-440q0 17-11.500 28.500T760-400h-40q0 20-.500 40t-3.500 40h44q17 0 28.500 11.500T800-280q0 17-11.500 28.500T760-240h-72q-32 56-87.500 88T480-120Zm-40-200h80q17 0 28.500-11.500T560-360q0-17-11.500-28.500T520-400h-80q-17 0-28.500 11.500T400-360q0 17 11.500 28.500T440-320Zm0-160h80q17 0 28.500-11.500T560-520q0-17-11.500-28.500T520-560h-80q-17 0-28.500 11.500T400-520q0 17 11.500 28.500T440-480Z',
    ideia: 'M480-80q-33 0-56.500-23.500T400-160h160q0 33-23.500 56.500T480-80ZM360-200q-17 0-28.500-11.500T320-240q0-17 11.500-28.500T360-280h240q17 0 28.500 11.500T640-240q0 17-11.500 28.500T600-200H360Zm-30-120q-69-41-109.500-110T180-580q0-125 87.500-212.500T480-880q125 0 212.500 87.500T780-580q0 81-40.500 150T630-320H330Z',
    duvida: 'M478-240q21 0 35.500-14.500T528-290q0-21-14.500-35.500T478-340q-21 0-35.500 14.500T428-290q0 21 14.500 35.500T478-240Zm2 160q-83 0-156-31.500T197-197q-54-54-85.500-127T80-480q0-83 31.500-156T197-763q54-54 127-85.500T480-880q83 0 156 31.500T763-763q54 54 85.500 127T880-480q0 83-31.500 156T763-197q-54 54-127 85.500T480-80Zm4-572q25 0 43.500 16t18.500 40q0 22-13.500 39T502-525q-23 20-40.500 44T444-427q0 14 10.500 23.500T479-394q15 0 25.500-10t13.500-25q4-21 18-37.500t30-31.500q23-22 39.500-48t16.500-58q0-51-41.500-83.500T484-720q-38 0-72.500 16T359-655q-7 12-4.500 25.500T368-609q14 8 29 5t25-17q11-15 27.500-23t34.500-8Z',
    foguete: 'M245-474q26-66 62.5-127T390-716l-52-11q-20-4-39 2t-33 20L140-579q-15 15-11.5 36t23.5 29l93 40Zm588-390q-106-5-201.5 41T461-702q-48 48-84.5 104T313-480q-5 13-5 26.5t10 23.5l125 125q10 10 23.5 10t26.5-5q62-27 118-63.5T715-448q75-75 121-170.5T877-820q0-8-4-16t-10-14q-6-6-14-10t-16-4ZM579-566q-23-23-23-56.5t23-56.5q23-23 56.5-23t56.5 23q23 23 23 56.5T692-566q-23 23-56.5 23T579-566Zm-92 334 40 93q8 20 29 24t36-11l126-126q14-14 20-33.5t2-39.5l-10-52q-55 46-115.5 82.5T487-232Zm-325-86q35-35 85-35.5t85 34.5q35 35 35 85t-35 85q-48 48-113.5 57T87-74q9-66 18.5-131.5T162-318Z',
    pessoa: 'M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-240v-32q0-34 17.500-62.500T224-378q62-31 126-46.500T480-440q66 0 130 15.500T736-378q29 15 46.500 43.500T800-272v32q0 33-23.500 56.500T720-160H240q-33 0-56.500-23.500T160-240Z',
  };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls.trim(); if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const TRACO = '<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M1 13 C18 5, 38 16, 58 8 S88 9, 99 6"/></svg>';
  // **forte**, *destaque*, [] lacuna para o leitor completar, | quebra de linha
  const rico = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\[\]/g, `<b class="lacuna">${TRACO}</b>`).replace(/\|/g, '<br>');
  const icone = (n) => `<svg class="ic" viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICONES[n]}"/></svg>`;
  const px = (e, o) => { for (const k in o) if (o[k] != null) e.style[k] = typeof o[k] === 'number' && k !== 'zIndex' ? `${o[k]}px` : o[k]; return e; };
  const gira = (g) => (g ? `rotate(${g}deg)` : null);

  function titulo(t, o = {}) {
    const h = el('h2', 'titulo', t.split('|').map((l) => `<span class="l">${rico(l)}</span>`).join(''));
    Object.assign(h.dataset, { max: o.max || 164, alt: o.alt || 360, larg: o.larg || W - 2 * M });
    return h;
  }
  function ajusta(h) { // maior corpo em que toda linha cabe na medida e o bloco cabe na altura
    const larg = +h.dataset.larg, alt = +h.dataset.alt; let a = 40, b = +h.dataset.max;
    const cabe = (f) => { h.style.fontSize = `${f}px`; return [...h.children].every((l) => l.offsetWidth <= larg) && h.offsetHeight <= alt; };
    if (cabe(b)) return;
    while (b - a > 0.5) { const m = (a + b) / 2; if (cabe(m)) a = m; else b = m; }
    cabe(Math.floor(a));
  }
  function imagem(src, k, rx = 0, ry = 0) {
    const i = el('img'); i.src = ASSETS + src; i.alt = '';
    i.addEventListener('load', () => px(i, { width: i.naturalWidth * k, left: -rx * k, top: -ry * k })); return i;
  }
  const LARG = {}; // largura natural de cada captura, preenchida antes de montar

  const ARTES = {
    cena(a) { const i = el('img', 'cena'); i.src = `${ASSETS}cenas/${a.cena}.png`; i.alt = ''; const k = a.k || 3; i.addEventListener('load', () => { i.style.width = `${i.naturalWidth * k}px`; }); return px(i, { left: a.x || 0, top: a.y || 0 }); },
    moldura(a) { const d = px(el('figure', 'moldura'), { left: a.x, top: a.y, width: a.w, height: a.h, transform: gira(a.gira), zIndex: a.z }); d.append(ARTES.cena({ cena: a.cena, k: a.k, x: -(a.rx || 0) * (a.k || 3), y: -(a.ry || 0) * (a.k || 3) })); return d; },
    celular(a) {
      const f = px(el('figure', 'celular'), { left: a.x, top: a.y, transform: gira(a.gira), zIndex: a.z }); f.style.setProperty('--w', `${a.w}px`);
      const k = (a.w * 0.94) / LARG[a.tela], v = px(el('div', 'visor'), { height: a.h || a.w * 1.95 }); v.append(imagem(`telas/${a.tela}.webp`, k, 0, a.rola || 0)); f.append(v); return f;
    },
    salta(a) { const [rx, ry, rw, rh] = a.r, k = a.w / rw; const d = px(el('figure', 'salta'), { left: a.x, top: a.y, width: a.w, height: rh * k, borderRadius: (a.raio == null ? 48 : a.raio) * k, transform: gira(a.gira), zIndex: a.z }); d.append(imagem(`telas/${a.tela}.webp`, k, rx, ry)); return d; },
    caramelo(a) { const i = el('img', 'cao'); i.src = `${ASSETS}marca/${a.cara || 'riso'}.webp`; i.alt = 'Caramelo, o vira-lata do Caramelingo'; return px(i, { height: a.h, left: a.x, right: a.dir, top: a.y, bottom: a.base, zIndex: a.z, transform: gira(a.gira) }); },
    halo(a) { return px(el('i', 'halo'), { left: a.x - a.r, top: a.y - a.r, width: 2 * a.r, height: 2 * a.r }); },
    balao(a) { const p = px(el('p', `balao ${a.lado || 'baixo'}`, rico(a.t)), { left: a.x, right: a.dir, top: a.y, bottom: a.base, width: a.w, fontSize: a.corpo, zIndex: a.z }); if (a.cauda) p.style.setProperty('--cauda', a.cauda); return p; },
    etiqueta(a) { return px(el('p', 'etiqueta', rico(a.t)), { left: a.x, right: a.dir, top: a.y, fontSize: a.corpo }); },
    aro(a) { return px(el('i', 'pino', `<span class="aro" style="width:${2 * a.r}px;height:${2 * a.r}px"></span>`), { left: a.x - a.r, top: a.y - a.r }); },
    dica(a) { return px(el('p', 'dica', rico(a.t) + icone('seta')), { left: a.x, right: a.dir, top: a.y }); },
    // provas de "como eu fiz": mapa em texto, código de verdade, tempos das palavras, navegador e personagens
    adesivo(a) { return px(el('p', 'adesivo', icone('foguete') + (a.t || 'Acabei de publicar')), { left: a.x, right: a.dir, top: a.y, transform: gira(a.gira == null ? -4 : a.gira) }); },
    figura(a) { const i = ARTES.cena(a); i.className = 'figura-pixel'; return i; },
    cartaz(a) { return px(el('div', 'painel', `<p class="frase">${rico(a.t)}</p>`), { left: a.x, top: a.y, width: a.w }); },
    ficha(a) { return px(el('div', 'par ficha', `<p class="pt">${rico(a.pt)}</p><p class="fala"><span class="t">${rico(a.t)}</span></p>`), { left: a.x, top: a.y, width: a.w }); },
    mapa(a) {
      const cel = a.w / a.linhas[0].length, d = px(el('div', 'terminal mapa'), { left: a.x, top: a.y, width: a.w, gridTemplateColumns: `repeat(${a.linhas[0].length}, ${cel}px)`, gridAutoRows: `${a.alt}px` });
      d.innerHTML = [...a.linhas.join('')].map((c) => `<i class="${c === '#' ? 'muro' : c === '.' ? 'chao' : c === '@' ? 'heroi' : 'ponto'}">${c}</i>`).join(''); return d;
    },
    codigo(a) {
      let html = esc(a.linhas.join('\n')); if (a.marca) html = html.split(esc(a.marca)).join('\u0001'); // trecho que a página quer mostrar
      html = html.replace(/("[^"]*")|\b(def|for|in|if|not)\b|\b(\d+)\b/g, (m, t, p) => `<b class="${t ? 'txt' : p ? 'chave' : 'num'}">${m}</b>`).replaceAll('\u0001', `<b class="txt">${esc(a.marca || '')}</b>`);
      return px(el('pre', 'terminal codigo', html), { left: a.x, top: a.y, width: a.w, fontSize: a.corpo || 36 });
    },
    tempos(a) { return px(el('div', 'terminal tempos', a.palavras.map(([w, t], i) => `<span class="${i === a.acesa ? 'acesa' : ''}" style="flex-grow:${w}"><i style="height:${a.alt || 62}px"></i>${t}</span>`).join('')), { left: a.x, top: a.y, width: a.w }); },
    janela(a) { const k = a.w / LARG[a.tela], d = px(el('figure', 'janela', `<p>${esc(a.url)}</p>`), { left: a.x, top: a.y, width: a.w, zIndex: a.z }), v = px(el('div', 'vidro'), { height: a.h }); v.append(imagem(`telas/${a.tela}.webp`, k)); d.append(v); return d; },
    faixa(a) { return px(el('i', 'faixa'), { left: 0, top: a.y, width: W, height: a.h, background: a.cor }); },
    confete(a) {
      let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), c = ['#ffd25e', '#6ce1ed', '#fe8abe', '#38d076', '#fff8ec', '#fc9a8a']; let g = '';
      for (let i = 0; i < (a.n || 46); i++) { const x = r() * W, y = (a.y0 || 0) + r() * ((a.y1 || H) - (a.y0 || 0)), w = 16 + r() * 20, h = 10 + r() * 12; if ((a.evita || []).some(([x0, y0, x1, y1]) => x > x0 - 30 && x < x1 && y > y0 - 30 && y < y1)) continue; g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r() < 0.3 ? h / 2 : 3}" fill="${c[i % 6]}" transform="rotate(${r() * 180} ${x} ${y})"/>`; }
      return el('div', 'confete', `<svg class="confete" viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`);
    },
  };
  const falas = (p) => ['en', 'es'].filter((i) => p[i]).map((i) => `<p class="fala"><b class="idioma ${i}">${i.toUpperCase()}</b><span class="t">${rico(p[i])}</span></p>`).join('');

  const TIPOS = {
    // pergunta com opções: a resposta está na página seguinte
    desafio(s, p) {
      const figuras = p.opcoes && typeof p.opcoes[0] !== 'string', ts = px(el('div', `teclas ${figuras ? 'figuras' : ''}`), { bottom: 118 });
      (p.opcoes || []).forEach((o, i) => ts.append(el('p', 'tecla', figuras ? `<img src="${ASSETS}cenas/${o.figura}.png" alt="${esc(o.alt)}"><b class="chip">${'ABC'[i]}</b>` : `<b class="chip">${'ABC'[i]}</b><span class="t">${rico(o)}</span>`)));
      if (p.opcoes) s.append(ts); s.append(ARTES.dica({ t: p.dica || 'Escolha e deslize', x: p.xDica, dir: p.xDica == null ? M : null, y: p.yDica || 1268 }));
    },
    // capa: o app em cena, o selo "Acabei de publicar" e o convite para testar
    chamada(s, p) { TIPOS.desafio(s, { ...p, dica: p.dica || 'Veja como eu fiz' }); s.append(ARTES.adesivo(p.selo)); },
    bastidor(s, p) {
      TIPOS.resposta(s, p); if (!p.passos) return;
      const ts = el('div', 'teclas segue'); p.passos.forEach((t, i) => ts.append(el('p', 'tecla', `<b class="chip">${i + 1}</b><span class="t">${rico(t)}</span>`))); s.append(ts);
    },
    procuro(s, p) { const ts = el('div', 'teclas lista segue'); p.quem.forEach((t) => ts.append(el('p', 'tecla', `<b class="chip">${icone('certo')}</b><span class="t">${rico(t)}</span>`))); s.append(ts); },
    resposta(s, p) { if (!p.opcoes) return; const ts = el('div', 'teclas segue'); p.opcoes.forEach(([o, ok]) => ts.append(el('p', `tecla ${ok ? 'certa' : 'errada'}`, `<b class="chip">${icone(ok ? 'certo' : 'errado')}</b><span class="t">${rico(o)}</span>`))); s.append(ts); },
    kit(s, p) { const k = el('div', 'kit segue'); p.linhas.forEach((l) => k.append(el('div', 'par', `<p class="pt">${rico(l.pt)}</p>${falas(l)}`))); s.append(k); if (p.nota) s.append(el('p', 'nota segue', rico(p.nota))); },
    vocabulario(s, p) { const k = el('div', 'kit segue'); p.linhas.forEach((l) => k.append(el('div', 'par figura', `<img src="${ASSETS}cenas/${l.figura}.png" alt="${esc(l.pt)}"><div>${falas(l)}</div>`))); s.append(k); },
    tela() {},
    missao(s, p, cap) {
      s.append(el('div', 'comentario segue', `<p class="quem"><span class="avatar">${icone('pessoa')}</span>Você<small>comentando…</small></p>${falas(p)}`));
      s.append(el('div', 'convites segue', '<b>Comente também:</b>' + [['bug', 'bug'], ['ideia', 'ideia'], ['duvida', 'dúvida']].map(([i, t]) => `<span>${icone(i)}${t}</span>`).join('')));
      const b = px(el('div', 'selos', `<img class="selo-apple" src="${ASSETS}selos/app-store-pt-br.svg" alt="Baixar na App Store"><img class="selo-google" src="${ASSETS}selos/google-play-pt-br.png" alt="Disponível no Google Play">`), { top: 1108 }); b.style.setProperty('--h', '104px');
      s.append(b, px(el('p', 'endereco', `${esc(cap.endereco)}<br>Link na legenda`), { top: 1228 }), ARTES.caramelo({ cara: p.cara || 'caramelo', h: 400, dir: 22, base: -4 }));
    },
  };
  // cada bloco "segue" o anterior: o texto manda na altura, e a página continua alinhada
  function empilha(s) {
    let fim = s.querySelector('.bloco, .painel'); fim = fim ? fim.offsetTop + fim.offsetHeight : 134;
    s.querySelectorAll('.segue').forEach((e) => { e.style.top = `${fim + (e.matches('.convites') ? 34 : 40)}px`; fim = e.offsetTop + e.offsetHeight; });
    if (s.querySelector('.convites')) s.querySelector('.cao').style.height = `${Math.max(250, Math.min(400, H - fim - 6))}px`;
  }

  function pagina(p, i, n, cap) {
    const arte = p.arte || [], s = el('section', `pagina tipo-${p.tipo} ${p.mundo || cap.mundo} ${arte.some((a) => a.tipo === 'cena') ? 'tem-cena' : ''}`);
    s.dataset.pagina = i + 1;
    for (const a of arte) s.append(ARTES[a.tipo](a));
    if (p.titulo) {
      const t = px(el('div', p.painel ? 'painel' : 'bloco'), p.painel ? { left: p.painel.x, top: p.painel.y, width: p.painel.w } : { top: p.y == null ? 134 : p.y });
      t.append(titulo(p.titulo, { max: p.max, alt: p.alt, larg: p.larg || (p.painel ? p.painel.w - 88 : null) })); if (p.frase) t.append(px(el('p', 'frase', rico(p.frase)), { fontSize: p.corpo, width: p.larguraFrase })); s.append(t);
    }
    TIPOS[p.tipo](s, p, cap);
    if (s.matches('.tem-cena')) s.append(el('i', 'veu'));
    s.append(el('div', 'barras', Array.from({ length: n }, (_, k) => `<i class="${k <= i ? 'feita' : ''}"></i>`).join('')));
    s.append(el('p', 'rotulos', `<span>${icone(cap.turno === 'manha' ? 'sol' : 'lua')}${esc(cap.feature)}</span><span>Cap. ${cap.cap} de ${cap.total}</span>`));
    return s;
  }

  async function monta(cap) {
    const telas = new Set(); cap.paginas.forEach((p) => (p.arte || []).forEach((a) => a.tela && telas.add(a.tela)));
    await Promise.all([...telas].map((n) => new Promise((ok, erro) => { const i = new Image(); i.onload = () => { LARG[n] = i.naturalWidth; ok(); }; i.onerror = () => erro(new Error(`tela não encontrada: ${n}`)); i.src = `${ASSETS}telas/${n}.webp`; })));
    await Promise.all([document.fonts.load('900 100px "Gabarito"'), document.fonts.load('500 40px "DM Mono"')]); await document.fonts.ready;
    document.querySelector('.baralho').replaceChildren(...cap.paginas.map((p, i) => pagina(p, i, cap.paginas.length, cap)));
    await Promise.all([...document.images].map((i) => i.complete ? null : new Promise((ok, erro) => { i.onload = ok; i.onerror = () => erro(new Error(`imagem não carregou: ${i.src}`)); })));
    document.querySelectorAll('.titulo').forEach(ajusta);
    // opções e falas em uma linha só sempre que couberem com letra grande
    document.querySelectorAll('.tecla .t, .par .t, .comentario .t').forEach((t) => { const piso = t.closest('.lista') ? 44 : t.closest('.tecla') ? 48 : 46; let f = parseFloat(getComputedStyle(t).fontSize); while (f > piso && t.getClientRects().length > 1 + t.querySelectorAll('br').length) t.style.fontSize = `${(f -= 1)}px`; });
    document.querySelectorAll('.pagina').forEach(empilha);
    return cap.paginas.length;
  }

  const TEXTOS = '.titulo .l, .frase, .balao, .etiqueta, .tecla .t, .par .pt, .fala .t, .nota, .dica, .endereco, .convites span, .adesivo, .codigo, .tempos span, .janela p';
  // Problemas que impedem a publicação: texto fora da margem, pequeno demais ou coberto
  function audita() {
    const erros = [];
    if (!document.fonts.check('900 100px "Gabarito"')) erros.push('a fonte Gabarito não carregou');
    document.querySelectorAll('.pagina').forEach((s) => {
      const n = s.dataset.pagina, o = s.getBoundingClientRect(), rel = (r) => ({ x: r.left - o.left, y: r.top - o.top, d: r.right - o.left, b: r.bottom - o.top });
      const cx = [...s.querySelectorAll(TEXTOS)].map((e) => { const r = document.createRange(); r.selectNodeContents(e); return { e, c: rel((e.matches('.l') ? e : r).getBoundingClientRect()), f: parseFloat(getComputedStyle(e).fontSize), t: e.textContent.trim().slice(0, 38) }; });
      cx.forEach(({ e, c, f, t }) => {
        if (c.x < 40 || c.d > W - 40) erros.push(`página ${n}: "${t}" passa da margem lateral (${Math.round(c.x)}–${Math.round(c.d)})`);
        if (c.b > H - 24 || c.y < 100) erros.push(`página ${n}: "${t}" encosta na borda (${Math.round(c.y)}–${Math.round(c.b)})`);
        const piso = e.matches('.l') ? 84 : e.matches('.codigo, .janela p') ? 32 : e.matches('.pt, .dica, .endereco, .convites span, .tempos span') ? 36 : 42; if (f < piso) erros.push(`página ${n}: "${t}" tem ${Math.round(f)}px (mínimo ${piso})`);
      });
      const cruza = (a, b, mx, my) => Math.min(a.d, b.d) - Math.max(a.x, b.x) > mx && Math.min(a.b, b.b) - Math.max(a.y, b.y) > my;
      for (let i = 0; i < cx.length; i++) for (let j = i + 1; j < cx.length; j++) if (!(cx[i].e.matches('.l') && cx[j].e.matches('.l')) && cruza(cx[i].c, cx[j].c, 4, 8)) erros.push(`página ${n}: "${cx[i].t}" sobre "${cx[j].t}"`);
      s.querySelectorAll('.celular, .salta, .cao, .selos, .moldura, .tecla, .par, .comentario, .painel, .balao').forEach((k) => { const q = rel(k.getBoundingClientRect()); cx.forEach(({ e, c, t }) => { if (!k.contains(e) && !(e.matches('.adesivo, .tipo-chamada .dica') && k.matches('.cao, .celular, .moldura, .salta, .painel')) && !(e.matches('.etiqueta') && k.matches('.celular')) && !(e.matches('.balao') && k.matches('.cao, .celular, .moldura')) && cruza(c, q, 10, 10)) erros.push(`página ${n}: "${t}" encosta em ${k.className.split(' ')[0]}`); }); });
    });
    return erros;
  }
  const texto = () => [...document.querySelectorAll('.pagina')].map((s) => [...s.querySelectorAll('.adesivo, .titulo, .frase, .balao, .etiqueta, .codigo, .mapa, .tecla, .par, .comentario, .convites, .nota, .endereco')].map((e) => { const c = e.cloneNode(true); c.querySelectorAll('.lacuna').forEach((l) => l.replaceWith('____')); c.querySelectorAll('.l, p, br').forEach((x) => x.after(' ')); return c.textContent.replace(/\s+/g, ' ').trim(); }).join('\n'));
  return { monta, audita, texto };
})();
