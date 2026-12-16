// Simulador de práctica guiada: el instructor escribe contigo a tu ritmo objetivo.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const PL = () => window.PLAY;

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
  function weakKeys(APP, n = 4) {
    const k = Object.entries(APP.S.keys).filter(([c, [m]]) => /[a-zñáéíóú]/.test(c) && m >= 5).map(([c, [m, e]]) => [c, (e + 1) / (m + 4)]).sort((a, b) => b[1] - a[1]);
    return k.slice(0, n).map(x => x[0]);
  }
  function adaptive(APP, words = 14) {
    const weak = weakKeys(APP);
    const keys = weak.length ? weak : shuffle(['r', 't', 'y', 'u', 'b', 'n', 'v', 'm', 'g', 'h']).slice(0, 4);
    const pool = FREQ.filter(w => keys.some(c => w.includes(c)));
    return { keys, text: shuffle(pool.length >= 8 ? pool : FREQ).concat(shuffle(pool.length >= 8 ? pool : FREQ)).slice(0, words).join(' ') };
  }

  const ROUNDS = [
    { id: 'cal', name: 'Calentamiento', goal: 'Precisión 95%', guide: true, pace: 0.6,
      instr: ['Índices sobre F y J; pulgares en la barra.', 'Escribe tranquilo, sin mirar el teclado.'],
      gen: () => shuffle(HOME).slice(0, 10).join(' ') },
    { id: 'tec', name: 'Técnica: dedo correcto', goal: 'Precisión 95%', guide: true, pace: 0.75,
      instr: ['Usa el dedo que marca el teclado.', 'Después de cada tecla, el dedo vuelve a su lugar.'],
      gen: APP => adaptive(APP) },
    { id: 'rit', name: 'Ritmo parejo', goal: 'Ritmo 70% o más', pace: 0.85,
      instr: ['Escribe al mismo ritmo que el instructor.', 'Parejo: ni ráfagas ni pausas. Activa el metrónomo si quieres.'],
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

  const MODES = [
    { id: 'guiada', hash: 'inicio', n: 'Sesión guiada', ic: 'spark' },
    { id: 'reto', hash: 'reto', n: 'Reto del día', ic: 'cal' },
    { id: 'textos', hash: 'textos', n: 'Textos temáticos', ic: 'compass' },
    { id: 'mio', hash: 'mi-texto', n: 'Mi texto', ic: 'pen' },
    { id: 'dictado', hash: 'dictado', n: 'Dictado', ic: 'voice' },
    { id: 'teclas', hash: 'teclas', n: 'Mis teclas débiles', ic: 'target' }
  ];
  const POS = { top: 'Texto arriba', mid: 'Texto al centro', bottom: 'Texto abajo' };
  const SOUNDS = { off: 'Sin sonido', mec: 'Teclado mecánico', maq: 'Máquina de escribir', suave: 'Clic suave', burbuja: 'Burbujas' };

  // Texto en palabras que no se cortan al final de la línea
  function toHTML(t) {
    return t.split(/( )/).filter(x => x !== '').map(w => w === ' ' ? '<span class="c sp"> </span>' : `<span class="w">${[...w].map(c => `<span class="c">${esc(c)}</span>`).join('')}</span>`).join('');
  }
  // Limpia un texto pegado para que se pueda escribir con el teclado latinoamericano
  function clean(t) {
    return String(t).replace(/[“”«»„]/g, '"').replace(/[‘’´`]/g, "'").replace(/[–—]/g, '-').replace(/…/g, '...').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  }

  let state = null; // sesión en curso
  let timers = [];
  const clearTimers = () => { timers.forEach(t => clearInterval(t)); timers = []; PL().METRO.stop(); };

  function view(app, mode = 'guiada') {
    clearTimers();
    const APP = window.APP, S = APP.S, P = PL().P();
    S.sim ||= { target: 35, guide: true, hist: [] };
    const sim = S.sim, pr = P.prefs;
    state = { round: 0, results: [], mode };
    const I = PL().icon;
    app.innerHTML = `
    <section class="sim">
      <div class="wrap">
        <div class="simtop">
          <nav class="modes" aria-label="Modos de práctica">${MODES.map(m => `<a href="#${m.hash}" class="${m.id === mode ? 'act' : ''}" ${m.id === mode ? 'aria-current="page"' : ''}>${I(m.ic)}<span>${m.n}</span></a>`).join('')}</nav>
          <div class="simset">
            <label class="sel">Ritmo objetivo <select id="tgt">${[25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100].map(v => `<option value="${v}" ${v === sim.target ? 'selected' : ''}>${v} palabras/min</option>`).join('')}</select></label>
            <label class="sw"><input type="checkbox" id="gd" ${sim.guide ? 'checked' : ''}> Teclado en pantalla</label>
          </div>
        </div>
        <div id="modebar"></div>
        <div class="cockpit pos-${pr.pos}" id="cockpit">
          <div class="ctools" role="toolbar" aria-label="Herramientas del simulador">
            <button class="tool" id="tPos" title="Cambiar la posición del texto">${svgPos()}<span id="tPosL">${POS[pr.pos]}</span></button>
            <button class="tool" id="tView" aria-pressed="${pr.view === 'debajo'}" title="Ver el texto arriba y escribir en una línea aparte, debajo">${svgView()}<span>Escribir debajo</span></button>
            <button class="tool" id="tMet" aria-pressed="${pr.metro}" title="Metrónomo al ritmo objetivo">${I('wave')}<span>Metrónomo</span></button>
            <label class="tool sel"><span class="sr">Sonido</span>${svgSnd()}<select id="tSnd">${Object.entries(SOUNDS).map(([k, v]) => `<option value="${k}" ${k === pr.sound ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
            <span class="tsp"></span>
            <button class="tool" id="tZen" title="Solo el texto, sin distracciones (Esc para salir)">${I('lotus')}<span>Modo zen</span></button>
            <button class="tool" id="tFs" title="Pantalla completa">${svgFs()}<span id="tFsL">Pantalla completa</span></button>
          </div>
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
          <div class="zenbar"><span id="zStat"></span><button class="tool" id="zOut">Salir del modo zen</button></div>
        </div>
      </div>
    </section>
    <section class="wrap simfoot">
      <div class="box"><p class="eyebrow">Tus últimas sesiones</p><div id="hist"></div></div>
      <div class="box"><p class="eyebrow">Apariencia</p>
        <div class="seg" role="group" aria-label="Tema">${[['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Oscuro']].map(([k, v]) => `<button data-th="${k}" aria-pressed="${pr.theme === k}">${v}</button>`).join('')}</div>
        <div class="swatches" role="group" aria-label="Color de acento">${Object.entries(PL().ACCENTS).map(([k, [a, b, n]]) => `<button data-ac="${k}" aria-pressed="${pr.accent === k}" title="${n}" style="--a:${a};--b:${b}"><span class="sr">${n}</span></button>`).join('')}</div>
        <label class="sel volrow">Volumen <input type="range" id="vol" min="0" max="1" step="0.05" value="${pr.vol}"><button class="btn ghost sm" id="sndT">Probar sonido</button></label>
        <p class="muted">Atajos: <kbd>Esc</kbd> sale del modo zen o de la pantalla completa. Las <a href="#clases">clases en video</a> siguen disponibles.</p>
      </div>
    </section>`;
    KB.render($('#skb')); KB.renderHands($('#shands'));
    $('#tgt').onchange = e => { sim.target = +e.target.value; APP.save(); if (pr.metro && state.metroCps) restartMetro(); };
    $('#gd').onchange = e => { sim.guide = e.target.checked; APP.save(); applyGuide(); };
    $('#tPos').onclick = () => { const ks = Object.keys(POS); pr.pos = ks[(ks.indexOf(pr.pos) + 1) % ks.length]; APP.save(); $('#cockpit').className = $('#cockpit').className.replace(/pos-\w+/, 'pos-' + pr.pos); $('#tPosL').textContent = POS[pr.pos]; };
    $('#tView').onclick = e => { pr.view = pr.view === 'debajo' ? 'sobre' : 'debajo'; APP.save(); e.currentTarget.setAttribute('aria-pressed', pr.view === 'debajo'); if (state.restart) state.restart(); };
    $('#tMet').onclick = e => { pr.metro = !pr.metro; APP.save(); e.currentTarget.setAttribute('aria-pressed', pr.metro); if (!pr.metro) PL().METRO.stop(); else if (state.metroCps) restartMetro(); };
    $('#tSnd').onchange = e => { pr.sound = e.target.value; APP.save(); PL().SND.test(); };
    $('#tZen').onclick = () => setZen(!$('#cockpit').classList.contains('zen'));
    $('#zOut').onclick = () => setZen(false);
    $('#tFs').onclick = () => setFs(!document.body.classList.contains('fs'));
    $$('[data-th]').forEach(b => b.onclick = () => { pr.theme = b.dataset.th; APP.save(); PL().applyTheme(); $$('[data-th]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $$('[data-ac]').forEach(b => b.onclick = () => { pr.accent = b.dataset.ac; APP.save(); PL().applyTheme(); $$('[data-ac]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#vol').oninput = e => { pr.vol = +e.target.value; APP.save(); };
    $('#sndT').onclick = () => { if (pr.sound === 'off') { pr.sound = 'mec'; $('#tSnd').value = 'mec'; APP.save(); } PL().SND.test(); };
    applyGuide();
    drawHist();
    if (mode === 'guiada') { modebarRounds(); intro(0); }
    else if (mode === 'reto') startDaily();
    else if (mode === 'textos') startThemes();
    else if (mode === 'mio') startMine();
    else if (mode === 'teclas') startWeak();
    else if (mode === 'dictado') startDictation();
  }

  const svgPos = () => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 8h10" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M7 13h10M7 17h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".55"/></svg>';
  const svgView = () => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".55"/><path d="M4 16h9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M16 13v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const svgSnd = () => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const svgFs = () => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function setZen(on) {
    const c = $('#cockpit'); if (!c) return;
    c.classList.toggle('zen', on);
    document.body.classList.toggle('zenmode', on);
    if (on) { $('#sin').focus(); c.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  }
  function setFs(on) {
    document.body.classList.toggle('fs', on);
    $('#tFsL') && ($('#tFsL').textContent = on ? 'Salir de pantalla completa' : 'Pantalla completa');
    const d = document, el = d.documentElement;
    try {
      if (on && !d.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(() => {});
      if (!on && d.fullscreenElement) d.exitFullscreen().catch(() => {});
    } catch (e) {}
    setTimeout(() => $('#sin')?.focus(), 60);
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('fs')) setFs(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if ($('#cockpit')?.classList.contains('zen')) setZen(false);
    else if (document.body.classList.contains('fs')) setFs(false);
  });

  function applyGuide() {
    const g = window.APP.S.sim.guide;
    $('#skb').hidden = !g; $('#shands').hidden = !g;
  }

  function drawHist() {
    const h = (window.APP.S.sim.hist || []).slice(-12);
    $('#hist').innerHTML = h.length ? `<div class="spark">${h.map(x => `<span style="height:${Math.min(100, x.ppm * 1.1)}%" title="${x.ppm} palabras/min, ${x.acc}%"></span>`).join('')}</div><p class="muted">Prueba de 1 minuto en tus últimas ${h.length} sesiones guiadas. Mejor: ${Math.max(...h.map(x => x.ppm))} palabras/min. <a href="#progreso">Ver mi progreso</a></p>` : '<p class="muted">Termina una sesión guiada para ver tu evolución aquí. Tu progreso completo, logros y mapa de calor están en <a href="#progreso">Mi progreso</a>.</p>';
  }

  const say = (t, tone) => { const el = $('#say'); if (!el) return; el.textContent = t; el.className = tone || ''; };
  const resetLive = secs => { ['#vPpm', '#vAcc', '#vRit', '#vGap'].forEach(id => { $(id).textContent = '–'; $(id).className = ''; }); $('#vTime').textContent = secs ? secs + ' s' : '–'; };

  function modebarRounds() {
    $('#modebar').innerHTML = `<ol class="rounds">${ROUNDS.map((r, i) => `<li data-r="${i}"><span>${i + 1}</span>${esc(r.name)}</li>`).join('')}</ol>`;
  }
  const setRounds = () => $$('.rounds li').forEach((li, i) => { li.classList.toggle('cur', i === state.round); li.classList.toggle('done', i < state.round); });

  // Tarjeta para empezar (con Enter)
  function startCard(html, onGo) {
    state.restart = null; $('#lane').classList.remove('below');
    $('#lane').innerHTML = `<div class="rcard">${html}</div>`;
    KB.show($('#skb'), $('#shands'), null);
    $('#shint').textContent = '';
    const go = $('#go'), t0 = Date.now();
    if (go) go.onclick = onGo;
    const onKey = e => {
      if (!go || !document.body.contains(go)) return document.removeEventListener('keydown', onKey);
      if (e.key === 'Enter' && Date.now() - t0 > 700 && !/TEXTAREA|SELECT|INPUT/.test(document.activeElement?.tagName) ) { e.preventDefault(); document.removeEventListener('keydown', onKey); onGo(); }
    };
    document.addEventListener('keydown', onKey);
  }

  // ---------- Sesión guiada ----------
  function intro(i) {
    clearTimers();
    state.round = i;
    setRounds();
    const r = ROUNDS[i], prev = state.results[i - 1];
    startCard(`
      ${prev ? `<p class="prev">${esc(ROUNDS[i - 1].name)}: <b>${prev.ppm} palabras/min</b> · ${prev.acc}% precisión${prev.rit != null ? ` · ritmo ${prev.rit}%` : ''} ${prev.ok ? '<span class="okb">Meta cumplida</span>' : '<span class="nob">Meta no cumplida</span>'}${prev.xp ? ` <span class="xpb">+${prev.xp} XP</span>` : ''}</p>` : ''}
      <p class="eyebrow">Ronda ${i + 1} de ${ROUNDS.length} · Meta: ${esc(r.goal)}</p>
      <h2>${esc(r.name)}</h2>
      <ul>${r.instr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="row"><button class="btn big" id="go">Empezar</button>${prev && !prev.ok ? '<button class="btn ghost big" id="rep">Repetir ronda anterior</button>' : ''}<span class="muted">o pulsa Enter</span></div>`, () => guided(i));
    const rep = $('#rep'); if (rep) rep.onclick = () => guided(i - 1);
    say(i === 0 ? 'Vamos juntos. Primero la posición: índices en F y J.' : prev && prev.ok ? 'Bien hecho. Sigamos con la siguiente.' : 'No pasa nada: puedes repetir o seguir adelante.');
    resetLive(r.secs);
  }

  function guided(i) {
    const APP = window.APP, r = ROUNDS[i];
    state.round = i; setRounds();
    const g = r.gen(APP);
    run({ ...r, text: typeof g === 'string' ? g : g.text, keys: g.keys, more: () => { const m = r.gen(APP); return typeof m === 'string' ? m : m.text; }, mode: 'guided' }, (m, x) => {
      const ok = r.id === 'rit' ? (m.rit ?? 0) >= 70 && m.acc >= 90 : r.id === 'vel' ? m.gap >= 0 : r.id === 'pru' ? m.acc >= 90 : m.acc >= (r.id === 'pre' ? 96 : 95);
      state.results[i] = { ppm: m.ppm, acc: m.acc, rit: m.rit, ok, shift: x.shiftFaults, xp: x.aw.xp };
      if (i < ROUNDS.length - 1) intro(i + 1); else summary();
    });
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
    else if (test.ppm >= S.sim.target && test.acc >= 95) tip = `Superaste tu ritmo objetivo. Prueba con ${Math.min(100, S.sim.target + 5)} palabras/min la próxima vez.`;
    else tip = 'Buen trabajo. Mantén este ritmo objetivo hasta superarlo con 95% de precisión.';
    const shifts = R.reduce((a, r) => a + (r?.shift || 0), 0);
    const xp = R.reduce((a, r) => a + (r?.xp || 0), 0);
    APP.save();
    clearTimers();
    state.round = ROUNDS.length; setRounds();
    $('#lane').innerHTML = `<div class="rcard">
      <p class="eyebrow">Sesión terminada · ${passed} de ${ROUNDS.length} metas cumplidas · <span class="xpb">+${xp} XP</span></p>
      <h2>${test.ppm} palabras/min con ${test.acc}% de precisión</h2>
      <div class="rtable">${R.map((r, i) => `<div><span>${esc(ROUNDS[i].name)}</span><b>${r.ppm} p/min · ${r.acc}%${r.rit != null ? ' · ritmo ' + r.rit + '%' : ''}</b>${r.ok ? '<span class="okb">Meta</span>' : '<span class="nob">Repasar</span>'}</div>`).join('')}</div>
      <p>${esc(tip)}</p>${shifts ? `<p>Usaste el Shift de la misma mano ${shifts} ${shifts === 1 ? 'vez' : 'veces'}: recuerda usar el de la mano contraria.</p>` : ''}
      ${weakest.length ? `<p class="muted">Rondas para repasar: ${weakest.map(x => esc(ROUNDS[x.i].name)).join(', ')}.</p>` : ''}
      <div class="row"><button class="btn big" id="again">Nueva sesión</button>${weakest.length ? `<button class="btn ghost big" id="fix">Repasar ${esc(ROUNDS[weakest[0].i].name.toLowerCase())}</button>` : ''}<a class="btn ghost big" href="#juegos">Ir a los juegos</a></div></div>`;
    say(test.acc >= 95 ? '¡Excelente sesión! Nos vemos en la próxima.' : 'Buena sesión. La constancia diaria es lo que más mejora la velocidad.', 'good');
    $('#again').onclick = () => view(document.getElementById('app'));
    const fx = $('#fix'); if (fx) fx.onclick = () => guided(weakest[0].i);
    drawHist();
  }

  // ---------- Un solo texto (reto, temáticos, propio, teclas débiles) ----------
  function single(cfg) {
    // cfg: { title, eyebrow, text, src, cat, mode, guide, pace, best, onDone, again, extra }
    clearTimers();
    resetLive();
    const best = cfg.best;
    startCard(`
      <p class="eyebrow">${esc(cfg.eyebrow)}</p>
      <h2>${esc(cfg.title)}</h2>
      <p class="preview">${esc(cfg.text.length > 180 ? cfg.text.slice(0, 180).replace(/\s\S*$/, '') + '…' : cfg.text)}</p>
      ${cfg.src ? `<p class="muted srcl">${esc(cfg.src)}</p>` : ''}
      ${best ? `<p class="muted">Tu mejor resultado aquí: <b>${best.ppm} palabras/min</b> · ${best.acc}%</p>` : ''}
      <div class="row"><button class="btn big" id="go">Empezar</button>${cfg.again ? '<button class="btn ghost big" id="oth">Otro texto</button>' : ''}<span class="muted">o pulsa Enter</span></div>`, go);
    const oth = $('#oth'); if (oth) oth.onclick = cfg.again;
    say(cfg.say || 'Cuando quieras. El cursor naranjo marca el ritmo objetivo.');
    function go() {
      run({ id: cfg.mode, name: cfg.title, text: cfg.text, guide: !!cfg.guide, pace: cfg.pace || 1, instr: [cfg.say || 'Escribe con calma y precisión.'], mode: cfg.mode, cat: cfg.cat }, (m, x) => {
        const res = cfg.onDone ? cfg.onDone(m) : null;
        const record = best && m.acc >= 90 && m.ppm > best.ppm;
        $('#lane').innerHTML = `<div class="rcard">
          <p class="eyebrow">${esc(cfg.eyebrow)} · terminado · <span class="xpb">+${x.aw.xp} XP</span></p>
          <h2>${m.ppm} palabras/min con ${m.acc}% de precisión${record ? ' <span class="okb">¡Nuevo récord!</span>' : ''}</h2>
          ${m.rit != null ? `<p class="muted">Ritmo parejo: ${m.rit}% · Tiempo: ${Math.round(m.secs)} s</p>` : ''}
          ${res || ''}
          <div class="row">${cfg.again ? '<button class="btn big" id="nx">Otro texto</button>' : ''}<button class="btn ${cfg.again ? 'ghost ' : ''}big" id="rp">Repetir</button>${cfg.extra || ''}</div></div>`;
        say(m.acc >= 95 ? '¡Muy bien! Precisión de primera.' : 'Bien. Fíjate en la precisión: la velocidad vendrá sola.', 'good');
        const nx = $('#nx'); if (nx) nx.onclick = cfg.again;
        $('#rp').onclick = () => single(cfg);
        if (cfg.afterDone) cfg.afterDone();
      });
    }
  }

  function startDaily() {
    const P = PL().P(), d = PL().daily(), st = PL().streak();
    const doneToday = P.daily[d.key];
    const days = Object.keys(P.daily).sort().slice(-7);
    const week = [...Array(7)].map((_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); const k = PL().dayKey(x); return { k, on: !!P.daily[k], d: x.toLocaleDateString('es', { weekday: 'narrow' }) }; });
    $('#modebar').innerHTML = `<div class="mbar"><div><b>Reto del ${new Date().toLocaleDateString('es', { day: 'numeric', month: 'long' })}</b><span>Un texto nuevo cada día, igual para todo el día. Categoría: ${esc(d.cat.name)}.</span></div><div class="week">${week.map(w => `<span class="${w.on ? 'on' : ''}" title="${w.k}">${w.d.toUpperCase()}</span>`).join('')}</div><div class="mstat">${PL().icon('flame')}<b>${st.n}</b><span>días seguidos</span></div></div>`;
    single({
      eyebrow: `Reto diario · ${d.cat.name}`, title: doneToday ? 'Mejora tu marca de hoy' : 'Tu reto de hoy', text: d.text, src: d.authors.join(' · '), cat: d.cat.id, mode: 'daily',
      best: doneToday, say: doneToday ? 'Ya cumpliste el reto. ¿Lo superas?' : 'Reto del día: termina el texto con 90% de precisión o más.',
      onDone: m => {
        if (m.acc < 90) return '<p>Para cumplir el reto necesitas 90% de precisión. ¡Inténtalo de nuevo!</p>';
        const prev = P.daily[d.key];
        if (!prev || m.ppm > prev.ppm) P.daily[d.key] = { ppm: m.ppm, acc: m.acc };
        window.APP.save();
        return `<p>${prev ? 'Reto ya cumplido hoy.' : '¡Reto del día cumplido!'} Vuelve mañana para mantener tu racha.</p>`;
      },
      afterDone: () => { const k = d.key; $$('.week span').forEach(s => { if (s.title === k && P.daily[k]) s.classList.add('on'); }); const b = $('.mstat b'); if (b) b.textContent = PL().streak().n; },
      extra: '<a class="btn ghost big" href="#juegos">Ir a los juegos</a>'
    });
  }

  function startThemes(catId) {
    const P = PL().P(), CATS = PL().CATS;
    catId ||= P.prefs.cat || CATS[0].id;
    P.prefs.cat = catId;
    $('#modebar').innerHTML = `<div class="chips" role="group" aria-label="Categorías">${CATS.map(c => `<button data-cat="${c.id}" aria-pressed="${c.id === catId}"><b>${esc(c.name)}</b><span>${esc(c.desc)}</span></button>`).join('')}</div>`;
    $$('[data-cat]').forEach(b => b.onclick = () => startThemes(b.dataset.cat));
    const c = CATS.find(x => x.id === catId);
    if (c.link) {
      clearTimers(); resetLive();
      $('#lane').innerHTML = `<div class="rcard"><p class="eyebrow">Pablo Neruda</p><h2>Escribe tu poema favorito de Neruda</h2>
        <p>Los poemas de Neruda (1904-1973) siguen protegidos por derechos de autor hasta 2043, así que no podemos publicarlos en este sitio, que es público. Pero puedes practicarlos tú: copia el poema que quieras desde una fuente oficial y pégalo en <b>Mi texto</b>. Queda guardado solo en tu navegador.</p>
        <div class="row"><a class="btn big" href="#mi-texto">Pegar un poema en Mi texto</a><a class="btn ghost big" href="https://fundacionneruda.org/" target="_blank" rel="noopener">Fundación Pablo Neruda</a></div>
        <p class="muted">Lo mismo vale para Gabriela Mistral: sus obras pasan a dominio público en Chile en 2028.</p></div>`;
      say('Neruda se practica con tu propio texto. ¡Pega tu poema favorito!');
      return;
    }
    const t = PL().pickText(catId);
    P.games.cat ||= {};
    single({
      eyebrow: `Textos temáticos · ${c.name}`, title: c.name, text: t.text, src: t.authors.join(' · '), cat: c.id, mode: 'theme', best: P.games.cat[c.id],
      again: () => startThemes(catId), say: 'Disfruta el texto: lee una palabra por delante mientras escribes.',
      onDone: m => { const b = P.games.cat[c.id]; if (m.acc >= 90 && (!b || m.ppm > b.ppm)) P.games.cat[c.id] = { ppm: m.ppm, acc: m.acc }; window.APP.save(); return ''; }
    });
  }

  function startMine(idx) {
    const P = PL().P(), list = P.custom;
    const lst = () => list.map((c, i) => `<li><button class="mitem ${i === idx ? 'act' : ''}" data-i="${i}"><b>${esc(c.n)}</b><span>${c.t.length} caracteres${c.o ? ` · vas en ${Math.round(c.o / c.t.length * 100)}%` : ''}</span></button><button class="x" data-del="${i}" aria-label="Borrar ${esc(c.n)}">Borrar</button></li>`).join('');
    $('#modebar').innerHTML = `<div class="mine"><form id="mform"><label>Pega aquí cualquier texto: la letra de tu canción favorita, un artículo, un correo...<textarea id="mtxt" rows="3" placeholder="Pega o escribe tu texto"></textarea></label><div class="row"><input id="mname" placeholder="Nombre (opcional)" maxlength="40"><button class="btn">Guardar y practicar</button></div><p class="muted">Tus textos se guardan solo en este navegador. Los textos largos se practican por partes.</p></form>${list.length ? `<div><p class="eyebrow">Tus textos</p><ul class="mlist">${lst()}</ul></div>` : ''}</div>`;
    $('#mform').onsubmit = e => {
      e.preventDefault();
      const t = clean($('#mtxt').value);
      if (t.length < 10) { $('#mtxt').focus(); return; }
      list.unshift({ n: $('#mname').value.trim() || t.slice(0, 32).replace(/\s\S*$/, '') + '…', t, o: 0 });
      if (list.length > 12) list.pop();
      window.APP.save(); startMine(0);
    };
    $$('[data-i]').forEach(b => b.onclick = () => startMine(+b.dataset.i));
    $$('[data-del]').forEach(b => b.onclick = () => { list.splice(+b.dataset.del, 1); window.APP.save(); startMine(); });
    if (idx == null || !list[idx]) {
      clearTimers(); resetLive();
      $('#lane').innerHTML = `<div class="rcard"><p class="eyebrow">Mi texto</p><h2>Practica con lo que te gusta</h2><p>Pega arriba la letra de una canción, un poema o cualquier texto y escríbelo aquí con el instructor marcando el ritmo.</p>${list.length ? '<p class="muted">O elige uno de tus textos guardados.</p>' : ''}</div>`;
      say('¿Qué te gustaría escribir hoy?');
      return;
    }
    const c = list[idx];
    if (c.o >= c.t.length) c.o = 0;
    let end = Math.min(c.t.length, c.o + 320);
    if (end < c.t.length) { const sp = c.t.lastIndexOf(' ', end); if (sp > c.o + 80) end = sp; }
    const part = c.t.slice(c.o, end).trim();
    const parts = Math.ceil(c.t.length / 320);
    single({
      eyebrow: `Mi texto${parts > 1 ? ` · parte ${Math.floor(c.o / 320) + 1} de ~${parts}` : ''}`, title: c.n, text: part, cat: 'mio', mode: 'mine',
      say: 'Tu texto, tu ritmo. ¡Adelante!',
      onDone: () => { c.o = end >= c.t.length ? 0 : end + 1; window.APP.save(); return end >= c.t.length ? '<p>¡Terminaste el texto completo!</p>' : ''; },
      extra: end < c.t.length ? '<button class="btn ghost big" id="nxp">Siguiente parte</button>' : '',
      afterDone: () => { const n = $('#nxp'); if (n) n.onclick = () => startMine(idx); }
    });
  }

  function startWeak() {
    const APP = window.APP, g = adaptive(APP, 22), real = weakKeys(APP);
    $('#modebar').innerHTML = `<div class="mbar"><div><b>Ejercicios dirigidos</b><span>${real.length ? 'Palabras con las teclas donde más te equivocas, según el mapa de calor.' : 'Aún no hay suficientes datos de tus errores: practicamos teclas al azar.'}</span></div><div class="kchips">${g.keys.map(k => `<span>${esc(k.toUpperCase())}</span>`).join('')}</div><a class="btn ghost sm" href="#progreso">Ver mapa de calor</a></div>`;
    single({ eyebrow: 'Mis teclas débiles', title: `Teclas ${g.keys.map(k => k.toUpperCase()).join(', ')}`, text: g.text, mode: 'weak', guide: true, pace: .8, again: startWeak, say: 'Sigue la tecla y el dedo marcados. Despacio y preciso.' });
  }

  // ---------- Dictado: escuchas una frase y la escribes sin verla ----------
  function phrases(t) {
    const parts = t.split(/(?<=[.;:!?,])\s+/), out = [];
    let cur = [];
    const flush = () => { if (cur.length) out.push(cur.join(' ')); cur = []; };
    for (const p of parts) {
      const w = p.split(' ');
      if (cur.length && cur.length + w.length > 12) flush();
      if (w.length > 12) { for (let i = 0; i < w.length; i += 9) { cur = w.slice(i, i + 9); if (i + 9 < w.length) flush(); } }
      else cur.push(...w);
      if (cur.length >= 5) flush();
    }
    flush();
    return out;
  }
  const norm = w => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ0-9]/g, '');
  function compare(orig, typed) {
    const A = orig.split(/\s+/).filter(Boolean), B = typed.split(/\s+/).filter(Boolean);
    const n = A.length, m = B.length, L = [...Array(n + 1)].map(() => new Int16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = norm(A[i]) === norm(B[j]) && norm(A[i]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && norm(A[i]) === norm(B[j]) && norm(A[i])) { out.push({ k: A[i] === B[j] ? 'ok' : 'casi', o: A[i], t: B[j] }); i++; j++; }
      else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { out.push({ k: 'extra', t: B[j] }); j++; }
      else { out.push({ k: 'falta', o: A[i] }); i++; }
    }
    // Una palabra que falta seguida de una sobrante es una palabra mal escrita
    const res = [];
    for (let x = 0; x < out.length; x++) {
      const a = out[x], b = out[x + 1];
      if (a.k === 'falta' && b && b.k === 'extra') { res.push({ k: 'mal', o: a.o, t: b.t }); x++; }
      else if (a.k === 'extra' && b && b.k === 'falta') { res.push({ k: 'mal', o: b.o, t: a.t }); x++; }
      else res.push(a);
    }
    return { res, total: A.length, ok: res.filter(r => r.k === 'ok').length, casi: res.filter(r => r.k === 'casi').length };
  }

  function startDictation(src) {
    clearTimers(); resetLive();
    $('#cockpit').classList.add('dmode');
    const P = PL().P(), pr = P.prefs, CATS = PL().CATS.filter(c => !c.link);
    const sy = window.speechSynthesis;
    pr.dsrc ||= 'chile'; pr.drate ||= 0.9; if (pr.dshow == null) pr.dshow = false;
    src ||= pr.dsrc; pr.dsrc = src;
    const voices = () => (sy ? sy.getVoices() : []).filter(v => /^es/i.test(v.lang)).sort((a, b) => (/CL/.test(b.lang) - /CL/.test(a.lang)) || (/419|MX|US|AR|CO/.test(b.lang) - /419|MX|US|AR|CO/.test(a.lang)));
    const opts = `${CATS.map(c => `<option value="${c.id}" ${c.id === src ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}${P.custom.map((c, i) => `<option value="mio-${i}" ${'mio-' + i === src ? 'selected' : ''}>Mi texto: ${esc(c.n)}</option>`).join('')}`;
    $('#modebar').innerHTML = `<div class="mbar dbar"><label class="sel">Texto <select id="dSrc">${opts}</select></label><label class="sel">Voz <select id="dVoice"></select></label><label class="sel">Velocidad <select id="dRate">${[[0.6, 'Muy lenta'], [0.75, 'Lenta'], [0.9, 'Normal'], [1.05, 'Rápida'], [1.25, 'Muy rápida']].map(([v, n]) => `<option value="${v}" ${v == pr.drate ? 'selected' : ''}>${n}</option>`).join('')}</select></label><button class="btn ghost sm" id="dNew">Otro texto</button></div>`;
    const fillVoices = () => { const vs = voices(); $('#dVoice').innerHTML = vs.length ? vs.map(v => `<option value="${esc(v.name)}" ${v.name === pr.dvoice ? 'selected' : ''}>${esc(v.name.replace(/Microsoft |Google /, ''))} (${v.lang})</option>`).join('') : '<option value="">Español (predeterminada)</option>'; };
    fillVoices(); if (sy) sy.onvoiceschanged = fillVoices;
    $('#dSrc').onchange = e => startDictation(e.target.value);
    $('#dNew').onclick = () => startDictation(src);
    $('#dRate').onchange = e => { pr.drate = +e.target.value; window.APP.save(); };
    $('#dVoice').onchange = e => { pr.dvoice = e.target.value; window.APP.save(); };
    let text, label;
    if (src.startsWith('mio-')) { const c = P.custom[+src.slice(4)]; text = c ? c.t.slice(0, 400).replace(/\s\S*$/, '') : ''; label = c ? c.n : ''; }
    if (!text) { const t = PL().pickText(src.startsWith('mio-') ? 'chile' : src, 160); text = t.text; label = t.authors.join(' · ') || (CATS.find(c => c.id === t.cat)?.name || ''); }
    const ph = phrases(text);
    if (!sy) {
      $('#lane').innerHTML = '<div class="rcard"><h2>Tu navegador no puede leer en voz alta</h2><p>Prueba con Chrome, Edge o Safari actualizados para usar el dictado.</p></div>';
      return;
    }
    startCard(`<p class="eyebrow">Dictado · ${ph.length} frases</p><h2>Escucha y escribe sin mirar el texto</h2>
      <ul><li>Escucharás una frase a la vez. Escríbela en el cuadro y pulsa <b>Enter</b> para la siguiente.</li><li><b>Ctrl + Espacio</b> repite la frase. Puedes corregir con Retroceso.</li><li>Al final verás tu texto comparado con el original, palabra por palabra.</li></ul>
      ${label ? `<p class="muted srcl">${esc(label)}</p>` : ''}
      <div class="row"><button class="btn big" id="go">Empezar dictado</button><span class="muted">o pulsa Enter</span></div>`, () => run());
    say('Prepara los oídos: vamos a escribir lo que escuches.');
    function speak(t, cb) {
      sy.cancel();
      const u = new SpeechSynthesisUtterance(t);
      const v = voices().find(x => x.name === ($('#dVoice')?.value || pr.dvoice)) || voices()[0];
      if (v) u.voice = v; u.lang = v ? v.lang : 'es-CL'; u.rate = pr.drate;
      u.onstart = () => $('#dPlay')?.classList.add('on'); u.onend = () => { $('#dPlay')?.classList.remove('on'); cb && cb(); };
      sy.speak(u);
    }
    function run() {
      let k = 0, t0 = 0;
      $('#lane').innerHTML = `<div class="dict">
        <div class="dtop"><button class="dplay" id="dPlay" aria-label="Repetir la frase">${PL().icon('voice')}</button>
          <div><p class="eyebrow" id="dCnt"></p><div class="dsteps">${ph.map((_, i) => `<i data-i="${i}"></i>`).join('')}</div></div>
          <div class="dbtns"><button class="tool" id="dRep">Repetir (Ctrl+Espacio)</button><button class="tool" id="dNext">Siguiente frase (Enter)</button><label class="tool"><input type="checkbox" id="dShow" ${pr.dshow ? 'checked' : ''}> Ver la frase</label></div></div>
        <p class="dpeek" id="dPeek" ${pr.dshow ? '' : 'hidden'}></p>
        <textarea id="dIn" class="dinput" rows="4" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribe aquí lo que escuchas..." aria-label="Escribe lo que escuchas"></textarea>
        <div class="row"><button class="btn" id="dEnd">Terminar y comparar</button><span class="muted" id="dInfo"></span></div></div>`;
      const inp = $('#dIn');
      const go = i => {
        k = i;
        $('#dCnt').textContent = `Frase ${k + 1} de ${ph.length}`;
        $$('.dsteps i').forEach((e, j) => { e.classList.toggle('on', j === k); e.classList.toggle('done', j < k); });
        $('#dPeek').textContent = ph[k];
        $('#dNext').textContent = k === ph.length - 1 ? 'Terminar (Enter)' : 'Siguiente frase (Enter)';
        speak(ph[k]);
        inp.focus();
      };
      $('#dPlay').onclick = $('#dRep').onclick = () => { speak(ph[k]); inp.focus(); };
      $('#dNext').onclick = () => next();
      $('#dShow').onchange = e => { pr.dshow = e.target.checked; window.APP.save(); $('#dPeek').hidden = !pr.dshow; inp.focus(); };
      $('#dEnd').onclick = () => end();
      const next = () => { if (!/\s$/.test(inp.value) && inp.value) inp.value += ' '; if (k < ph.length - 1) go(k + 1); else end(); };
      inp.onkeydown = e => {
        if (!t0 && e.key.length === 1) t0 = Date.now();
        if (e.key === 'Enter') { e.preventDefault(); next(); }
        else if (e.key === ' ' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); speak(ph[k]); }
        else if (e.key.length === 1) PL().SND.key(e.key === ' ');
      };
      inp.oninput = () => { $('#dInfo').textContent = `${inp.value.trim().split(/\s+/).filter(Boolean).length} palabras escritas`; };
      say('Escucha con atención. Enter pasa a la siguiente frase.');
      go(0);
      function end() {
        sy.cancel();
        const typed = inp.value.trim();
        const secs = t0 ? (Date.now() - t0) / 1000 : 1;
        const c = compare(text, typed);
        const acc = c.total ? Math.round(((c.ok + c.casi * 0.5) / c.total) * 100) : 0;
        const ppm = Math.round(typed.length / 5 / (secs / 60));
        // Alimenta el mapa de calor con las letras de las palabras comparadas
        c.res.forEach(r => { if (r.o && r.t && r.k !== 'ok') { const a = [...r.o], b = [...r.t]; a.forEach((ch, i) => window.APP.recordKey(ch, b[i] ?? '')); } else if (r.k === 'ok') [...r.o].forEach(ch => window.APP.recordKey(ch, ch)); });
        window.APP.S.sessions.push({ d: Date.now(), ppm, acc, chars: typed.length, src: 'dictado' });
        const aw = PL().award({ mode: 'dictation', ppm, acc, chars: typed.length, cat: src.startsWith('mio') ? 'mio' : src });
        PL().SND.done();
        const bad = c.res.filter(r => r.k !== 'ok');
        $('#lane').innerHTML = `<div class="rcard"><p class="eyebrow">Dictado terminado · <span class="xpb">+${aw.xp} XP</span></p>
          <h2>${acc}% de precisión · ${ppm} palabras/min</h2>
          <p class="muted">${c.ok} de ${c.total} palabras exactas${c.casi ? `, ${c.casi} casi (tilde, mayúscula o signo)` : ''}${bad.filter(r => r.k === 'falta').length ? `, ${bad.filter(r => r.k === 'falta').length} sin escribir` : ''}.</p>
          <div class="dlegend"><span class="w ok">correcta</span><span class="w casi">tilde, mayúscula o signo</span><span class="w mal">mal escrita</span><span class="w falta">faltó</span><span class="w extra">sobró</span></div>
          <p class="diff">${c.res.map(r => r.k === 'ok' ? `<span class="w ok">${esc(r.o)}</span>` : r.k === 'falta' ? `<span class="w falta" title="Faltó">${esc(r.o)}</span>` : r.k === 'extra' ? `<span class="w extra" title="Sobró">${esc(r.t)}</span>` : `<span class="w ${r.k}" title="Escribiste: ${esc(r.t)}">${esc(r.o)}<small>${esc(r.t)}</small></span>`).join(' ')}</p>
          <div class="row"><button class="btn big" id="dAgain">Otro dictado</button><button class="btn ghost big" id="dSame">Repetir este texto</button></div></div>`;
        say(acc >= 95 ? '¡Excelente oído! Casi perfecto.' : acc >= 80 ? 'Muy bien. Revisa las palabras marcadas.' : 'Buen intento. Prueba con una velocidad más lenta.', 'good');
        $('#dAgain').onclick = () => startDictation(src);
        $('#dSame').onclick = () => run();
      }
    }
  }

  // ---------- Motor de escritura con instructor ----------
  function run(r, onFinish) {
    clearTimers();
    const APP = window.APP, S = APP.S, P = PL().P();
    let text = r.text;
    const target = S.sim.target * r.pace;
    const cps = (target * 5) / 60;
    state.metroCps = cps;
    const lane = $('#lane'), inp = $('#sin');
    const below = P.prefs.view === 'debajo';
    lane.classList.toggle('below', below);
    lane.innerHTML = `<div class="track" id="track">${toHTML(text)}</div>${below ? '<div class="typed" id="typed" aria-hidden="true"><span class="caret"></span></div>' : ''}<p class="tmsg" id="tm">Toca aquí y empieza a escribir.</p>`;
    const tline = [];
    const drawTyped = () => { const el = $('#typed'); if (!el) return; el.innerHTML = tline.map(([c, ok]) => `<span class="${ok ? '' : 'x'}">${c === ' ' ? ' ' : esc(c)}</span>`).join('') + '<span class="caret"></span>'; el.scrollTop = el.scrollHeight; };
    const spans = [...lane.querySelectorAll('.track .c')];
    let pos = 0, typed = 0, errs = 0, t0 = 0, lastT = 0, streak = 0, recentErr = [], gaps = [], shiftCode = null, shiftFaults = 0, lastSay = 0, done = false, composing = false;
    const guide = r.guide;
    if (r.keys) say(`Hoy fallas más en: ${r.keys.map(k => k.toUpperCase()).join(', ')}. Vamos a practicarlas.`);
    else say(r.instr[0]);
    const speak = (t, tone, force) => { const now = Date.now(); if (force || now - lastSay > 2500) { lastSay = now; say(t, tone); } };
    let lastG = -1;
    const paint = () => {
      spans.forEach((s, j) => s.classList.toggle('cur', j === pos));
      const gpos = t0 ? Math.min(spans.length - 1, Math.floor(((Date.now() - t0) / 1000) * cps)) : -1;
      if (gpos !== lastG) { spans[lastG]?.classList.remove('ghost'); spans[gpos]?.classList.add('ghost'); lastG = gpos; }
      if (guide && S.sim.guide) {
        KB.show($('#skb'), $('#shands'), text[pos]);
        const d = KB.describe(text[pos]);
        $('#shint').innerHTML = d ? `<span class="dot" style="background:${d.color}"></span> <b>${esc(d.keys)}</b> · ${esc(d.finger)}` : '';
      } else { $('#shint').textContent = ''; KB.show($('#skb'), $('#shands'), null); }
      const c = spans[pos];
      if (c) { const tr = $('#track'); const top = c.offsetTop - tr.offsetTop; if (top < tr.scrollTop || top > tr.scrollTop + tr.clientHeight - c.offsetHeight * 1.5) tr.scrollTop = Math.max(0, top - c.offsetHeight * .4); }
    };
    const metrics = () => {
      const secs = t0 ? (Date.now() - t0) / 1000 : 0;
      const bad = lane.querySelectorAll('.bad').length;
      const ppm = secs > 1 ? Math.round(((pos - bad) / 5) / (secs / 60)) : 0;
      const acc = typed ? Math.round(((typed - errs) / typed) * 100) : 100;
      let rit = null;
      if (gaps.length > 8) { const med = a => { const x = a.slice().sort((p, q) => p - q); return x[x.length >> 1]; }; const m = med(gaps); const mad = med(gaps.map(v => Math.abs(v - m))); rit = Math.max(0, Math.min(100, Math.round(100 * (1 - (mad / m) * 1.5)))); }
      const gap = t0 ? pos - Math.floor(secs * cps) : 0;
      return { secs, ppm, acc, rit, gap, chars: pos };
    };
    const show = () => {
      const m = metrics();
      $('#vPpm').textContent = m.ppm; $('#vAcc').textContent = m.acc + '%'; $('#vRit').textContent = m.rit == null ? '–' : m.rit + '%';
      $('#vGap').textContent = !t0 ? '–' : m.gap > 0 ? `+${m.gap}` : m.gap < 0 ? `−${-m.gap}` : '0';
      $('#vGap').className = m.gap >= 0 ? 'pos' : 'neg';
      $('#vTime').textContent = r.secs ? Math.max(0, Math.ceil(r.secs - m.secs)) + ' s' : Math.round(m.secs) + ' s';
      const z = $('#zStat'); if (z) z.textContent = t0 ? `${m.ppm} p/min · ${m.acc}%${r.secs ? ' · ' + Math.max(0, Math.ceil(r.secs - m.secs)) + ' s' : ''}` : '';
      const pr = $('#lprog'); if (pr) pr.style.width = Math.round(pos / text.length * 100) + '%';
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
      S.sessions.push({ d: Date.now(), ppm: m.ppm, acc: m.acc, chars: pos, src: 'sim-' + r.id });
      if (S.sessions.length > 300) S.sessions.shift();
      const zen = $('#cockpit').classList.contains('zen');
      const aw = PL().award({ mode: r.mode, ppm: m.ppm, acc: m.acc, chars: pos, rit: m.rit, zen, cat: r.cat });
      PL().SND.done();
      APP.save();
      inp.blur();
      onFinish(m, { shiftFaults, aw });
    };
    const handle = ch => {
      if (done) return;
      const now = Date.now();
      if (!t0) {
        t0 = now;
        timers.push(setInterval(() => { paint(); coach(show()); if (r.secs && (Date.now() - t0) / 1000 >= r.secs) finish(); }, 200));
        if (P.prefs.metro) restartMetro();
      }
      const exp = text[pos];
      typed++;
      APP.recordKey(exp, ch);
      const info = KB.info(exp);
      if (info && info.seq.some(c => c.startsWith('Shift')) && shiftCode) {
        const need = info.seq.find(c => c.startsWith('Shift'));
        if (shiftCode !== need) { shiftFaults++; speak(`Usa el Shift ${need === 'ShiftLeft' ? 'izquierdo' : 'derecho'}: la mano contraria a la letra.`, 'warn', true); }
      }
      const ki = KB.info(ch);
      if (ki && S.sim.guide) KB.flash($('#skb'), ki.code, ch !== exp);
      if (ch === exp) {
        PL().SND.key(ch === ' ');
        if (lastT && now - lastT < 2000) gaps.push(now - lastT);
        spans[pos].classList.add('ok'); pos++; streak++;
        if (below) { tline.push([ch, 1]); drawTyped(); }
        if (streak === 30) speak('¡Muy bien! 30 seguidas sin error.', 'good');
        if (streak > 0 && streak % 50 === 0) lane.classList.add('combo'), setTimeout(() => lane.classList.remove('combo'), 700);
      } else {
        PL().SND.err();
        errs++; streak = 0;
        recentErr.push(info ? info.f : '');
        recentErr = recentErr.slice(-4);
        if (guide) { const sp = spans[pos]; sp.classList.add('miss'); setTimeout(() => sp.classList.remove('miss'), 300); if (below) { tline.push([ch, 0]); drawTyped(); setTimeout(() => { const k = tline.length - 1; if (k >= 0 && !tline[k][1]) { tline.pop(); drawTyped(); } }, 350); } }
        else { spans[pos].classList.add('bad'); pos++; if (below) { tline.push([ch, 0]); drawTyped(); } }
        const f = info && info.f;
        if (f && recentErr.filter(x => x === f).length >= 2) speak(`Ojo con el ${KB.F[f].n.toLowerCase()}: tecla ${KB.describe(exp).keys}. Vuelve a su posición base.`, 'warn', true);
        else if (recentErr.length >= 3 && errs >= 3) speak('Respira y baja un poco el ritmo. La precisión trae la velocidad.', 'warn');
      }
      lastT = now;
      if (pos >= text.length) {
        if (r.secs && r.more) text_extend(r.more()); else return finish();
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
    lane.insertAdjacentHTML('afterbegin', '<div class="lprog"><i id="lprog"></i></div>');
    state.restart = () => { if (!done && !t0) run(r, onFinish); };
    inp.value = '';
    inp.oninput = e => { if (composing || e.isComposing) return; const v = inp.value; inp.value = ''; [...v].forEach(handle); };
    inp.oncompositionstart = () => composing = true;
    inp.oncompositionend = e => { composing = false; [...(e.data || '')].forEach(handle); inp.value = ''; };
    inp.onkeydown = e => {
      if (e.key === 'Shift') shiftCode = e.code;
      if (S.sim.guide && e.key !== 'Shift') KB.flash($('#skb'), e.code, false);
      if (e.key === 'Backspace' && !guide && pos > 0 && !done) { pos--; spans[pos].classList.remove('ok', 'bad'); if (below) { tline.pop(); drawTyped(); } paint(); }
    };
    inp.onkeyup = e => { if (e.key === 'Shift') shiftCode = null; };
    inp.onfocus = () => { $('#tm').textContent = guide ? 'Sigue la tecla marcada. El cursor naranjo es el instructor.' : 'El cursor naranjo es el instructor: síguelo o gánale.'; lane.classList.add('focus'); };
    inp.onblur = () => { lane.classList.remove('focus'); if (!done) $('#tm').textContent = 'Toca aquí para seguir escribiendo.'; };
    lane.onclick = () => inp.focus();
    paint(); show();
    setTimeout(() => { inp.focus({ preventScroll: true }); const c = $('#cockpit'); if (c && !document.body.classList.contains('fs')) { const y = c.getBoundingClientRect().top; if (y < 50 || y > innerHeight * .35) scrollTo({ top: scrollY + y - 64, behavior: 'smooth' }); } }, 30);
  }

  function restartMetro() {
    const lane = $('#lane');
    PL().METRO.start(state.metroCps, accent => { if (!lane) return; lane.classList.remove('beat', 'beat2'); void lane.offsetWidth; lane.classList.add(accent ? 'beat2' : 'beat'); });
  }

  window.SIM = { view, ROUNDS, MODES, FREQ, SHORT, toHTML, clean, clearTimers, setFs, setZen };
})();
