// Minijuegos: Lluvia de palabras, Carrera contra tu fantasma y Contrarreloj de 60 segundos.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PL = () => window.PLAY;
  let stop = () => {};

  const GAMES = [
    { id: 'lluvia', n: 'Lluvia de palabras', d: 'Escribe cada palabra antes de que toque el suelo. Cada 10 palabras, la lluvia se acelera.', ic: 'rain', c1: '#0ea5e9', c2: '#6366f1' },
    { id: 'carrera', n: 'Carrera contra tu fantasma', d: 'Compite contra tu mejor carrera anterior, que avanza tal como lo hiciste tú.', ic: 'ghost', c1: '#f59e0b', c2: '#ef4444' },
    { id: 'contrarreloj', n: 'Contrarreloj 60 s', d: 'Un minuto, todas las palabras que puedas. Supera tu propio récord.', ic: 'clock', c1: '#10b981', c2: '#0891b2' }
  ];

  function best(id) {
    const g = PL().P().games;
    if (id === 'lluvia') return g.rain ? `Récord: ${g.rain.score} palabras` : 'Sin récord aún';
    if (id === 'carrera') return g.ghost ? `Fantasma: ${g.ghost.ppm} palabras/min` : `Fantasma inicial: ${window.APP.S.sim?.target || 35} palabras/min`;
    if (id === 'contrarreloj') return g.sprint?.length ? `Récord: ${g.sprint[0].ppm} palabras/min` : 'Sin récord aún';
  }

  function view(app, id) {
    stop(); stop = () => {};
    if (id && GAMES.find(g => g.id === id)) return play(app, id);
    app.innerHTML = `<section class="gamesh"><div class="wrap">
      <p class="kicker">Juegos de mecanografía</p><h1>Aprende jugando</h1>
      <p class="lead">Tres desafíos cortos para ganar experiencia, desbloquear logros y subir de nivel. Todos alimentan tu mapa de errores.</p>
      <div class="gcards">${GAMES.map(g => `<a class="gcard" href="#juegos/${g.id}" style="--c1:${g.c1};--c2:${g.c2}"><span class="gart">${art(g.id)}</span><span class="gbody"><b>${esc(g.n)}</b><span>${esc(g.d)}</span><em>${esc(best(g.id))}</em></span><span class="gplay">Jugar</span></a>`).join('')}</div>
    </div></section>`;
  }

  function art(id) {
    if (id === 'lluvia') return `<svg viewBox="0 0 200 120" aria-hidden="true"><g font-family="ui-monospace,Menlo,monospace" font-weight="700" fill="#fff"><text x="20" y="30" font-size="16" opacity=".9">tecla</text><text x="110" y="52" font-size="18">ritmo</text><text x="40" y="78" font-size="14" opacity=".7">dedo</text><text x="130" y="100" font-size="13" opacity=".5">mano</text></g><g stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"><path d="M70 10l-4 10M160 20l-4 10M30 95l-4 10M100 88l-4 10"/></g></svg>`;
    if (id === 'carrera') return `<svg viewBox="0 0 200 120" aria-hidden="true"><path d="M0 48h200M0 92h200" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-dasharray="10 8"/><rect x="176" y="14" width="6" height="96" fill="#fff" opacity=".8"/><g fill="#fff"><path d="M120 22h26l10 10v8h-46v-8z"/><circle cx="122" cy="42" r="5"/><circle cx="146" cy="42" r="5"/></g><g fill="#fff" opacity=".45"><path d="M70 66h26l10 10v8H60v-8z"/><circle cx="72" cy="86" r="5"/><circle cx="96" cy="86" r="5"/></g></svg>`;
    return `<svg viewBox="0 0 200 120" aria-hidden="true"><circle cx="100" cy="62" r="42" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="10"/><path d="M100 20a42 42 0 1 1-36.4 63" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><text x="100" y="72" text-anchor="middle" fill="#fff" font-family="Space Grotesk,Inter,sans-serif" font-weight="700" font-size="28">60</text></svg>`;
  }

  function shell(app, g, inner) {
    app.innerHTML = `<section class="gamep" style="--c1:${g.c1};--c2:${g.c2}"><div class="wrap">
      <div class="ghead"><a class="back" href="#juegos">← Juegos</a><h1>${esc(g.n)}</h1><div class="gtools"><button class="tool" id="gFs">Pantalla completa</button></div></div>
      ${inner}</div></section>`;
    $('#gFs').onclick = () => { const on = !document.body.classList.contains('fs'); window.SIM.setFs(on); $('#gFs').textContent = on ? 'Salir de pantalla completa' : 'Pantalla completa'; };
  }

  function play(app, id) {
    const g = GAMES.find(x => x.id === id);
    if (id === 'lluvia') rain(app, g);
    else if (id === 'carrera') race(app, g);
    else sprint(app, g);
  }

  // Overlay común para empezar / terminar
  function overlay(host, html, onGo) {
    host.querySelector('.gover')?.remove();
    host.insertAdjacentHTML('beforeend', `<div class="gover"><div class="gocard">${html}</div></div>`);
    const go = host.querySelector('.gover [data-go]'), t0 = Date.now();
    if (go) { go.onclick = onGo; setTimeout(() => go.focus(), 50); }
    const k = e => { if (!host.isConnected || !host.querySelector('.gover')) return removeEventListener('keydown', k); if (e.key === 'Enter' && Date.now() - t0 > 700) { e.preventDefault(); removeEventListener('keydown', k); onGo(); } };
    addEventListener('keydown', k);
  }

  // ---------- Lluvia de palabras ----------
  function rain(app, g) {
    shell(app, g, `<div class="rainbox" id="rb"><div class="rhud"><span>Palabras <b id="rS">0</b></span><span>Nivel <b id="rL">1</b></span><span id="rH" class="hearts"></span></div><div class="rfield" id="rf"></div><div class="rground"></div></div>
      <div class="rin"><input id="ri" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribe la palabra que cae" aria-label="Escribe la palabra"><span class="muted">Se borra sola al acertar · Espacio limpia</span></div>`);
    const rb = $('#rb'), rf = $('#rf'), ri = $('#ri');
    const P = PL().P();
    const pool = window.SIM.FREQ.filter(w => w.length >= 2);
    let words = [], score = 0, lives = 3, lvl = 1, raf = 0, last = 0, spawnT = 0, typed = 0, errs = 0, chars = 0, running = false;
    const hearts = () => { $('#rH').innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < lives ? 'on' : ''}" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 018-3 4.6 4.6 0 018 3c0 5.8-8 11-8 11z"/></svg>`).join('') + `<span class="sr">${lives} vidas</span>`; };
    const pick = () => { const maxL = 3 + lvl; const c = pool.filter(w => w.length <= maxL && w.length >= Math.min(2 + Math.floor(lvl / 2), 6)); const a = c.length ? c : pool; let w; do { w = a[Math.floor(Math.random() * a.length)]; } while (words.some(x => x.w === w)); return w; };
    function spawn() {
      const w = pick(); const el = document.createElement('span'); el.className = 'drop'; el.innerHTML = `<i></i>${esc(w)}`;
      rf.append(el);
      const W = rf.clientWidth, ew = el.offsetWidth;
      const x = Math.random() * Math.max(10, W - ew - 20) + 10;
      el.style.left = x + 'px'; el.style.transform = 'translateY(44px)';
      words.push({ w, el, y: 44, v: 34 + lvl * 10 + Math.random() * 10 });
      mark();
    }
    function mark() {
      const v = ri.value.trim();
      let hit = false;
      words.forEach(o => { const m = v && o.w.startsWith(v); o.el.classList.toggle('tgt', !!m); o.el.querySelector('i').textContent = m ? v : ''; if (m) hit = true; });
      ri.classList.toggle('miss', !!v && !hit);
    }
    function loop(t) {
      if (!running) return;
      const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
      const H = rf.clientHeight;
      spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = Math.max(.8, 2.6 - lvl * .22) * (0.75 + Math.random() * .5); }
      for (const o of words.slice()) {
        o.y += o.v * dt;
        o.el.style.transform = `translateY(${o.y}px)`;
        if (o.y > H - 28) {
          words = words.filter(x => x !== o);
          o.el.classList.add('splash'); setTimeout(() => o.el.remove(), 400);
          lives--; hearts(); PL().SND.err(); rb.classList.add('shake'); setTimeout(() => rb.classList.remove('shake'), 400);
          if (lives <= 0) return end();
          mark();
        }
      }
      raf = requestAnimationFrame(loop);
    }
    ri.oninput = () => {
      let v = ri.value;
      if (/\s/.test(v)) { ri.value = ''; mark(); return; }
      if (!running) return;
      const prev = ri.dataset.p || '';
      if (v.length > prev.length) {
        typed++;
        const ok = words.some(o => o.w.startsWith(v));
        if (!ok) { errs++; PL().SND.err(); } else PL().SND.key(false);
        // Registro de la tecla esperada (si alguna palabra coincidía con el prefijo anterior)
        const cand = words.find(o => o.w.startsWith(prev));
        if (cand && cand.w[prev.length]) window.APP.recordKey(cand.w[prev.length], v[v.length - 1]);
      }
      ri.dataset.p = v;
      const hitW = words.find(o => o.w === v);
      if (hitW) {
        words = words.filter(x => x !== hitW);
        hitW.el.classList.add('pop'); setTimeout(() => hitW.el.remove(), 350);
        score++; chars += v.length + 1; ri.value = ''; ri.dataset.p = '';
        $('#rS').textContent = score;
        if (score % 10 === 0) { lvl++; $('#rL').textContent = lvl; rb.classList.add('lvlup'); setTimeout(() => rb.classList.remove('lvlup'), 900); PL().SND.done(); }
      }
      mark();
    };
    function start() {
      rb.querySelector('.gover')?.remove();
      words.forEach(o => o.el.remove()); words = []; score = 0; lives = 3; lvl = 1; typed = errs = chars = 0; spawnT = .3; last = 0;
      $('#rS').textContent = 0; $('#rL').textContent = 1; hearts();
      running = true; ri.value = ''; ri.dataset.p = ''; ri.focus();
      raf = requestAnimationFrame(loop);
    }
    function end() {
      running = false; cancelAnimationFrame(raf);
      const acc = typed ? Math.round((typed - errs) / typed * 100) : 100;
      const rec = !P.games.rain || score > P.games.rain.score;
      if (rec) P.games.rain = { score, d: Date.now() };
      const aw = PL().award({ mode: 'rain', score, acc, chars, ppm: 0, bonus: score });
      overlay(rb, `<p class="eyebrow">Fin del juego</p><h2>${score} palabras atrapadas</h2><p>Nivel ${lvl} · ${acc}% de precisión ${rec && score ? '<span class="okb">¡Nuevo récord!</span>' : `· Récord: ${P.games.rain.score}`}</p><p><span class="xpb">+${aw.xp} XP</span></p><button class="btn big" data-go>Jugar otra vez</button>`, start);
    }
    hearts();
    overlay(rb, `<p class="eyebrow">${PL().icon('rain')} Lluvia de palabras</p><h2>¿Listo?</h2><p>Escribe cada palabra antes de que toque el suelo. Tienes 3 vidas.</p><button class="btn big" data-go>Empezar</button><p class="muted">o pulsa Enter</p>`, start);
    stop = () => { running = false; cancelAnimationFrame(raf); };
  }

  // ---------- Motor de escritura compacto (carrera y contrarreloj) ----------
  function mini(host, text, { strict = false, onStart, onChar, onDone, more }) {
    host.innerHTML = `<div class="track gtrack">${window.SIM.toHTML(text)}</div><input class="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Escribe aquí">`;
    const tr = host.querySelector('.track'), inp = host.querySelector('.tin');
    let spans = [...tr.querySelectorAll('.c')];
    let pos = 0, typed = 0, errs = 0, t0 = 0, done = false, composing = false;
    const cur = () => {
      spans.forEach((s, i) => s.classList.toggle('cur', i === pos));
      const c = spans[pos]; if (c) { const top = c.offsetTop - tr.offsetTop; if (top > tr.scrollTop + tr.clientHeight - c.offsetHeight * 1.5 || top < tr.scrollTop) tr.scrollTop = Math.max(0, top - c.offsetHeight * .4); }
    };
    const stat = () => { const s = t0 ? (Date.now() - t0) / 1000 : 0; const bad = tr.querySelectorAll('.bad').length; return { secs: s, pos, len: text.length, ppm: s > 1 ? Math.round((pos - bad) / 5 / (s / 60)) : 0, acc: typed ? Math.round((typed - errs) / typed * 100) : 100, chars: pos }; };
    const handle = ch => {
      if (done) return;
      if (!t0) { t0 = Date.now(); onStart && onStart(); }
      const exp = text[pos]; typed++;
      window.APP.recordKey(exp, ch);
      if (ch === exp) { spans[pos].classList.add('ok'); pos++; PL().SND.key(ch === ' '); }
      else { errs++; PL().SND.err(); if (strict) { const s = spans[pos]; s.classList.add('miss'); setTimeout(() => s.classList.remove('miss'), 300); } else { spans[pos].classList.add('bad'); pos++; } }
      if (pos >= text.length) {
        if (more) { const add = ' ' + more(); tr.insertAdjacentHTML('beforeend', window.SIM.toHTML(add)); text += add; spans = [...tr.querySelectorAll('.c')]; }
        else { done = true; cur(); onChar && onChar(stat()); onDone && onDone(stat()); return; }
      }
      cur(); onChar && onChar(stat());
    };
    inp.oninput = e => { if (composing || e.isComposing) return; const v = inp.value; inp.value = ''; [...v].forEach(handle); };
    inp.oncompositionstart = () => composing = true;
    inp.oncompositionend = e => { composing = false; [...(e.data || '')].forEach(handle); inp.value = ''; };
    inp.onkeydown = e => { if (e.key === 'Backspace' && !strict && pos > 0 && !done) { pos--; spans[pos].classList.remove('ok', 'bad'); cur(); } };
    inp.onfocus = () => host.classList.add('focus'); inp.onblur = () => host.classList.remove('focus');
    host.onclick = () => inp.focus();
    cur();
    return { focus: () => inp.focus({ preventScroll: true }), stat, end: () => { done = true; inp.blur(); return stat(); } };
  }

  // ---------- Carrera contra tu fantasma ----------
  const car = (c, ghost) => `<svg viewBox="0 0 64 30" class="car${ghost ? ' gh' : ''}" aria-hidden="true"><path d="M6 20v-6l8-2 8-7h18l10 7 8 2v6z" fill="${c}"/><path d="M24 7h8v6h-13zM35 7h4l7 6h-11z" fill="#dbeafe" opacity=".85"/><circle cx="17" cy="22" r="5.5" fill="#0b1028" stroke="#cbd5e1" stroke-width="2"/><circle cx="47" cy="22" r="5.5" fill="#0b1028" stroke="#cbd5e1" stroke-width="2"/></svg>`;
  function race(app, g) {
    const P = PL().P(), S = window.APP.S;
    const ghost = P.games.ghost || null; // { ppm, curve: [segundos por cada 5% del texto, normalizados a 100 caracteres] }
    const gppm = ghost ? ghost.ppm : (S.sim?.target || 35);
    shell(app, g, `<div class="racebox" id="rcb">
      <div class="road"><div class="lanez"><span class="lbl">Tú</span><div class="carw" id="cMe">${car('var(--glow,#5b7cff)')}</div></div><div class="lanez"><span class="lbl">Fantasma · ${gppm} p/min</span><div class="carw" id="cGh">${car('#e2e8f0', true)}</div></div><div class="flag"></div></div>
      <div class="rstat"><span><b id="xP">0</b> palabras/min</span><span><b id="xA">100%</b> precisión</span><span><b id="xD">–</b> ventaja</span></div>
      <div class="lane glane" id="rl"></div></div>`);
    const box = $('#rcb');
    let raf = 0, eng = null, t0 = 0, curve = [], text = '', over = false;
    const L = () => text.length;
    // Posición del fantasma (fracción del texto) a los s segundos
    const ghostAt = s => {
      if (ghost && ghost.curve) {
        const k = L() / 100, c = ghost.curve.map(x => x * k);
        if (s >= c[c.length - 1]) return 1;
        let i = 0; while (i < c.length && c[i] <= s) i++;
        const a = i ? c[i - 1] : 0, b = c[i], fa = i / 20, fb = (i + 1) / 20;
        return Math.min(1, fa + (fb - fa) * ((s - a) / (b - a || 1)));
      }
      return Math.min(1, s * (gppm * 5 / 60) / L());
    };
    const setCar = (el, f) => { el.style.left = `calc(${(f * 100).toFixed(2)}% - ${(f * 64).toFixed(1)}px)`; };
    function tick() {
      if (over) return;
      const s = t0 ? (Date.now() - t0) / 1000 : 0;
      const gf = t0 ? ghostAt(s) : 0;
      setCar($('#cGh'), gf);
      const st = eng.stat();
      const mf = st.pos / L();
      $('#xD').textContent = t0 ? (mf >= gf ? '+' : '−') + Math.abs(Math.round((mf - gf) * L())) + ' letras' : '–';
      $('#xD').className = mf >= gf ? 'pos' : 'neg';
      raf = requestAnimationFrame(tick);
    }
    function start() {
      box.querySelector('.gover')?.remove();
      const DC = PL().CATS.filter(c => !c.link); const t = PL().pickText(DC[Math.floor(Math.random() * DC.length)].id, 150);
      text = t.text; curve = []; t0 = 0; over = false;
      setCar($('#cMe'), 0); setCar($('#cGh'), 0);
      let n = 3;
      const cd = document.createElement('div'); cd.className = 'count'; box.append(cd);
      const step = () => { cd.textContent = n || '¡Ya!'; cd.classList.remove('pulse'); void cd.offsetWidth; cd.classList.add('pulse'); PL().SND.key(n === 0); if (n-- > 0) setTimeout(step, 700); else { setTimeout(() => cd.remove(), 500); go(); } };
      step();
    }
    function go() {
      eng = mini($('#rl'), text, {
        strict: true,
        onStart: () => {},
        onChar: st => {
          const f = st.pos / L(); setCar($('#cMe'), f);
          while (curve.length < 20 && f >= (curve.length + 1) / 20) curve.push(st.secs * 100 / L());
          $('#xP').textContent = st.ppm; $('#xA').textContent = st.acc + '%';
        },
        onDone: st => finish(st)
      });
      t0 = Date.now();
      eng.focus();
      raf = requestAnimationFrame(tick);
    }
    function finish(st) {
      over = true; cancelAnimationFrame(raf);
      const gf = ghostAt(st.secs);
      const win = gf < 1 || (ghost == null && st.ppm >= gppm);
      while (curve.length < 20) curve.push(st.secs * 100 / L());
      if (win && st.acc >= 85) P.games.ghost = { ppm: st.ppm, curve, d: Date.now() };
      setCar($('#cGh'), gf);
      const aw = PL().award({ mode: 'race', ppm: st.ppm, acc: st.acc, chars: st.chars, win });
      overlay(box, `<p class="eyebrow">${win ? '¡Ganaste!' : 'Ganó el fantasma'}</p><h2>${st.ppm} palabras/min · ${st.acc}%</h2><p>${win ? (st.acc >= 85 ? 'Ahora tu fantasma es esta carrera. La próxima vez será más difícil.' : 'Ganaste, pero necesitas 85% de precisión para convertirte en el nuevo fantasma.') : `El fantasma llegó ${Math.max(1, Math.round(st.secs - (ghost ? ghost.curve[19] * L() / 100 : L() / (gppm * 5 / 60))))} s antes que tú. ¡Revancha!`}</p><p><span class="xpb">+${aw.xp} XP</span></p><button class="btn big" data-go>Otra carrera</button>`, start);
    }
    eng = { stat: () => ({ pos: 0 }) };
    overlay(box, `<p class="eyebrow">${PL().icon('ghost')} Carrera contra tu fantasma</p><h2>${ghost ? `Tu fantasma corre a ${gppm} palabras/min` : `Primer fantasma: ${gppm} palabras/min`}</h2><p>El fantasma repite tu mejor carrera, con tus aceleraciones y pausas. Si le ganas con 85% de precisión o más, tu nueva carrera pasa a ser el fantasma.</p><button class="btn big" data-go>Empezar</button><p class="muted">o pulsa Enter</p>`, start);
    stop = () => { over = true; cancelAnimationFrame(raf); };
  }

  // ---------- Contrarreloj 60 s ----------
  function sprint(app, g) {
    const P = PL().P();
    P.games.sprint ||= [];
    const top = () => P.games.sprint.length ? `<ol class="top5">${P.games.sprint.map(x => `<li><b>${x.ppm}</b> p/min · ${x.acc}% <span>${new Date(x.d).toLocaleDateString('es', { day: 'numeric', month: 'short' })}</span></li>`).join('')}</ol>` : '<p class="muted">Aún no tienes marcas.</p>';
    shell(app, g, `<div class="sprintbox" id="spb">
      <div class="sphud"><div class="ring" id="sR" style="--p:100"><b id="sT">60</b><span>segundos</span></div>
      <div class="rstat"><span><b id="sP">0</b> palabras/min</span><span><b id="sA">100%</b> precisión</span><span><b id="sW">0</b> palabras</span></div>
      <div class="tops"><p class="eyebrow">Tus 5 mejores</p><div id="sTop">${top()}</div></div></div>
      <div class="lane glane" id="sl"></div></div>`);
    const box = $('#spb');
    let eng = null, timer = 0, t0 = 0;
    const words = () => window.PLAY.shuffle(window.SIM.FREQ).slice(0, 40).join(' ');
    function start() {
      box.querySelector('.gover')?.remove();
      clearInterval(timer); t0 = 0;
      $('#sT').textContent = 60; $('#sR').style.setProperty('--p', 100);
      eng = mini($('#sl'), words(), {
        more: words,
        onStart: () => { t0 = Date.now(); timer = setInterval(tick, 100); },
        onChar: st => { $('#sP').textContent = st.ppm; $('#sA').textContent = st.acc + '%'; $('#sW').textContent = Math.floor(st.pos / 5); }
      });
      eng.focus();
    }
    function tick() {
      const left = Math.max(0, 60 - (Date.now() - t0) / 1000);
      $('#sT').textContent = Math.ceil(left); $('#sR').style.setProperty('--p', left / 60 * 100);
      $('#sR').classList.toggle('hot', left < 10);
      if (left <= 0) end();
    }
    function end() {
      clearInterval(timer);
      const st = eng.end();
      const ppm = st.ppm;
      const list = P.games.sprint;
      const rec = !list.length || ppm > list[0].ppm;
      list.push({ ppm, acc: st.acc, d: Date.now() }); list.sort((a, b) => b.ppm - a.ppm); list.length = Math.min(5, list.length);
      const aw = PL().award({ mode: 'sprint', ppm, acc: st.acc, chars: st.chars });
      window.APP.S.sessions.push({ d: Date.now(), ppm, acc: st.acc, chars: st.chars, src: 'juego-60s' }); window.APP.save();
      $('#sTop').innerHTML = top();
      overlay(box, `<p class="eyebrow">Tiempo</p><h2>${ppm} palabras/min · ${st.acc}%</h2><p>${rec ? '<span class="okb">¡Nuevo récord personal!</span>' : `Tu récord: ${list[0].ppm} palabras/min.`}</p><p><span class="xpb">+${aw.xp} XP</span></p><button class="btn big" data-go>Otra vez</button>`, start);
      PL().SND.done();
    }
    overlay(box, `<p class="eyebrow">${PL().icon('clock')} Contrarreloj</p><h2>60 segundos</h2><p>El reloj empieza con tu primera tecla. Si te equivocas, sigue: puedes corregir con Retroceso.</p><button class="btn big" data-go>Preparado</button><p class="muted">o pulsa Enter</p>`, () => { box.querySelector('.gover')?.remove(); start(); });
    stop = () => clearInterval(timer);
  }

  window.GAMES = { view, stop: () => stop() };
})();
