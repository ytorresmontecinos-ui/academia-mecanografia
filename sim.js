// Simulador de práctica guiada: el instructor escribe contigo a tu ritmo objetivo.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const FREQ = ('de la que el en y a los se del las un por con no una su para es al lo como más pero sus le ha me si sin sobre este ya entre cuando todo esta ser son dos también fue había era muy años hasta desde está mi porque qué solo han yo hay vez puede todos así nos ni parte tiene él uno donde bien tiempo mismo ese ahora cada vida otro después te otros aunque esa eso hace otra siempre día tanto ella tres sí dijo gran país según menos mundo año antes estado contra sino forma caso nada hacer general poco estos mayor ante unos les algo hacia casa ellos ayer hecho primera mucho mientras además quien momento esto hombre están pues hoy lugar trabajo otras mejor nuevo decir algunos entonces todas días debe cómo casi toda tal luego pasado medio estas sea nunca poder aún veces personas grupo cuenta pueden tienen misma nueva cual fueron mujer frente cosas fin ciudad manera tener sistema será historia muchos tipo cuatro dentro nuestro punto dice cualquier noche aquí agua mano letra tecla dedo ritmo rápido').split(' ');
  const SHORT = FREQ.filter(w => w.length <= 5);
  const SENT = [
    'La práctica diaria convierte cada movimiento en un hábito natural.',
    'Mantén los dedos sobre la fila guía y vuelve a ella después de cada tecla.',
    'El ritmo constante es más rápido que las ráfagas con errores.',
    'Mira la pantalla, confía en tus manos y respira con calma.',
    'Cada palabra que escribes sin mirar el teclado fortalece tu memoria.',
    'Hoy vamos a subir la velocidad sin perder la precisión.',
    'Los índices descansan en la F y en la J; los pulgares, en la barra.',
    'Un buen mecanógrafo corrige poco porque se equivoca poco.',
    'Si dudas, baja el ritmo un instante y recupera la posición.',
    'El viernes, Ana envió 25 informes, 3 cotizaciones y una propuesta nueva.',
    '¿Cuántas palabras por minuto lograrás al terminar esta semana?',
    'Escribir rápido no es correr: es encadenar movimientos precisos.',
    'Pedro revisó el contrato, corrigió dos cifras y lo firmó a las 10:30.',
    'La reunión del lunes empieza puntual; trae tus notas y el informe.',
    'Una mano sostiene el Shift mientras la otra escribe la mayúscula.'
  ];
  const HOME = ['asdf', 'jklñ', 'fjfj', 'dkdk', 'slsl', 'añañ', 'sala', 'hada', 'falda', 'jala', 'gala', 'dalla', 'las', 'ala', 'sal', 'da', 'ja', 'ha', 'ñas'];

  // Palabras que contienen las teclas con más errores del alumno
  function weakKeys(APP) {
    const k = Object.entries(APP.S.keys).filter(([c, [n]]) => /[a-zñáéíóú]/.test(c) && n >= 5).map(([c, [n, e]]) => [c, (e + 1) / (n + 4)]).sort((a, b) => b[1] - a[1]);
    return k.slice(0, 4).map(x => x[0]);
  }
  function adaptive(APP) {
    const weak = weakKeys(APP);
    const keys = weak.length ? weak : shuffle(['r', 't', 'y', 'u', 'b', 'n', 'v', 'm', 'g', 'h']).slice(0, 4);
    const pool = FREQ.filter(w => keys.some(c => w.includes(c)));
    return { keys, text: shuffle(pool.length >= 8 ? pool : FREQ).slice(0, 14).join(' ') };
  }

  const ROUNDS = [
    { id: 'cal', name: 'Calentamiento', goal: 'Precisión 95%', guide: true, pace: 0.6,
      instr: ['Índices sobre F y J; pulgares en la barra.', 'Escribe tranquilo, sin mirar el teclado.'],
      gen: () => shuffle(HOME).slice(0, 10).join(' ') },
    { id: 'tec', name: 'Técnica: dedo correcto', goal: 'Precisión 95%', guide: true, pace: 0.75,
      instr: ['Usa el dedo que marca el teclado.', 'Después de cada tecla, el dedo vuelve a su lugar.'],
      gen: APP => adaptive(APP) },
    { id: 'rit', name: 'Ritmo parejo', goal: 'Ritmo 70% o más', pace: 0.85,
      instr: ['Escribe al mismo ritmo que el instructor.', 'Parejo: ni ráfagas ni pausas.'],
      gen: () => shuffle(FREQ).slice(0, 16).join(' ') },
    { id: 'vel', name: 'Ráfaga de velocidad', goal: 'Ganarle al instructor', pace: 1.15, secs: 20,
      instr: ['20 segundos a tu máxima velocidad.', 'Palabras cortas. Intenta ir delante del instructor.'],
      gen: () => shuffle(SHORT).concat(shuffle(SHORT)).slice(0, 60).join(' ') },
    { id: 'pre', name: 'Precisión con velocidad', goal: 'Precisión 96% al ritmo objetivo', pace: 1,
      instr: ['Frases completas, con mayúsculas y signos.', 'Shift con la mano contraria a la letra.'],
      gen: () => shuffle(SENT).slice(0, 2).join(' ') },
    { id: 'pru', name: 'Prueba de 1 minuto', goal: 'Tu marca del día', pace: 1, secs: 60,
      instr: ['Escribe durante 60 segundos.', 'Si te equivocas, sigue adelante: no te detengas.'],
      gen: () => shuffle(SENT).join(' ') }
  ];

  // Texto en palabras que no se cortan al final de la línea
  function toHTML(t) {
    return t.split(/( )/).filter(x => x !== '').map(w => w === ' ' ? '<span class="c">&nbsp;</span>' : `<span class="w">${[...w].map(c => `<span class="c">${esc(c)}</span>`).join('')}</span>`).join('');
  }

  let state = null; // sesión en curso
  let timers = [];
  const clearTimers = () => { timers.forEach(t => clearInterval(t)); timers = []; };

  function view(app) {
    clearTimers();
    const APP = window.APP, S = APP.S;
    S.sim ||= { target: 35, guide: true, hist: [] };
    const sim = S.sim;
    state = { round: 0, results: [] };
    app.innerHTML = `
    <section class="sim">
      <div class="wrap">
        <div class="simtop">
          <div><h1>Practiquemos juntos</h1></div>
          <div class="simset">
            <label class="sel">Ritmo objetivo <select id="tgt">${[25, 30, 35, 40, 45, 50, 60, 70, 80].map(v => `<option value="${v}" ${v === sim.target ? 'selected' : ''}>${v} palabras/min</option>`).join('')}</select></label>
            <label class="sw"><input type="checkbox" id="gd" ${sim.guide ? 'checked' : ''}> Teclado en pantalla</label>
          </div>
        </div>
        <ol class="rounds">${ROUNDS.map((r, i) => `<li data-r="${i}"><span>${i + 1}</span>${esc(r.name)}</li>`).join('')}</ol>
        <div class="cockpit">
          <div class="chead"><div class="coach"><div class="avatar" aria-hidden="true">T</div><div><p class="who">Tu instructor</p><p id="say" aria-live="polite"></p></div></div>
          <div class="live">
            <div><b id="vPpm">0</b><span>palabras/min</span></div>
            <div><b id="vAcc">100%</b><span>precisión</span></div>
            <div><b id="vRit">–</b><span>ritmo parejo</span></div>
            <div><b id="vGap">–</b><span>vs instructor</span></div>
            <div><b id="vTime">–</b><span>tiempo</span></div>
          </div></div>
          <div class="lane" id="lane"></div>
          <input id="sin" class="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Escribe aquí">
          <div class="stagekb"><div class="hint" id="shint"></div>
          <div id="shands" class="hands small"></div>
          <div id="skb"></div></div>
        </div>
      </div>
    </section>
    <section class="wrap simfoot">
      <div class="box"><p class="eyebrow">Tus últimas sesiones</p><div id="hist"></div></div>
      <div class="box"><p class="eyebrow">Cómo funciona</p><p>Seis rondas cortas: calentamiento, técnica, ritmo, velocidad, precisión y una prueba de 1 minuto. El instructor (cursor naranjo) escribe a tu ritmo objetivo: síguelo, iguálalo o gánale. Las rondas de técnica eligen las teclas donde más fallas.</p><p class="muted">¿Quieres ver cómo se hace? Las <a href="#clases">clases en video</a> siguen disponibles, son opcionales.</p></div>
    </section>`;
    KB.render($('#skb')); KB.renderHands($('#shands'));
    $('#tgt').onchange = e => { sim.target = +e.target.value; APP.save(); };
    $('#gd').onchange = e => { sim.guide = e.target.checked; APP.save(); applyGuide(); };
    applyGuide();
    drawHist();
    intro(0);
  }

  function applyGuide() {
    const g = window.APP.S.sim.guide;
    $('#skb').hidden = !g; $('#shands').hidden = !g;
  }

  function drawHist() {
    const h = (window.APP.S.sim.hist || []).slice(-12);
    $('#hist').innerHTML = h.length ? `<div class="spark">${h.map(x => `<span style="height:${Math.min(100, x.ppm * 1.1)}%" title="${x.ppm} palabras/min, ${x.acc}%"></span>`).join('')}</div><p class="muted">Prueba de 1 minuto en tus últimas ${h.length} sesiones. Mejor: ${Math.max(...h.map(x => x.ppm))} palabras/min.</p>` : '<p class="muted">Termina una sesión completa para ver tu evolución.</p>';
  }

  const say = (t, tone) => { const el = $('#say'); if (!el) return; el.textContent = t; el.className = tone || ''; };
  const setRounds = () => document.querySelectorAll('.rounds li').forEach((li, i) => { li.classList.toggle('cur', i === state.round); li.classList.toggle('done', i < state.round); });

  function intro(i) {
    clearTimers();
    state.round = i;
    setRounds();
    const r = ROUNDS[i], prev = state.results[i - 1];
    const lane = $('#lane');
    lane.innerHTML = `<div class="rcard">
      ${prev ? `<p class="prev">${esc(ROUNDS[i - 1].name)}: <b>${prev.ppm} palabras/min</b> · ${prev.acc}% precisión${prev.rit != null ? ` · ritmo ${prev.rit}%` : ''} ${prev.ok ? '<span class="okb">Meta cumplida</span>' : '<span class="nob">Meta no cumplida</span>'}</p>` : ''}
      <p class="eyebrow">Ronda ${i + 1} de ${ROUNDS.length} · Meta: ${esc(r.goal)}</p>
      <h2>${esc(r.name)}</h2>
      <ul>${r.instr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="row"><button class="btn big" id="go">Empezar</button>${prev && !prev.ok ? '<button class="btn ghost big" id="rep">Repetir ronda anterior</button>' : ''}<span class="muted">o pulsa Enter</span></div></div>`;
    say(i === 0 ? 'Vamos juntos. Primero la posición: índices en F y J.' : prev && prev.ok ? 'Bien hecho. Sigamos con la siguiente.' : 'No pasa nada: puedes repetir o seguir adelante.');
    KB.show($('#skb'), $('#shands'), null);
    $('#shint').textContent = '';
    ['#vPpm', '#vAcc', '#vRit', '#vGap'].forEach(id => { $(id).textContent = '–'; $(id).className = ''; });
    $('#vTime').textContent = r.secs ? r.secs + ' s' : '–';
    const go = $('#go'), t0 = Date.now();
    go.onclick = () => run(i);
    const rep = $('#rep'); if (rep) rep.onclick = () => run(i - 1);
    const onKey = e => {
      if (!document.body.contains(go)) return document.removeEventListener('keydown', onKey);
      if (e.key === 'Enter' && Date.now() - t0 > 700) { e.preventDefault(); document.removeEventListener('keydown', onKey); run(i); }
    };
    document.addEventListener('keydown', onKey);
  }

  function run(i) {
    clearTimers();
    const APP = window.APP, S = APP.S, r = ROUNDS[i];
    state.round = i; setRounds();
    const g = r.gen(APP);
    let text = typeof g === 'string' ? g : g.text;
    const target = S.sim.target * r.pace;
    const cps = (target * 5) / 60;
    const lane = $('#lane'), inp = $('#sin');
    lane.innerHTML = `<div class="track" id="track">${toHTML(text)}</div><p class="tmsg" id="tm">Toca aquí y empieza a escribir.</p>`;
    const spans = [...lane.querySelectorAll('.track .c')];
    let pos = 0, typed = 0, errs = 0, t0 = 0, lastT = 0, streak = 0, recentErr = [], gaps = [], shiftCode = null, shiftFaults = 0, lastSay = 0, done = false, composing = false;
    const guide = r.guide;
    if (typeof g === 'object' && g.keys) say(`Hoy fallas más en: ${g.keys.map(k => k.toUpperCase()).join(', ')}. Vamos a practicarlas.`);
    else say(r.instr[0]);
    const speak = (t, tone, force) => { const now = Date.now(); if (force || now - lastSay > 2500) { lastSay = now; say(t, tone); } };
    const paint = () => {
      spans.forEach((s, j) => s.classList.toggle('cur', j === pos));
      const gpos = t0 ? Math.min(spans.length - 1, Math.floor(((Date.now() - t0) / 1000) * cps)) : -1;
      spans.forEach((s, j) => s.classList.toggle('ghost', j === gpos));
      if (guide && S.sim.guide) {
        KB.show($('#skb'), $('#shands'), text[pos]);
        const d = KB.describe(text[pos]);
        $('#shint').innerHTML = d ? `<span class="dot" style="background:${d.color}"></span> <b>${esc(d.keys)}</b> · ${esc(d.finger)}` : '';
      } else { $('#shint').textContent = ''; }
      spans[pos]?.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    const metrics = () => {
      const secs = t0 ? (Date.now() - t0) / 1000 : 0;
      const bad = lane.querySelectorAll('.bad').length;
      const ppm = secs > 1 ? Math.round(((pos - bad) / 5) / (secs / 60)) : 0;
      const acc = typed ? Math.round(((typed - errs) / typed) * 100) : 100;
      let rit = null;
      if (gaps.length > 8) { const med = a => { const x = a.slice().sort((p, q) => p - q); return x[x.length >> 1]; }; const m = med(gaps); const mad = med(gaps.map(v => Math.abs(v - m))); rit = Math.max(0, Math.min(100, Math.round(100 * (1 - (mad / m) * 1.5)))); }
      const gap = t0 ? pos - Math.floor(secs * cps) : 0;
      return { secs, ppm, acc, rit, gap };
    };
    const show = () => {
      const m = metrics();
      $('#vPpm').textContent = m.ppm; $('#vAcc').textContent = m.acc + '%'; $('#vRit').textContent = m.rit == null ? '–' : m.rit + '%';
      $('#vGap').textContent = !t0 ? '–' : m.gap > 0 ? `+${m.gap}` : m.gap < 0 ? `−${-m.gap}` : '0';
      $('#vGap').className = m.gap >= 0 ? 'pos' : 'neg';
      $('#vTime').textContent = r.secs ? Math.max(0, Math.ceil(r.secs - m.secs)) + ' s' : Math.round(m.secs) + ' s';
      return m;
    };
    const coach = m => {
      if (!t0 || done) return;
      const idle = (Date.now() - lastT) / 1000;
      if (idle > 2.2) return speak('Sigue: si dudas, busca el relieve de F y J sin mirar.', 'warn');
      if (typed > 20 && m.acc < 92 && m.gap > 2) return speak('Vas rápido pero con errores: iguala al instructor.', 'warn');
      if (typed > 20 && m.gap < -12 && m.acc >= 95) return speak('Buena precisión. Acelera un poco y alcanza al instructor.');
      if (r.id === 'rit' && m.rit != null && m.rit < 60) return speak('Ritmo irregular: escribe parejo, como un metrónomo.', 'warn');
    };
    const finish = () => {
      if (done) return; done = true;
      clearTimers();
      const m = show();
      const ok = r.id === 'rit' ? (m.rit ?? 0) >= 70 && m.acc >= 90 : r.id === 'vel' ? m.gap >= 0 : r.id === 'pru' ? m.acc >= 90 : m.acc >= (r.id === 'pre' ? 96 : 95);
      const res = { ppm: m.ppm, acc: m.acc, rit: m.rit, ok, shift: shiftFaults };
      state.results[i] = res;
      S.sessions.push({ d: Date.now(), ppm: m.ppm, acc: m.acc, chars: pos, src: 'sim-' + r.id });
      if (S.sessions.length > 300) S.sessions.shift();
      APP.save();
      inp.blur();
      if (i < ROUNDS.length - 1) intro(i + 1); else summary();
    };
    const handle = ch => {
      if (done) return;
      const now = Date.now();
      if (!t0) { t0 = now; timers.push(setInterval(() => { paint(); coach(show()); if (r.secs && (Date.now() - t0) / 1000 >= r.secs) finish(); }, 250)); }
      const exp = text[pos];
      typed++;
      APP.recordKey(exp, ch);
      const info = KB.info(exp);
      // Shift con la mano equivocada
      if (info && info.seq.some(c => c.startsWith('Shift')) && shiftCode) {
        const need = info.seq.find(c => c.startsWith('Shift'));
        if (shiftCode !== need) { shiftFaults++; speak(`Usa el Shift ${need === 'ShiftLeft' ? 'izquierdo' : 'derecho'}: la mano contraria a la letra.`, 'warn', true); }
      }
      const ki = KB.info(ch);
      if (ki && S.sim.guide) KB.flash($('#skb'), ki.code, ch !== exp);
      if (ch === exp) {
        if (lastT && now - lastT < 2000) gaps.push(now - lastT);
        spans[pos].classList.add('ok'); pos++; streak++;
        if (streak === 30) speak('¡Muy bien! 30 seguidas sin error.', 'good');
      } else {
        errs++; streak = 0;
        recentErr.push(info ? info.f : '');
        recentErr = recentErr.slice(-4);
        if (guide) { spans[pos].classList.add('miss'); setTimeout(() => spans[pos]?.classList.remove('miss'), 300); }
        else { spans[pos].classList.add('bad'); pos++; }
        const f = info && info.f;
        if (f && recentErr.filter(x => x === f).length >= 2) speak(`Ojo con el ${KB.F[f].n.toLowerCase()}: tecla ${KB.describe(exp).keys}. Vuelve a su posición base.`, 'warn', true);
        else if (recentErr.length >= 3 && errs >= 3) speak('Respira y baja un poco el ritmo. La precisión trae la velocidad.', 'warn');
      }
      lastT = now;
      if (pos >= text.length) {
        if (r.secs) { const m2 = r.gen(APP); text_extend(typeof m2 === 'string' ? m2 : m2.text); } else return finish();
      }
      paint(); show();
    };
    // Rondas con tiempo: si se acaba el texto, se agrega más
    function text_extend(more) {
      const add = ' ' + more;
      $('#track').insertAdjacentHTML('beforeend', toHTML(add));
      spans.length = 0; spans.push(...$('#track').querySelectorAll('.c'));
      text += add;
    }
    inp.value = '';
    inp.oninput = e => { if (composing || e.isComposing) return; const v = inp.value; inp.value = ''; [...v].forEach(handle); };
    inp.oncompositionstart = () => composing = true;
    inp.oncompositionend = e => { composing = false; [...(e.data || '')].forEach(handle); inp.value = ''; };
    inp.onkeydown = e => {
      if (e.key === 'Shift') shiftCode = e.code;
      if (S.sim.guide && e.key !== 'Shift') KB.flash($('#skb'), e.code, false);
      if (e.key === 'Backspace' && !guide && pos > 0 && !done) { pos--; spans[pos].classList.remove('ok', 'bad'); paint(); }
    };
    inp.onkeyup = e => { if (e.key === 'Shift') shiftCode = null; };
    inp.onfocus = () => { $('#tm').textContent = guide ? 'Sigue la tecla marcada. El cursor naranjo es el instructor.' : 'El cursor naranjo es el instructor: síguelo o gánale.'; lane.classList.add('focus'); };
    inp.onblur = () => { lane.classList.remove('focus'); if (!done) $('#tm').textContent = 'Toca aquí para seguir escribiendo.'; };
    lane.onclick = () => inp.focus();
    paint(); show();
    setTimeout(() => inp.focus(), 30);
  }

  function summary() {
    const APP = window.APP, S = APP.S, R = state.results;
    const test = R[R.length - 1];
    const passed = R.filter(r => r && r.ok).length;
    S.sim.hist.push({ d: Date.now(), ppm: test.ppm, acc: test.acc, target: S.sim.target });
    if (S.sim.hist.length > 100) S.sim.hist.shift();
    let tip = '';
    const weakest = R.map((r, i) => ({ r, i })).filter(x => x.r && !x.r.ok);
    if (test.acc < 92) tip = 'Tu prioridad es la precisión: baja el ritmo objetivo y repite las rondas de técnica.';
    else if (test.ppm >= S.sim.target && test.acc >= 95) tip = `Superaste tu ritmo objetivo. Prueba con ${Math.min(80, S.sim.target + 5)} palabras/min la próxima vez.`;
    else tip = 'Buen trabajo. Mantén este ritmo objetivo hasta superarlo con 95% de precisión.';
    const shifts = R.reduce((a, r) => a + (r?.shift || 0), 0);
    APP.save();
    clearTimers();
    state.round = ROUNDS.length; setRounds();
    $('#lane').innerHTML = `<div class="rcard">
      <p class="eyebrow">Sesión terminada · ${passed} de ${ROUNDS.length} metas cumplidas</p>
      <h2>${test.ppm} palabras/min con ${test.acc}% de precisión</h2>
      <div class="rtable">${R.map((r, i) => `<div><span>${esc(ROUNDS[i].name)}</span><b>${r.ppm} p/min · ${r.acc}%${r.rit != null ? ' · ritmo ' + r.rit + '%' : ''}</b>${r.ok ? '<span class="okb">Meta</span>' : '<span class="nob">Repasar</span>'}</div>`).join('')}</div>
      <p>${esc(tip)}</p>${shifts ? `<p>Usaste el Shift de la misma mano ${shifts} ${shifts === 1 ? 'vez' : 'veces'}: recuerda usar el de la mano contraria.</p>` : ''}
      ${weakest.length ? `<p class="muted">Rondas para repasar: ${weakest.map(x => esc(ROUNDS[x.i].name)).join(', ')}.</p>` : ''}
      <div class="row"><button class="btn big" id="again">Nueva sesión</button>${weakest.length ? `<button class="btn ghost big" id="fix">Repasar ${esc(ROUNDS[weakest[0].i].name.toLowerCase())}</button>` : ''}</div></div>`;
    say(test.acc >= 95 ? '¡Excelente sesión! Nos vemos en la próxima.' : 'Buena sesión. La constancia diaria es lo que más mejora la velocidad.', 'good');
    $('#again').onclick = () => view(document.getElementById('app'));
    const fx = $('#fix'); if (fx) fx.onclick = () => run(weakest[0].i);
    drawHist();
  }

  window.SIM = { view, ROUNDS };
})();
