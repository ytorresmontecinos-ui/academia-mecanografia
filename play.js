// Motivación y ambiente: textos temáticos, reto diario, experiencia, rachas, logros, sonidos, metrónomo y temas.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Textos temáticos (dominio público o redacción propia) ----------
  const CATS = [
    { id: 'refranes', name: 'Refranes', desc: 'Sabiduría popular en frases cortas', join: 4, items: [
      'Más vale tarde que nunca.', 'No hay mal que por bien no venga.', 'A quien madruga, Dios lo ayuda.',
      'Camarón que se duerme se lo lleva la corriente.', 'Dime con quién andas y te diré quién eres.',
      'Ojos que no ven, corazón que no siente.', 'Perro que ladra no muerde.', 'En boca cerrada no entran moscas.',
      'Al mal tiempo, buena cara.', 'Del dicho al hecho hay mucho trecho.', 'Poco a poco se va lejos.',
      'La práctica hace al maestro.', 'No por mucho madrugar amanece más temprano.', 'Quien busca, encuentra.',
      'Más vale pájaro en mano que cien volando.', 'El que la sigue, la consigue.'] },
    { id: 'poemas', name: 'Poemas clásicos', desc: 'Bécquer, Darío, Martí, Machado y más', items: [
      { t: '¿Qué es poesía?, dices mientras clavas en mi pupila tu pupila azul. ¿Qué es poesía? ¿Y tú me lo preguntas? Poesía... eres tú.', a: 'Gustavo Adolfo Bécquer, Rima XXI' },
      { t: 'Volverán las oscuras golondrinas en tu balcón sus nidos a colgar, y otra vez con el ala a sus cristales jugando llamarán.', a: 'Gustavo Adolfo Bécquer, Rima LIII' },
      { t: 'Yo soy un hombre sincero de donde crece la palma, y antes de morirme quiero echar mis versos del alma.', a: 'José Martí, Versos sencillos' },
      { t: 'Cultivo una rosa blanca en junio como en enero para el amigo sincero que me da su mano franca.', a: 'José Martí, Versos sencillos' },
      { t: 'Caminante, son tus huellas el camino y nada más; caminante, no hay camino, se hace camino al andar. Al andar se hace camino, y al volver la vista atrás se ve la senda que nunca se ha de volver a pisar.', a: 'Antonio Machado, Proverbios y cantares' },
      { t: 'Juventud, divino tesoro, ¡ya te vas para no volver! Cuando quiero llorar, no lloro... y a veces lloro sin querer.', a: 'Rubén Darío, Canción de otoño en primavera' },
      { t: 'La princesa está triste... ¿Qué tendrá la princesa? Los suspiros se escapan de su boca de fresa, que ha perdido la risa, que ha perdido el color.', a: 'Rubén Darío, Sonatina' },
      { t: 'Hombres necios que acusáis a la mujer sin razón, sin ver que sois la ocasión de lo mismo que culpáis.', a: 'Sor Juana Inés de la Cruz' },
      { t: 'Muy cerca de mi ocaso, yo te bendigo, Vida, porque nunca me diste ni esperanza fallida, ni trabajos injustos, ni pena inmerecida.', a: 'Amado Nervo, En paz' }] },
    { id: 'chile', name: 'Literatura chilena', desc: 'Huidobro, Pezoa Véliz, Baldomero Lillo', items: [
      { t: 'Que el verso sea como una llave que abra mil puertas. Una hoja cae; algo pasa volando; cuanto miren los ojos creado sea, y el alma del oyente quede temblando.', a: 'Vicente Huidobro, Arte poética' },
      { t: 'Inventa mundos nuevos y cuida tu palabra; el adjetivo, cuando no da vida, mata. Por qué cantáis la rosa, ¡oh, Poetas! Hacedla florecer en el poema. El poeta es un pequeño Dios.', a: 'Vicente Huidobro, Arte poética' },
      { t: 'Aquel pájaro que vuela por primera vez se aleja del nido mirando hacia atrás. Hice correr ríos que nunca han existido. De un grito elevé una montaña y en torno bailamos una nueva danza. Soy el viejo marino que cose los horizontes cortados.', a: 'Vicente Huidobro, Marino' },
      { t: 'Mi espejo, corriente por las noches, se hace arroyo y se aleja de mi cuarto. Mi espejo, más profundo que el orbe donde todos los cisnes se ahogaron. Sobre sus olas, bajo cielos sonámbulos, mis ensueños se alejan como barcos.', a: 'Vicente Huidobro, El espejo de agua' },
      { t: 'A cada son de la campana un pájaro volaba: pájaros de ala inversa que mueren entre las tejas, donde ha caído la primera canción. En cada hoja tiembla el corazón, y una estrella se enciende a cada paso.', a: 'Vicente Huidobro, Campanario' },
      { t: 'Paz sobre la constelación cantante de las aguas entrechocadas como los hombros de la multitud. Paz en el mar a las olas de buena voluntad. Y si yo soy el traductor de las olas, paz también sobre mí.', a: 'Vicente Huidobro, Monumento al mar' },
      { t: 'Venía hacia mí por la sonrisa, por el camino de su gracia, y cambiaba las horas del día. El mar era un árbol frondoso lleno de pájaros. ¿En dónde estás? Me crece la mirada, se me alargan las manos.', a: 'Vicente Huidobro, Balada de lo que no vuelve' },
      { t: 'Era un pobre diablo que siempre venía cerca de un gran pueblo donde yo vivía; joven, rubio y flaco, sucio y mal vestido, siempre cabizbajo... ¡Tal vez un perdido! Un día de invierno lo encontraron muerto dentro de un arroyo próximo a mi huerto.', a: 'Carlos Pezoa Véliz, Nada' },
      { t: 'Una paletada le echó el panteonero; luego lió un cigarro, se caló el sombrero y emprendió la vuelta... Tras la paletada, nadie dijo nada, nadie dijo nada...', a: 'Carlos Pezoa Véliz, Nada' },
      { t: 'Flaco, lanudo y sucio. Con febriles ansias roe y escarba la basura; a pesar de sus años juveniles, despide cierto olor a sepultura. Cruza siguiendo interminables viajes los paseos, las plazas y las ferias.', a: 'Carlos Pezoa Véliz, El perro vagabundo' },
      { t: 'En una sala baja y estrecha, el capataz de turno, sentado en su mesa de trabajo y teniendo delante de sí un gran registro abierto, vigilaba la bajada de los obreros en aquella fría mañana de invierno.', a: 'Baldomero Lillo, El Chiflón del Diablo (ortografía actualizada)' },
      { t: 'Pablo se aferró instintivamente a las piernas de su padre. Zumbábanle los oídos y el piso que huía debajo de sus pies le producía una extraña sensación de angustia.', a: 'Baldomero Lillo, La compuerta número 12 (ortografía actualizada)' },
      { t: 'Puro, Chile, es tu cielo azulado, puras brisas te cruzan también, y tu campo de flores bordado es la copia feliz del Edén. Majestuosa es la blanca montaña que te dio por baluarte el Señor, y ese mar que tranquilo te baña te promete futuro esplendor.', a: 'Eusebio Lillo, Himno Nacional de Chile' }] },
    { id: 'neruda', name: 'Pablo Neruda', desc: 'Pega tu poema favorito', link: true, items: [] },
    { id: 'literatura', name: 'Literatura clásica', desc: 'Primeras líneas de grandes obras', items: [
      { t: 'En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.', a: 'Miguel de Cervantes, Don Quijote de la Mancha' },
      { t: 'La libertad, Sancho, es uno de los más preciosos dones que a los hombres dieron los cielos; con ella no pueden igualarse los tesoros que encierra la tierra ni el mar encubre.', a: 'Miguel de Cervantes, Don Quijote de la Mancha' },
      { t: 'Sábete, Sancho, que no es un hombre más que otro si no hace más que otro.', a: 'Miguel de Cervantes, Don Quijote de la Mancha' },
      { t: 'Pues sepa Vuestra Merced, ante todas cosas, que a mí llaman Lázaro de Tormes, hijo de Tomé González y de Antona Pérez, naturales de Tejares, aldea de Salamanca.', a: 'Anónimo, Lazarillo de Tormes' }] },
    { id: 'trabalenguas', name: 'Trabalenguas', desc: 'Para dedos ágiles y sin tropiezos', items: [
      'Tres tristes tigres tragaban trigo en un trigal.', 'Pablito clavó un clavito, ¿qué clavito clavó Pablito?',
      'El cielo está enladrillado, ¿quién lo desenladrillará? El desenladrillador que lo desenladrille, buen desenladrillador será.',
      'Erre con erre cigarro, erre con erre barril; rápido ruedan los carros cargados de azúcar del ferrocarril.',
      'Como poco coco como, poco coco compro.', 'Pepe Pecas pica papas con un pico; con un pico pica papas Pepe Pecas.',
      'Si Sansón no sazona su salsa con sal, le sale sosa.', 'Hoy ya es ayer y ayer ya es hoy, ya llegó el día, y hoy es hoy.'] },
    { id: 'curiosos', name: 'Datos curiosos', desc: 'Aprende algo mientras escribes', join: 3, items: [
      'El colibrí es el único pájaro capaz de volar hacia atrás.', 'Un pulpo tiene tres corazones y su sangre es de color azul.',
      'La miel bien guardada puede conservarse durante miles de años sin echarse a perder.', 'El desierto de Atacama, en Chile, es el desierto no polar más seco del mundo.',
      'Las abejas se comunican la ubicación de las flores mediante una danza.', 'El corazón humano late unas cien mil veces al día.',
      'La Gran Muralla China no se puede ver a simple vista desde la Luna.', 'Los pingüinos emperador pueden bucear a más de quinientos metros de profundidad.',
      'Un rayo es unas cinco veces más caliente que la superficie del Sol.', 'Las huellas de la nariz de cada perro son únicas, como nuestras huellas digitales.',
      'El lago Titicaca, entre Perú y Bolivia, es uno de los lagos navegables más altos del mundo.', 'Los koalas duermen hasta veinte horas al día.'] },
    { id: 'motivacion', name: 'Frases para motivarte', desc: 'Energía para tu práctica', join: 3, items: [
      'Cada tecla que pulsas sin mirar es una pequeña victoria.', 'La velocidad llega sola cuando la precisión se vuelve costumbre.',
      'Hoy escribes un poco mejor que ayer, y mañana un poco mejor que hoy.', 'No compitas con nadie más que con tu versión de la semana pasada.',
      'Diez minutos diarios valen más que dos horas una vez al mes.', 'Respira, relaja los hombros y deja que tus dedos encuentren el camino.',
      'Un error no es un fracaso: es la pista de lo que debes practicar.', 'Tus manos aprenden aunque tú no lo notes.'] },
    { id: 'simbolos', name: 'Números y símbolos', desc: 'Correos, precios, fechas y fórmulas', join: 2, items: [
      'El pedido #4521 cuesta $18.990 e incluye 3 cuadernos (A4) y 2 lápices.', 'Escríbenos a contacto@ejemplo.cl o llama al +56 2 2345 6789 antes de las 18:30.',
      'El 75% de los alumnos subió su velocidad en 4 semanas; la meta es 40 p/min.', 'Fecha de entrega: 15/03/2027. Total: $1.250.000 (IVA incluido).',
      'Usa la fórmula =SUMA(B2:B9)/8 para calcular el promedio.', '¿Llegas a las 9:45? ¡Perfecto! Te espero en la sala 12-B.',
      'Clave temporal: Rx7_k2!q (cámbiala antes del 30/06).', 'Factura N° 00317: 12 unidades x $2.490 = $29.880.'] }
  ];
  const itemText = x => typeof x === 'string' ? x : x.t;
  function pickText(catId, minLen = 140) {
    const c = CATS.find(x => x.id === catId) || CATS[0];
    const pool = shuffle(c.items);
    let out = [], len = 0, i = 0;
    while (i < pool.length && (len < minLen || out.length === 0)) { out.push(pool[i]); len += itemText(pool[i]).length; i++; if (!c.join && len >= 90) break; }
    return { text: out.map(itemText).join(' '), authors: [...new Set(out.filter(x => x.a).map(x => x.a))], cat: c.id };
  }

  // ---------- Reto diario (mismo texto para todo el día) ----------
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function seeded(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function daily() {
    const k = dayKey();
    const n = [...k].reduce((a, c) => a * 31 + c.charCodeAt(0), 7);
    const r = seeded(n);
    const DC = CATS.filter(c => !c.link); const cat = DC[Math.floor(r() * DC.length)];
    const items = cat.items.slice().sort(() => r() - .5);
    let out = [], len = 0;
    for (const it of items) { out.push(it); len += itemText(it).length; if (len >= 150) break; }
    return { key: k, cat, text: out.map(itemText).join(' '), authors: [...new Set(out.filter(x => x.a).map(x => x.a))] };
  }

  // ---------- Estado de juego ----------
  const P = () => {
    const S = window.APP.S;
    S.play ||= {};
    const p = S.play;
    p.xp ||= 0; p.days ||= []; p.ach ||= {}; p.daily ||= {}; p.games ||= {}; p.custom ||= []; p.cats ||= {}; p.keys ||= 0;
    p.prefs ||= {}; for (const [k, v] of Object.entries({ pos: 'top', sound: 'off', vol: 0.6, metro: false, theme: 'auto', accent: 'azul', view: 'sobre' })) if (p.prefs[k] === undefined) p.prefs[k] = v;
    return p;
  };
  const xpFor = L => 50 * L * (L - 1);
  function level(xp = P().xp) { let L = 1; while (xp >= xpFor(L + 1)) L++; return { L, xp, from: xpFor(L), to: xpFor(L + 1), pct: Math.round(((xp - xpFor(L)) / (xpFor(L + 1) - xpFor(L))) * 100) }; }
  const RANKS = ['Aprendiz', 'Aprendiz', 'Constante', 'Ágil', 'Veloz', 'Preciso', 'Experto', 'Maestro', 'Virtuoso', 'Leyenda'];
  const rank = L => RANKS[Math.min(RANKS.length - 1, Math.floor((L - 1) / 2) + 1)] || 'Aprendiz';
  function streak() {
    const days = new Set(P().days);
    let d = new Date(), n = 0;
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
    while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return { n, today: days.has(dayKey()) };
  }

  // Logros
  const ACH = [
    { id: 'first', n: 'Primeros pasos', d: 'Completa tu primer ejercicio', ic: 'spark', ok: (p, e) => true },
    { id: 's3', n: 'Constancia', d: 'Practica 3 días seguidos', ic: 'flame', ok: () => streak().n >= 3 },
    { id: 's7', n: 'Semana perfecta', d: 'Practica 7 días seguidos', ic: 'flame', ok: () => streak().n >= 7 },
    { id: 's30', n: 'Hábito de acero', d: 'Practica 30 días seguidos', ic: 'flame', ok: () => streak().n >= 30 },
    { id: 'p30', n: 'En marcha', d: 'Alcanza 30 palabras/min', ic: 'bolt', ok: (p, e) => e.ppm >= 30 && e.acc >= 90 && e.chars >= 60 },
    { id: 'p50', n: 'Veloz', d: 'Alcanza 50 palabras/min', ic: 'bolt', ok: (p, e) => e.ppm >= 50 && e.acc >= 90 && e.chars >= 60 },
    { id: 'p70', n: 'Relámpago', d: 'Alcanza 70 palabras/min', ic: 'bolt', ok: (p, e) => e.ppm >= 70 && e.acc >= 90 && e.chars >= 60 },
    { id: 'p100', n: 'Supersónico', d: 'Alcanza 100 palabras/min', ic: 'bolt', ok: (p, e) => e.ppm >= 100 && e.acc >= 90 && e.chars >= 60 },
    { id: 'perf', n: 'Impecable', d: '100% de precisión en un texto de 100+ caracteres', ic: 'target', ok: (p, e) => e.acc === 100 && e.chars >= 100 },
    { id: 'k1', n: 'Mil teclas', d: 'Escribe 1.000 caracteres correctos', ic: 'keys', ok: p => p.keys >= 1000 },
    { id: 'k10', n: 'Diez mil teclas', d: 'Escribe 10.000 caracteres correctos', ic: 'keys', ok: p => p.keys >= 10000 },
    { id: 'k50', n: 'Maratonista', d: 'Escribe 50.000 caracteres correctos', ic: 'keys', ok: p => p.keys >= 50000 },
    { id: 'daily', n: 'Reto cumplido', d: 'Completa un reto diario', ic: 'cal', ok: (p, e) => e.mode === 'daily' },
    { id: 'daily5', n: 'Retador', d: 'Completa 5 retos diarios', ic: 'cal', ok: p => Object.keys(p.daily).length >= 5 },
    { id: 'rain', n: 'Paraguas', d: 'Atrapa 40 palabras en Lluvia de palabras', ic: 'rain', ok: (p, e) => e.mode === 'rain' && e.score >= 40 },
    { id: 'ghost', n: 'Más rápido que tu sombra', d: 'Gana la carrera contra tu fantasma', ic: 'ghost', ok: (p, e) => e.mode === 'race' && e.win },
    { id: 'sprint', n: 'Contrarreloj', d: '40 palabras/min en la prueba de 60 segundos', ic: 'clock', ok: (p, e) => e.mode === 'sprint' && e.ppm >= 40 },
    { id: 'zen', n: 'Mente zen', d: 'Termina un texto en modo zen', ic: 'lotus', ok: (p, e) => e.zen },
    { id: 'rit', n: 'Metrónomo humano', d: 'Ritmo parejo de 85% o más', ic: 'wave', ok: (p, e) => e.rit >= 85 },
    { id: 'dict', n: 'Buen oído', d: 'Termina un dictado con 90% de precisión', ic: 'voice', ok: (p, e) => e.mode === 'dictation' && e.acc >= 90 },
    { id: 'own', n: 'Tu propio texto', d: 'Practica con un texto tuyo', ic: 'pen', ok: (p, e) => e.cat === 'mio' },
    { id: 'explorer', n: 'Explorador', d: 'Practica todas las categorías de textos', ic: 'compass', ok: p => CATS.every(c => c.link || p.cats[c.id]) },
    { id: 'lv5', n: 'Nivel 5', d: 'Llega al nivel 5', ic: 'star', ok: () => level().L >= 5 },
    { id: 'lv10', n: 'Nivel 10', d: 'Llega al nivel 10', ic: 'star', ok: () => level().L >= 10 }
  ];
  const ICONS = {
    spark: '<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/>',
    flame: '<path d="M12 22c-4 0-7-2.8-7-6.6 0-3 1.8-5 3.6-6.8.4 1.8 1.4 3 2.6 3.6C11 8 12.4 4.6 15 2c.4 3.4 4 6 4 11 0 5-3 9-7 9z"/>',
    bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
    target: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="1.8"/>',
    keys: '<rect x="2" y="6" width="20" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 10h2M10 10h2M14 10h2M7 14h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8.5 15l2.5 2.5 4.5-4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    rain: '<path d="M7 15a5 5 0 01.6-10 6 6 0 0111 2 4 4 0 01-.6 8z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    ghost: '<path d="M5 21V11a7 7 0 0114 0v10l-2.4-1.6L14 21l-2-1.6L10 21l-2.6-1.6z"/><circle cx="9.5" cy="11" r="1.4" fill="var(--bg2,#0b1028)"/><circle cx="14.5" cy="11" r="1.4" fill="var(--bg2,#0b1028)"/>',
    clock: '<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 9v4l3 2M9 2h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    lotus: '<path d="M12 4c2 2.4 3 4.8 3 7.2S13.6 16 12 17c-1.6-1-3-3.4-3-5.8S10 6.4 12 4zM3 10c3 0 5.6 1.6 7 4.6-.4 1.4-1.2 2.4-2.2 3C4.6 17 3 13.6 3 10zm18 0c0 3.6-1.6 7-4.8 7.6-1-.6-1.8-1.6-2.2-3 1.4-3 4-4.6 7-4.6zM4 20h16"/>',
    wave: '<path d="M2 12h3l2-6 4 12 3-9 2 3h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M4 20h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    compass: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/>',
    voice: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/>'
  };
  const icon = (k, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${ICONS[k] || ''}</svg>`;

  // Registra un ejercicio terminado: experiencia, racha, estadísticas y logros
  function award(e) {
    const p = P();
    const k = dayKey();
    if (!p.days.includes(k)) { p.days.push(k); if (p.days.length > 400) p.days.shift(); }
    const good = Math.max(0, Math.round((e.chars || 0) * (e.acc ?? 100) / 100));
    p.keys += good;
    if (e.cat) p.cats[e.cat] = (p.cats[e.cat] || 0) + 1;
    const before = level().L;
    let xp = Math.round(good / 5) + 5;
    if ((e.acc ?? 0) >= 95) xp += 5;
    if (e.mode === 'daily') xp += 20;
    if (e.win) xp += 10;
    xp += e.bonus || 0;
    p.xp += xp;
    const news = [];
    ACH.forEach(a => { if (!p.ach[a.id]) { try { if (a.ok(p, e)) { p.ach[a.id] = Date.now(); news.push(a); } } catch (x) {} } });
    window.APP.save();
    const after = level().L;
    news.forEach((a, i) => setTimeout(() => toast(icon(a.ic), 'Logro desbloqueado', a.n), 400 + i * 900));
    if (after > before) setTimeout(() => toast(icon('star'), '¡Subiste de nivel!', `Nivel ${after} · ${rank(after)}`), 300 + news.length * 900);
    news.length || after > before ? SND.fanfare() : 0;
    chip();
    return { xp, news, up: after > before };
  }

  function toast(ic, title, sub) {
    let host = $('#toasts');
    if (!host) { host = document.createElement('div'); host.id = 'toasts'; host.setAttribute('aria-live', 'polite'); document.body.append(host); }
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span class="tic">${ic}</span><span><b>${esc(title)}</b><span>${esc(sub)}</span></span>`;
    host.append(t);
    setTimeout(() => t.classList.add('out'), 3800);
    setTimeout(() => t.remove(), 4400);
  }

  // Indicador de nivel y racha en la cabecera
  function chip() {
    const el = $('#pchip'); if (!el || !window.APP) return;
    const lv = level(), st = streak();
    el.innerHTML = `<span class="lvring" style="--p:${lv.pct}"><b>${lv.L}</b></span><span class="ptxt"><b>Nivel ${lv.L}</b><small>${lv.xp - lv.from}/${lv.to - lv.from} XP</small></span><span class="streak ${st.today ? 'on' : ''}" title="Días seguidos practicando">${icon('flame')}<b>${st.n}</b></span>`;
  }

  // ---------- Sonidos (sintetizados, sin archivos) ----------
  let ac = null;
  const ctx = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); } if (ac.state === 'suspended') ac.resume(); return ac; };
  let noiseBuf = null;
  function noise(a) { if (noiseBuf) return noiseBuf; noiseBuf = a.createBuffer(1, a.sampleRate * 0.08, a.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); return noiseBuf; }
  function blip(a, t, { f = 800, type = 'sine', dur = .04, g = .2, f2 }) {
    const o = a.createOscillator(), v = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(v).connect(a.destination); o.start(t); o.stop(t + dur + .02);
  }
  function burst(a, t, { hp = 2000, g = .3, rate = 1 }) {
    const s = a.createBufferSource(), fl = a.createBiquadFilter(), v = a.createGain();
    s.buffer = noise(a); s.playbackRate.value = rate; fl.type = 'highpass'; fl.frequency.value = hp; v.gain.value = g;
    s.connect(fl).connect(v).connect(a.destination); s.start(t);
  }
  const vol = () => P().prefs.vol;
  const SND = {
    key(space) {
      const kind = P().prefs.sound; if (kind === 'off') return;
      const a = ctx(); if (!a) return; const t = a.currentTime, V = vol();
      const j = .92 + Math.random() * .16;
      if (kind === 'mec') { burst(a, t, { hp: space ? 900 : 1800, g: .35 * V, rate: j }); blip(a, t, { f: space ? 120 : 190 * j, type: 'triangle', dur: .05, g: .25 * V }); }
      else if (kind === 'maq') { burst(a, t, { hp: 3000, g: .5 * V, rate: 1.4 * j }); blip(a, t + .005, { f: 90, type: 'square', dur: .03, g: .08 * V }); }
      else if (kind === 'suave') blip(a, t, { f: space ? 520 : 700 * j, dur: .05, g: .09 * V });
      else if (kind === 'burbuja') blip(a, t, { f: 400 * j, f2: 900 * j, dur: .07, g: .12 * V });
    },
    err() { if (P().prefs.sound === 'off') return; const a = ctx(); if (!a) return; blip(a, a.currentTime, { f: 150, type: 'square', dur: .09, g: .06 * vol() }); },
    done() { if (P().prefs.sound === 'off') return; const a = ctx(); if (!a) return; const t = a.currentTime; if (P().prefs.sound === 'maq') { blip(a, t, { f: 2093, dur: .9, g: .12 * vol() }); return; } [523, 659, 784].forEach((f, i) => blip(a, t + i * .09, { f, type: 'triangle', dur: .25, g: .12 * vol() })); },
    fanfare() { if (P().prefs.sound === 'off') return; const a = ctx(); if (!a) return; const t = a.currentTime; [523, 659, 784, 1047].forEach((f, i) => blip(a, t + i * .1, { f, type: 'triangle', dur: .35, g: .12 * vol() })); },
    test() { const s = P().prefs.sound; if (s === 'off') return; let i = 0; const go = () => { SND.key(i === 3); if (++i < 6) setTimeout(go, 90); }; go(); }
  };

  // ---------- Metrónomo ----------
  const METRO = {
    timer: null, next: 0, n: 0, cps: 3, onBeat: null,
    start(cps, onBeat) {
      this.stop(); const a = ctx(); if (!a) return;
      this.cps = cps; this.onBeat = onBeat; this.n = 0; this.next = a.currentTime + .1;
      this.timer = setInterval(() => {
        while (this.next < a.currentTime + .12) {
          const accent = this.n % 5 === 0;
          blip(a, this.next, { f: accent ? 1760 : 1320, dur: .03, g: (accent ? .16 : .08) * vol() });
          const delay = Math.max(0, (this.next - a.currentTime) * 1000);
          const cb = this.onBeat; if (cb) setTimeout(() => cb(accent), delay);
          this.next += 1 / this.cps; this.n++;
        }
      }, 25);
    },
    stop() { clearInterval(this.timer); this.timer = null; }
  };

  // ---------- Temas ----------
  const ACCENTS = { azul: ['#1240e0', '#5b7cff', 'Azul'], esmeralda: ['#047857', '#34d399', 'Esmeralda'], violeta: ['#6d28d9', '#a78bfa', 'Violeta'], atardecer: ['#c2410c', '#fb923c', 'Atardecer'], grafito: ['#1f2937', '#94a3b8', 'Grafito'], rosa: ['#be185d', '#f472b6', 'Frambuesa'] };
  function applyTheme() {
    const p = P().prefs, r = document.documentElement;
    if (p.theme === 'auto') r.removeAttribute('data-theme'); else r.dataset.theme = p.theme;
    const [a, b] = ACCENTS[p.accent] || ACCENTS.azul;
    r.style.setProperty('--acc', a); r.style.setProperty('--glow', b);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', a);
  }

  window.PLAY = { CATS, pickText, daily, dayKey, P, level, rank, streak, award, toast, chip, ACH, icon, SND, METRO, ACCENTS, applyTheme, shuffle };
})();
