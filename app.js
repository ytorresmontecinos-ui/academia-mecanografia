{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = window.LESSONS, LV = window.LEVELS;
const STEPS = ['Introducción', 'Video demostrativo', 'Explicación', 'Demostración visual', 'Ejercicio guiado', 'Práctica individual', 'Evaluación', 'Retroalimentación'];
const KEYSTORE = 'typing360-academia-v1';
const fmtT = s => { s = Math.round(s || 0); const m = Math.floor(s / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : m ? `${m} min ${s % 60} s` : `${s} s`; };
const dur = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const thumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// ---------- Estado y persistencia ----------
const blank = () => ({ v: 1, lessons: {}, keys: {}, conf: { err: 0, wf: 0 }, sessions: [], custom: {}, settings: { strict: false, pauses: true, cc: true, blind: false } });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEYSTORE) || '{}')); } catch (e) { S = blank(); }
S.settings = Object.assign(blank().settings, S.settings);
const save = () => { try { localStorage.setItem(KEYSTORE, JSON.stringify(S)); } catch (e) {} };
const LS = id => (S.lessons[id] ||= { started: 0, done: 0, watch: 0, steps: [0, 0, 0, 0, 0, 0, 0, 0], vids: {}, ex: 0, evalBest: 0, evalPassed: false, best: null, cp: {} });

function markStep(id, i) {
  const l = LS(id);
  if (!l.started) l.started = Date.now();
  l.steps[i] = 1;
  if (l.evalPassed && l.steps.slice(0, 7).every(Boolean) && !l.done) { l.steps[7] = 1; l.done = Date.now(); }
  save();
}

// ---------- Análisis de errores y recomendaciones ----------
function recordKey(expected, typed) {
  const k = (S.keys[expected] ||= [0, 0]);
  k[0]++;
  if (typed !== expected) {
    k[1]++;
    S.conf.err++;
    const a = KB.info(expected), b = KB.info(typed);
    if (a && b && a.row === b.row && a.f !== b.f) {
      const order = KB.ROWS.find(r => r.row === a.row).keys.map(k => k[0]);
      if (Math.abs(order.indexOf(a.code) - order.indexOf(b.code)) === 1) S.conf.wf++;
    }
  }
}

function analysis() {
  const g = {};
  const add = (key, n, e) => { const x = (g[key] ||= [0, 0]); x[0] += n; x[1] += e; };
  let N = 0, E = 0;
  for (const [ch, [n, e]] of Object.entries(S.keys)) {
    const i = KB.info(ch);
    if (!i || i.cat === 'space') continue;
    N += n; E += e;
    add('hand:' + i.hand, n, e); add('row:' + i.row, n, e); add('cat:' + i.cat, n, e); add('f:' + i.f, n, e);
  }
  const rate = k => (g[k] && g[k][0] ? g[k][1] / g[k][0] : 0);
  return { g, N, E, rate, avg: N ? E / N : 0 };
}

function bestSession() {
  const s = S.sessions.filter(x => x.chars >= 30);
  if (!s.length) return null;
  return s.reduce((a, b) => (b.ppm > a.ppm ? b : a));
}

function recommend() {
  const A = analysis();
  const out = [];
  const push = (id, why, weight) => { if (!out.find(o => o.id === id)) out.push({ id, why, weight }); };
  const enough = k => A.g[k] && A.g[k][0] >= 25;
  const high = k => enough(k) && A.rate(k) >= Math.max(0.05, A.avg * 1.4);
  const pct = k => Math.round(A.rate(k) * 100) + '%';
  if (A.N >= 60) {
    if (high('hand:L')) { push(4, `Cometes ${pct('hand:L')} de errores con la mano izquierda: refuerza el recorrido de cada dedo.`, 3); push(3, 'Repasa qué teclas corresponden a cada dedo de la mano izquierda.', 2); }
    if (high('hand:R')) { push(4, `Cometes ${pct('hand:R')} de errores con la mano derecha: refuerza el recorrido de cada dedo.`, 3); push(3, 'Repasa qué teclas corresponden a cada dedo de la mano derecha.', 2); }
    if (high('row:top')) push(6, `La fila superior concentra ${pct('row:top')} de errores.`, 4);
    if (high('row:bottom')) push(7, `La fila inferior concentra ${pct('row:bottom')} de errores.`, 4);
    if (high('row:home')) push(5, `Todavía fallas ${pct('row:home')} en la fila central.`, 5);
    if (high('row:num') || high('cat:digit') || high('cat:symbol')) push(9, 'Números y símbolos tienen una tasa de error alta.', 3);
    if (high('cat:upper')) push(8, `Las mayúsculas fallan ${pct('cat:upper')} de las veces.`, 3);
    if (high('cat:accent') || high('cat:punct')) push(10, 'Tildes y signos de puntuación necesitan práctica.', 3);
    if (S.conf.err >= 15 && S.conf.wf / S.conf.err > 0.35) { push(3, 'Muchos errores caen en la tecla vecina de otro dedo: parece que usas un dedo que no corresponde.', 5); push(4, 'Vuelve a entrenar el uso de cada dedo.', 4); }
    const fingers = Object.keys(KB.F).filter(f => high('f:' + f)).sort((a, b) => A.rate('f:' + b) - A.rate('f:' + a));
    if (fingers[0]) push(4, `El dedo con más errores es el ${KB.F[fingers[0]].n.toLowerCase()} (${pct('f:' + fingers[0])}).`, 2);
    if (A.avg > 0.08) push(13, `Tu precisión general es ${Math.round((1 - A.avg) * 100)}%: trabaja los errores frecuentes antes de subir la velocidad.`, 4);
  }
  const b = bestSession();
  if (b) {
    if (b.acc >= 94 && b.ppm < 35) push(11, `Tu mejor marca es ${b.ppm} palabras por minuto con buena precisión: es momento de entrenar velocidad.`, 3);
    if (b.ppm < 25) push(12, 'Con menos de 25 palabras por minuto suele haber miradas al teclado: practica a ciegas.', 2);
    if (b.ppm >= 45 && b.acc >= 95) push(14, 'Ya superas 45 palabras por minuto con precisión: pasa a técnicas avanzadas.', 2);
  }
  out.sort((a, b) => b.weight - a.weight);
  if (!out.length) {
    const next = L.find(l => !LS(l.id).done);
    if (next) push(next.id, A.N < 60 ? 'Aún no hay suficientes datos de tus errores. Sigue la ruta o haz una práctica libre para obtener un diagnóstico.' : 'Siguiente clase de tu ruta.', 1);
  }
  return out.slice(0, 4);
}

// Niveles generales de TYPING360 (supuesto: 5 niveles por clases completadas y velocidad)
const T360 = [
  { n: 1, name: 'Inicial', need: 0, ppm: 0 },
  { n: 2, name: 'Básico', need: 4, ppm: 0 },
  { n: 3, name: 'Intermedio', need: 7, ppm: 25 },
  { n: 4, name: 'Avanzado', need: 10, ppm: 40 },
  { n: 5, name: 'Experto', need: 14, ppm: 60 }
];
function t360() {
  const done = L.filter(l => LS(l.id).done).length;
  const ppm = bestSession()?.ppm || 0;
  let cur = T360[0];
  for (const t of T360) if (done >= t.need && ppm >= t.ppm) cur = t;
  const next = T360[cur.n] || null;
  return { cur, next, done, ppm };
}

// ---------- Motor de escritura ----------
function typer(host, text, { guided = false, blind = false, onDone, kb, hands, hint, src }) {
  host.innerHTML = `<div class="tstats"><span><b data-s="ppm">0</b> palabras/min</span><span><b data-s="cpm">0</b> pulsaciones/min</span><span><b data-s="acc">100</b>% precisión</span><span><b data-s="err">0</b> errores</span></div>
  <div class="ttext" tabindex="0" aria-label="Texto para escribir. Toca o haz clic aquí y empieza a escribir.">${text.split(/( )/).filter(x => x).map(w => w === ' ' ? '<span class="c sp"> </span>' : `<span class="w">${[...w].map(c => `<span class="c">${esc(c)}</span>`).join('')}</span>`).join('')}</div>
  <input class="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Escribe aquí">
  <p class="tmsg">Toca el texto y empieza a escribir.</p>`;
  const spans = $$('.ttext .c', host), inp = $('.tin', host), box = $('.ttext', host);
  let pos = 0, errs = 0, typed = 0, t0 = 0, composing = false, finished = false;
  const cur = () => {
    spans.forEach((s, i) => s.classList.toggle('cur', i === pos));
    if (guided || !blind) {
      if (guided) {
        const ch = text[pos];
        KB.show(kb, hands, ch);
        if (hint) {
          const d = KB.describe(ch);
          hint.innerHTML = d ? `<span class="dot" style="background:${d.color}"></span> Tecla: <b>${esc(d.keys)}</b> · ${esc(d.finger)}` : '';
        }
      } else KB.show(kb, hands, null);
    }
    spans[pos]?.scrollIntoView({ block: 'nearest' });
  };
  const stats = () => {
    const min = t0 ? (Date.now() - t0) / 60000 : 0;
    const ok = Math.max(0, pos - $$('.bad', host).length);
    const r = { ppm: min ? Math.round(ok / 5 / min) : 0, cpm: min ? Math.round(pos / min) : 0, acc: typed ? Math.round(((typed - errs) / typed) * 100) : 100, err: errs, chars: pos, secs: min * 60 };
    for (const k of ['ppm', 'cpm', 'acc', 'err']) $(`[data-s="${k}"]`, host).textContent = r[k];
    return r;
  };
  const handle = ch => {
    if (finished) return;
    if (!t0) t0 = Date.now();
    const exp = text[pos];
    typed++;
    recordKey(exp, ch);
    const i = KB.info(ch);
    if (i && !blind) KB.flash(kb, i.code, ch !== exp);
    if (ch === exp) {
      spans[pos].classList.add('ok');
      pos++;
    } else {
      errs++;
      if (guided) {
        spans[pos].classList.add('miss');
        setTimeout(() => spans[pos]?.classList.remove('miss'), 300);
      } else { spans[pos].classList.add('bad'); pos++; }
    }
    stats();
    if (pos >= text.length) {
      finished = true;
      const r = stats();
      S.sessions.push({ d: Date.now(), ppm: r.ppm, acc: r.acc, chars: r.chars, src: src || '' });
      if (S.sessions.length > 300) S.sessions.shift();
      save();
      window.PLAY && PLAY.award({ mode: 'lesson', ppm: r.ppm, acc: r.acc, chars: r.chars });
      KB.show(kb, hands, null);
      if (hint) hint.textContent = '';
      $('.tmsg', host).textContent = 'Terminado.';
      onDone && onDone(r);
      return;
    }
    cur();
  };
  inp.addEventListener('compositionstart', () => composing = true);
  inp.addEventListener('compositionend', e => { composing = false; [...(e.data || '')].forEach(handle); inp.value = ''; });
  inp.addEventListener('input', e => {
    if (composing || e.isComposing) return;
    const v = inp.value; inp.value = '';
    [...v].forEach(handle);
  });
  inp.addEventListener('keydown', e => {
    if (!blind) KB.flash(kb, e.code, false);
    if (e.key === 'Backspace' && !guided && pos > 0 && !finished && !inp.value) {
      pos--; spans[pos].classList.remove('ok', 'bad'); cur(); stats();
    }
    if (e.key === 'Enter' && text[pos] === '\n') { e.preventDefault(); handle('\n'); }
  });
  inp.addEventListener('focus', () => { box.classList.add('focus'); $('.tmsg', host).textContent = guided ? 'Sigue la tecla resaltada en el teclado.' : 'Escribe el texto. Puedes corregir con Retroceso.'; });
  inp.addEventListener('blur', () => { box.classList.remove('focus'); if (!finished) $('.tmsg', host).textContent = 'Toca el texto para seguir escribiendo.'; });
  box.addEventListener('click', () => inp.focus());
  box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.focus(); } });
  cur();
  return { focus: () => inp.focus() };
}

// ---------- Reproductor (YouTube IFrame API o video propio) ----------
let ytReady = null;
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise(res => {
    if (window.YT && YT.Player) return res();
    window.onYouTubeIframeAPIReady = res;
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.append(s);
  });
  return ytReady;
}

let P = null; // reproductor activo
let tick = null;
function destroyPlayer() {
  clearInterval(tick); tick = null; save();
  try { P && P.destroy && P.destroy(); } catch (e) {}
  P = null;
}

function mountPlayer(box, item, lesson, opts = {}) {
  destroyPlayer();
  const l = LS(lesson.id);
  const shell = $('.pshell', box), over = $('.pover', box), bar = $('.pbar', box), msg = $('.pmsg', box);
  shell.innerHTML = '<div id="ytp"></div>';
  over.hidden = true;
  const cps = item.main ? lesson.cp.map((tip, i) => ({ f: [0.38, 0.72][i] ?? 0.5, tip, q: lesson.quiz[i], i })) : [];
  let duration = item.d || 0, last = 0, fired = new Set();
  const api = {};
  const drawBar = () => {
    bar.innerHTML = `<div class="pfill"></div>${cps.map(c => `<button class="pmark" style="left:${c.f * 100}%" data-f="${c.f}" title="Momento clave ${c.i + 1}" aria-label="Ir al momento clave ${c.i + 1}"></button>`).join('')}`;
    $$('.pmark', bar).forEach(b => b.onclick = e => { e.stopPropagation(); api.seek(+b.dataset.f * duration - 3); });
  };
  bar.onclick = e => { const r = bar.getBoundingClientRect(); api.seek(((e.clientX - r.left) / r.width) * duration); };
  drawBar();
  const onTime = (t, playing) => {
    if (!duration) duration = api.duration() || item.d || 0;
    const frac = duration ? t / duration : 0;
    $('.pfill', bar).style.width = Math.min(100, frac * 100) + '%';
    if (playing) {
      const dt = t - last;
      if (dt > 0 && dt < 2) { l.watch += dt; }
      const key = item.key;
      l.vids[key] = Math.max(l.vids[key] || 0, frac);
      if (Math.floor(t) % 5 === 0) { const f = $('.side .facts'); if (f) f.innerHTML = facts(lesson); save(); }
      if (item.main && l.vids[key] >= 0.8 && !l.steps[1]) { markStep(lesson.id, 1); opts.onWatched && opts.onWatched(); }
      if (S.settings.pauses) for (const c of cps) {
        if (!fired.has(c.i) && t >= c.f * duration && last < c.f * duration + 1) { fired.add(c.i); api.pause(); showCP(c); break; }
      }
    }
    last = t;
    $('.ptime', box).textContent = `${dur(Math.floor(t))} / ${dur(Math.floor(duration))}`;
  };
  const showCP = c => {
    const q = c.q;
    over.hidden = false;
    over.innerHTML = `<div class="cpcard"><p class="eyebrow">Pausa interactiva · momento clave ${c.i + 1}</p><h3>${esc(c.tip)}</h3>
      <p class="q">${esc(q.q)}</p><div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>
      <p class="fb" aria-live="polite"></p>
      <div class="row"><button class="btn ghost" data-a="rep">Repetir demostración</button><button class="btn" data-a="go">Continuar video</button></div></div>`;
    $$('.opt', over).forEach(b => b.onclick = () => {
      const ok = +b.dataset.i === q.a;
      $$('.opt', over).forEach(x => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      $('.fb', over).textContent = ok ? 'Correcto.' : 'No es correcto: la respuesta está marcada en verde.';
      l.cp[c.i] = ok ? 1 : 0; save();
    });
    $('[data-a=rep]', over).onclick = () => { over.hidden = true; fired.delete(c.i); api.seek(Math.max(0, c.f * duration - 20)); api.play(); };
    $('[data-a=go]', over).onclick = () => { over.hidden = true; api.play(); };
  };

  if (item.type === 'mp4') {
    shell.innerHTML = `<video src="${esc(item.url)}" controls playsinline preload="metadata"></video>`;
    const v = $('video', shell);
    Object.assign(api, { play: () => v.play(), pause: () => v.pause(), seek: t => v.currentTime = Math.max(0, t), time: () => v.currentTime, duration: () => v.duration || 0, rate: r => v.playbackRate = r, playing: () => !v.paused, cc: () => false });
    v.addEventListener('error', () => msg.textContent = 'No se pudo cargar este video. Revisa que el enlace sea un archivo MP4 o WebM público.');
    tick = setInterval(() => onTime(v.currentTime, !v.paused), 500);
    P = { destroy: () => v.pause() };
  } else {
    msg.textContent = '';
    loadYT().then(() => {
      P = new YT.Player('ytp', {
        videoId: item.id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, hl: 'es', cc_lang_pref: 'es', cc_load_policy: S.settings.cc ? 1 : 0, origin: location.origin },
        events: {
          onReady: () => { duration = P.getDuration() || item.d; drawBar(); onTime(0, false); },
          onError: e => {
            const m = { 2: 'El enlace del video no es válido.', 5: 'El navegador no puede reproducir este video.', 100: 'El video ya no existe o es privado.', 101: 'El autor no permite verlo incrustado.', 150: 'El autor no permite verlo incrustado.' };
            msg.innerHTML = `${esc(m[e.data] || 'No se pudo reproducir el video.')} <a href="https://www.youtube.com/watch?v=${esc(item.id)}" target="_blank" rel="noopener">Abrir en YouTube</a>`;
            item.custom && opts.onBad && opts.onBad(item);
          },
          onStateChange: e => { $('[data-c=play]', box).textContent = e.data === 1 ? 'Pausa' : 'Reproducir'; if (e.data === 0) { onTime(duration, true); opts.onEnd && opts.onEnd(); } }
        }
      });
      Object.assign(api, {
        play: () => P.playVideo(), pause: () => P.pauseVideo(), seek: t => P.seekTo(Math.max(0, t), true), time: () => P.getCurrentTime?.() || 0,
        duration: () => P.getDuration?.() || 0, rate: r => P.setPlaybackRate(r), playing: () => P.getPlayerState?.() === 1,
        cc: on => { try { if (on) { P.loadModule('captions'); P.setOption('captions', 'track', { languageCode: 'es' }); } else P.unloadModule('captions'); } catch (e) {} }
      });
      tick = setInterval(() => { if (P && P.getCurrentTime) onTime(P.getCurrentTime(), P.getPlayerState() === 1); }, 500);
    });
  }
  // Controles propios
  $('[data-c=play]', box).onclick = () => (api.playing && api.playing() ? api.pause() : api.play && api.play());
  $('[data-c=back]', box).onclick = () => api.seek && api.seek(api.time() - 10);
  $('[data-c=rate]', box).onchange = e => api.rate && api.rate(+e.target.value);
  const ccb = $('[data-c=cc]', box);
  ccb.setAttribute('aria-pressed', S.settings.cc);
  ccb.onclick = () => { S.settings.cc = !S.settings.cc; save(); ccb.setAttribute('aria-pressed', S.settings.cc); api.cc && api.cc(S.settings.cc); };
  $('[data-c=full]', box).onclick = () => { const f = $('.pframe', box); (f.requestFullscreen || f.webkitRequestFullscreen || (() => {})).call(f); };
  return api;
}

// ---------- Vistas ----------
const app = $('#app');
function setNav(name) { $$('.nav a').forEach(a => a.classList.toggle('act', a.dataset.v === name)); }

function lessonState(l) {
  const s = LS(l.id);
  const n = s.steps.filter(Boolean).length;
  return { s, n, pct: Math.round((n / 8) * 100), label: s.done ? 'Completada' : s.started ? 'En curso' : 'Pendiente' };
}

function card(l) {
  const st = lessonState(l);
  const v = l.v[0];
  return `<a class="card" href="#leccion-${l.id}">
    <div class="thumb"><img src="${thumb(v[0])}" alt="" loading="lazy"><span class="badge">${l.v.length} videos · ${dur(l.v.reduce((a, x) => a + x[3], 0))}</span><span class="num">${l.id}</span><span class="playic" aria-hidden="true"></span></div>
    <div class="cbody"><h4>${esc(l.t)}</h4><p class="muted">${esc(v[2])} · ${esc(v[4])} · subtítulos</p>
    <div class="prog"><i style="width:${st.pct}%"></i></div><p class="st ${st.s.done ? 'done' : ''}">${st.label}${st.n && !st.s.done ? ` · paso ${st.n} de 8` : ''}</p></div></a>`;
}

function viewHome() {
  setNav('clases');
  destroyPlayer();
  const T = t360();
  const recs = recommend();
  const next = L.find(l => !LS(l.id).done && LS(l.id).started) || L.find(l => !LS(l.id).done) || L[13];
  const nv = next.v[0];
  const totalWatch = L.reduce((a, l) => a + LS(l.id).watch, 0);
  app.innerHTML = `
  <section class="hero">
    <div class="wrap hgrid">
      <div class="htext">
        <p class="kicker">TYPING360 · Academia visual</p>
        <h1>Aprende a escribir con técnica de experto, viendo cómo se hace.</h1>
        <p class="lead">14 clases con videos reales en español, pausas interactivas, teclado latinoamericano por dedos y práctica que se adapta a tus errores.</p>
        <div class="row"><a class="btn big" href="#leccion-${next.id}">${LS(next.id).started ? 'Continuar' : 'Empezar'}: ${esc(next.short)}</a><a class="btn ghost big" href="#practica">Práctica libre</a></div>
        <div class="kpis">
          <div><b>${T.done}/14</b><span>clases completadas</span></div>
          <div><b>${T.ppm || '–'}</b><span>mejor palabras/min</span></div>
          <div><b>${fmtT(totalWatch)}</b><span>de video visto</span></div>
        </div>
      </div>
      <a class="feature" href="#leccion-${next.id}" aria-label="Abrir la clase ${esc(next.t)}">
        <img src="https://i.ytimg.com/vi/${nv[0]}/hqdefault.jpg" alt="">
        <span class="playbig" aria-hidden="true"></span>
        <div class="fcap"><span>Clase ${next.id} · ${esc(nv[4])}</span><strong>${esc(next.t)}</strong><span>${esc(nv[2])}</span></div>
      </a>
    </div>
  </section>
  <section class="wrap band2">
    <div class="lvlcard">
      <p class="eyebrow">Nivel general TYPING360</p>
      <h2>Nivel ${T.cur.n} · ${T.cur.name}</h2>
      <div class="ladder">${T360.map(t => `<span class="${t.n <= T.cur.n ? 'on' : ''}">${t.n}</span>`).join('')}</div>
      <p class="muted">${T.next ? `Para el nivel ${T.next.n} (${T.next.name}): ${T.next.need} clases completadas${T.next.ppm ? ` y ${T.next.ppm} palabras/min en una práctica` : ''}.` : 'Alcanzaste el nivel máximo.'}</p>
    </div>
    <div class="reccard">
      <p class="eyebrow">Recomendado para ti</p>
      ${recs.map(r => { const l = L.find(x => x.id === r.id); return `<a class="rec" href="#leccion-${l.id}"><img src="${thumb(l.v[0][0])}" alt=""><span><b>Clase ${l.id}: ${esc(l.t)}</b><span class="muted">${esc(r.why)}</span></span></a>`; }).join('')}
    </div>
  </section>
  ${LV.map(lv => `<section class="wrap shelf" id="nivel-${lv.id}"><div class="shead"><h2>${esc(lv.name)}</h2><p class="muted">${esc(lv.note)}</p></div><div class="cards">${L.filter(l => l.lvl === lv.id).map(card).join('')}</div></section>`).join('')}
  `;
}

let curLesson = null, curStep = 0, lastPractice = null, quizState = null;

function canGo(l, i) {
  if (!S.settings.strict) return true;
  const s = LS(l.id).steps;
  return s.slice(0, i).every(Boolean);
}

function facts(l) {
  const st = LS(l.id);
  return `<li>Estado: <b>${lessonState(l).label}</b></li><li>Tiempo de video: <b>${fmtT(st.watch)}</b></li><li>Ejercicios hechos: <b>${st.ex}</b></li><li>Evaluación: <b>${st.evalPassed ? `Aprobada (${st.evalBest}/3)` : st.evalBest ? `${st.evalBest}/3, sin aprobar` : 'Pendiente'}</b></li>${st.best ? `<li>Mejor práctica: <b>${st.best.ppm} palabras/min, ${st.best.acc}%</b></li>` : ''}`;
}

function viewLesson(id, step) {
  setNav('');
  const l = L.find(x => x.id === id);
  if (!l) return viewHome();
  const st = LS(l.id);
  if (!st.started) { st.started = Date.now(); save(); }
  if (curLesson !== id) { lastPractice = null; quizState = null; }
  curLesson = id;
  curStep = step ?? (st.done ? 0 : Math.max(0, st.steps.findIndex(x => !x)));
  const lvl = LV.find(v => v.id === l.lvl);
  const prev = L.find(x => x.id === id - 1), next = L.find(x => x.id === id + 1);
  app.innerHTML = `
  <section class="lhead"><div class="wrap">
    <p class="crumbs"><a href="#clases">Clases en video</a> / <a href="#nivel-${lvl.id}">${esc(lvl.name)}</a> / Clase ${l.id}</p>
    <h1>${esc(l.t)}</h1>
    <ol class="steps" aria-label="Pasos de la lección">${STEPS.map((s, i) => `<li><button data-step="${i}" class="${st.steps[i] ? 'done' : ''}" ${canGo(l, i) ? '' : 'disabled title="Completa el paso anterior (avance estricto activado)"'}><span>${i + 1}</span>${s}</button></li>`).join('')}</ol>
  </div></section>
  <section class="wrap lbody">
    <div class="stage" id="stage"></div>
    <aside class="side">
      <div class="box"><p class="eyebrow">Progreso de la clase</p><div class="prog"><i style="width:${lessonState(l).pct}%"></i></div>
      <ul class="facts">${facts(l)}</ul></div>
      <div class="box"><label class="sw"><input type="checkbox" id="strict" ${S.settings.strict ? 'checked' : ''}> Avance estricto: solo avanzar al completar cada práctica</label>
      <label class="sw"><input type="checkbox" id="pauses" ${S.settings.pauses ? 'checked' : ''}> Pausas automáticas con preguntas en el video</label></div>
      <div class="row navl">${prev ? `<a class="btn ghost" href="#leccion-${prev.id}">Clase anterior</a>` : ''}${next ? `<a class="btn ghost" href="#leccion-${next.id}">Clase siguiente</a>` : ''}</div>
    </aside>
  </section>`;
  $$('.steps button').forEach(b => b.onclick = () => go(+b.dataset.step));
  $('#strict').onchange = e => { S.settings.strict = e.target.checked; save(); viewLesson(id, curStep); };
  $('#pauses').onchange = e => { S.settings.pauses = e.target.checked; save(); };
  renderStep(l);
}

function go(i) {
  const l = L.find(x => x.id === curLesson);
  if (!canGo(l, i)) return;
  curStep = i;
  $$('.steps button').forEach((b, j) => b.classList.toggle('cur', j === i));
  renderStep(l);
  $('#stage').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

function refreshSteps(l) {
  const st = LS(l.id);
  $$('.steps button').forEach((b, j) => { b.classList.toggle('done', !!st.steps[j]); b.disabled = !canGo(l, j); });
  const p = $('.side .prog i'); if (p) p.style.width = lessonState(l).pct + '%';
  const f = $('.side .facts'); if (f) f.innerHTML = facts(l);
}

function nextBtn(l, label = 'Siguiente paso') {
  return curStep < 7 ? `<button class="btn" id="nxt">${label}</button>` : '';
}
function bindNext(l, mark = true) {
  const b = $('#nxt');
  if (b) b.onclick = () => { if (mark) markStep(l.id, curStep); refreshSteps(l); go(curStep + 1); };
}

function vidItems(l) {
  const own = (S.custom[l.id] || []).map((c, i) => ({ ...c, key: 'c' + i, custom: true, idx: i }));
  return [...l.v.map((v, i) => ({ type: 'yt', id: v[0], title: v[1], ch: v[2], d: v[3], q: v[4], cc: v[5], key: v[0], main: i === 0 })), ...own];
}

function renderStep(l) {
  const st = LS(l.id), stage = $('#stage');
  $$('.steps button').forEach((b, j) => b.classList.toggle('cur', j === curStep));
  if (curStep !== 1) destroyPlayer();
  const head = `<p class="eyebrow">Paso ${curStep + 1} de 8 · ${STEPS[curStep]}</p>`;
  if (curStep === 0) {
    stage.innerHTML = `${head}<h2>${esc(l.intro)}</h2>
      <div class="introgrid"><img src="${thumb(l.v[0][0])}" alt="" class="ithumb"><div><p>En esta clase vas a:</p><ol class="plan">${STEPS.slice(1).map(s => `<li>${s}</li>`).join('')}</ol>
      <p class="muted">${l.v.length} videos de ${[...new Set(l.v.map(v => v.v ?? v[2]))].join(', ')} · ${dur(l.v.reduce((a, x) => a + x[3], 0))} en total.</p></div></div>
      <div class="row">${nextBtn(l, 'Ver el video')}</div>`;
    bindNext(l);
  }
  if (curStep === 1) {
    const items = vidItems(l);
    stage.innerHTML = `${head}
      <div class="player">
        <div class="pframe"><div class="pshell"></div><div class="pover" hidden></div></div>
        <div class="pbar" role="slider" aria-label="Avance del video. Los puntos marcan momentos clave con pausa."></div>
        <div class="pctl"><button class="btn sm" data-c="play">Reproducir</button><button class="btn sm ghost" data-c="back">Repetir 10 s</button>
          <label class="sel">Velocidad <select data-c="rate"><option value="0.5">0,5×</option><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label>
          <button class="btn sm ghost" data-c="cc" aria-pressed="true">Subtítulos</button><button class="btn sm ghost" data-c="full">Pantalla completa</button><span class="ptime">0:00</span></div>
        <p class="pmsg" aria-live="polite"></p>
      </div>
      <div class="chapters"><h3>Capítulos de la clase</h3><ol>${items.map((it, i) => `<li><button class="chap" data-i="${i}">${it.type === 'yt' ? `<img src="${thumb(it.id)}" alt="">` : '<span class="ownv">Video propio</span>'}<span><b>${esc(it.title)}</b><span class="muted">${it.main ? 'Video principal · ' : ''}${esc(it.ch || 'Contenido propio')}${it.d ? ' · ' + dur(it.d) : ''}${it.q ? ' · ' + esc(it.q) : ''}${it.cc ? ' · Subtítulos: ' + esc(it.cc) : ''}</span>
        <span class="vp"><i style="width:${Math.round((st.vids[it.key] || 0) * 100)}%"></i></span></span></button>${it.custom ? `<button class="x" data-del="${it.idx}" aria-label="Quitar video propio">Quitar</button>` : ''}</li>`).join('')}</ol>
        <details class="addv"><summary>Añadir un video propio o autorizado a esta clase</summary>
          <form id="addv"><label>Enlace de YouTube, o de un archivo MP4/WebM<input name="u" required placeholder="https://www.youtube.com/watch?v=…"></label><label>Título<input name="t" placeholder="Mi demostración"></label><button class="btn sm">Añadir</button><p class="muted" id="addmsg" aria-live="polite"></p></form></details>
      </div>
      <p class="muted src">Videos de sus autores, reproducidos con el reproductor oficial de YouTube. ${l.v.map(v => `<a href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener">${esc(v[2])}</a>`).join(' · ')}</p>
      <div class="row">${nextBtn(l, 'Ir a la explicación')}</div>`;
    const box = $('.player', stage);
    let sel = 0;
    const play = i => {
      sel = i;
      $$('.chap', stage).forEach((c, j) => c.classList.toggle('act', j === i));
      mountPlayer(box, items[i], l, {
        onWatched: () => refreshSteps(l),
        onEnd: () => { if (items[i].main) { $('.pmsg', box).textContent = 'Video terminado. Continúa con la explicación o repite la demostración.'; } }
      });
    };
    $$('.chap', stage).forEach(c => c.onclick = () => play(+c.dataset.i));
    $$('[data-del]', stage).forEach(b => b.onclick = () => { S.custom[l.id].splice(+b.dataset.del, 1); save(); renderStep(l); });
    $('#addv').onsubmit = e => {
      e.preventDefault();
      const u = e.target.u.value.trim(), t = e.target.t.value.trim();
      const m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
      let it;
      if (m) it = { type: 'yt', id: m[1], title: t || 'Video propio de YouTube', ch: 'Añadido por ti' };
      else if (/^https:\/\/.+\.(mp4|webm)(\?.*)?$/i.test(u)) it = { type: 'mp4', url: u, title: t || 'Video propio', ch: 'Añadido por ti' };
      else { $('#addmsg').textContent = 'No reconozco el enlace. Usa un enlace de YouTube o de un archivo .mp4 o .webm con https.'; return; }
      (S.custom[l.id] ||= []).push(it); save(); renderStep(l);
      const all = vidItems(l); setTimeout(() => $$('.chap')[all.length - 1]?.click(), 50);
    };
    play(0);
    const b = $('#nxt');
    if (b) b.onclick = () => {
      if (S.settings.strict && !st.steps[1]) { $('.pmsg', box).textContent = 'Con el avance estricto, mira al menos el 80% del video principal para continuar.'; return; }
      if (!S.settings.strict) markStep(l.id, 1);
      refreshSteps(l); go(2);
    };
  }
  if (curStep === 2) {
    stage.innerHTML = `${head}<h2>La técnica, paso a paso</h2><ol class="exp">${l.exp.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <div class="legend">${Object.entries(KB.F).filter(([k]) => k !== 'RT').map(([k, f]) => `<span><i style="background:${f.c}"></i>${k === 'LT' ? 'Pulgares' : esc(f.n)}</span>`).join('')}</div>
      <div id="kb2"></div><div class="row">${nextBtn(l, 'Ver la demostración')}</div>`;
    KB.render($('#kb2'));
    bindNext(l);
  }
  if (curStep === 3) {
    stage.innerHTML = `${head}<h2>Demostración visual: <span class="mono">${esc(l.demo)}</span></h2>
      <p class="muted">Mira qué tecla se pulsa y con qué dedo. La mano marcada se mueve hacia la fila correspondiente.</p>
      <div class="hint big" id="dh"></div><div id="hands" class="hands"></div><div id="kb3"></div>
      <div class="row"><button class="btn ghost" id="dplay">Repetir demostración</button><label class="sel">Ritmo <select id="dspd"><option value="1100">Lento</option><option value="750" selected>Normal</option><option value="450">Rápido</option></select></label>${nextBtn(l, 'Hacer el ejercicio guiado')}</div>`;
    KB.render($('#kb3')); KB.renderHands($('#hands'));
    let timer = null;
    const run = () => {
      clearTimeout(timer);
      const chars = [...l.demo]; let i = 0;
      const stepf = () => {
        if (!document.body.contains($('#kb3'))) return;
        if (i >= chars.length) { KB.show($('#kb3'), $('#hands'), null); $('#dh').textContent = 'Fin de la demostración.'; markStep(l.id, 3); refreshSteps(l); return; }
        const ch = chars[i++], d = KB.describe(ch);
        KB.show($('#kb3'), $('#hands'), ch);
        $('#dh').innerHTML = d ? `<span class="dot" style="background:${d.color}"></span> <b>${esc(d.keys)}</b> · ${esc(d.finger)}` : '';
        timer = setTimeout(stepf, +$('#dspd').value);
      };
      stepf();
    };
    $('#dplay').onclick = run;
    run();
    bindNext(l);
  }
  if (curStep === 4 || curStep === 5) {
    const guided = curStep === 4;
    const blind = !guided && (S.settings.blind || l.blind);
    stage.innerHTML = `${head}<h2>${guided ? 'Ejercicio guiado: sigue las teclas resaltadas' : 'Práctica individual: ahora sin ayudas'}</h2>
      ${guided ? '' : `<label class="sw"><input type="checkbox" id="blind" ${blind ? 'checked' : ''}> Modo a ciegas (oculta el teclado en pantalla)</label>`}
      <div class="hint" id="th"></div><div id="typ"></div>
      <div id="hands" class="hands ${guided ? '' : 'small'}" ${blind ? 'hidden' : ''}></div><div id="kbt" ${blind ? 'hidden' : ''}></div>
      <p class="fb" id="res" aria-live="polite"></p><div class="row"><button class="btn ghost" id="again">Repetir</button>${nextBtn(l, guided ? 'Pasar a la práctica' : 'Ir a la evaluación')}</div>`;
    KB.render($('#kbt')); KB.renderHands($('#hands'));
    const text = guided ? l.guided : l.practice;
    const T = typer($('#typ'), text, {
      guided, blind, kb: $('#kbt'), hands: guided ? $('#hands') : null, hint: guided ? $('#th') : null, src: `l${l.id}${guided ? 'g' : 'p'}`,
      onDone: r => {
        st.ex++;
        if (!guided) { lastPractice = r; if (!st.best || r.ppm > st.best.ppm) st.best = { ppm: r.ppm, acc: r.acc }; }
        const okp = guided || !S.settings.strict || r.acc >= 90;
        if (okp) markStep(l.id, curStep); else save();
        refreshSteps(l);
        $('#res').textContent = `${r.ppm} palabras por minuto, ${r.cpm} pulsaciones por minuto, ${r.acc}% de precisión.` + (okp ? '' : ' Con el avance estricto necesitas al menos 90% de precisión: repite la práctica.');
      }
    });
    $('#again').onclick = () => renderStep(l);
    const bl = $('#blind'); if (bl) bl.onchange = e => { S.settings.blind = e.target.checked; save(); renderStep(l); };
    const b = $('#nxt');
    if (b) b.onclick = () => { if (S.settings.strict && !st.steps[curStep]) { $('#res').textContent = 'Completa el ejercicio para avanzar (avance estricto activado).'; return; } if (!S.settings.strict) markStep(l.id, curStep); refreshSteps(l); go(curStep + 1); };
    setTimeout(() => T.focus(), 50);
  }
  if (curStep === 6) {
    quizState = { ans: [] };
    stage.innerHTML = `${head}<h2>Evaluación de aprendizaje</h2><p class="muted">Aprueba con 2 de 3 respuestas correctas.${S.settings.strict ? ' Con el avance estricto, además debes completar la práctica individual.' : ''}</p>
      ${l.quiz.map((q, qi) => `<fieldset class="quiz"><legend>${qi + 1}. ${esc(q.q)}</legend>${q.o.map((o, i) => `<label class="qopt"><input type="radio" name="q${qi}" value="${i}"> ${esc(o)}</label>`).join('')}</fieldset>`).join('')}
      <div class="row"><button class="btn" id="qsend">Comprobar respuestas</button></div><p class="fb" id="qres" aria-live="polite"></p>`;
    $('#qsend').onclick = () => {
      let ok = 0;
      l.quiz.forEach((q, qi) => {
        const v = $(`input[name=q${qi}]:checked`);
        $$(`input[name=q${qi}]`).forEach(x => x.parentElement.classList.toggle('right', +x.value === q.a));
        if (v && +v.value === q.a) ok++; else if (v) v.parentElement.classList.add('wrong');
        quizState.ans[qi] = v ? +v.value : null;
      });
      st.evalBest = Math.max(st.evalBest, ok);
      const passed = ok >= 2 && (!S.settings.strict || st.steps[5]);
      if (passed) { st.evalPassed = true; markStep(l.id, 6); } else save();
      quizState.ok = ok;
      refreshSteps(l);
      $('#qres').innerHTML = `${ok} de 3 correctas. ${passed ? 'Evaluación aprobada.' : ok >= 2 ? 'Completa la práctica individual para aprobar.' : 'Repasa el video y vuelve a intentarlo.'} <button class="btn sm" id="tofb">Ver retroalimentación</button>`;
      $('#tofb').onclick = () => go(7);
    };
  }
  if (curStep === 7) {
    const A = analysis();
    const chars = [...new Set([...(l.guided + l.practice)].filter(c => c !== ' '))];
    const weak = chars.map(c => ({ c, s: S.keys[c] })).filter(x => x.s && x.s[1]).sort((a, b) => b.s[1] / b.s[0] - a.s[1] / a.s[0]).slice(0, 5);
    const recs = recommend().filter(r => r.id !== l.id);
    const p = lastPractice || st.best;
    if (st.evalPassed) markStep(l.id, 7);
    const done = LS(l.id).done;
    const next = L.find(x => x.id === l.id + 1);
    stage.innerHTML = `${head}<h2>${done ? 'Clase completada.' : 'Retroalimentación de la clase'}</h2>
      <div class="fbgrid">
        <div class="stat"><b>${p ? p.ppm : '–'}</b><span>palabras/min en la práctica</span></div>
        <div class="stat"><b>${p ? p.acc + '%' : '–'}</b><span>precisión</span></div>
        <div class="stat"><b>${st.evalBest}/3</b><span>evaluación</span></div>
        <div class="stat"><b>${fmtT(st.watch)}</b><span>de video visto</span></div>
      </div>
      <h3>Lo que conviene reforzar</h3>
      ${weak.length ? `<div class="weak">${weak.map(w => { const d = KB.describe(w.c); return `<span><b class="mono">${esc(w.c)}</b> ${Math.round((w.s[1] / w.s[0]) * 100)}% de error · ${esc(d.finger || '')}</span>`; }).join('')}</div>` : '<p>No tuviste errores repetidos en las teclas de esta clase.</p>'}
      ${!done ? `<p class="warn">Te falta: ${STEPS.filter((s, i) => i < 7 && !st.steps[i]).join(', ') || 'aprobar la evaluación'}.</p>` : ''}
      ${p && p.acc < 92 ? '<p>Tu precisión está bajo 92%: antes de subir la velocidad, repite la práctica a un ritmo más lento.</p>' : ''}
      ${recs.length ? `<h3>Clases recomendadas según tus errores</h3>${recs.map(r => { const x = L.find(y => y.id === r.id); return `<a class="rec" href="#leccion-${x.id}"><img src="${thumb(x.v[0][0])}" alt=""><span><b>Clase ${x.id}: ${esc(x.t)}</b><span class="muted">${esc(r.why)}</span></span></a>`; }).join('')}` : ''}
      <div class="row">${next ? `<a class="btn" href="#leccion-${next.id}">Siguiente clase: ${esc(next.short)}</a>` : '<a class="btn" href="#progreso">Ver mi progreso</a>'}<button class="btn ghost" id="redo">Repetir la práctica</button></div>`;
    $('#redo').onclick = () => go(5);
    refreshSteps(l);
  }
}

function viewPractice() {
  setNav('practica');
  destroyPlayer();
  const pool = L.map(l => l.practice);
  const pick = () => pool[Math.floor(Math.random() * pool.length)] + ' ' + pool[Math.floor(Math.random() * pool.length)];
  app.innerHTML = `<section class="wrap page"><p class="kicker">Práctica libre</p><h1>Diagnóstico de errores</h1>
    <p class="lead">Escribe textos que combinan todas las clases. Cada pulsación alimenta tu informe de errores por mano, fila y dedo, y las recomendaciones de videos.</p>
    <div class="row"><label class="sw"><input type="checkbox" id="pg"> Mostrar la tecla y el dedo siguientes</label><label class="sw"><input type="checkbox" id="pb" ${S.settings.blind ? 'checked' : ''}> Modo a ciegas</label><button class="btn ghost" id="pn">Otro texto</button></div>
    <div class="hint" id="th"></div><div id="typ"></div><div id="hands" class="hands small"></div><div id="kbt"></div><p class="fb" id="res" aria-live="polite"></p></section>`;
  let text = pick();
  const run = () => {
    const guided = $('#pg').checked, blind = $('#pb').checked;
    $('#kbt').hidden = blind; $('#hands').hidden = blind || !guided;
    KB.render($('#kbt')); KB.renderHands($('#hands'));
    typer($('#typ'), text, { guided, blind, kb: $('#kbt'), hands: $('#hands'), hint: guided ? $('#th') : null, src: 'libre', onDone: r => {
      const rec = recommend()[0]; const x = rec && L.find(y => y.id === rec.id);
      $('#res').innerHTML = `${r.ppm} palabras por minuto, ${r.acc}% de precisión. ${x ? `Recomendación: <a href="#leccion-${x.id}">clase ${x.id}, ${esc(x.t)}</a>. ${esc(rec.why)}` : ''}`;
    } }).focus();
  };
  $('#pg').onchange = run; $('#pb').onchange = e => { S.settings.blind = e.target.checked; save(); run(); };
  $('#pn').onclick = () => { text = pick(); $('#res').textContent = ''; run(); };
  run();
}

// ---------- Experiencia, logros, mapa de calor y gráficos ----------
function playPanel() {
  const P = PLAY.P(), lv = PLAY.level(), st = PLAY.streak();
  const got = PLAY.ACH.filter(a => P.ach[a.id]).length;
  return `<div class="pgrid">
    <div class="pcard lvcard"><div class="lvbig" style="--p:${lv.pct}"><b>${lv.L}</b><span>nivel</span></div><div><p class="eyebrow">${esc(PLAY.rank(lv.L))}</p><h3>${lv.xp} XP en total</h3><div class="xpbar"><i style="width:${lv.pct}%"></i></div><p class="muted">${lv.to - lv.xp} XP para el nivel ${lv.L + 1}</p></div></div>
    <div class="pcard stcard"><div class="flame ${st.today ? 'on' : ''}">${PLAY.icon('flame')}</div><div><p class="eyebrow">Racha</p><h3>${st.n} ${st.n === 1 ? 'día seguido' : 'días seguidos'}</h3><p class="muted">${st.today ? 'Hoy ya practicaste. ¡Vuelve mañana!' : 'Practica hoy para mantener tu racha.'}</p></div></div>
    <div class="pcard"><div><p class="eyebrow">Totales</p><h3>${P.keys.toLocaleString('es')} caracteres correctos</h3><p class="muted">${Object.keys(P.daily).length} retos diarios · ${got} de ${PLAY.ACH.length} logros</p><div class="row"><a class="btn sm" href="#reto">Reto del día</a><a class="btn ghost sm" href="#juegos">Juegos</a></div></div></div>
  </div>
  <h2>Logros <span class="muted cnt">${got}/${PLAY.ACH.length}</span></h2>
  <div class="achs">${PLAY.ACH.map(a => { const on = P.ach[a.id]; return `<div class="ach ${on ? 'on' : ''}" title="${esc(a.d)}">${PLAY.icon(on ? a.ic : 'lock')}<b>${esc(a.n)}</b><span>${esc(a.d)}</span>${on ? `<em>${new Date(on).toLocaleDateString('es', { day: 'numeric', month: 'short' })}</em>` : ''}</div>`; }).join('')}</div>`;
}

function heatData() {
  const by = {};
  for (const [ch, [n, e]] of Object.entries(S.keys)) {
    const i = KB.info(ch); if (!i || i.cat === 'space') continue;
    const x = (by[i.code] ||= { n: 0, e: 0, ch: new Set() }); x.n += n; x.e += e; x.ch.add(ch);
  }
  return by;
}
function heatmap(el) {
  KB.render(el);
  el.classList.add('heat');
  const by = heatData();
  el.querySelectorAll('.k').forEach(k => {
    const d = by[k.dataset.c];
    if (!d || d.n < 5) { k.style.setProperty('--h', 0); k.classList.add('nd'); k.title = 'Pocos datos'; return; }
    const r = d.e / d.n;
    k.style.setProperty('--h', Math.min(1, r / 0.2).toFixed(2));
    k.title = `${[...d.ch].join(' ')}: ${Math.round(r * 100)}% de errores en ${d.n} pulsaciones`;
    if (r >= 0.04) k.insertAdjacentHTML('beforeend', `<small class="hp">${Math.round(r * 100)}%</small>`);
  });
}

function dailySeries() {
  const days = {};
  for (const x of S.sessions) {
    if (!x.chars || x.chars < 30) continue;
    const k = PLAY.dayKey(new Date(x.d));
    const o = (days[k] ||= { ppm: 0, acc: [], n: 0 }); o.ppm = Math.max(o.ppm, x.ppm); o.acc.push(x.acc); o.n++;
  }
  return Object.entries(days).sort().slice(-30).map(([k, o]) => ({ k, ppm: o.ppm, acc: Math.round(o.acc.reduce((a, b) => a + b, 0) / o.acc.length), n: o.n }));
}
function lineChart(el, pts, key, { unit, min = 0, max }) {
  if (pts.length < 2) { el.innerHTML = '<p class="muted">Practica al menos dos días distintos para ver tu evolución.</p>'; return; }
  const W = 560, H = 200, l = 40, r = 14, t = 14, b = 28;
  const vals = pts.map(p => p[key]);
  max = max ?? Math.max(10, Math.ceil(Math.max(...vals) / 10) * 10);
  min = Math.min(min, Math.floor(Math.min(...vals) / 10) * 10);
  const x = i => l + (i * (W - l - r)) / (pts.length - 1), y = v => t + (1 - (v - min) / (max - min || 1)) * (H - t - b);
  const ticks = [0, .5, 1].map(f => Math.round(min + (max - min) * f));
  const fd = k => { const [Y, M, D] = k.split('-'); return `${+D}/${+M}`; };
  const lbl = [0, Math.floor((pts.length - 1) / 2), pts.length - 1].filter((v, i, a) => a.indexOf(v) === i);
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p[key]).toFixed(1)}`).join('');
  const bestI = vals.indexOf(Math.max(...vals));
  el.innerHTML = `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución diaria">
    ${ticks.map(v => `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end" class="ax">${v}</text>`).join('')}
    ${lbl.map(i => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="ax">${fd(pts[i].k)}</text>`).join('')}
    <path d="${path} L${x(pts.length - 1)} ${H - b} L${x(0)} ${H - b}Z" class="area"/><path d="${path}" class="ln"/>
    ${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p[key])}" r="4" class="pt"/>`).join('')}
    <text x="${x(bestI)}" y="${y(vals[bestI]) - 10}" text-anchor="middle" class="dl">${vals[bestI]}${unit === '%' ? '%' : ''}</text>
    <line class="xh" y1="${t}" y2="${H - b}" x1="-10" x2="-10"/><circle class="hp" r="6" cx="-10" cy="-10"/>
  </svg><div class="tip" hidden></div></div>`;
  const svg = el.querySelector('svg'), tip = el.querySelector('.tip'), xh = el.querySelector('.xh'), hp = el.querySelector('circle.hp');
  svg.addEventListener('pointermove', e => {
    const bx = svg.getBoundingClientRect(), sx = (e.clientX - bx.left) * W / bx.width;
    const i = Math.max(0, Math.min(pts.length - 1, Math.round((sx - l) / ((W - l - r) / (pts.length - 1)))));
    const p = pts[i];
    xh.setAttribute('x1', x(i)); xh.setAttribute('x2', x(i)); hp.setAttribute('cx', x(i)); hp.setAttribute('cy', y(p[key]));
    tip.hidden = false; tip.innerHTML = `<b>${p[key]}${unit === '%' ? '%' : ' p/min'}</b><span>${new Date(p.k + 'T12:00').toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'short' })} · ${p.n} ${p.n === 1 ? 'práctica' : 'prácticas'}</span>`;
    tip.style.left = (x(i) / W * 100) + '%'; tip.style.top = (y(p[key]) / H * 100) + '%';
  });
  svg.addEventListener('pointerleave', () => { tip.hidden = true; xh.setAttribute('x1', -10); xh.setAttribute('x2', -10); hp.setAttribute('cx', -10); });
}

function viewProgress() {
  setNav('progreso');
  destroyPlayer();
  const A = analysis(), T = t360(), recs = recommend();
  const row = (label, key) => { const r = A.rate(key), n = A.g[key]?.[0] || 0; return `<div class="brow"><span>${label}</span><div class="bt"><i style="width:${Math.min(100, r * 400)}%"></i></div><b>${n ? Math.round(r * 100) + '%' : '–'}</b></div>`; };
  const sess = S.sessions.slice(-20);
  const ser = dailySeries();
  const weak = Object.entries(heatData()).filter(([, d]) => d.n >= 5).map(([c, d]) => [c, d.e / d.n, d]).sort((a, b) => b[1] - a[1]).slice(0, 5).filter(x => x[1] > 0);
  app.innerHTML = `<section class="wrap page"><p class="kicker">Seguimiento del aprendizaje</p><h1>Mi progreso</h1>
  ${playPanel()}
  <h2>Tu evolución</h2>
  <div class="two charts"><div><h3>Velocidad máxima por día</h3><p class="muted">Palabras por minuto, mejor práctica de cada día.</p><div id="chP"></div></div><div><h3>Precisión media por día</h3><p class="muted">Porcentaje de pulsaciones correctas.</p><div id="chA"></div></div></div>
  ${ser.length >= 2 ? `<details class="tview"><summary>Ver como tabla</summary><div class="scroll"><table><thead><tr><th>Día</th><th>Mejor p/min</th><th>Precisión media</th><th>Prácticas</th></tr></thead><tbody>${ser.slice().reverse().map(p => `<tr><td>${p.k}</td><td>${p.ppm}</td><td>${p.acc}%</td><td>${p.n}</td></tr>`).join('')}</tbody></table></div></details>` : ''}
  <h2>Mapa de calor del teclado</h2>
  <p class="muted">Cada tecla se colorea según tu porcentaje de errores: cuanto más intenso, más fallas. Pasa el cursor para ver el detalle.</p>
  <div class="heatwrap"><div id="heat"></div><div class="hleg"><span>0%</span><i></i><span>20% o más</span><span class="nd">Gris: pocos datos</span></div>
  <div class="row">${weak.length ? `<span>Teclas a reforzar:</span>${weak.map(([c, r, d]) => `<span class="kchip">${esc([...d.ch][0].toUpperCase())} <small>${Math.round(r * 100)}%</small></span>`).join('')}` : '<span class="muted">Aún no hay suficientes datos.</span>'}<a class="btn" href="#teclas">Practicar mis teclas débiles</a></div></div>
  <h2>Clases en video · Nivel ${T.cur.n} ${T.cur.name}</h2>
  <div class="fbgrid">
    <div class="stat"><b>${L.filter(l => LS(l.id).started).length}</b><span>clases iniciadas</span></div>
    <div class="stat"><b>${T.done}</b><span>clases completadas</span></div>
    <div class="stat"><b>${fmtT(L.reduce((a, l) => a + LS(l.id).watch, 0))}</b><span>tiempo de video</span></div>
    <div class="stat"><b>${L.reduce((a, l) => a + LS(l.id).ex, 0)}</b><span>ejercicios realizados</span></div>
    <div class="stat"><b>${L.filter(l => LS(l.id).evalPassed).length}</b><span>evaluaciones aprobadas</span></div>
    <div class="stat"><b>${14 - T.done}</b><span>clases pendientes</span></div>
  </div>
  <div class="two">
    <div><h2>Dónde fallas</h2><p class="muted">${A.N ? `${A.N} pulsaciones analizadas, ${Math.round((1 - A.avg) * 100)}% de precisión.` : 'Aún no hay datos. Haz un ejercicio o una práctica libre.'}</p>
      <h3>Por mano</h3>${row('Izquierda', 'hand:L')}${row('Derecha', 'hand:R')}
      <h3>Por fila</h3>${row('Números', 'row:num')}${row('Superior', 'row:top')}${row('Central', 'row:home')}${row('Inferior', 'row:bottom')}
      <h3>Por dedo</h3>${Object.entries(KB.F).filter(([k]) => !k.endsWith('T')).map(([k, f]) => row(f.n, 'f:' + k)).join('')}
      <h3>Por tipo</h3>${row('Mayúsculas', 'cat:upper')}${row('Tildes', 'cat:accent')}${row('Puntuación', 'cat:punct')}${row('Números', 'cat:digit')}${row('Símbolos', 'cat:symbol')}
    </div>
    <div><h2>Videos recomendados</h2>${recs.map(r => { const x = L.find(y => y.id === r.id); return `<a class="rec" href="#leccion-${x.id}"><img src="${thumb(x.v[0][0])}" alt=""><span><b>Clase ${x.id}: ${esc(x.t)}</b><span class="muted">${esc(r.why)}</span></span></a>`; }).join('')}
      <h2>Últimas prácticas</h2>${sess.length ? `<div class="spark">${sess.map(s => `<span style="height:${Math.min(100, s.ppm * 1.2)}%" title="${s.ppm} palabras/min, ${s.acc}%"></span>`).join('')}</div><p class="muted">Palabras por minuto en tus últimas ${sess.length} prácticas. Mejor: ${bestSession()?.ppm ?? '–'}.</p>` : '<p class="muted">Sin prácticas todavía.</p>'}
    </div>
  </div>
  <h2>Clases</h2>
  <div class="scroll"><table class="stack"><thead><tr><th>Clase</th><th>Estado</th><th>Pasos</th><th>Video visto</th><th>Ejercicios</th><th>Evaluación</th></tr></thead><tbody>
  ${L.map(l => { const s = LS(l.id), st = lessonState(l); return `<tr><td><a href="#leccion-${l.id}">${l.id}. ${esc(l.t)}</a></td><td>${st.label}</td><td>${st.n}/8</td><td>${fmtT(s.watch)}</td><td>${s.ex}</td><td>${s.evalPassed ? 'Aprobada' : s.evalBest ? s.evalBest + '/3' : '–'}</td></tr>`; }).join('')}
  </tbody></table></div>
  <h2>Usar tu progreso en otro dispositivo</h2>
  <p class="muted">El progreso se guarda en este navegador. Para llevarlo a otro computador o al teléfono, copia tu código aquí y pégalo allá.</p>
  <div class="row"><button class="btn" id="exp">Copiar mi código de progreso</button></div>
  <textarea id="code" rows="3" placeholder="Pega aquí el código de otro dispositivo"></textarea>
  <div class="row"><button class="btn ghost" id="imp">Cargar código</button><button class="btn ghost" id="rst">Borrar mi progreso</button></div><p class="fb" id="sync" aria-live="polite"></p>
  </section>`;
  lineChart($('#chP'), ser, 'ppm', { unit: 'ppm' });
  lineChart($('#chA'), ser, 'acc', { unit: '%', min: 80, max: 100 });
  heatmap($('#heat'));
  $('#exp').onclick = async () => {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    $('#code').value = code;
    try { await navigator.clipboard.writeText(code); $('#sync').textContent = 'Código copiado. Pégalo en la academia de tu otro dispositivo.'; } catch (e) { $('#code').select(); $('#sync').textContent = 'Selecciona el código y cópialo.'; }
  };
  $('#imp').onclick = () => {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob($('#code').value.trim()))));
      if (!d || !d.lessons) throw 0;
      S = Object.assign(blank(), d); S.settings = Object.assign(blank().settings, d.settings); save();
      $('#sync').textContent = 'Progreso cargado.'; setTimeout(viewProgress, 600);
    } catch (e) { $('#sync').textContent = 'El código no es válido. Cópialo completo de nuevo.'; }
  };
  let armed = false;
  $('#rst').onclick = e => {
    if (!armed) { armed = true; e.target.textContent = 'Confirmar: borrar todo'; return; }
    S = blank(); save(); viewProgress();
  };
}

window.APP = { get S() { return S; }, save, recordKey, analysis, bestSession, esc, LS };
PLAY.applyTheme(); PLAY.chip();

const SIMHASH = { inicio: 'guiada', '': 'guiada', reto: 'reto', textos: 'textos', 'mi-texto': 'mio', teclas: 'teclas', dictado: 'dictado' };
function route() {
  const h = location.hash.slice(1);
  const m = h.match(/^leccion-(\d+)$/);
  window.GAMES.stop(); window.SIM.clearTimers(); window.speechSynthesis?.cancel();
  document.body.classList.remove('zenmode');
  if (m) viewLesson(+m[1]);
  else if (h === 'juegos' || h.startsWith('juegos/')) { destroyPlayer(); setNav('juegos'); window.GAMES.view(app, h.split('/')[1]); }
  else if (h in SIMHASH) { destroyPlayer(); setNav('inicio'); window.SIM.view(app, SIMHASH[h]); }
  else if (h === 'practica') viewPractice();
  else if (h === 'clases' || h.startsWith('nivel-')) { viewHome(); if (h.startsWith('nivel-')) setTimeout(() => document.getElementById(h)?.scrollIntoView(), 30); }
  else if (h === 'progreso') viewProgress();
  else { destroyPlayer(); setNav('inicio'); window.SIM.view(app); }
  if (!h.startsWith('nivel-')) window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
}
