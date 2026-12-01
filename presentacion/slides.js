// Contenido: Take a Break · presentación final de 10 minutos (arquitectura, funcionalidades, backend, viabilidad e impacto).
// Helpers: slides.helpers.js. Canvas 1920x1080. data-at = paso en que aparece. WHO = quién habla.
// Cada integrante habla en un bloque seguido, para grabar por separado: Valentín 1–9, Juan 10–16, Joaquín 17–19, Abril 20–23.
const BRAND = {};
const CHAPTERS = ['Problema', 'Funcionalidades', 'Arquitectura', 'Backend', 'Negocio', 'Impacto', 'Cierre'];

// ── Portada y problema · Valentín ───────────────────────────────────────
WHO = 'Valentín';
S(0, '', '',
  txt(110, 150, 1500, '<span class="mono" style="letter-spacing:.3em;font-size:30px;color:#136B4A">DESARROLLO DE APLICACIONES I · UADE</span>'),
  `<div class="cover-title a" ${at(0, .2)}>Take a Break<span class="cursor"></span></div>`,
  txt(110, 440, 1600, '<span class="mu" style="font-size:44px">Soltá el celu. Ganás vos.</span>', { d: .45 }),
  txt(110, 520, 1600, '<span class="mu" style="font-size:30px">Detección pasiva de pausas · premios reales en comercios locales</span>', { d: .6 }),
  txt(110, 760, 1700, '<span class="mono" style="font-size:26px;color:#5F6B64">Valentín Papa · Juan Jerez · Joaquín Velazquez · Abril Maci</span>', { d: .8 }),
);

S(0, 'Agenda', 'Quién presenta qué',
  row(110, 320, 1700, 90, '360px 1fr', ['Integrante', 'Qué cuenta'], { c: 'th', at: 0 }),
  row(110, 420, 1700, 100, '360px 1fr', ['<b>Valentín</b>', 'El problema, la propuesta y las funcionalidades'], { at: 0, d: .1 }),
  row(110, 530, 1700, 100, '360px 1fr', ['<b>Juan</b>', 'Arquitectura, detección de pausas, backend y calidad'], { at: 0, d: .2 }),
  row(110, 640, 1700, 100, '360px 1fr', ['<b>Joaquín</b>', 'Viabilidad comercial, riesgos y próximos pasos'], { at: 0, d: .3 }),
  row(110, 750, 1700, 100, '360px 1fr', ['<b>Abril</b>', 'Impacto social, privacidad y cierre'], { at: 0, d: .4 }),
);

S(1, 'Problema', 'Querer usar menos el celular no alcanza',
  box(110, 330, 540, 270, '<div class="num">1</div><div>Hay intención<small>muchas personas quieren reducir su tiempo de pantalla</small></div>', { c: 'card', at: 0 }),
  box(690, 330, 540, 270, '<div class="num">2</div><div>Hay abandono<small>las apps de screen time o bloqueo se dejan a los pocos días</small></div>', { c: 'card', at: 1 }),
  box(1270, 330, 540, 270, '<div class="num">3</div><div>Falta premio<small>Digital Wellbeing informa; Forest y One Sec bloquean. Ninguna recompensa</small></div>', { c: 'card', at: 2 }),
  txt(110, 700, 1700, 'Lo que falta es un incentivo positivo y <b class="amb">tangible</b>.', { at: 3, c: 'big' }),
);

S(1, 'Propuesta', 'El usuario no presiona nada',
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
  txt(110, 700, 1700, 'Sin botón de “empezar pausa”. <span class="amb">Solo se ve el resultado.</span>', { at: 3, d: .3, c: 'center' }),
);

// ── Funcionalidades: videos de la app en el emulador · Valentín ─────────
// Cada video arranca al entrar a la diapositiva; los puntos de la derecha van con los clics
S(2, 'Funcionalidades', 'Primer uso',
  clip(150, 270, 320, 'video/app-primer-uso.mp4', 1.5, { at: 0 }),
  txt(620, 340, 1190, '<ul class="pts"><li>Tres pantallas que explican la idea<small>y no hay que configurar nada</small></li></ul>', { at: 0, d: .3 }),
  txt(620, 520, 1190, '<ul class="pts"><li>Cuenta con email o con Google<small>se entra una vez y listo</small></li></ul>', { at: 1 }),
  txt(620, 700, 1190, '<ul class="pts"><li>Un solo permiso obligatorio: datos de uso<small>muestra cuándo se bloquea la pantalla, nunca qué apps usás; avisos y batería son recomendados</small></li></ul>', { at: 2 }),
);

S(2, 'Funcionalidades', 'Inicio y Explorar',
  clip(150, 270, 320, 'video/app-explorar.mp4', 1.25, { at: 0 }),
  txt(620, 340, 850, '<ul class="pts"><li>Inicio: saldo, racha y horas de la semana<small>y los premios que ya te alcanzan</small></li></ul>', { at: 0, d: .3 }),
  txt(620, 520, 850, '<ul class="pts"><li>Explorar: premios cerca, ordenados por distancia<small>la ubicación se pide solo en esta pantalla</small></li></ul>', { at: 1 }),
  // maqueta de Figma: la versión con mapa ya está en el código, solo falta la API key
  phone(1530, 270, 280, 'assets/explorar-mapa.png', 'Versión con mapa<br>solo falta la API key', { at: 1, d: .3 }),
  txt(620, 700, 850, '<ul class="pts"><li>Filtro “Te alcanza”, tipos de comercio y buscador<small>todo funciona sin conexión: el catálogo vive en el teléfono</small></li></ul>', { at: 2 }),
);

S(2, 'Funcionalidades', 'Del premio al mostrador',
  clip(150, 270, 320, 'video/app-canje.mp4', 1.75, { at: 0 }),
  txt(620, 340, 1190, '<ul class="pts"><li>El detalle dice cuánto te queda<small>y el canje se confirma manteniendo apretado</small></li></ul>', { at: 0, d: .3 }),
  txt(620, 520, 1190, '<ul class="pts"><li>Código con QR que genera el servidor<small>brillo al máximo y hora con segundos: no sirve una captura</small></li></ul>', { at: 1 }),
  txt(620, 700, 1190, '<ul class="pts"><li>El cajero pone el PIN del local<small>el comercio no instala nada, y el canje queda “Usado” en Mis canjes</small></li></ul>', { at: 2 }),
);

S(2, 'Funcionalidades', 'Actividad y avisos',
  clip(150, 270, 320, 'video/app-actividad.mp4', 1.25, { at: 0 }),
  txt(620, 340, 1190, '<ul class="pts"><li>Semana o mes, racha y cada pausa<small>con sus puntos y el motivo: “más de 3 h: suma hasta 3 h”</small></li></ul>', { at: 0, d: .3 }),
  txt(620, 520, 1190, '<ul class="pts"><li>Aviso cuando una pausa suma<small>y abre directo el premio que ya te alcanza</small></li></ul>', { at: 1 }),
  txt(620, 700, 1190, '<ul class="pts"><li>Pensada para una mano<small>acciones abajo y botones de 56 dp; cada pantalla con carga, vacío, error y sin conexión</small></li></ul>', { at: 2 }),
);

S(2, 'Cómo se suman puntos', 'Reglas que premian el descanso, no el insomnio',
  box(110, 330, 380, 230, '<div style="font:800 56px var(--display);color:#136B4A">23 h – 9 h</div><div style="font-weight:450;font-size:24px">No suman minutos: nada de premiar el sueño</div>', { c: 'card', at: 0 }),
  box(530, 330, 380, 230, '<div style="font:800 56px var(--display);color:#136B4A">30 / 45</div><div style="font-weight:450;font-size:24px">Minutos mínimos, en semana y fin de semana</div>', { c: 'card', at: 1 }),
  box(950, 330, 380, 230, '<div style="font:800 56px var(--display);color:#136B4A">180 min</div><div style="font-weight:450;font-size:24px">Tope de minutos que suma una pausa</div>', { c: 'card', at: 1, d: .15 }),
  box(1370, 330, 440, 230, '<div style="font:800 56px var(--display);color:#136B4A">240 pts</div><div style="font-weight:450;font-size:24px">Tope diario por usuario</div>', { c: 'card', at: 1, d: .3 }),
  box(110, 600, 1700, 170, 'Las pausas involuntarias no suman<small>si la música o una llamada estuvieron activas la mitad de la pausa o más; tampoco si se cambió la hora</small>', { c: 'card', at: 2 }),
  txt(110, 830, 1700, 'Son parámetros en <span class="amb">BreakRulesConfig</span>: se ajustan sin tocar la lógica.', { at: 3, c: 'center' }),
);

// ── Arquitectura y detección · Juan ─────────────────────────────────────
WHO = 'Juan';
S(3, 'Arquitectura', 'Capas que apuntan hacia el dominio',
  box(110, 400, 300, 170, 'Compose UI<small>pantallas y tema</small>', { c: 'navy', at: 0 }),
  box(435, 400, 300, 170, 'ViewModel<small>expone StateFlow</small>', { c: 'teal', at: 0, d: .15 }),
  box(760, 400, 300, 170, 'Casos de uso<small>Kotlin puro, en domain</small>', { c: 'teal', at: 1 }),
  box(1085, 400, 300, 170, 'Repositorios<small>interfaces en domain</small>', { c: 'teal', at: 1, d: .15 }),
  box(1410, 400, 300, 170, 'Room + Retrofit<small>Room es la fuente de verdad</small>', { c: 'amber', at: 2 }),
  wires(
    wire('M410 485 H435', { at: 0, d: .15, flow: '1,1,green' }),
    wire('M735 485 H760', { at: 1, flow: '1,1,green' }),
    wire('M1060 485 H1085', { at: 1, d: .15, flow: '1,1,green' }),
    wire('M1385 485 H1410', { at: 2, flow: '1,1,amber' }),
  ),
  txt(110, 660, 1700, 'MVVM con Clean Architecture. La red actualiza Room, Room avisa por <b class="cy">Flow</b> y la UI se recompone sola.', { at: 3, c: 'center' }),
);

S(3, 'Arquitectura', 'Tres sincronizaciones, cada una con su ritmo',
  row(110, 320, 1700, 86, '440px 420px 1fr', ['Worker', 'Cuándo corre', 'Qué hace'], { c: 'th', at: 0 }),
  row(110, 420, 1700, 110, '440px 420px 1fr', ['BreakSyncWorker', 'Cada 15 min', 'Lee los bloqueos, valida las pausas y avisa si sumaron'], { at: 0, d: .1 }),
  row(110, 544, 1700, 110, '440px 420px 1fr', ['PointsSyncWorker', 'Después de cada pausa que sumó', 'Manda el total por día y guarda el saldo que confirma el servidor'], { at: 1 }),
  row(110, 668, 1700, 110, '440px 420px 1fr', ['CatalogSyncWorker', 'Cada 6 h, con red', 'Trae solo los premios que cambiaron'], { at: 2 }),
  txt(110, 830, 1700, 'Sin red, cada uno espera a que vuelva. <span class="amb">Solo el canje exige conexión.</span>', { at: 3, c: 'center' }),
);

S(3, 'Detección', 'Detección sin un proceso corriendo 24/7',
  box(110, 400, 300, 170, 'WorkManager<small>cada 15 min</small>', { c: 'navy', at: 0 }),
  box(435, 400, 300, 170, 'BreakSyncWorker<small>lee eventos desde el checkpoint</small>', { c: 'teal', at: 0, d: .15 }),
  box(760, 400, 300, 170, 'UsageStatsManager<small>registro de pantalla del SO</small>', { c: 'teal', at: 1 }),
  box(1085, 400, 300, 170, 'SyncBreaks<small>valida reglas y calcula puntos</small>', { c: 'teal', at: 2 }),
  box(1410, 400, 300, 170, 'Room + notificación<small>guarda y avisa</small>', { c: 'amber', at: 2, d: .15 }),
  wires(
    wire('M410 485 H435', { at: 0, d: .15, flow: '1,1,green' }),
    wire('M735 485 H760', { at: 1, flow: '1,1,green' }),
    wire('M1060 485 H1085', { at: 2, flow: '1,1,green' }),
    wire('M1385 485 H1410', { at: 2, d: .15, flow: '1,1,amber' }),
  ),
  txt(110, 660, 1700, 'Android guarda los eventos aunque la app esté cerrada: <span class="amb">no se pierde ninguna pausa</span>.', { at: 3, c: 'center' }),
);

// ── Backend y calidad · Juan ────────────────────────────────────────────
S(4, 'Backend', 'Ktor y Postgres: solo puntos y canjes',
  row(110, 320, 1700, 76, '640px 1fr', ['POST /auth/google · /auth/email', 'Identidad verificada → JWT. Contraseñas con bcrypt'], { at: 0 }),
  row(110, 406, 1700, 76, '640px 1fr', ['GET /rewards?since=', 'Catálogo: solo lo que cambió desde la última sync'], { at: 1 }),
  row(110, 492, 1700, 76, '640px 1fr', ['POST /points/daily', 'Total de puntos por día (0 a 240) → saldo'], { at: 1, d: .15 }),
  row(110, 578, 1700, 76, '640px 1fr', ['POST /redemptions', 'Canje con el UUID del teléfono; descuenta el saldo'], { at: 2 }),
  row(110, 664, 1700, 76, '640px 1fr', ['POST /redemptions/{id}/use', 'El comercio confirma la entrega con su PIN'], { at: 2, d: .15 }),
  txt(110, 800, 1700, 'Las pausas y sus horarios <b class="amb">nunca llegan al servidor</b>: solo el total de puntos de cada día.', { at: 3, c: 'center' }),
);

S(4, 'Backend', 'Un canje nunca se cobra dos veces',
  term(110, 320, 960, 480, 'app · canje', [
    ['<span class="mu">$ canjear “Café chico” (60 pts)</span>', 0, 0],
    ['<span class="gr">201 Created</span>  código K7QM2X, vence en 10 min', 0, .2],
    ['<span class="mu">$ se corta la red, la app reintenta</span>', 1, 0],
    ['<span class="cy">POST /redemptions</span>  mismo UUID', 1, .2],
    ['<span class="gr">200 OK</span>  el mismo canje, sin descontar otra vez', 1, .4],
    ['<span class="mu">$ nadie lo usa en 10 min</span>', 2, 0],
    ['<span class="amb">EXPIRED</span>  los puntos vuelven al saldo', 2, .2],
  ], { size: 25 }),
  txt(1150, 360, 660, 'El UUID lo genera el teléfono: <b class="amb">el reintento es idempotente</b>.', { at: 1 }),
  txt(1150, 540, 660, 'El código lo genera el servidor, que valida stock y saldo. Sin red, no se descuenta nada.', { at: 2 }),
);

S(4, 'Backend', 'Concurrencia y seguridad',
  box(110, 330, 830, 220, 'Dos canjes del último stock<small>el premio se bloquea con SELECT … FOR UPDATE: uno da 201 y el otro 409</small>', { c: 'card', at: 0 }),
  box(980, 330, 830, 220, 'Dos canjes con el mismo saldo<small>el débito va en la misma transacción: uno da 201 y el otro 422</small>', { c: 'card', at: 0, d: .15 }),
  box(110, 590, 830, 220, 'PIN del comercio<small>5 intentos; un canje rechazado sigue contando para el stock</small>', { c: 'card', at: 1 }),
  box(980, 590, 830, 220, 'Contraseñas y tokens<small>bcrypt, nunca en texto plano (hay un test que lo verifica); JWT firmado</small>', { c: 'card', at: 1, d: .15 }),
);

S(4, 'Calidad', 'Tests en cada pull request',
  txt(110, 320, 400, '<span class="stat" data-count="229">0</span><div class="mu" style="font-size:26px">tests unitarios de la app, en la JVM</div>', { at: 0 }),
  txt(540, 320, 400, '<span class="stat" data-count="100">0</span><span class="stat">%</span><div class="mu" style="font-size:26px">de cobertura en domain (mínimo 80 %)</div>', { at: 0, d: .15 }),
  txt(970, 320, 400, '<span class="stat" data-count="17">0</span><div class="mu" style="font-size:26px">tests instrumentados: Room y workers</div>', { at: 1 }),
  txt(1400, 320, 420, '<span class="stat" data-count="79">0</span><div class="mu" style="font-size:26px">tests del backend</div>', { at: 1, d: .15 }),
  box(110, 570, 830, 210, 'GitHub Actions en cada PR<small>pantallas con Robolectric; el CI falla si la cobertura de domain baja del 80 %</small>', { c: 'card', at: 2 }),
  box(980, 570, 830, 210, '16 escenarios reales<small>cenar una hora: +60 · leer hasta las 23:45: +30 · con música: 0</small>', { c: 'card', at: 2, d: .15 }),
  txt(110, 850, 1700, 'Recorrido en el emulador: <b class="gr">8 de 10 casos aprobados</b>, 2 cubiertos por tests y <b class="amb">5 problemas corregidos</b>.', { at: 3, c: 'center' }),
);

// ── Viabilidad comercial · Joaquín ──────────────────────────────────────
WHO = 'Joaquín';
S(5, 'Viabilidad comercial', 'El usuario no paga, el comercio sí',
  box(110, 360, 380, 170, 'Comercio local<small>paga una suscripción mensual</small>', { c: 'navy', at: 0 }),
  box(770, 360, 380, 170, 'Plataforma<small>financia el pool de premios</small>', { c: 'teal', at: 0, d: .2 }),
  box(1430, 360, 380, 170, 'Usuario<small>gana puntos y canjea gratis</small>', { c: 'amber', at: 0, d: .4 }),
  wires(
    wire('M490 445 H770', { at: 0, d: .2, flow: '1,1.4,green' }),
    wire('M1150 445 H1430', { at: 0, d: .4, flow: '1,1.4,amber' }),
  ),
  row(110, 620, 1700, 100, '1fr 1fr', ['Comercio: visibilidad, clientes nuevos, lugar en el mapa', 'Plataforma: <b>ingreso = comercios × suscripción</b>'], { at: 1 }),
  txt(110, 790, 1700, 'Inspiración: <b>Pasito</b> premia pasos con canjes. Nosotros premiamos <span class="amb">el descanso digital</span>.', { at: 2, c: 'center' }),
);

S(5, 'Viabilidad comercial', 'Costos bajos y un lugar que nadie ocupa',
  box(110, 330, 540, 220, '<div style="font:800 34px var(--display);color:#136B4A">Backend chico</div><div style="font-weight:450;font-size:24px">Ktor y Postgres, desplegable en Render; viajan pocos datos</div>', { c: 'card', at: 0 }),
  box(690, 330, 540, 220, '<div style="font:800 34px var(--display);color:#136B4A">Sin app del comercio</div><div style="font-weight:450;font-size:24px">Confirma con un PIN; sumar uno es una fila en el catálogo</div>', { c: 'card', at: 0, d: .15 }),
  box(1270, 330, 540, 220, '<div style="font:800 34px var(--display);color:#136B4A">Mapa por uso</div><div style="font-weight:450;font-size:24px">Google Maps se cobra por uso: a validar en el piloto</div>', { c: 'card', at: 0, d: .3 }),
  row(110, 620, 1700, 90, '520px 1fr', ['Digital Wellbeing, Forest', 'Miden o bloquean: <b class="rd">no premian</b>'], { at: 1 }),
  row(110, 720, 1700, 90, '520px 1fr', ['Pasito', 'Premia con canjes, <b class="amb">pero por caminar</b>'], { at: 1, d: .15 }),
  row(110, 820, 1700, 90, '520px 1fr', ['<b class="cy">Take a Break</b>', '<b class="gr">Premia desconectarse, sin esfuerzo, en el barrio</b>'], { at: 1, d: .3, c: 'hot' }),
);

S(5, 'Riesgos', 'Lo que falta, y cómo seguimos',
  row(110, 320, 1700, 86, '560px 1fr', ['Riesgo', 'Cómo lo resolvemos'], { c: 'th', at: 0 }),
  row(110, 416, 1700, 86, '560px 1fr', ['Puntos calculados en el teléfono', 'Tope de 240 por día hoy; Play Integrity y verificación en el servidor'], { at: 0, d: .1 }),
  row(110, 512, 1700, 86, '560px 1fr', ['Pagos simulados', 'Cobro real en el piloto'], { at: 0, d: .2 }),
  row(110, 608, 1700, 86, '560px 1fr', ['Probado solo en emulador', 'Teléfonos reales, batería y TalkBack'], { at: 0, d: .3 }),
  txt(110, 760, 1700, '<b>Piloto</b> con 1 o 2 comercios → <b>medir</b> canjes y pausas → <b>precio</b> con los comercios → <b class="amb">escalar</b>', { at: 1, c: 'center' }),
);

// ── Impacto social y cierre · Abril ─────────────────────────────────────
WHO = 'Abril';
S(6, 'Impacto social', 'Tres beneficiarios, un mismo gesto',
  box(110, 330, 540, 250, '<div class="num">01</div><div>Usuario<small>más tiempo sin pantalla, con un premio concreto y gratis</small></div>', { c: 'card', at: 0 }),
  box(690, 330, 540, 250, '<div class="num">02</div><div>Comercio local<small>clientes nuevos, sobre todo en locales chicos o recién abiertos</small></div>', { c: 'card', at: 0, d: .15 }),
  box(1270, 330, 540, 250, '<div class="num">03</div><div>Barrio<small>el canje lleva a la gente a comprar en la zona</small></div>', { c: 'card', at: 0, d: .3 }),
  txt(110, 650, 1700, 'Lo medimos con pausas válidas, rachas, canjes confirmados con PIN y comercios activos.', { at: 1, c: 'center' }),
  txt(110, 760, 1700, '<span class="mu">Las metas se fijan en el piloto: hoy no hay datos reales, y no los inventamos.</span>', { at: 1, d: .2, c: 'center' }),
);

S(6, 'Impacto social', 'Privacidad por diseño',
  box(110, 360, 400, 260, '<div style="font:800 36px var(--display);color:#136B4A">Solo timestamps</div><div style="font-weight:450;font-size:24px">Cuándo se apaga y prende la pantalla</div>', { c: 'card', at: 0 }),
  box(540, 360, 400, 260, '<div style="font:800 36px var(--display);color:#136B4A">Ubicación puntual</div><div style="font-weight:450;font-size:24px">Aproximada y solo en primer plano</div>', { c: 'card', at: 0, d: .15 }),
  box(970, 360, 400, 260, '<div style="font:800 36px var(--display);color:#136B4A">Nada a la nube</div><div style="font-weight:450;font-size:24px">Sin backup automático; al servidor no llegan horarios</div>', { c: 'card', at: 0, d: .3 }),
  box(1400, 360, 410, 260, '<div style="font:800 36px var(--display);color:#136B4A">Token cifrado</div><div style="font-weight:450;font-size:24px">AES-GCM con clave del Keystore</div>', { c: 'card', at: 0, d: .45 }),
  txt(110, 720, 1700, 'Menos datos sensibles: <b class="amb">más confianza para el usuario.</b>', { at: 1, c: 'big' }),
);

S(7, 'Cierre', 'Bienestar para el usuario, clientes para el comercio',
  txt(110, 360, 520, '<span class="stat">$0</span><div class="mu" style="font-size:28px;margin-top:14px">lo que paga el usuario</div>', { at: 0 }),
  txt(700, 360, 520, '<span class="stat" data-count="4">0</span><div class="mu" style="font-size:28px;margin-top:14px">requisitos funcionales implementados</div>', { at: 0, d: .2 }),
  txt(1290, 360, 520, '<span class="stat" data-count="6">0</span><div class="mu" style="font-size:28px;margin-top:14px">comercios de ejemplo, listos para un piloto</div>', { at: 0, d: .4 }),
  txt(110, 700, 1700, 'Desconectarse deja de ser un castigo y <b class="amb">pasa a tener premio</b>.', { at: 1, c: 'big' }),
);

S(7, '', '',
  txt(110, 380, 1700, '<span style="font:800 150px/1 var(--display);color:#0B3B2C">¡Gracias!</span>', { at: 0 }),
  txt(110, 600, 1700, '<span class="mu" style="font-size:36px">Take a Break · Desarrollo de Aplicaciones I · UADE</span>', { at: 0, d: .3 }),
);
