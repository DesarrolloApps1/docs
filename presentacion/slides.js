// Contenido: Take a Break · presentación final (arquitectura, funcionalidades, backend, viabilidad e impacto).
// Helpers: slides.helpers.js. Canvas 1920x1080. data-at = paso en que aparece. WHO = quién habla.
const BRAND = {};
const CHAPTERS = ['Problema', 'Funcionalidades', 'Arquitectura', 'Detección', 'Backend', 'Negocio', 'Impacto', 'Cierre'];

// ── Portada ─────────────────────────────────────────────────────────────
WHO = 'Abril';
S(0, '', '',
  txt(110, 150, 1500, '<span class="mono" style="letter-spacing:.3em;font-size:30px;color:#136B4A">DESARROLLO DE APLICACIONES I · UADE</span>'),
  `<div class="cover-title a" ${at(0, .2)}>Take a Break<span class="cursor"></span></div>`,
  txt(110, 440, 1600, '<span class="mu" style="font-size:44px">Soltá el celu. Ganás vos.</span>', { d: .45 }),
  txt(110, 520, 1600, '<span class="mu" style="font-size:30px">Detección pasiva de pausas · premios reales en comercios locales</span>', { d: .6 }),
  txt(110, 760, 1700, '<span class="mono" style="font-size:26px;color:#5F6B64">Abril Maci · Joaquín Velazquez · Valentín Papa · Juan Jerez</span>', { d: .8 }),
);

S(0, 'Agenda', 'Quién presenta qué',
  row(110, 320, 1700, 90, '360px 1fr 1fr', ['Integrante', 'Primera parte', 'Segunda parte'], { c: 'th', at: 0 }),
  row(110, 420, 1700, 100, '360px 1fr 1fr', ['<b>Abril</b>', 'Problema, propuesta y funcionalidades', 'Cierre'], { at: 0, d: .1 }),
  row(110, 530, 1700, 100, '360px 1fr 1fr', ['<b>Joaquín</b>', 'Arquitectura de la app y calidad', 'Viabilidad comercial'], { at: 0, d: .2 }),
  row(110, 640, 1700, 100, '360px 1fr 1fr', ['<b>Valentín</b>', 'Detección de pausas y pruebas', 'Impacto social y privacidad'], { at: 0, d: .3 }),
  row(110, 750, 1700, 100, '360px 1fr 1fr', ['<b>Juan</b>', 'Backend: API, puntos y canjes', 'Riesgos y camino al mercado'], { at: 0, d: .4 }),
);

// ── 1. Problema y propuesta · Abril ─────────────────────────────────────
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
  txt(110, 700, 1700, 'Sin botón de “empezar pausa”. <span class="amb">Solo se ve el resultado.</span>', { at: 4, c: 'center' }),
);

S(1, 'Propuesta', 'Una pausa termina en un café',
  txt(110, 330, 1700, 'Martina deja el teléfono sobre la mesa durante la cena.', { at: 0 }),
  box(110, 430, 520, 220, '<div style="font:800 56px var(--display)">21:30</div><div>Deja el celular<small>sin tocar nada</small></div>', { c: 'card', at: 1 }),
  box(700, 430, 520, 220, '<div style="font:800 56px var(--display)">22:40</div><div>Notificación<small>“Pausa validada: suma puntos”</small></div>', { c: 'card', at: 2 }),
  box(1290, 430, 520, 220, '<div style="font:800 56px var(--display)">Mañana</div><div>Canje en el café<small>muestra el código al barista</small></div>', { c: 'card', at: 3 }),
  txt(110, 720, 1700, 'El usuario gana algo tangible. <b class="amb">El local gana una cliente nueva.</b>', { at: 4, c: 'big' }),
);

// ── 2. Funcionalidades · Abril ──────────────────────────────────────────
S(2, 'Funcionalidades', 'Primer uso en tres pantallas',
  phone(150, 290, 250, 'img/02-onboarding-1.png', 'Onboarding · Figma', { at: 0 }),
  phone(470, 290, 250, 'img/05-acceso.png', 'Google o email · Figma', { at: 1 }),
  phone(790, 290, 250, 'img/06-permisos.png', 'Acceso a uso · Figma', { at: 2 }),
  txt(1160, 330, 650, '<ul class="pts"><li>Tres pasos que explican la idea<small>y no vuelven a aparecer</small></li></ul>', { at: 0, d: .2 }),
  txt(1160, 470, 650, '<ul class="pts"><li>Entrar con Google o con email<small>la sesión queda cifrada en el teléfono</small></li></ul>', { at: 1, d: .2 }),
  txt(1160, 610, 650, '<ul class="pts"><li>Dos permisos: datos de uso y avisos<small>si los rechaza, la app sigue y explica cómo darlos</small></li></ul>', { at: 2, d: .2 }),
);

S(2, 'Funcionalidades', 'Inicio: cuánto tenés y cuánto te falta',
  phone(150, 290, 270, 'img/app-08-inicio.png', 'Inicio · app', { at: 0 }),
  txt(560, 320, 1250, '<ul class="pts"><li>Tarjeta de puntos<small>saldo, minutos de hoy y lo que falta confirmar con el servidor</small></li></ul>', { at: 0, d: .2 }),
  txt(560, 450, 1250, '<ul class="pts"><li>Meta sugerida<small>la app propone un premio y muestra cuánto break falta para llegar</small></li></ul>', { at: 1 }),
  txt(560, 580, 1250, '<ul class="pts"><li>Racha y semana<small>días seguidos con pausa válida y horas lejos del celu</small></li></ul>', { at: 2 }),
  txt(560, 710, 1250, '<ul class="pts"><li>“Te alcanza hoy”<small>premios que ya se pueden canjear, a un toque</small></li></ul>', { at: 3 }),
);

S(2, 'Funcionalidades', 'Explorar: qué hay cerca y qué te alcanza',
  phone(150, 290, 270, 'img/app-13-explorar.png', 'Explorar · app', { at: 0 }),
  txt(560, 320, 1250, '<ul class="pts"><li>Mapa y lista ordenada por distancia<small>sin ubicación, de la A a la Z; la ubicación se pide solo acá</small></li></ul>', { at: 0, d: .2 }),
  txt(560, 450, 1250, '<ul class="pts"><li>Buscador que ignora las tildes<small>“cafe” encuentra “Café Pausa”</small></li></ul>', { at: 1 }),
  txt(560, 580, 1250, '<ul class="pts"><li>Chips “Te alcanza” y por tipo de comercio<small>café, librería, heladería, bienestar, panadería, almacén</small></li></ul>', { at: 2 }),
  txt(560, 710, 1250, '<ul class="pts"><li>Funciona sin conexión<small>el catálogo vive en el teléfono y se actualiza solo</small></li></ul>', { at: 3 }),
);

S(2, 'Funcionalidades', 'Del premio al mostrador',
  phone(150, 290, 250, 'img/app-17-detalle.png', 'Detalle · app', { at: 0 }),
  phone(470, 290, 250, 'img/app-20-codigo.png', 'Código · app', { at: 1 }),
  phone(790, 290, 250, 'img/app-26-mis-canjes.png', 'Mis canjes · app', { at: 3 }),
  txt(1160, 320, 650, '<ul class="pts"><li>Detalle con datos del comercio<small>dice cuánto queda o cuánto falta</small></li></ul>', { at: 0, d: .2 }),
  txt(1160, 450, 650, '<ul class="pts"><li>Código con QR, en grande<small>brillo al máximo y hora con segundos: no sirve una captura</small></li></ul>', { at: 1, d: .2 }),
  txt(1160, 600, 650, '<ul class="pts"><li>El cajero pone el PIN del local<small>no necesita una app propia</small></li></ul>', { at: 2 }),
  txt(1160, 730, 650, '<ul class="pts"><li>Mis canjes por estado<small>activos arriba, anteriores abajo</small></li></ul>', { at: 3, d: .2 }),
);

S(2, 'Funcionalidades', 'Actividad, avisos y diseño para una mano',
  phone(150, 290, 250, 'img/23-actividad.png', 'Actividad · Figma', { at: 0 }),
  phone(470, 290, 250, 'img/27-notificacion.png', 'Notificación · Figma', { at: 1 }),
  txt(840, 320, 970, '<ul class="pts"><li>Historial por día, con el motivo<small>“muy corta”, “horario de descanso”, “había música”</small></li></ul>', { at: 0, d: .2 }),
  txt(840, 460, 970, '<ul class="pts"><li>Aviso cuando una pausa suma<small>y abre directo Inicio, el premio o el código</small></li></ul>', { at: 1, d: .2 }),
  txt(840, 600, 970, '<ul class="pts"><li>Ley de Fitts<small>acciones principales abajo, en botones de 56 dp, al alcance del pulgar</small></li></ul>', { at: 2 }),
  txt(840, 740, 970, '<ul class="pts"><li>Cada pantalla tiene sus estados<small>cargando, vacío, error y sin conexión, diseñados en Figma</small></li></ul>', { at: 3 }),
);

// ── 3. Arquitectura de la app · Joaquín ────────────────────────────────
WHO = 'Joaquín';
S(3, 'Arquitectura', 'Capas que apuntan hacia el dominio',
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
  txt(110, 660, 1700, 'MVVM con Clean Architecture. La red actualiza Room, Room avisa por <b class="cy">Flow</b> y la UI se recompone sola.', { at: 5, c: 'center' }),
);

S(3, 'Arquitectura', 'Seis paquetes, una responsabilidad cada uno',
  row(110, 320, 1700, 86, '380px 1fr', ['Paquete', 'Qué tiene'], { c: 'th', at: 0 }),
  row(110, 414, 1700, 82, '380px 1fr', ['<span class="mono">ui/</span>', 'Pantallas Compose, componentes del sistema de diseño y navegación'], { at: 0, d: .1 }),
  row(110, 504, 1700, 82, '380px 1fr', ['<span class="mono">presentation/</span>', 'ViewModels y UiState: carga, contenido, vacío, error y offline'], { at: 1 }),
  row(110, 594, 1700, 82, '380px 1fr', ['<span class="mono">domain/</span>', 'Modelos, reglas de pausas y casos de uso. <b class="cy">Kotlin puro, sin Android</b>'], { at: 2, c: 'hot' }),
  row(110, 684, 1700, 82, '380px 1fr', ['<span class="mono">data/</span>', 'Room, DataStore, Retrofit, repositorios y mappers'], { at: 3 }),
  row(110, 774, 1700, 82, '380px 1fr', ['<span class="mono">platform/</span>', 'Workers, UsageStatsManager, notificaciones, ubicación y red'], { at: 4 }),
  row(110, 864, 1700, 82, '380px 1fr', ['<span class="mono">di/</span>', 'AppContainer: inyección de dependencias manual'], { at: 5 }),
);

S(3, 'Arquitectura', 'Tres sincronizaciones, cada una con su ritmo',
  row(110, 320, 1700, 86, '440px 420px 1fr', ['Worker', 'Cuándo corre', 'Qué hace'], { c: 'th', at: 0 }),
  row(110, 420, 1700, 110, '440px 420px 1fr', ['BreakSyncWorker', 'Cada 15 min', 'Lee los bloqueos, valida las pausas y avisa si sumaron'], { at: 1 }),
  row(110, 544, 1700, 110, '440px 420px 1fr', ['PointsSyncWorker', 'Al abrir y después de cada pausa que sumó', 'Manda el total por día y guarda el saldo que confirma el servidor'], { at: 2 }),
  row(110, 668, 1700, 110, '440px 420px 1fr', ['CatalogSyncWorker', 'Cada 6 h, con red', 'Trae solo los premios que cambiaron, en una transacción'], { at: 3 }),
  txt(110, 830, 1700, 'Sin red, cada uno espera a que vuelva. <span class="amb">El canje es lo único que exige conexión.</span>', { at: 4, c: 'center' }),
);

S(3, 'Arquitectura', 'Stack y decisiones',
  row(110, 320, 1700, 86, '600px 1fr', ['Tecnología', 'Por qué'], { c: 'th', at: 0 }),
  row(110, 414, 1700, 84, '600px 1fr', ['Kotlin + Jetpack Compose', 'UI declarativa para carga, vacío, error y offline'], { at: 1 }),
  row(110, 506, 1700, 84, '600px 1fr', ['Room + DataStore', 'Persistencia local: base del offline-first'], { at: 2 }),
  row(110, 598, 1700, 84, '600px 1fr', ['WorkManager + UsageStatsManager', 'Detectar pausas sin sensores ni proceso permanente'], { at: 3 }),
  row(110, 690, 1700, 84, '600px 1fr', ['Retrofit + kotlinx.serialization', 'Cliente de la API, con el token en cada pedido'], { at: 4 }),
  row(110, 782, 1700, 84, '600px 1fr', ['Maps Compose · Credential Manager · ZXing', 'Mapa de Explorar, acceso con Google y QR del canje'], { at: 5 }),
);

S(3, 'Calidad', 'Tests en cada pull request',
  txt(110, 330, 400, '<span class="stat" data-count="229">0</span><div class="mu" style="font-size:26px">tests unitarios de la app, en la JVM</div>', { at: 0 }),
  txt(540, 330, 400, '<span class="stat" data-count="100">0</span><span class="stat">%</span><div class="mu" style="font-size:26px">de cobertura en domain (mínimo 80 %)</div>', { at: 1 }),
  txt(970, 330, 400, '<span class="stat" data-count="17">0</span><div class="mu" style="font-size:26px">tests instrumentados: Room y workers</div>', { at: 2 }),
  txt(1400, 330, 420, '<span class="stat" data-count="79">0</span><div class="mu" style="font-size:26px">tests del backend, con H2 en memoria</div>', { at: 3 }),
  box(110, 600, 830, 200, 'Pantallas con Robolectric<small>Inicio, Explorar, Detalle, Código y Mis canjes; cada test guarda una captura para compararla con Figma</small>', { c: 'card', at: 4 }),
  box(980, 600, 830, 200, 'GitHub Actions + ramas por tarea<small>rama nombre/feature → PR a dev con plantilla; el CI falla si la cobertura de domain baja del 80 %</small>', { c: 'card', at: 5 }),
);

// ── 4. Detección de pausas y pruebas · Valentín ─────────────────────────
WHO = 'Valentín';
S(4, 'Detección', 'Detección sin un proceso corriendo 24/7',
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
  txt(110, 660, 1700, 'Android guarda los eventos aunque la app esté cerrada: <span class="amb">no se pierde ninguna pausa</span>.', { at: 5, c: 'center' }),
  txt(110, 760, 1700, '<span class="mu">Cada pausa se identifica por su hora de inicio: releerla no la duplica (RNF04).</span>', { at: 5, d: .2, c: 'center' }),
);

S(4, 'Detección', 'Reglas que premian el descanso, no el insomnio',
  box(110, 330, 380, 230, '<div style="font:800 56px var(--display);color:#136B4A">23 h – 9 h</div><div style="font-weight:450;font-size:24px">No suman minutos: nada de premiar el sueño</div>', { c: 'card', at: 0 }),
  box(530, 330, 380, 230, '<div style="font:800 56px var(--display);color:#136B4A">30 / 45</div><div style="font-weight:450;font-size:24px">Minutos mínimos, en semana y fin de semana</div>', { c: 'card', at: 1 }),
  box(950, 330, 380, 230, '<div style="font:800 56px var(--display);color:#136B4A">180 min</div><div style="font-weight:450;font-size:24px">Tope de minutos que suma una pausa</div>', { c: 'card', at: 2 }),
  box(1370, 330, 440, 230, '<div style="font:800 56px var(--display);color:#136B4A">240 pts</div><div style="font-weight:450;font-size:24px">Tope diario por usuario</div>', { c: 'card', at: 3 }),
  box(110, 600, 830, 170, 'Pausas involuntarias no suman<small>música o una llamada activas la mitad de la pausa o más</small>', { c: 'card', at: 4 }),
  box(980, 600, 830, 170, 'Cambiar la hora no sirve<small>una pausa con cambio de hora del sistema no suma</small>', { c: 'card', at: 5 }),
  txt(110, 830, 1700, 'Son parámetros en <span class="amb">BreakRulesConfig</span>: se ajustan sin tocar la lógica.', { at: 6, c: 'center' }),
);

S(4, 'Pruebas', 'Cada regla, probada con la situación que la motiva',
  row(110, 320, 1700, 80, '820px 1fr 260px', ['Situación', 'Regla', 'Resultado'], { c: 'th', at: 0 }),
  row(110, 408, 1700, 78, '820px 1fr 260px', ['Deja el teléfono en la mesa para cenar una hora', '1 punto por minuto válido', '<b class="gr">+60</b>'], { at: 1 }),
  row(110, 494, 1700, 78, '820px 1fr 260px', ['Una notificación prende la pantalla sin desbloquear', 'La pausa sigue', '<b class="gr">+60</b>'], { at: 2 }),
  row(110, 580, 1700, 78, '820px 1fr 260px', ['Lee de 22:30 a 23:45', 'Solo cuenta hasta las 23', '<b class="gr">+30</b>'], { at: 3 }),
  row(110, 666, 1700, 78, '820px 1fr 260px', ['Pone música y bloquea el teléfono', 'Servicio activo de otra app', '<b class="rd">0</b>'], { at: 4 }),
  row(110, 752, 1700, 78, '820px 1fr 260px', ['Se olvida el teléfono en un cajón 5 horas', 'Tope de 3 h por pausa', '<b class="amb">+180</b>'], { at: 5 }),
  txt(110, 870, 1700, '16 escenarios en <span class="amb">ScenariosTest</span>: desde los eventos de Android hasta los puntos, en el CI.', { at: 6, c: 'center' }),
);

S(4, 'Pruebas', 'Recorrido completo en el emulador',
  txt(110, 320, 1700, 'Plan de 10 casos, de la instalación al canje, con el backend local y una cuenta nueva.', { at: 0 }),
  txt(110, 420, 500, '<span class="stat" data-count="8">0</span><div class="mu" style="font-size:26px">casos aprobados</div>', { at: 1 }),
  txt(620, 420, 500, '<span class="stat" data-count="2">0</span><div class="mu" style="font-size:26px">cubiertos por tests automáticos</div>', { at: 1, d: .2 }),
  txt(1130, 420, 680, '<span class="stat" data-count="5">0</span><div class="mu" style="font-size:26px">problemas encontrados y corregidos</div>', { at: 2 }),
  row(110, 640, 1700, 74, '1fr', ['Sin bloqueo de pantalla no se detectaban pausas → ahora se usa apagado y encendido'], { at: 3 }),
  row(110, 722, 1700, 74, '1fr', ['La ubicación no llegaba → se usa la última conocida a los 5 s'], { at: 3, d: .15 }),
  row(110, 804, 1700, 74, '1fr', ['La copia de seguridad de Android subía las pausas a la nube → desactivada'], { at: 3, d: .3 }),
  row(110, 886, 1700, 74, '1fr', ['Onboarding con tarjetas recortadas y “1 días” en la racha → corregidos'], { at: 3, d: .45 }),
);

// ── 5. Backend · Juan ───────────────────────────────────────────────────
WHO = 'Juan';
S(5, 'Backend', 'Una API chica que solo ve puntos y canjes',
  box(110, 380, 360, 200, 'App Android<small>Retrofit + AuthInterceptor con el JWT</small>', { c: 'navy', at: 0 }),
  box(780, 380, 360, 200, 'Ktor + Exposed<small>API REST en Kotlin</small>', { c: 'teal', at: 1 }),
  box(1450, 380, 360, 200, 'PostgreSQL<small>usuarios, comercios, premios, puntos y canjes</small>', { c: 'amber', at: 2 }),
  wires(
    wire('M470 480 H780', { at: 1, flow: '2,1.2,green' }),
    wire('M1140 480 H1450', { at: 2, flow: '2,1.2,amber' }),
  ),
  txt(110, 660, 1700, 'Las pausas y sus horarios <b class="amb">nunca llegan al servidor</b>: solo el total de puntos de cada día.', { at: 3, c: 'center' }),
  txt(110, 760, 1700, '<span class="mu">Al arrancar crea las tablas y carga 6 comercios de ejemplo. Corre con un solo <span class="mono">docker compose up</span>.</span>', { at: 4, c: 'center' }),
);

S(5, 'Backend', 'Siete endpoints',
  row(110, 320, 1700, 74, '640px 1fr', ['POST /auth/google · /auth/email', 'Verifica la identidad y devuelve un JWT. Contraseñas con bcrypt'], { at: 0 }),
  row(110, 404, 1700, 74, '640px 1fr', ['GET /rewards?since=', 'Catálogo; solo lo que cambió desde la última sync, con las bajas'], { at: 1 }),
  row(110, 488, 1700, 74, '640px 1fr', ['POST /points/daily', 'Total de puntos por día, entre 0 y 240; devuelve el saldo'], { at: 2 }),
  row(110, 572, 1700, 74, '640px 1fr', ['POST /redemptions', 'Crea el canje con el UUID del teléfono y descuenta el saldo'], { at: 3 }),
  row(110, 656, 1700, 74, '640px 1fr', ['POST /redemptions/{id}/use', 'El comercio confirma la entrega con su PIN'], { at: 4 }),
  row(110, 740, 1700, 74, '640px 1fr', ['GET /redemptions/{id}', 'Estado: activo, usado, vencido o rechazado'], { at: 5 }),
  txt(110, 860, 1700, 'Puntos y canjes exigen <span class="amb">Bearer token</span>; los errores salen siempre como <span class="mono">{ "error": "codigo" }</span>.', { at: 6, c: 'center' }),
);

S(5, 'Backend', 'Libro de puntos: el servidor define el saldo',
  term(110, 320, 960, 420, 'POST /points/daily', [
    ['<span class="mu">[{ "day": "2026-11-08", "points": 120 },</span>', 0, 0],
    ['<span class="mu"> { "day": "2026-11-07", "points": 45 }]</span>', 0, .1],
    ['<span class="gr">200 OK</span>  { "balance": 165 }', 1, .2],
    ['', 1],
    ['<span class="mu">$ reintento del mismo día</span>', 2, 0],
    ['<span class="gr">200 OK</span>  { "balance": 165 }  <span class="mu">no suma dos veces</span>', 2, .2],
  ], { size: 26 }),
  txt(1150, 340, 660, 'El saldo es la suma de créditos, débitos y devoluciones.', { at: 1 }),
  txt(1150, 480, 660, 'Si el día ya existe, queda el mayor valor.', { at: 2 }),
  txt(1150, 600, 660, 'Más de 240, un día futuro o de hace más de 10 días: <span class="amb">400</span>.', { at: 3 }),
);

S(5, 'Backend', 'Un canje nunca se cobra dos veces',
  term(110, 320, 960, 560, 'app · canje', [
    ['<span class="mu">$ canjear “Café chico” (60 pts)</span>', 0, 0],
    ['<span class="gr">201 Created</span>  código K7QM2X, vence en 10 min', 1, .2],
    ['<span class="mu">$ se corta la red, la app reintenta</span>', 2, 0],
    ['<span class="cy">POST /redemptions</span>  mismo UUID', 2, .2],
    ['<span class="gr">200 OK</span>  el mismo canje, sin descontar otra vez', 3, .2],
    ['<span class="mu">$ modo avión</span>', 4, 0],
    ['<span class="amb">sin conexión</span>  no se descuenta nada', 4, .2],
    ['<span class="mu">$ nadie lo usa en 10 min</span>', 5, 0],
    ['<span class="amb">EXPIRED</span>  los puntos vuelven al saldo', 5, .2],
  ], { size: 25 }),
  txt(1150, 340, 660, 'El UUID lo genera el teléfono: <b class="amb">el reintento es idempotente</b>.', { at: 2 }),
  txt(1150, 500, 660, 'El código lo genera el servidor, que valida stock y saldo.', { at: 3 }),
  txt(1150, 640, 660, 'Sin caracteres que se confunden al dictarlos: 0/O, 1/I/L.', { at: 5 }),
);

S(5, 'Backend', 'Concurrencia y seguridad',
  box(110, 330, 830, 220, 'Dos canjes del último stock<small>el premio se bloquea con SELECT … FOR UPDATE: uno da 201 y el otro 409</small>', { c: 'card', at: 0 }),
  box(980, 330, 830, 220, 'Dos canjes con el mismo saldo<small>se bloquea el usuario y el débito va en la misma transacción: uno da 201 y el otro 422</small>', { c: 'card', at: 1 }),
  box(110, 590, 830, 220, 'PIN del comercio<small>5 intentos; un canje rechazado sigue contando para el stock, así no se prueban PINs sin límite</small>', { c: 'card', at: 2 }),
  box(980, 590, 830, 220, 'Contraseñas y tokens<small>bcrypt, nunca en texto plano (hay un test que lo verifica); JWT firmado y token de Google validado</small>', { c: 'card', at: 3 }),
);

// ── 6. Viabilidad comercial · Joaquín ───────────────────────────────────
WHO = 'Joaquín';
S(6, 'Viabilidad comercial', 'El usuario no paga, el comercio sí',
  box(110, 380, 380, 170, 'Comercio local<small>paga una suscripción mensual</small>', { c: 'navy', at: 0 }),
  box(770, 380, 380, 170, 'Plataforma<small>financia el pool de premios</small>', { c: 'teal', at: 1 }),
  box(1430, 380, 380, 170, 'Usuario<small>gana puntos y canjea gratis</small>', { c: 'amber', at: 2 }),
  wires(
    wire('M490 465 H770', { at: 1, flow: '1,1.4,green' }),
    wire('M1150 465 H1430', { at: 2, flow: '1,1.4,amber' }),
  ),
  txt(110, 650, 1700, 'Inspiración: <b>Pasito</b> premia pasos con canjes en comercios. Nosotros premiamos <span class="amb">el descanso digital</span>.', { at: 3, c: 'center' }),
);

S(6, 'Viabilidad comercial', '¿Quién paga y qué recibe cada uno?',
  row(110, 320, 1700, 96, '420px 620px 1fr', ['Cliente', 'Qué paga', 'Qué recibe'], { c: 'th', at: 0 }),
  row(110, 430, 1700, 110, '420px 620px 1fr', ['Comercio local', 'Suscripción mensual para publicar premios', 'Visibilidad, clientes nuevos, lugar en el mapa'], { at: 1 }),
  row(110, 550, 1700, 110, '420px 620px 1fr', ['Usuario', '<b class="gr">Nada</b>', 'Puntos por descansar y premios reales'], { at: 2 }),
  row(110, 670, 1700, 110, '420px 620px 1fr', ['Plataforma', 'Cubre costos de backend y mapa', 'Ingreso recurrente por comercio adherido'], { at: 3 }),
  txt(110, 830, 1700, 'Ingreso = <b>comercios × suscripción</b>. <span class="mu">El precio se define con los comercios del piloto.</span>', { at: 4, c: 'center' }),
);

S(6, 'Viabilidad comercial', 'Costos bajos por cómo está construida',
  box(110, 330, 380, 260, '<div style="font:800 34px var(--display);color:#136B4A">Backend chico</div><div style="font-weight:450;font-size:24px">Ktor y Postgres en Docker, desplegable en Render</div>', { c: 'card', at: 0 }),
  box(530, 330, 380, 260, '<div style="font:800 34px var(--display);color:#136B4A">Pocos datos</div><div style="font-weight:450;font-size:24px">Solo viajan puntos por día y canjes</div>', { c: 'card', at: 1 }),
  box(950, 330, 380, 260, '<div style="font:800 34px var(--display);color:#136B4A">Mapa</div><div style="font-weight:450;font-size:24px">Google Maps se cobra por uso: a validar antes del piloto</div>', { c: 'card', at: 2 }),
  box(1370, 330, 440, 260, '<div style="font:800 34px var(--display);color:#136B4A">Sin app del comercio</div><div style="font-weight:450;font-size:24px">Confirma con un PIN en el teléfono del cliente</div>', { c: 'card', at: 3 }),
  txt(110, 700, 1700, 'Sumar un comercio no cuesta desarrollo: <span class="amb">es una fila más en el catálogo</span>.', { at: 4, c: 'center' }),
);

S(6, 'Viabilidad comercial', 'Nadie premia el descanso digital',
  row(110, 320, 1700, 90, '520px 430px 1fr', ['Producto', 'Enfoque', 'Premia el descanso con canjes reales'], { c: 'th', at: 0 }),
  row(110, 424, 1700, 90, '520px 430px 1fr', ['Digital Wellbeing / Forest / One Sec', 'Estadísticas o bloqueo', '<b class="rd">No</b>'], { at: 1 }),
  row(110, 528, 1700, 90, '520px 430px 1fr', ['Pasito', 'Premia pasos con canjes en comercios', '<b class="amb">Sí, pero por caminar</b>'], { at: 2 }),
  row(110, 632, 1700, 90, '520px 430px 1fr', ['<b class="cy">Take a Break</b>', 'Detecta pausas sin esfuerzo y premia', '<b class="gr">Sí, por desconectarse</b>'], { at: 3, c: 'hot' }),
  txt(110, 780, 1700, 'La diferencia es <span class="amb">detectar sola la pausa</span> y conectarla con un premio del barrio.', { at: 4, c: 'center' }),
);

// ── 7. Impacto social · Valentín ────────────────────────────────────────
WHO = 'Valentín';
S(7, 'Impacto social', 'Tres beneficiarios, un mismo gesto',
  box(110, 330, 540, 270, '<div class="num">01</div><div>Usuario<small>más tiempo sin pantalla, con un premio concreto y gratis</small></div>', { c: 'card', at: 0 }),
  box(690, 330, 540, 270, '<div class="num">02</div><div>Comercio local<small>clientes nuevos, sobre todo en locales chicos o recién abiertos</small></div>', { c: 'card', at: 1 }),
  box(1270, 330, 540, 270, '<div class="num">03</div><div>Barrio<small>el canje lleva a la gente a comprar en la zona</small></div>', { c: 'card', at: 2 }),
  txt(110, 700, 1700, 'Desconectarse deja de ser un castigo: <b class="amb">es un incentivo positivo.</b>', { at: 3, c: 'big' }),
);

S(7, 'Impacto social', 'Indicadores para medir el impacto',
  row(110, 320, 1700, 90, '560px 620px 1fr', ['Indicador', 'Cómo se mide', 'Dónde sale el dato'], { c: 'th', at: 0 }),
  row(110, 424, 1700, 90, '560px 620px 1fr', ['Pausas válidas por usuario', 'Pausas que cumplen las reglas', 'Historial en la app'], { at: 1 }),
  row(110, 528, 1700, 90, '560px 620px 1fr', ['Racha de días activos', 'Días seguidos con pausa válida', 'Inicio y Actividad'], { at: 2 }),
  row(110, 632, 1700, 90, '560px 620px 1fr', ['Canjes confirmados', 'Canje con PIN del comercio', 'Backend, estado USED'], { at: 3 }),
  row(110, 736, 1700, 90, '560px 620px 1fr', ['Comercios con premios activos', 'Premios con stock disponible', 'Catálogo del backend'], { at: 4 }),
  txt(110, 860, 1700, 'Las metas se fijan con el piloto. <span class="mu">Hoy no hay datos reales de usuarios, y no los inventamos.</span>', { at: 5, c: 'center' }),
);

S(7, 'Impacto social', 'Privacidad por diseño',
  box(110, 360, 400, 260, '<div style="font:800 36px var(--display);color:#136B4A">Solo timestamps</div><div style="font-weight:450;font-size:24px">Cuándo se apaga y prende la pantalla</div>', { c: 'card', at: 0 }),
  box(540, 360, 400, 260, '<div style="font:800 36px var(--display);color:#136B4A">Ubicación puntual</div><div style="font-weight:450;font-size:24px">Aproximada y solo en primer plano</div>', { c: 'card', at: 1 }),
  box(970, 360, 400, 260, '<div style="font:800 36px var(--display);color:#136B4A">Nada a la nube</div><div style="font-weight:450;font-size:24px">Sin backup automático; al servidor no llegan horarios</div>', { c: 'card', at: 2 }),
  box(1400, 360, 410, 260, '<div style="font:800 36px var(--display);color:#136B4A">Token cifrado</div><div style="font-weight:450;font-size:24px">AES-GCM con clave del Keystore; sin logs</div>', { c: 'card', at: 3 }),
  txt(110, 720, 1700, 'Menos datos sensibles: <b class="amb">más confianza para el usuario.</b>', { at: 4, c: 'big' }),
);

// ── 8. Cierre · Juan y Abril ────────────────────────────────────────────
WHO = 'Juan';
S(8, 'Riesgos', 'Lo que todavía no está resuelto',
  row(110, 320, 1700, 90, '500px 560px 1fr', ['Riesgo', 'Estado hoy', 'Cómo lo resolvemos'], { c: 'th', at: 0 }),
  row(110, 424, 1700, 100, '500px 560px 1fr', ['Puntos calculados en el teléfono', 'El servidor confía, con tope de 240 por día', 'Play Integrity y verificación en el servidor'], { at: 1 }),
  row(110, 536, 1700, 100, '500px 560px 1fr', ['Pagos y suscripciones', 'Simulados con datos de ejemplo', 'Cobro real en el piloto'], { at: 2 }),
  row(110, 648, 1700, 100, '500px 560px 1fr', ['Probado solo en emulador', 'Ningún integrante tiene Android', 'Teléfonos reales, batería y TalkBack'], { at: 3 }),
  row(110, 760, 1700, 100, '500px 560px 1fr', ['Adopción de usuarios', 'Sin datos de uso real', 'Medir en un piloto de un barrio'], { at: 4 }),
);

S(8, 'Camino al mercado', 'Cuatro pasos',
  box(110, 360, 380, 280, '<div class="num">1</div><div>Piloto<small>1 o 2 comercios de un barrio</small></div>', { c: 'card', at: 0 }),
  box(530, 360, 380, 280, '<div class="num">2</div><div>Medir<small>canjes y pausas válidas por semana</small></div>', { c: 'card', at: 1 }),
  box(950, 360, 380, 280, '<div class="num">3</div><div>Precio<small>definir la suscripción con los comercios</small></div>', { c: 'card', at: 2 }),
  box(1370, 360, 440, 280, '<div class="num">4</div><div>Escalar<small>panel para comercios y verificación en el servidor</small></div>', { c: 'card', at: 3 }),
  wires(
    wire('M490 500 H530', { at: 1, flow: '1,1,green' }),
    wire('M910 500 H950', { at: 2, flow: '1,1,green' }),
    wire('M1330 500 H1370', { at: 3, flow: '1,1,green' }),
  ),
  txt(110, 700, 1700, 'Cada paso responde una pregunta: <span class="amb">¿lo usan?, ¿lo pagan?, ¿se puede escalar?</span>', { at: 4, c: 'center' }),
);

WHO = 'Abril';
S(8, 'Cierre', 'Bienestar para el usuario, clientes para el comercio',
  txt(110, 360, 520, '<span class="stat">$0</span><div class="mu" style="font-size:28px;margin-top:14px">lo que paga el usuario</div>', { at: 0 }),
  txt(700, 360, 520, '<span class="stat" data-count="4">0</span><div class="mu" style="font-size:28px;margin-top:14px">requisitos funcionales implementados</div>', { at: 1 }),
  txt(1290, 360, 520, '<span class="stat" data-count="6">0</span><div class="mu" style="font-size:28px;margin-top:14px">comercios de ejemplo, listos para un piloto</div>', { at: 2 }),
  txt(110, 700, 1700, 'Desconectarse deja de ser un castigo y <b class="amb">pasa a tener premio</b>.', { at: 3, c: 'big' }),
);

WHO = 'Todos';
S(8, '', '',
  txt(110, 380, 1700, '<span style="font:800 150px/1 var(--display);color:#0B3B2C">¿Preguntas?</span>', { at: 0 }),
  txt(110, 600, 1700, '<span class="mu" style="font-size:36px">Take a Break · Desarrollo de Aplicaciones I · UADE</span>', { at: 1, d: .2 }),
);
