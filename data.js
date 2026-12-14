// Contenido de la academia. Cada video fue verificado en YouTube (diciembre 2026):
// existe, se puede incrustar, está en HD y tiene subtítulos en español.
// v: [id de YouTube, título, canal, duración en segundos, calidad, subtítulos]
window.LEVELS = [
  { id: 'fund', name: 'Fundamentos', note: 'Repaso rápido de técnica base' },
  { id: 'filas', name: 'Las tres filas', note: 'Dominio de todo el alfabeto' },
  { id: 'inter', name: 'Intermedio', note: 'Mayúsculas, números, símbolos y tildes' },
  { id: 'avan', name: 'Avanzado', note: 'Velocidad, precisión y técnica experta' }
];

window.LESSONS = [
  {
    id: 1, lvl: 'fund', t: 'Cómo sentarse frente al computador', short: 'Postura',
    v: [
      ['rdxMbEbIE40', '¿Cuál es la mejor postura corporal frente al ordenador?', 'interDidactica', 249, '1080p', 'Español (automáticos)'],
      ['c0YZQpT-zpk', 'Posición correcta para realizar trabajo en computador', 'PROCAM S.A.', 75, '1080p', 'Español (automáticos)']
    ],
    intro: 'La velocidad se sostiene con el cuerpo, no solo con los dedos. Una postura estable evita la fatiga y hace que los dedos encuentren siempre la misma posición.',
    exp: [
      'Espalda apoyada, pies planos en el suelo y caderas un poco más altas que las rodillas.',
      'Antebrazos paralelos al suelo y codos cerca del cuerpo, en un ángulo de unos 90 grados.',
      'Las muñecas flotan: no se apoyan en el borde de la mesa mientras escribes.',
      'Pantalla a un brazo de distancia, con el borde superior a la altura de los ojos.'
    ],
    demo: 'asdf jklñ',
    guided: 'asdf jklñ asdf jklñ fdsa ñlkj',
    practice: 'da la falda a las damas; la sala da a la sala',
    cp: ['Observa la altura de los codos respecto del teclado.', 'Fíjate en la distancia entre los ojos y la pantalla.'],
    quiz: [
      { q: '¿Dónde deben quedar las muñecas mientras escribes?', o: ['Apoyadas en el borde de la mesa', 'Flotando, alineadas con los antebrazos', 'Dobladas hacia arriba'], a: 1 },
      { q: '¿Qué ángulo aproximado deben formar los codos?', o: ['45 grados', '90 grados', '150 grados'], a: 1 },
      { q: '¿A qué altura debe quedar el borde superior de la pantalla?', o: ['A la altura de los ojos', 'A la altura del pecho', 'Por encima de la cabeza'], a: 0 }
    ]
  },
  {
    id: 2, lvl: 'fund', t: 'Posición correcta de las manos', short: 'Manos',
    v: [
      ['lcxkRC1kTvQ', 'Lección 1: Cómo colocar los dedos en el teclado', 'interDidactica', 520, '1080p', 'Español (automáticos)'],
      ['7o3rwPntL1Y', 'Lección 2: Los pulgares y la barra espaciadora', 'interDidactica', 266, '1080p', 'Español (automáticos)']
    ],
    intro: 'Los índices descansan sobre las teclas con relieve (F y J). Desde ahí, cada dedo tiene su casa y vuelve a ella después de cada pulsación.',
    exp: [
      'Busca el relieve de F y J con los índices sin mirar: es tu punto de referencia.',
      'Los dedos quedan curvados, como sosteniendo una pelota pequeña.',
      'Los pulgares descansan sobre la barra espaciadora; usa el pulgar de la mano contraria a la última letra.',
      'Golpea con la yema y suelta enseguida: la tecla no se empuja, se toca.'
    ],
    demo: 'fj dk sl añ',
    guided: 'fj fj dk dk sl sl añ añ fj dk sl añ',
    practice: 'las hadas dan la jalea a la dalia; ja ja ja',
    cp: ['Mira cómo los índices encuentran F y J por el relieve.', 'Observa qué pulgar pulsa la barra espaciadora.'],
    quiz: [
      { q: '¿Sobre qué teclas descansan los índices?', o: ['G y H', 'F y J', 'D y K'], a: 1 },
      { q: '¿Cómo deben estar los dedos sobre la fila guía?', o: ['Estirados y planos', 'Curvados y relajados', 'Juntos y rígidos'], a: 1 },
      { q: '¿Qué hace el dedo después de pulsar una tecla?', o: ['Se queda sobre esa tecla', 'Vuelve a su tecla base', 'Se levanta del teclado'], a: 1 }
    ]
  },
  {
    id: 3, lvl: 'fund', t: 'Distribución de los dedos en el teclado', short: 'Distribución',
    v: [
      ['XNaTYG4wxdo', 'Aprende cómo colocar los dedos correctamente en el teclado', 'Iñaki Unanue', 430, '1440p', 'Español (automáticos)'],
      ['jbgVnA2t4Gg', 'Lección 5: Cómo mover los dedos sobre el teclado. Teclas G y H', 'interDidactica', 262, '1080p', 'Español (automáticos)']
    ],
    intro: 'Cada dedo controla una columna diagonal del teclado. Los índices cubren dos columnas cada uno; los meñiques, todo el borde exterior.',
    exp: [
      'Índice izquierdo: 4 5 R T F G V B. Índice derecho: 6 7 Y U H J N M.',
      'Medios: 3 E D C y 8 I K coma. Anulares: 2 W S X y 9 O L punto.',
      'Meñiques: todo el borde, incluidas Shift, Tab, Enter, Ñ, tildes y guion.',
      'Las columnas son diagonales: el dedo sube hacia la izquierda y baja hacia la derecha.'
    ],
    demo: 'frvgtb jumhyn',
    guided: 'frf vfv gtg bgb juj mjm hyh nhn',
    practice: 'frf juj ded kik sws lol aqa ñpñ',
    cp: ['Sigue con la vista la diagonal que cubre el índice.', 'Observa cómo el meñique alcanza las teclas del borde.'],
    quiz: [
      { q: '¿Qué dedo pulsa la tecla G?', o: ['Medio izquierdo', 'Índice izquierdo', 'Índice derecho'], a: 1 },
      { q: '¿Qué dedo pulsa la Ñ?', o: ['Meñique derecho', 'Anular derecho', 'Índice derecho'], a: 0 },
      { q: '¿Qué forma tienen las columnas de cada dedo?', o: ['Verticales rectas', 'Diagonales', 'Horizontales'], a: 1 }
    ]
  },
  {
    id: 4, lvl: 'fund', t: 'Cómo utilizar cada dedo', short: 'Cada dedo',
    v: [
      ['jbgVnA2t4Gg', 'Lección 5: Cómo mover los dedos sobre el teclado', 'interDidactica', 262, '1080p', 'Español (automáticos)'],
      ['c2FzfYePCW4', 'Lección 4: Combinaciones de letras', 'Da con la tecla', 155, '720p60', 'Español (automáticos)']
    ],
    intro: 'Usar el dedo correcto es lo que separa a quien escribe rápido de quien escribe rápido y sin errores. Aquí se entrena el recorrido de cada dedo.',
    exp: [
      'Mueve solo el dedo que pulsa; el resto de la mano se queda anclado en la fila guía.',
      'Los índices hacen el doble de trabajo: entrénalos con los pares R-T, F-G, U-Y, J-H.',
      'El meñique es el más débil: pulsa con la yema y no gires la muñeca para alcanzar.',
      'Si te equivocas siempre con el mismo dedo, baja la velocidad en esas teclas.'
    ],
    demo: 'rtfg uyjh',
    guided: 'rtr fgf uyu jhj rtg yuh',
    practice: 'tiger hay fuga; guiso rico de hoy; ruta fija',
    cp: ['Fíjate en que la mano no se desplaza: solo se mueve el dedo.', 'Observa el regreso del dedo a la fila guía.'],
    quiz: [
      { q: '¿Qué se mueve cuando pulsas una tecla fuera de la fila guía?', o: ['Toda la mano', 'Solo el dedo que pulsa', 'La muñeca'], a: 1 },
      { q: '¿Qué dedo pulsa la Y en un teclado latinoamericano?', o: ['Índice derecho', 'Índice izquierdo', 'Medio derecho'], a: 0 },
      { q: '¿Qué conviene hacer si un dedo concentra tus errores?', o: ['Escribir más rápido', 'Usar otro dedo', 'Practicar sus teclas más lento'], a: 2 }
    ]
  },
  {
    id: 5, lvl: 'filas', t: 'Aprender la fila central', short: 'Fila central',
    v: [
      ['yixQYUo_HLg', 'Lección 1: La fila guía del teclado', 'Da con la tecla', 166, '720p60', 'Español (automáticos)'],
      ['57Jy-J45PGs', 'Lección 15: Practicar las filas guía y superior', 'interDidactica', 330, '1080p', 'Español (automáticos)']
    ],
    intro: 'La fila central (A S D F G H J K L Ñ) es la base de todo. Si la dominas sin mirar, el resto del teclado se aprende por distancia.',
    exp: [
      'Escribe palabras reales solo con la fila central para fijar los recorridos.',
      'Mantén un ritmo regular: mejor 10 pulsaciones constantes que 3 rápidas y una pausa.',
      'Las teclas G y H se alcanzan con los índices desplazándolos hacia el centro.',
      'Practica sin mirar desde el primer día, aunque al principio vayas lento.'
    ],
    demo: 'asdfg hjklñ',
    guided: 'asdfg ñlkjh gfdsa hjklñ',
    practice: 'la hada sala las alas; las dalias dan gala; ha llegado',
    cp: ['Observa el ritmo regular de las pulsaciones.', 'Fíjate en el desplazamiento del índice hacia G y H.'],
    quiz: [
      { q: '¿Qué letras forman la fila central?', o: ['QWERTYUIOP', 'ASDFGHJKLÑ', 'ZXCVBNM'], a: 1 },
      { q: '¿Qué es más importante al empezar?', o: ['Ritmo regular', 'Ráfagas rápidas', 'Mirar las teclas'], a: 0 },
      { q: '¿Qué dedo pulsa la H?', o: ['Índice derecho', 'Medio derecho', 'Índice izquierdo'], a: 0 }
    ]
  },
  {
    id: 6, lvl: 'filas', t: 'Aprender la fila superior', short: 'Fila superior',
    v: [
      ['amzfD6Si_YI', 'Lección 9: Dominar las teclas QWERTYUIOP de la fila superior', 'interDidactica', 228, '1080p', 'Español (automáticos)'],
      ['IkyxxGiTyuU', 'Lección 8: Aprender a pulsar las teclas de la fila superior', 'interDidactica', 269, '1080p', 'Español (automáticos)'],
      ['C5DNcaR9ceM', 'Lección 10: Truco para pulsar mejor la fila superior', 'interDidactica', 325, '1080p', 'Español (automáticos)'],
      ['EVe29kHxw-c', 'Lección 2: La fila superior del teclado', 'Da con la tecla', 136, '720p60', 'Español (automáticos)']
    ],
    intro: 'La fila superior concentra las vocales E, I, O, U: en español es la fila que más usarás después de la central.',
    exp: [
      'Sube el dedo en diagonal hacia la izquierda: la E está arriba y un poco a la izquierda de la D.',
      'No levantes la palma: el dedo se estira y vuelve.',
      'Entrena las parejas frecuentes en español: ue, io, er, re, que, por.',
      'Mantén los otros dedos tocando su tecla base como referencia.'
    ],
    demo: 'qwert yuiop',
    guided: 'qwert poiuy ewq iop rtu',
    practice: 'que quiero poder ir por el puerto; tu tipo de queso',
    cp: ['Observa el ángulo con el que sube el dedo hacia la fila superior.', 'Fíjate en que la palma no se levanta.'],
    quiz: [
      { q: '¿Qué dedo pulsa la E?', o: ['Medio izquierdo', 'Anular izquierdo', 'Índice izquierdo'], a: 0 },
      { q: '¿Hacia dónde sube el dedo para alcanzar la fila superior?', o: ['Recto hacia arriba', 'En diagonal hacia la izquierda', 'En diagonal hacia la derecha'], a: 1 },
      { q: '¿Qué vocales están en la fila superior?', o: ['A, E', 'E, I, O, U', 'Solo la A'], a: 1 }
    ]
  },
  {
    id: 7, lvl: 'filas', t: 'Aprender la fila inferior', short: 'Fila inferior',
    v: [
      ['8dp_FuzHayw', 'Lección 24: Dominar la fila inferior', 'interDidactica', 208, '1080p60', 'Español (manuales y automáticos)'],
      ['Jydj6bo2ctU', 'Lección 23: La fila inferior', 'interDidactica', 245, '1080p', 'Español (automáticos)'],
      ['Q5oKUXXjlbE', 'Lección 3: La fila inferior del teclado', 'Da con la tecla', 113, '720p60', 'Español (manuales y automáticos)']
    ],
    intro: 'La fila inferior es la más incómoda: el dedo se recoge en lugar de estirarse. Aquí están la coma, el punto y el guion.',
    exp: [
      'Recoge el dedo hacia la palma en diagonal a la derecha: la C está abajo y a la derecha de la D.',
      'La B la pulsa el índice izquierdo y la N el índice derecho: es el error más común.',
      'Coma: medio derecho. Punto: anular derecho. Guion: meñique derecho.',
      'Practica palabras con B, V, M y N, que en español aparecen a menudo juntas.'
    ],
    demo: 'zxcvb nm,.-',
    guided: 'zxcvb nm,.- vbn cvm',
    practice: 'buen camino, vamos; mucho cambio. ven, nube, zumo, examen.',
    cp: ['Observa cómo el dedo se recoge hacia la fila inferior.', 'Fíjate en qué índice pulsa la B y cuál la N.'],
    quiz: [
      { q: '¿Qué dedo pulsa la B?', o: ['Índice derecho', 'Índice izquierdo', 'Medio izquierdo'], a: 1 },
      { q: '¿Qué dedo pulsa el punto?', o: ['Anular derecho', 'Meñique derecho', 'Medio derecho'], a: 0 },
      { q: '¿Cómo se alcanza la fila inferior?', o: ['Estirando el dedo', 'Recogiendo el dedo hacia la palma', 'Moviendo toda la mano'], a: 1 }
    ]
  },
  {
    id: 8, lvl: 'inter', t: 'Uso correcto de mayúsculas', short: 'Mayúsculas',
    v: [
      ['uwruySv6oFs', 'Lección 6: Mayúsculas y tildes', 'Da con la tecla', 320, '720p60', 'Español (manuales y automáticos)'],
      ['UpSQXwUUZ_k', 'Lección 10: Frases y Bloq. Mayús.', 'Da con la tecla', 229, '720p60', 'Español (manuales y automáticos)']
    ],
    intro: 'La regla de oro: Shift se pulsa con el meñique de la mano contraria a la letra. Así una mano sostiene y la otra escribe.',
    exp: [
      'Letra de la mano izquierda: Shift derecho. Letra de la mano derecha: Shift izquierdo.',
      'Pulsa Shift primero, luego la letra, y suelta ambos: sin pausas largas entre medio.',
      'Bloq Mayús solo para siglas o bloques largos; para una inicial, siempre Shift.',
      'Errores típicos: soltar Shift tarde (DOble mayúscula) o usar el Shift de la misma mano.'
    ],
    demo: 'Ana Luis',
    guided: 'Ana Eva Luis Juan Sara Pablo',
    practice: 'María viaja a Santiago con Pedro y Elena el Lunes.',
    cp: ['Observa qué meñique pulsa Shift según la letra.', 'Fíjate en cuándo conviene usar Bloq Mayús.'],
    quiz: [
      { q: 'Para escribir una A mayúscula, ¿qué Shift usas?', o: ['El izquierdo', 'El derecho', 'Bloq Mayús'], a: 1 },
      { q: '¿Cuándo conviene Bloq Mayús?', o: ['Para cada inicial', 'Para siglas o bloques largos', 'Nunca'], a: 1 },
      { q: '¿Qué dedo pulsa Shift?', o: ['El pulgar', 'El meñique', 'El índice'], a: 1 }
    ]
  },
  {
    id: 9, lvl: 'inter', t: 'Uso de números y símbolos', short: 'Números y símbolos',
    v: [
      ['X6KFyO55Qd4', 'Lección 8: Escribe a 80 pulsaciones con números', 'Da con la tecla', 103, '720p60', 'Español (manuales y automáticos)'],
      ['khfsNuf2HA0', 'Lección 9: Escribe a 90 y 100 pulsaciones con signos', 'Da con la tecla', 227, '720p60', 'Español (manuales y automáticos)'],
      ['3xEFSZ2LlZI', 'Digitación al tacto: calculadora del teclado', 'Nora Lozano', 98, '2160p (4K)', 'Español (automáticos)']
    ],
    intro: 'La fila de números está lejos de la fila guía, así que se aprende por distancia: cada número lo pulsa el mismo dedo que la letra que tiene debajo.',
    exp: [
      'El 1 y el 2 están sobre Q y W; el 5 y el 6 los pulsan los índices, cada uno en su lado.',
      'En el teclado latinoamericano, Shift + número da los símbolos: ! " # $ % & / ( ) =.',
      'La arroba es AltGr + Q. AltGr lo pulsa el pulgar derecho.',
      'Para cifras largas, el teclado numérico usa índice en 4, medio en 5 y anular en 6.'
    ],
    demo: '12345 67890',
    guided: '1 2 3 4 5 6 7 8 9 0 10 25 50 2026',
    practice: 'Pedido 48: 3 cajas a $1250 (total $3750) y 2% de descuento.',
    cp: ['Observa cómo el dedo sube dos filas sin mover la mano.', 'Fíjate en la combinación de teclas para los símbolos.'],
    quiz: [
      { q: '¿Qué dedo pulsa el 7?', o: ['Índice derecho', 'Medio derecho', 'Índice izquierdo'], a: 0 },
      { q: 'En el teclado latinoamericano, ¿cómo se escribe @?', o: ['Shift + 2', 'AltGr + Q', 'Ctrl + Alt + 2'], a: 1 },
      { q: '¿Qué da Shift + 7 en el teclado latinoamericano?', o: ['&', '/', '('], a: 1 }
    ]
  },
  {
    id: 10, lvl: 'inter', t: 'Uso de tildes y puntuación', short: 'Tildes y puntuación',
    v: [
      ['75fESC5AZNU', 'Cómo poner tildes o acentos ortográficos con el teclado', 'ESCUELATINA', 312, '2160p (4K)', 'Español (automáticos)'],
      ['3JV-6tHcWSI', 'Lección 25: Practicar la coma y el guion', 'interDidactica', 220, '1080p60', 'Español (manuales y automáticos)']
    ],
    intro: 'En español la tilde es una tecla muerta: primero pulsas la tilde (meñique derecho) y luego la vocal. Bien ejecutado, no debería frenarte.',
    exp: [
      'Tilde: tecla a la derecha de la P, con el meñique derecho; después la vocal con su dedo.',
      'Diéresis (ü): Shift + tecla de tilde, luego la u.',
      'Los signos de apertura ¿ y ¡ están a la derecha del 0 (con Shift para ¡).',
      'Coma y punto: sin espacio antes, un espacio después.'
    ],
    demo: 'á é í ó ú',
    guided: 'á é í ó ú él más qué cómo está',
    practice: '¿Cómo está tu canción? ¡Está genial! Pingüino, árbol, también.',
    cp: ['Observa cómo se pulsa primero la tilde y luego la vocal.', 'Fíjate en el espaciado después de la coma.'],
    quiz: [
      { q: '¿Cómo se escribe la é en un teclado latinoamericano?', o: ['Tilde y luego e', 'Alt + e', 'e y luego tilde'], a: 0 },
      { q: '¿Qué dedo pulsa la tecla de tilde?', o: ['Meñique derecho', 'Anular derecho', 'Meñique izquierdo'], a: 0 },
      { q: '¿Cómo se escribe la ü?', o: ['Shift + tilde, luego u', 'AltGr + u', 'u dos veces'], a: 0 }
    ]
  },
  {
    id: 11, lvl: 'avan', t: 'Cómo mejorar la velocidad', short: 'Velocidad',
    v: [
      ['nkMoyeMUQH4', 'Lección 6: ¿Cuál es el secreto para teclear con rapidez?', 'interDidactica', 303, '1080p', 'Español (automáticos)'],
      ['OURURHVqwF0', 'Cómo teclear más rápido (Mecanografía)', 'Yemi González', 352, '720p', 'Español (automáticos)'],
      ['4JW7lTEgnbY', 'He aprendido a teclear más rápido (95 palabras por minuto)', 'Mike Shake en Español', 262, '2160p (4K)', 'Español (automáticos)']
    ],
    intro: 'La velocidad aparece cuando dejas de pensar letras y empiezas a escribir palabras completas. Se entrena con precisión primero y ritmo después.',
    exp: [
      'Primero 96% de precisión o más; solo entonces sube la velocidad.',
      'Practica en tandas cortas (1 a 3 minutos) empujando un 10% por encima de tu cómodo.',
      'Lee una o dos palabras por delante de la que escribes.',
      'Automatiza las palabras más frecuentes: que, de, la, el, en, los, por, con, para.'
    ],
    demo: 'que de la el en',
    guided: 'que de la el en los por con para una',
    practice: 'el que de la los en por con para una que las del se no',
    cp: ['Observa el ritmo continuo, sin pausas entre palabras.', 'Fíjate en cómo la vista va por delante del cursor.'],
    quiz: [
      { q: '¿Qué conviene asegurar antes de subir la velocidad?', o: ['Precisión del 96% o más', 'Mirar el teclado', 'Escribir más fuerte'], a: 0 },
      { q: '¿Cuánto deberían durar las tandas de velocidad?', o: ['1 a 3 minutos', '30 minutos', '2 horas'], a: 0 },
      { q: '¿Dónde va la vista mientras escribes rápido?', o: ['En la tecla actual', 'Una o dos palabras por delante', 'En las manos'], a: 1 }
    ]
  },
  {
    id: 12, lvl: 'avan', t: 'Cómo escribir sin mirar el teclado', short: 'Sin mirar',
    v: [
      ['uPXwTT9ukVI', 'Lección 7: Aprender mecanografía al tacto', 'interDidactica', 512, '1080p', 'Español (automáticos)'],
      ['gCtBGEh_WkE', 'Aprendí a teclear rápido en 22 días', 'Omari', 204, '720p', 'Español (manuales y automáticos)']
    ],
    intro: 'Escribir al tacto es confiar en la memoria muscular. Cada mirada al teclado rompe el ritmo y te obliga a reencontrar la fila guía.',
    exp: [
      'Si dudas, vuelve a F y J por el relieve, no con la vista.',
      'Practica con el teclado de pantalla oculto: activa el modo a ciegas de esta academia.',
      'Acepta que al principio irás más lento: es una inversión que se recupera en días.',
      'Corrige errores con Retroceso sin mirar: es parte del entrenamiento.'
    ],
    demo: 'fjfj dkdk',
    guided: 'sin mirar el teclado escribo mejor',
    practice: 'mis dedos saben donde esta cada tecla y no necesito mirar',
    blind: true,
    cp: ['Fíjate en que la mirada nunca baja al teclado.', 'Observa cómo se recupera la posición desde F y J.'],
    quiz: [
      { q: 'Si pierdes la posición, ¿cómo la recuperas?', o: ['Mirando el teclado', 'Buscando el relieve de F y J', 'Pulsando Enter'], a: 1 },
      { q: '¿Qué pasa con la velocidad al empezar a escribir al tacto?', o: ['Baja al principio y luego sube', 'Sube de inmediato', 'Nunca cambia'], a: 0 },
      { q: '¿Cómo se corrige un error al tacto?', o: ['Con Retroceso sin mirar', 'Con el ratón', 'Mirando la tecla'], a: 0 }
    ]
  },
  {
    id: 13, lvl: 'avan', t: 'Cómo evitar errores frecuentes', short: 'Errores',
    v: [
      ['_RD5FlIYYMg', '¡Deja de escribir lento! Corrige estos errores de mecanografía', 'Aprenda Computación', 806, '720p', 'Español (automáticos)'],
      ['gYgN4TcwTPw', 'Lección 21: ¿Aprendes bien a escribir en el teclado?', 'interDidactica', 338, '1080p', 'Español (automáticos)']
    ],
    intro: 'La mayoría de los errores se repiten: letras invertidas, dedo equivocado, Shift soltado tarde. Identificarlos y practicarlos aparte es la vía más rápida.',
    exp: [
      'Inversiones (qeu por que): bajan cuando reduces la velocidad en esas palabras.',
      'Dedo equivocado en B, Y, 6: revisa la lección de distribución si te pasa a menudo.',
      'Mayúscula doble (MAria): suelta Shift justo después de la letra.',
      'Usa tu informe de errores en "Mi progreso" para elegir qué practicar.'
    ],
    demo: 'que por bien',
    guided: 'que por bien hay ver bueno nuevo',
    practice: 'Hoy hay que ver bien qué cambió: nuevo bebé, buen bus, hoy y ayer.',
    cp: ['Anota mentalmente qué error de los descritos cometes tú.', 'Observa cómo se corrige la técnica en vez de la tecla.'],
    quiz: [
      { q: '¿Qué reduce las letras invertidas?', o: ['Bajar la velocidad en esas palabras', 'Escribir más rápido', 'Usar Bloq Mayús'], a: 0 },
      { q: '"MAria" suele indicar que...', o: ['Soltaste Shift tarde', 'Usaste el dedo equivocado', 'Falta una tilde'], a: 0 },
      { q: '¿Qué dedo debe pulsar la B?', o: ['Índice izquierdo', 'Índice derecho', 'Pulgar'], a: 0 }
    ]
  },
  {
    id: 14, lvl: 'avan', t: 'Técnicas de digitación avanzada', short: 'Avanzada',
    v: [
      ['tz0MvAiej0A', 'Cómo escribir súper rápido en el teclado (116 palabras por minuto)', 'Miguel Meza', 904, '1080p', 'Español (automáticos)'],
      ['yR0ElQ350wI', 'Curso avanzado, Lección 16: Textos a 160 y 170 pulsaciones por minuto', 'Da con la tecla', 425, '720p60', 'Español (manuales y automáticos)']
    ],
    intro: 'Sobre 70 palabras por minuto, la técnica cambia: se encadenan pulsaciones (rollover), se alternan manos y se escriben patrones completos.',
    exp: [
      'Rollover: pulsa la siguiente tecla antes de soltar la anterior en secuencias de manos alternas.',
      'Las palabras que alternan manos (para, mano, lata) son las más rápidas: úsalas para calentar.',
      'Ráfagas: tandas de 15 segundos a máxima velocidad, luego una tanda tranquila y precisa.',
      'Mide pulsaciones por minuto y precisión en cada sesión; registra tu mejor marca.'
    ],
    demo: 'para mano',
    guided: 'para mano lata pala cosa tienda dueño',
    practice: 'La práctica diaria, corta y precisa, supera a una sesión larga y cansada: mide, ajusta y repite.',
    cp: ['Observa cómo las pulsaciones se solapan en las palabras frecuentes.', 'Fíjate en el ritmo de las ráfagas.'],
    quiz: [
      { q: '¿Qué es el rollover?', o: ['Pulsar la siguiente tecla antes de soltar la anterior', 'Girar la muñeca', 'Usar solo una mano'], a: 0 },
      { q: '¿Qué palabras son más rápidas de escribir?', o: ['Las que alternan manos', 'Las que usan una sola mano', 'Las que tienen tildes'], a: 0 },
      { q: '¿Cuánto debe durar una ráfaga de velocidad?', o: ['Unos 15 segundos', '10 minutos', 'Una hora'], a: 0 }
    ]
  }
];
