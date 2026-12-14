// Teclado español latinoamericano (ISO) con asignación de dedos y manos animadas.
(function () {
  const F = {
    L5: { n: 'Meñique izquierdo', c: '#e11d48', h: 'L' },
    L4: { n: 'Anular izquierdo', c: '#f97316', h: 'L' },
    L3: { n: 'Medio izquierdo', c: '#ca8a04', h: 'L' },
    L2: { n: 'Índice izquierdo', c: '#16a34a', h: 'L' },
    LT: { n: 'Pulgar izquierdo', c: '#64748b', h: 'L' },
    RT: { n: 'Pulgar derecho', c: '#64748b', h: 'R' },
    R2: { n: 'Índice derecho', c: '#0891b2', h: 'R' },
    R3: { n: 'Medio derecho', c: '#2563eb', h: 'R' },
    R4: { n: 'Anular derecho', c: '#7c3aed', h: 'R' },
    R5: { n: 'Meñique derecho', c: '#c026d3', h: 'R' }
  };
  // [code, normal, shift, altgr, dedo, ancho]
  const ROWS = [
    { row: 'num', keys: [
      ['Backquote', '|', '°', '¬', 'L5'], ['Digit1', '1', '!', '', 'L5'], ['Digit2', '2', '"', '', 'L4'], ['Digit3', '3', '#', '', 'L3'],
      ['Digit4', '4', '$', '', 'L2'], ['Digit5', '5', '%', '', 'L2'], ['Digit6', '6', '&', '', 'R2'], ['Digit7', '7', '/', '', 'R2'],
      ['Digit8', '8', '(', '', 'R3'], ['Digit9', '9', ')', '', 'R4'], ['Digit0', '0', '=', '', 'R5'], ['Minus', "'", '?', '\\', 'R5'],
      ['Equal', '¿', '¡', '', 'R5'], ['Backspace', 'Borrar', '', '', 'R5', 2]] },
    { row: 'top', keys: [
      ['Tab', 'Tab', '', '', 'L5', 1.5], ['KeyQ', 'q', 'Q', '@', 'L5'], ['KeyW', 'w', 'W', '', 'L4'], ['KeyE', 'e', 'E', '', 'L3'],
      ['KeyR', 'r', 'R', '', 'L2'], ['KeyT', 't', 'T', '', 'L2'], ['KeyY', 'y', 'Y', '', 'R2'], ['KeyU', 'u', 'U', '', 'R2'],
      ['KeyI', 'i', 'I', '', 'R3'], ['KeyO', 'o', 'O', '', 'R4'], ['KeyP', 'p', 'P', '', 'R5'], ['BracketLeft', '´', '¨', '', 'R5'],
      ['BracketRight', '+', '*', '~', 'R5'], ['Enter', 'Enter', '', '', 'R5', 1.5]] },
    { row: 'home', keys: [
      ['CapsLock', 'Bloq Mayús', '', '', 'L5', 1.75], ['KeyA', 'a', 'A', '', 'L5'], ['KeyS', 's', 'S', '', 'L4'], ['KeyD', 'd', 'D', '', 'L3'],
      ['KeyF', 'f', 'F', '', 'L2'], ['KeyG', 'g', 'G', '', 'L2'], ['KeyH', 'h', 'H', '', 'R2'], ['KeyJ', 'j', 'J', '', 'R2'],
      ['KeyK', 'k', 'K', '', 'R3'], ['KeyL', 'l', 'L', '', 'R4'], ['Semicolon', 'ñ', 'Ñ', '', 'R5'], ['Quote', '{', '[', '^', 'R5'],
      ['Backslash', '}', ']', '`', 'R5'], ['Enter', '', '', '', 'R5', 1.25]] },
    { row: 'bottom', keys: [
      ['ShiftLeft', 'Shift', '', '', 'L5', 1.25], ['IntlBackslash', '<', '>', '', 'L5'], ['KeyZ', 'z', 'Z', '', 'L5'], ['KeyX', 'x', 'X', '', 'L4'],
      ['KeyC', 'c', 'C', '', 'L3'], ['KeyV', 'v', 'V', '', 'L2'], ['KeyB', 'b', 'B', '', 'L2'], ['KeyN', 'n', 'N', '', 'R2'],
      ['KeyM', 'm', 'M', '', 'R2'], ['Comma', ',', ';', '', 'R3'], ['Period', '.', ':', '', 'R4'], ['Slash', '-', '_', '', 'R5'],
      ['ShiftRight', 'Shift', '', '', 'R5', 2.75]] },
    { row: 'space', keys: [
      ['ControlLeft', 'Ctrl', '', '', '', 1.5], ['MetaLeft', 'Win', '', '', '', 1.25], ['AltLeft', 'Alt', '', '', '', 1.25],
      ['Space', '', '', '', 'RT', 7], ['AltRight', 'AltGr', '', '', 'RT', 1.25], ['ContextMenu', 'Menú', '', '', '', 1.25], ['ControlRight', 'Ctrl', '', '', '', 1.5]] }
  ];

  const KEY = {}; // code -> info
  ROWS.forEach(r => r.keys.forEach(k => { if (!KEY[k[0]] || k[1]) KEY[k[0]] = { code: k[0], base: k[1], sh: k[2], ag: k[3], f: k[4], row: r.row }; }));

  // Carácter -> secuencia de teclas (códigos) y dedo principal
  const CH = {};
  const opp = code => (F[KEY[code].f].h === 'L' ? 'ShiftRight' : 'ShiftLeft');
  Object.values(KEY).forEach(k => {
    if (!k.f || !k.base || k.base.length !== 1) return;
    if (k.code === 'BracketLeft') return; // tecla muerta
    CH[k.base] = [k.code];
    if (k.sh) CH[k.sh] = [opp(k.code), k.code];
    if (k.ag) CH[k.ag] = ['AltRight', k.code];
  });
  CH[' '] = ['Space'];
  CH['\n'] = ['Enter'];
  const vowel = { a: 'KeyA', e: 'KeyE', i: 'KeyI', o: 'KeyO', u: 'KeyU' };
  const acute = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u' };
  Object.entries(acute).forEach(([ac, v]) => {
    CH[ac] = ['BracketLeft', vowel[v]];
    CH[ac.toUpperCase()] = ['BracketLeft', opp(vowel[v]), vowel[v]];
  });
  CH['ü'] = ['ShiftLeft', 'BracketLeft', 'KeyU'];
  CH['Ü'] = ['ShiftLeft', 'BracketLeft', 'ShiftLeft', 'KeyU'];
  CH['´'] = ['BracketLeft', 'Space'];

  function info(ch) {
    const seq = CH[ch];
    if (!seq) return null;
    const main = KEY[seq[seq.length - 1]];
    let cat = 'letter';
    if (ch === ' ') cat = 'space';
    else if (/[0-9]/.test(ch)) cat = 'digit';
    else if (/[áéíóúÁÉÍÓÚüÜ]/.test(ch)) cat = 'accent';
    else if (/[.,;:¿?¡!\-'"]/.test(ch)) cat = 'punct';
    else if (/[A-ZÑ]/.test(ch)) cat = 'upper';
    else if (!/[a-zñ]/.test(ch)) cat = 'symbol';
    return { seq, code: main.code, f: main.f, finger: F[main.f], hand: F[main.f].h, row: main.row, cat };
  }

  function label(k) {
    if (k.base.length > 1 || !k.base) return k.base;
    if (/^[a-zñ]$/.test(k.base)) return k.base.toUpperCase();
    return k.base;
  }

  function render(el) {
    el.classList.add('kb');
    el.innerHTML = ROWS.map(r => `<div class="kr">${r.keys.map(k => {
      const f = k[4];
      const big = k[1].length > 1 || !k[1];
      const sub = k[2] && !/^[A-ZÑ]$/.test(k[2]) ? `<i>${esc(k[2])}</i>` : '';
      const ag = k[3] ? `<b>${esc(k[3])}</b>` : '';
      return `<span class="k${big ? ' kw' : ''}${f ? '' : ' kn'}" data-c="${k[0]}" style="flex:${k[5] || 1} 1 0;${f ? `--fc:${F[f].c}` : ''}">${sub}<em>${esc(label({ base: k[1] }))}</em>${ag}${k[0] === 'KeyF' || k[0] === 'KeyJ' ? '<u></u>' : ''}</span>`;
    }).join('')}</div>`).join('');
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  // Manos: dedos dibujados en SVG
  const HX = { L5: 48, L4: 96, L3: 144, L2: 192, LT: 250, RT: 350, R2: 408, R3: 456, R4: 504, R5: 552 };
  const HL = { L5: 70, L4: 92, L3: 102, L2: 92, LT: 58, RT: 58, R2: 92, R3: 102, R4: 92, R5: 70 };
  function renderHands(el) {
    const fingers = Object.keys(HX).map(f => {
      const thumb = f.endsWith('T');
      const x = HX[f], len = HL[f];
      const y = thumb ? 150 : 150 - len;
      const rot = f === 'LT' ? -38 : f === 'RT' ? 38 : 0;
      return `<g class="fg" data-f="${f}" style="--fc:${F[f].c}"><rect x="${x - 18}" y="${y}" width="36" height="${len + 20}" rx="18" transform="rotate(${rot} ${x} ${thumb ? 170 : 160})"/><circle cx="${x}" cy="${thumb ? y + 12 : y + 16}" r="9" transform="rotate(${rot} ${x} ${thumb ? 170 : 160})"/></g>`;
    }).join('');
    el.innerHTML = `<svg viewBox="0 36 600 200" role="img" aria-label="Manos sobre el teclado con el dedo que corresponde resaltado"><rect class="palm" x="24" y="140" width="200" height="90" rx="40"/><rect class="palm" x="376" y="140" width="200" height="90" rx="40"/>${fingers}<text x="124" y="200" text-anchor="middle" class="hl">Mano izquierda</text><text x="476" y="200" text-anchor="middle" class="hl">Mano derecha</text></svg>`;
  }

  const MOVE = { num: [0, -22], top: [0, -12], home: [0, 6], bottom: [0, 16], space: [0, 8] };
  function show(kbEl, handsEl, ch, opts = {}) {
    kbEl && kbEl.querySelectorAll('.k.on,.k.mod').forEach(k => k.classList.remove('on', 'mod'));
    handsEl && handsEl.querySelectorAll('.fg').forEach(g => { g.classList.remove('on', 'mod'); g.style.transform = ''; });
    const i = ch == null ? null : info(ch);
    if (!i) return null;
    i.seq.forEach((code, idx) => {
      const last = idx === i.seq.length - 1;
      kbEl && kbEl.querySelectorAll(`[data-c="${code}"]`).forEach(k => k.classList.add(last ? 'on' : 'mod'));
      const f = KEY[code].f;
      if (handsEl && f) {
        const g = handsEl.querySelector(`[data-f="${f}"]`);
        if (g) {
          g.classList.add(last ? 'on' : 'mod');
          if (last && opts.move !== false) {
            const [dx, dy] = MOVE[KEY[code].row] || [0, 0];
            const lat = ['KeyG', 'KeyT', 'KeyB', 'Digit5'].includes(code) ? 10 : ['KeyH', 'KeyY', 'KeyN', 'Digit6'].includes(code) ? -10 : 0;
            g.style.transform = `translate(${dx + lat}px,${dy}px)`;
          }
        }
      }
    });
    return i;
  }

  function flash(kbEl, code, bad) {
    if (!kbEl) return;
    kbEl.querySelectorAll(`[data-c="${code}"]`).forEach(k => {
      k.classList.remove('hit', 'bad'); void k.offsetWidth; k.classList.add(bad ? 'bad' : 'hit');
    });
  }

  function describe(ch) {
    const i = info(ch);
    if (!i) return '';
    const names = i.seq.map(c => {
      const k = KEY[c];
      if (c === 'Space') return 'barra espaciadora';
      if (c === 'BracketLeft') return 'tilde ´';
      if (c.startsWith('Shift')) return c === 'ShiftLeft' ? 'Shift izquierdo' : 'Shift derecho';
      if (c === 'AltRight') return 'AltGr';
      return label(k);
    });
    const fingers = [...new Set(i.seq.map(c => KEY[c].f).filter(Boolean))].reverse().map(f => F[f].n);
    return { keys: names.join(' + '), finger: fingers.join(' y ').replace(/(Pulgar \w+) y \1/, '$1'), color: i.finger.c };
  }

  window.KB = { F, KEY, ROWS, CH, info, render, renderHands, show, flash, describe };
})();
