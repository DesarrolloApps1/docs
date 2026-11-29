// Contenido: Take a Break · Viabilidad comercial, impacto social y arquitectura.
// Helpers: slides.helpers.js. Canvas 1920x1080. data-at = paso en que aparece.
const BRAND = {};
const CHAPTERS = ['Problema', 'Propuesta', 'Negocio', 'Impacto', 'Riesgos', 'Arquitectura', 'Cierre'];

// ── Portada ─────────────────────────────────────────────────────────────
S(0, '', '',
  txt(110, 150, 1500, '<span class="mono" style="letter-spacing:.3em;font-size:30px;color:#136B4A">DESARROLLO DE APLICACIONES I · UADE</span>'),
  `<div class="cover-title a" ${at(0, .2)}>Take a Break<span class="cursor"></span></div>`,
  txt(110, 440, 1600, '<span class="mu" style="font-size:44px">Viabilidad comercial e impacto social</span>', { d: .45 }),
  txt(110, 520, 1600, '<span class="mu" style="font-size:30px">Detección pasiva de pausas · premios reales en comercios locales</span>', { d: .6 }),
);

// ── 1. Problema ─────────────────────────────────────────────────────────
S(1, 'Problema', 'Querer usar menos el celular no alcanza',
  box(110, 330, 540, 270, '<div class="num">1</div><div>Hay intención<small>muchas personas quieren reducir su tiempo de pantalla</small></div>', { c: 'card', at: 0 }),
  box(690, 330, 540, 270, '<div class="num">2</div><div>Hay abandono<small>las apps de screen time o bloqueo se dejan a los pocos días</small></div>', { c: 'card', at: 1 }),
  box(1270, 330, 540, 270, '<div class="num">3</div><div>Falta premio<small>las herramientas actuales informan o castigan, nunca recompensan</small></div>', { c: 'card', at: 2 }),
  txt(110, 700, 1700, 'Lo que falta es un incentivo positivo y <b class="amb">tangible</b>.', { at: 3, c: 'big' }),
);

S(1, 'Problema', 'Las soluciones actuales miden o bloquean',
  row(110, 320, 1700, 96, '480px 600px 1fr', ['Solución', 'Qué hace', 'Qué le falta'], { c: 'th', at: 0 }),
  row(110, 430, 1700, 96, '480px 600px 1fr', ['Digital Wellbeing', 'Estadísticas de uso nativas', 'Ninguna recompensa'], { at: 1 }),
  row(110, 540, 1700, 96, '480px 600px 1fr', ['Forest, One Sec', 'Bloquean apps o piden iniciar una sesión', 'Es castigo, y requiere esfuerzo activo'], { at: 2 }),
  row(110, 650, 1700, 96, '480px 600px 1fr', ['<b class="cy">Take a Break</b>', 'Detecta la pausa sola y la premia', 'Hoy: un prototipo con comercios de ejemplo'], { at: 3, c: 'hot' }),
  txt(110, 800, 1700, 'Nadie premia el descanso. <span class="amb">Eso es lo que cambiamos.</span>', { at: 4, c: 'center' }),
);

// ── 2. Propuesta ────────────────────────────────────────────────────────
S(2, 'Propuesta', 'El usuario no presiona nada',
  box(110, 420, 280, 160, 'Teléfono bloqueado<small>cena, siesta, reunión</small>', { c: 'navy', d: .1 }),
  box(465, 420, 280, 160, 'Pausa detectada<small>eventos de pantalla del SO</small>', { c: 'teal', d: .3 }),
  box(820, 420, 280, 160, 'Pausa validada<small>reglas de horario y duración</small>', { c: 'teal', d: .5, at: 1 }),
  box(1175, 420, 280, 160, 'Puntos<small>1 punto por minuto válido</small>', { c: 'amber', d: .7, at: 2 }),
  box(1530, 420, 280, 160, 'Canje<small>código en el mostrador</small>', { c: 'amber', d: .9, at: 3 }),
  wires(
    wire('M390 500 H465', { d: .4, at: 0, flow: '1,1.2,green' }),
    wire('M745 500 H820', { d: .6, at: 1, flow: '1,1.2,green' }),
    wire('M1100 500 H1175', { d: .8, at: 2, flow: '1,1.2,amber' }),
    wire('M1455 500 H1530', { d: 1, at: 3, flow: '1,1.2,amber' }),
  ),
  txt(110, 700, 1700, 'Sin botón de “empezar pausa”. <span class="amb">Solo se ve el resultado.</span>', { at: 4, c: 'center' }),
);

S(2, 'Propuesta', 'Una pausa termina en un café',
  txt(110, 330, 1700, 'Martina deja el teléfono sobre la mesa durante la cena.', { at: 0 }),
  box(110, 430, 520, 220, '<div style="font:800 56px var(--display)">21:30</div><div>Deja el celular<small>sin tocar nada</small></div>', { c: 'card', at: 1 }),
  box(700, 430, 520, 220, '<div style="font:800 56px var(--display)">22:40</div><div>Notificación<small>“Pausa validada: suma puntos”</small></div>', { c: 'card', at: 2 }),
  box(1290, 430, 520, 220, '<div style="font:800 56px var(--display)">Mañana</div><div>Canje en el café<small>muestra el código al barista</small></div>', { c: 'card', at: 3 }),
  txt(110, 720, 1700, 'El usuario gana algo tangible. <b class="amb">El local gana una cliente nueva.</b>', { at: 4, c: 'big' }),
);

// ── 3. Negocio (viabilidad comercial) ───────────────────────────────────
S(3, 'Viabilidad comercial', 'El usuario no paga, el comercio sí',
  box(110, 380, 380, 170, 'Comercio local<small>paga una suscripción mensual</small>', { c: 'navy', at: 0 }),
  box(770, 380, 380, 170, 'Plataforma<small>financia el pool de premios</small>', { c: 'teal', at: 1 }),
  box(1430, 380, 380, 170, 'Usuario<small>gana puntos y canjea gratis</small>', { c: 'amber', at: 2 }),
  wires(
    wire('M490 465 H770', { at: 1, flow: '1,1.4,green' }),
    wire('M1150 465 H1430', { at: 2, flow: '1,1.4,amber' }),
  ),
  txt(110, 650, 1700, 'Inspiración: <b>Pasito</b> premia pasos con canjes en comercios. Nosotros premiamos <span class="amb">el descanso digital</span>.', { at: 3, c: 'center' }),
);

S(3, 'Viabilidad comercial', '¿Quién paga y qué recibe cada uno?',
  row(110, 320, 1700, 96, '420px 620px 1fr', ['Cliente', 'Qué paga', 'Qué recibe'], { c: 'th', at: 0 }),
  row(110, 430, 1700, 110, '420px 620px 1fr', ['Comercio local', 'Suscripción mensual para publicar premios', 'Visibilidad, clientes nuevos, mapa de ubicación'], { at: 1 }),
  row(110, 550, 1700, 110, '420px 620px 1fr', ['Usuario', '<b class="gr">Nada</b>', 'Puntos por descansar y premios reales'], { at: 2 }),
  row(110, 670, 1700, 110, '420px 620px 1fr', ['Plataforma', 'Cubre costos de backend y mapa', 'Ingreso recurrente por comercio adherido'], { at: 3 }),
);

S(3, 'Viabilidad comercial', 'Ingreso = comercios × suscripción',
  box(110, 360, 460, 200, 'Comercios adheridos<small>cada uno con sus premios</small>', { c: 'teal', at: 0 }),
  txt(590, 430, 80, '<span style="font:800 88px var(--display);color:#136B4A">×</span>', { at: 1, c: 'center' }),
  box(690, 360, 460, 200, 'Suscripción mensual<small>precio a definir con comercios</small>', { c: 'amber', at: 1 }),
  txt(1170, 430, 80, '<span style="font:800 88px var(--display);color:#136B4A">=</span>', { at: 2, c: 'center' }),
  box(1270, 360, 540, 200, 'Ingreso mensual<small>sin pagos reales en el prototipo</small>', { c: 'navy', at: 2 }),
  txt(110, 660, 500, '<span class="stat" data-count="6">0</span><div class="mu" style="font-size:26px">comercios de ejemplo en el backend</div>', { at: 3 }),
  txt(700, 660, 500, '<span class="stat" data-count="240">0</span><div class="mu" style="font-size:26px">puntos máximos por día y usuario</div>', { at: 4 }),
  txt(1290, 660, 520, '<span class="stat" data-count="1">0</span><div class="mu" style="font-size:26px">punto por minuto válido de pausa</div>', { at: 5 }),
);

S(3, 'Viabilidad comercial', 'Costos bajos, y la detección no pesa en el servidor',
  box(110, 330, 380, 260, '<div style="font:800 34px var(--display);color:#136B4A">Backend</div><div style="font-weight:450;font-size:24px">Ktor y Postgres en Docker, desplegable en Render</div>', { c: 'card', at: 0 }),
  box(530, 330, 380, 260, '<div style="font:800 34px var(--display);color:#136B4A">Sin pausas en el servidor</div><div style="font-weight:450;font-size:24px">Solo viajan puntos por día: menos datos, menos costo</div>', { c: 'card', at: 1 }),
  box(950, 330, 380, 260, '<div style="font:800 34px var(--display);color:#136B4A">Mapa</div><div style="font-weight:450;font-size:24px">Google Maps SDK: costo por uso, a validar antes de un piloto</div>', { c: 'card', at: 2 }),
  box(1370, 330, 440, 260, '<div style="font:800 34px var(--display);color:#136B4A">Sin procesos 24/7</div><div style="font-weight:450;font-size:24px">WorkManager cada 15 min: batería y datos casi sin impacto</div>', { c: 'card', at: 3 }),
  txt(110, 700, 1700, 'Los costos exactos se calculan al definir el piloto. <span class="mu">Hoy el prototipo corre con planes gratuitos.</span>', { at: 4, c: 'center' }),
);

S(3, 'Viabilidad comercial', 'Nadie premia el descanso digital',
  row(110, 320, 1700, 90, '520px 430px 1fr', ['Producto', 'Enfoque', 'Premia el descanso con canjes reales'], { c: 'th', at: 0 }),
  row(110, 424, 1700, 90, '520px 430px 1fr', ['Digital Wellbeing / Forest / One Sec', 'Estadísticas o bloqueo', '<b class="rd">No</b>'], { at: 1 }),
  row(110, 528, 1700, 90, '520px 430px 1fr', ['Pasito', 'Premia pasos con canjes en comercios', '<b class="amb">Sí, pero por caminar</b>'], { at: 2 }),
  row(110, 632, 1700, 90, '520px 430px 1fr', ['<b class="cy">Take a Break</b>', 'Detecta pausas sin esfuerzo y premia', '<b class="gr">Sí, por desconectarse</b>'], { at: 3, c: 'hot' }),
  txt(110, 780, 1700, 'La diferencia no es la idea: es <span class="amb">detectar sola la pausa</span> y conectarla con un premio local.', { at: 4, c: 'center' }),
);

// ── 4. Impacto social ───────────────────────────────────────────────────
S(4, 'Impacto social', 'Tres beneficiarios, un mismo gesto',
  box(110, 330, 540, 270, '<div class="num">01</div><div>Usuario<small>más tiempo sin pantalla, con un premio concreto</small></div>', { c: 'card', at: 0 }),
  box(690, 330, 540, 270, '<div class="num">02</div><div>Comercio local<small>clientes nuevos, sobre todo en locales chicos o recién abiertos</small></div>', { c: 'card', at: 1 }),
  box(1270, 330, 540, 270, '<div class="num">03</div><div>Barrio<small>el canje lleva a la gente a comprar en la zona</small></div>', { c: 'card', at: 2 }),
  txt(110, 700, 1700, 'Valor social y de experiencia: <b class="amb">un incentivo positivo, gratis para quien lo usa.</b>', { at: 3, c: 'big' }),
);

S(4, 'Impacto social', 'Reglas que premian el descanso, no el insomnio',
  box(110, 360, 380, 260, '<div style="font:800 56px var(--display);color:#136B4A">23 h – 9 h</div><div style="font-weight:450;font-size:24px">No suman minutos: nada de premiar el sueño</div>', { c: 'card', at: 0 }),
  box(530, 360, 380, 260, '<div style="font:800 56px var(--display);color:#136B4A">30 / 45</div><div style="font-weight:450;font-size:24px">Minutos mínimos para sumar, en semana y en fin de semana</div>', { c: 'card', at: 1 }),
  box(950, 360, 380, 260, '<div style="font:800 56px var(--display);color:#136B4A">180 min</div><div style="font-weight:450;font-size:24px">Tope de minutos válidos que suma una pausa</div>', { c: 'card', at: 2 }),
  box(1370, 360, 440, 260, '<div style="font:800 56px var(--display);color:#136B4A">240 pts</div><div style="font-weight:450;font-size:24px">Tope diario: evita acumular por abuso</div>', { c: 'card', at: 3 }),
  txt(110, 720, 1700, 'Estas reglas están en el código, no en la promesa: <span class="amb">BreakRulesConfig</span>.', { at: 4, c: 'center' }),
);

S(4, 'Impacto social', 'Indicadores para medir el impacto',
  row(110, 320, 1700, 90, '560px 620px 1fr', ['Indicador', 'Cómo se mide', 'Dónde sale el dato'], { c: 'th', at: 0 }),
  row(110, 424, 1700, 90, '560px 620px 1fr', ['Pausas válidas por usuario', 'Sesiones de pausa con validez', 'Historial local en la app'], { at: 1 }),
  row(110, 528, 1700, 90, '560px 620px 1fr', ['Racha de días activos', 'Días consecutivos con pausa válida', 'Historial y racha en la app'], { at: 2 }),
  row(110, 632, 1700, 90, '560px 620px 1fr', ['Canjes confirmados', 'Canje con PIN del comercio', 'Backend, estado USED'], { at: 3 }),
  row(110, 736, 1700, 90, '560px 620px 1fr', ['Comercios con premios activos', 'Premios con stock disponible', 'Catálogo del backend'], { at: 4 }),
  txt(110, 860, 1700, 'Las metas de cada indicador se definen con el piloto. <span class="mu">Hoy no hay datos reales de usuarios.</span>', { at: 5, c: 'center' }),
);

S(4, 'Impacto social', 'Privacidad por diseño',
  box(110, 380, 540, 240, '<div style="font:800 40px var(--display);color:#136B4A">Solo timestamps</div><div style="font-weight:450;font-size:24px">La app guarda cuándo se apaga y prende la pantalla</div>', { c: 'card', at: 0 }),
  box(690, 380, 540, 240, '<div style="font:800 40px var(--display);color:#136B4A">Ubicación puntual</div><div style="font-weight:450;font-size:24px">Solo en primer plano, al abrir el mapa</div>', { c: 'card', at: 1 }),
  box(1270, 380, 540, 240, '<div style="font:800 40px var(--display);color:#136B4A">Pausas en el teléfono</div><div style="font-weight:450;font-size:24px">El servidor nunca recibe horarios de pausa</div>', { c: 'card', at: 2 }),
  txt(110, 700, 1700, 'Menos datos sensibles: <b class="amb">más confianza para el usuario.</b>', { at: 3, c: 'big' }),
);

// ── 5. Riesgos ──────────────────────────────────────────────────────────
S(5, 'Riesgos', 'Lo que todavía no está resuelto',
  row(110, 320, 1700, 90, '500px 560px 1fr', ['Riesgo', 'Estado hoy', 'Cómo lo resolvemos'], { c: 'th', at: 0 }),
  row(110, 424, 1700, 100, '500px 560px 1fr', ['Puntos calculados en el teléfono', 'El servidor confía, con tope de 240 por día', 'Verificar pausas del lado del servidor'], { at: 1 }),
  row(110, 536, 1700, 100, '500px 560px 1fr', ['Pagos y suscripciones', 'Simulados con datos semilla', 'Cobro real en el piloto'], { at: 2 }),
  row(110, 648, 1700, 100, '500px 560px 1fr', ['Comercios sin panel propio', 'El equipo carga los premios', 'Panel de carga para comercios'], { at: 3 }),
  row(110, 760, 1700, 100, '500px 560px 1fr', ['Adopción de usuarios', 'Sin datos de uso real', 'Medir en un piloto de un barrio'], { at: 4 }),
);

S(5, 'Riesgos', 'Camino al mercado, en cuatro pasos',
  box(110, 360, 380, 280, '<div class="num">1</div><div>Piloto<small>1 o 2 comercios de un barrio</small></div>', { c: 'card', at: 0 }),
  box(530, 360, 380, 280, '<div class="num">2</div><div>Medir<small>canjes y pausas válidas por semana</small></div>', { c: 'card', at: 1 }),
  box(950, 360, 380, 280, '<div class="num">3</div><div>Precio<small>definir la suscripción con los comercios</small></div>', { c: 'card', at: 2 }),
  box(1370, 360, 440, 280, '<div class="num">4</div><div>Escalar<small>panel de comercios y verificación en servidor</small></div>', { c: 'card', at: 3 }),
  wires(
    wire('M490 500 H530', { at: 1, flow: '1,1,green' }),
    wire('M910 500 H950', { at: 2, flow: '1,1,green' }),
    wire('M1330 500 H1370', { at: 3, flow: '1,1,green' }),
  ),
  txt(110, 700, 1700, 'Cada paso responde una pregunta: <span class="amb">¿lo usan?, ¿lo pagan?, ¿se puede escalar?</span>', { at: 4, c: 'center' }),
);

// ── 6. Arquitectura (guía) ──────────────────────────────────────────────
S(6, 'Arquitectura', 'Capas que apuntan hacia el dominio',
  box(110, 400, 300, 170, 'Compose UI<small>pantallas y tema</small>', { c: 'navy', at: 0 }),
  box(435, 400, 300, 170, 'ViewModel<small>expone StateFlow</small>', { c: 'teal', at: 1 }),
  box(760, 400, 300, 170, 'Casos de uso<small>Kotlin puro, en domain</small>', { c: 'teal', at: 2 }),
  box(1085, 400, 300, 170, 'Repositorios<small>interfaces en domain</small>', { c: 'teal', at: 3 }),
  box(1410, 400, 300, 170, 'Room + Retrofit<small>Room es la fuente de verdad</small>', { c: 'amber', at: 4 }),
  wires(
    wire('M410 485 H435', { at: 1, flow: '1,1,green' }),
    wire('M735 485 H760', { at: 2, flow: '1,1,green' }),
    wire('M1060 485 H1085', { at: 3, flow: '1,1,green' }),
    wire('M1385 485 H1410', { at: 4, flow: '1,1,amber' }),
  ),
  txt(110, 660, 1700, 'La red actualiza Room, Room avisa por <b class="cy">Flow</b> y la UI se recompone sola.', { at: 5, c: 'center' }),
);

S(6, 'Arquitectura', 'Detección sin un proceso corriendo 24/7',
  box(110, 400, 300, 170, 'WorkManager<small>cada 15 min</small>', { c: 'navy', at: 0 }),
  box(435, 400, 300, 170, 'BreakSyncWorker<small>lee eventos desde el checkpoint</small>', { c: 'teal', at: 1 }),
  box(760, 400, 300, 170, 'UsageStatsManager<small>registro de pantalla del SO</small>', { c: 'teal', at: 2 }),
  box(1085, 400, 300, 170, 'SyncBreaks<small>valida reglas y calcula puntos</small>', { c: 'teal', at: 3 }),
  box(1410, 400, 300, 170, 'Room + notificación<small>guarda y avisa</small>', { c: 'amber', at: 4 }),
  wires(
    wire('M410 485 H435', { at: 1, flow: '1,1,green' }),
    wire('M735 485 H760', { at: 2, flow: '1,1,green' }),
    wire('M1060 485 H1085', { at: 3, flow: '1,1,green' }),
    wire('M1385 485 H1410', { at: 4, flow: '1,1,amber' }),
  ),
  txt(110, 660, 1700, 'Cada pausa se identifica por su hora de inicio: guardarla dos veces <span class="amb">no la duplica</span>.', { at: 5, c: 'center' }),
);

S(6, 'Arquitectura', 'Backend: solo puntos y canjes',
  box(110, 380, 340, 220, 'App Android<small>Retrofit y AuthInterceptor</small>', { c: 'navy', at: 0 }),
  wires(wire('M450 490 H600', { at: 1, flow: '2,1.2,green' })),
  row(600, 330, 1210, 72, '560px 1fr', ['POST /auth/google · /auth/email', 'Verifica identidad y devuelve JWT'], { at: 1 }),
  row(600, 414, 1210, 72, '560px 1fr', ['GET /rewards?since=', 'Catálogo; solo los cambios desde la última sync'], { at: 2 }),
  row(600, 498, 1210, 72, '560px 1fr', ['POST /points/daily', 'Total de puntos por día, entre 0 y 240'], { at: 3 }),
  row(600, 582, 1210, 72, '560px 1fr', ['POST /redemptions', 'Canje con UUID: los reintentos no duplican'], { at: 4 }),
  row(600, 666, 1210, 72, '560px 1fr', ['POST /redemptions/{id}/use', 'Confirmación con PIN del comercio'], { at: 5 }),
  txt(110, 780, 1700, 'Postgres guarda usuarios, comercios, premios, saldo y canjes. <span class="amb">Las pausas nunca llegan acá.</span>', { at: 6, c: 'center' }),
);

S(6, 'Arquitectura', 'Canje offline-first',
  term(110, 320, 960, 520, 'app · canje', [
    ['<span class="mu">$ canje con conexión</span>', 0, 0],
    ['<span class="gr">201 Created</span>  código generado', 1, .2],
    ['<span class="mu">$ canje sin conexión</span>', 2, 0],
    ['<span class="amb">PENDIENTE</span>  guardado en Room', 3, .2],
    ['<span class="mu">$ vuelve la conexión</span>', 4, 0],
    ['<span class="cy">POST /redemptions</span>  mismo UUID', 5, .2],
    ['<span class="gr">200 OK</span>  repetido, no se duplica', 6, .2],
  ], { size: 26 }),
  txt(1150, 340, 660, 'Sin red no se descuentan puntos.', { at: 2, c: 'big' }),
  txt(1150, 480, 660, 'El servidor genera el código y valida stock y saldo.', { at: 4, d: .1 }),
  txt(1150, 620, 660, 'El UUID se repite en cada reintento: <span class="amb">un canje nunca se duplica.</span>', { at: 5, d: .1 }),
);

S(6, 'Arquitectura', 'Stack y decisiones',
  row(110, 320, 1700, 90, '560px 1fr', ['Tecnología', 'Por qué'], { c: 'th', at: 0 }),
  row(110, 424, 1700, 90, '560px 1fr', ['Kotlin + Jetpack Compose', 'UI declarativa para carga, vacío, error y offline'], { at: 1 }),
  row(110, 528, 1700, 90, '560px 1fr', ['Room', 'Persistencia local: base del offline-first'], { at: 2 }),
  row(110, 632, 1700, 90, '560px 1fr', ['WorkManager', 'Tareas periódicas sin proceso permanente'], { at: 3 }),
  row(110, 736, 1700, 90, '560px 1fr', ['Ktor + Exposed + Postgres', 'API liviana y libro de puntos en el servidor'], { at: 4 }),
  row(110, 840, 1700, 90, '560px 1fr', ['Google / email + JWT', 'Sesión cifrada en el teléfono con AES-GCM'], { at: 5 }),
);

// ── 7. Cierre ───────────────────────────────────────────────────────────
S(7, 'Cierre', 'Bienestar para el usuario, clientes para el comercio',
  txt(110, 360, 520, '<span class="stat">$0</span><div class="mu" style="font-size:28px;margin-top:14px">lo que paga el usuario</div>', { at: 0 }),
  txt(700, 360, 520, '<span class="stat" data-count="240">0</span><div class="mu" style="font-size:28px;margin-top:14px">puntos máximos por día: tope anti-abuso</div>', { at: 1 }),
  txt(1290, 360, 520, '<span class="stat" data-count="6">0</span><div class="mu" style="font-size:28px;margin-top:14px">comercios de ejemplo, listos para un piloto</div>', { at: 2 }),
  txt(110, 700, 1700, 'Desconectarse deja de ser un castigo y <b class="amb">pasa a tener premio</b>.', { at: 3, c: 'big' }),
);

S(7, '', '',
  txt(110, 380, 1700, '<span style="font:800 150px/1 var(--display);color:#0B3B2C">¿Preguntas?</span>', { at: 0 }),
  txt(110, 600, 1700, '<span class="mu" style="font-size:36px">Take a Break · Desarrollo de Aplicaciones I · UADE</span>', { at: 1, d: .2 }),
);
