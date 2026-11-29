# Discurso · Take a Break: presentación final

**Clics.** Para pasar de diapositiva se aprieta `→` una vez. Dentro del texto, cada ▶ es otro `→`: apriétenlo justo antes de decir lo que sigue. Con `←` se retrocede un paso. `T` muestra un cronómetro y `F` pone pantalla completa.

**Quién habla.** Arriba a la derecha de cada diapositiva dice quién habla. La consigna pide que participen todos con su voz (voz sintética = desaprobado), así que cada integrante tiene dos partes:

| Integrante | Primera parte | Segunda parte | Tiempo aprox. |
|---|---|---|---|
| Abril | Problema, propuesta y funcionalidades (1–10) | Cierre (34) | 4 min |
| Joaquín | Arquitectura de la app y calidad (11–15) | Viabilidad comercial (25–28) | 4 min |
| Valentín | Detección de pausas y pruebas (16–19) | Impacto social y privacidad (29–31) | 3:30 min |
| Juan | Backend (20–24) | Riesgos y camino al mercado (32–33) | 3:30 min |

**Tiempos.** Estimados a 140 palabras por minuto, sin ensayo: unos 15 min en total. Si hay que recortar, las primeras candidatas son la 4 (Martina), la 13 (stack) y la 28 (competencia).

**Pases.** Cada uno termina su parte nombrando a quien sigue (“…y de cómo está construida les cuenta Joaquín”). Así el cambio de voz se nota y no hay silencios.

---

## 1 · Portada · Abril
Buenas. Somos Abril, Joaquín, Valentín y Juan, y esto es Take a Break: una app que premia el tiempo que pasás lejos del celular con premios reales en comercios del barrio.

## 2 · Quién presenta qué · Abril
Nos dividimos así: yo cuento el problema y qué hace la app; Joaquín, la arquitectura y la viabilidad comercial; Valentín, cómo detectamos las pausas y el impacto social; y Juan, el backend y los riesgos.

## 3 · Querer usar menos el celular no alcanza · Abril
Mucha gente quiere usar menos el celular.
▶ El problema es que lo intenta y lo deja: las apps de screen time o de bloqueo se abandonan a los pocos días.
▶ Y es lógico: Digital Wellbeing te muestra cuánto lo usaste, Forest y One Sec te bloquean. Ninguna te da nada a cambio.
▶ Lo que falta es un incentivo positivo y tangible.

## 4 · El usuario no presiona nada · Abril
Nuestra propuesta: el usuario no tiene que acordarse de nada. Deja el teléfono bloqueado, por ejemplo en la cena, y la app detecta la pausa sola.
▶ La valida con reglas de horario y duración.
▶ Cada minuto válido vale un punto.
▶ Y los puntos se canjean en un comercio.
▶ No hay botón de “empezar pausa”: solo se ve el resultado.

## 5 · Una pausa termina en un café · Abril
Un caso concreto. Martina deja el teléfono en la mesa durante la cena.
▶ A las 21:30 lo deja, sin tocar nada.
▶ Un rato después le llega la notificación: la pausa quedó validada y sumó puntos.
▶ Al otro día pasa por el café y muestra el código.
▶ Ella gana algo tangible, y el local gana una cliente nueva.

## 6 · Primer uso en tres pantallas · Abril
Ahora, las funcionalidades. La primera vez, la app explica la idea en tres pasos que no vuelven a aparecer.
▶ Se entra con Google o con email. La sesión queda guardada cifrada en el teléfono.
▶ Y pide dos permisos: el acceso a datos de uso, que es lo que permite detectar las pausas, y las notificaciones. Si el usuario los rechaza, la app no se rompe: sigue mostrando premios y le explica cómo darlos.

## 7 · Inicio · Abril
Inicio responde dos preguntas: cuánto tengo y cuánto me falta. Arriba está la tarjeta de puntos, con el saldo, los minutos de hoy y lo que todavía falta confirmar con el servidor.
▶ Después, la meta: la app sugiere un premio y muestra cuánto tiempo de break falta para llegar.
▶ La racha de días seguidos y las horas de la semana lejos del celular.
▶ Y abajo, lo que ya me alcanza hoy, a un toque.

## 8 · Explorar · Abril
En Explorar están los premios. Hay mapa y lista ordenada por distancia; si el usuario no da la ubicación, se ordena de la A a la Z. La ubicación se pide solo en esta pantalla.
▶ Hay un buscador que ignora las tildes: “cafe” encuentra “Café Pausa”.
▶ Chips para ver solo lo que me alcanza o un tipo de comercio: café, librería, heladería, bienestar.
▶ Y funciona sin conexión, porque el catálogo vive en el teléfono y se actualiza solo.

## 9 · Del premio al mostrador · Abril
El canje. El detalle del premio muestra los datos del comercio y te dice cuánto te queda o cuánto te falta.
▶ Al canjear aparece el código: con QR, en grande, con el brillo al máximo y la hora con segundos, para que nadie pueda mostrar una captura vieja.
▶ En el local, el cajero escribe el PIN del comercio en el teléfono del cliente. El comercio no necesita instalar nada.
▶ Y en Mis canjes quedan los activos arriba y los anteriores abajo.

## 10 · Actividad, avisos y diseño para una mano · Abril
En Actividad está el historial por día, y cada pausa que no sumó dice por qué: muy corta, horario de descanso, había música.
▶ Cuando una pausa suma, llega un aviso que abre directo Inicio, el premio o el código.
▶ Diseñamos para una mano, siguiendo la ley de Fitts: las acciones principales van abajo, en botones grandes, al alcance del pulgar.
▶ Y cada pantalla tiene sus estados de carga, vacío, error y sin conexión, todos diseñados en Figma.
De cómo está construido todo esto les cuenta Joaquín.

## 11 · Capas que apuntan hacia el dominio · Joaquín
Gracias, Abril. La app usa MVVM con Clean Architecture. La interfaz está hecha en Jetpack Compose.
▶ Cada pantalla habla con un ViewModel, que expone su estado como un StateFlow.
▶ El ViewModel usa casos de uso, que son Kotlin puro y viven en el dominio.
▶ Los casos de uso dependen de interfaces de repositorio, no de implementaciones.
▶ Y esas implementaciones usan Room para la base local y Retrofit para la red.
▶ La regla más importante: Room es la única fuente de verdad. La red actualiza Room, Room avisa por Flow, y la pantalla se actualiza sola.

## 12 · Seis paquetes · Joaquín
Eso se refleja en el código en seis paquetes. ui tiene las pantallas, los componentes del sistema de diseño y la navegación.
▶ presentation, los ViewModels y el estado de cada pantalla: carga, contenido, vacío, error y offline.
▶ domain es el corazón: modelos, reglas de pausas y casos de uso, sin ninguna dependencia de Android. Por eso se puede testear entero en la JVM.
▶ data tiene Room, DataStore, Retrofit y los repositorios.
▶ platform, todo lo que toca el sistema: workers, eventos de uso, notificaciones y ubicación.
▶ Y di arma las dependencias a mano, sin framework.

## 13 · Tres sincronizaciones · Joaquín
Hay tres tareas en segundo plano, cada una con su ritmo.
▶ BreakSyncWorker corre cada 15 minutos, lee los bloqueos y valida las pausas. Valentín lo va a contar en detalle.
▶ PointsSyncWorker manda al servidor el total de puntos de cada día y guarda el saldo que el servidor confirma.
▶ CatalogSyncWorker trae cada 6 horas solo los premios que cambiaron.
▶ Sin red, cada una espera a que vuelva. Lo único que exige conexión es el canje.

## 14 · Stack y decisiones · Joaquín
El stack, y por qué lo elegimos.
▶ Kotlin con Compose, porque la UI declarativa hace simple mostrar cada estado.
▶ Room y DataStore, la base del offline-first.
▶ WorkManager y UsageStatsManager, para detectar pausas sin sensores ni un proceso corriendo todo el tiempo.
▶ Retrofit con kotlinx.serialization para la API, con el token agregado en cada pedido.
▶ Y Maps Compose, Credential Manager y ZXing para el mapa, el acceso con Google y el QR.

## 15 · Tests en cada pull request · Joaquín
Sobre la calidad: la app tiene 229 tests unitarios que corren en la JVM.
▶ El dominio tiene 100 % de cobertura, y el CI falla si baja del 80 %.
▶ 17 tests instrumentados prueban Room y los workers en el emulador.
▶ Y el backend tiene 79 tests propios.
▶ Las pantallas principales se prueban con Robolectric, y cada test guarda una captura para compararla con el diseño de Figma.
▶ Trabajamos con una rama por tarea y pull request a dev; GitHub Actions corre todo en cada PR.
Cómo detectamos las pausas, se los cuenta Valentín.

## 16 · Detección sin un proceso corriendo 24/7 · Valentín
Gracias, Joaquín. La detección es lo central de la app, y no corre todo el tiempo. WorkManager la despierta cada 15 minutos.
▶ BreakSyncWorker lee los eventos nuevos desde el último punto que procesó.
▶ Esos eventos los da UsageStatsManager: es el registro de pantalla que Android ya guarda.
▶ SyncBreaks arma las pausas, aplica las reglas y calcula los puntos.
▶ Room guarda el resultado y, si sumó, la app avisa.
▶ Como Android guarda los eventos aunque la app esté cerrada, no se pierde ninguna pausa. Y como cada pausa se identifica por su hora de inicio, leerla dos veces no la duplica.

## 17 · Reglas · Valentín
Las reglas evitan que la app premie cualquier cosa. De 23 a 9 no se suman minutos: no premiamos dormir.
▶ Hay un mínimo de 30 minutos en días hábiles y 45 el fin de semana.
▶ Una pausa suma como mucho 180 minutos.
▶ Y el tope diario es de 240 puntos.
▶ Si otra app estuvo activa la mitad de la pausa o más, como música o una llamada, no suma, porque no fue un descanso.
▶ Y si se cambia la hora del teléfono durante la pausa, tampoco suma.
▶ Todo está en BreakRulesConfig como parámetros, así que se ajusta sin tocar la lógica.

## 18 · Escenarios · Valentín
Cada regla la probamos con la situación real que la motiva.
▶ Cenar una hora con el teléfono en la mesa: más 60.
▶ Si una notificación prende la pantalla pero no desbloquea, la pausa sigue.
▶ Leer de 22:30 a 23:45 suma solo hasta las 23: más 30.
▶ Poner música y bloquear: cero.
▶ Olvidarse el teléfono 5 horas: se corta en 180.
▶ Son 16 escenarios en ScenariosTest, que van desde los eventos de Android hasta los puntos y corren en el CI.

## 19 · Recorrido en el emulador · Valentín
Además, recorrimos la app entera en el emulador con un plan de 10 casos, de la instalación al canje.
▶ 8 casos aprobados, y los otros 2 quedan cubiertos por tests automáticos.
▶ El recorrido encontró 5 problemas, y los corregimos.
▶ Por ejemplo: sin bloqueo de pantalla Android no avisaba los bloqueos, así que ahora usamos el apagado de pantalla; y la copia de seguridad de Android subía las pausas a la nube, así que la desactivamos.
Del servidor se encarga Juan.

## 20 · Una API chica · Juan
Gracias, Valentín. El backend es deliberadamente chico. La app habla con él por Retrofit, con el token en cada pedido.
▶ La API está hecha en Ktor con Exposed, en Kotlin.
▶ Y guarda en Postgres usuarios, comercios, premios, puntos y canjes.
▶ Lo importante: las pausas y sus horarios nunca llegan al servidor. Solo el total de puntos de cada día.
▶ Al arrancar crea las tablas y carga seis comercios de ejemplo, y se levanta entero con un solo docker compose.

## 21 · Siete endpoints · Juan
Son siete endpoints. Acceso con Google o con email: verifica la identidad y devuelve un JWT. Las contraseñas se guardan con bcrypt.
▶ GET rewards trae el catálogo, y con since solo lo que cambió, incluidas las bajas.
▶ POST points daily recibe el total de cada día, entre 0 y 240, y devuelve el saldo.
▶ POST redemptions crea el canje con un UUID que genera el teléfono.
▶ El comercio confirma la entrega con su PIN.
▶ Y se puede consultar el estado de un canje.
▶ Todo lo de puntos y canjes exige token, y los errores siempre tienen el mismo formato.

## 22 · Libro de puntos · Juan
El saldo lo define el servidor. La app manda los puntos de cada día…
▶ …y el servidor responde con el saldo. El saldo no se guarda aparte: es la suma de créditos, débitos y devoluciones.
▶ Si la app reintenta el mismo día, se queda con el mayor valor, así que no suma dos veces.
▶ Y rechaza más de 240 puntos, un día futuro o uno de hace más de 10 días.

## 23 · Un canje nunca se cobra dos veces · Juan
El canje. El usuario canjea un café de 60 puntos.
▶ El servidor responde 201 con un código que vence en 10 minutos.
▶ Si se corta la red y la app reintenta, manda el mismo UUID…
▶ …y el servidor devuelve el mismo canje sin descontar de nuevo. Eso es idempotencia. El código lo genera el servidor, que valida stock y saldo.
▶ Sin conexión, la app avisa y no se descuenta nada.
▶ Y si nadie lo usa en 10 minutos, vence y los puntos vuelven. El código evita letras que se confunden al dictarlas, como 0 y O.

## 24 · Concurrencia y seguridad · Juan
Dos casos de concurrencia. Si dos personas canjean el último stock a la vez, el premio se bloquea en la base y una recibe 201 y la otra 409.
▶ Lo mismo con el saldo: dos canjes simultáneos no pueden gastar los mismos puntos.
▶ El PIN del comercio tiene 5 intentos, y un canje rechazado sigue contando para el stock, así nadie prueba PINs sin límite.
▶ Y las contraseñas nunca se guardan en texto plano: hay un test que lo verifica.
Si esto puede ser un negocio, se los cuenta Joaquín.

## 25 · El usuario no paga, el comercio sí · Joaquín
El modelo de negocio. El comercio local paga una suscripción mensual para publicar sus premios.
▶ La plataforma usa esa suscripción para financiar el pool de premios.
▶ Y el usuario gana puntos y canjea sin pagar nada.
▶ La inspiración es Pasito, que premia pasos con canjes en comercios. Nosotros premiamos el descanso digital.

## 26 · ¿Quién paga y qué recibe? · Joaquín
▶ El comercio paga, y recibe visibilidad, clientes nuevos y un lugar en el mapa.
▶ El usuario no paga nada, y recibe premios reales.
▶ La plataforma cubre sus costos y tiene un ingreso recurrente por cada comercio.
▶ El ingreso es comercios por suscripción. El precio lo definimos con los comercios del piloto.

## 27 · Costos bajos · Joaquín
Los costos son bajos por cómo está construida. El backend es chico, en Docker, desplegable en Render.
▶ Viajan pocos datos: puntos por día y canjes.
▶ El mapa de Google se cobra por uso; eso lo validamos antes del piloto.
▶ Y el comercio no necesita una app: confirma con un PIN.
▶ Sumar un comercio no cuesta desarrollo: es una fila más en el catálogo.

## 28 · Nadie premia el descanso digital · Joaquín
▶ Digital Wellbeing, Forest y One Sec no dan premios reales.
▶ Pasito sí, pero por caminar.
▶ Take a Break premia por desconectarse.
▶ La diferencia es detectar la pausa sola y conectarla con un premio del barrio.
Del impacto social vuelve a hablar Valentín.

## 29 · Tres beneficiarios · Valentín
El impacto tiene tres beneficiarios. El usuario pasa más tiempo sin pantalla y gana un premio concreto, gratis.
▶ El comercio local gana clientes nuevos, sobre todo los chicos o recién abiertos.
▶ Y el barrio gana, porque el canje lleva a la gente a comprar en la zona.
▶ Desconectarse deja de ser un castigo y pasa a ser un incentivo positivo.

## 30 · Indicadores · Valentín
Para medirlo proponemos cuatro indicadores.
▶ Pausas válidas por usuario.
▶ Racha de días activos.
▶ Canjes confirmados con el PIN del comercio.
▶ Comercios con premios activos.
▶ Las metas se fijan con el piloto. Hoy no tenemos datos de usuarios reales, y no los vamos a inventar.

## 31 · Privacidad por diseño · Valentín
Una app que mira cuándo usás el teléfono tiene que cuidar mucho la privacidad. Guardamos solo cuándo se prende y se apaga la pantalla.
▶ La ubicación es aproximada y solo cuando la app está abierta.
▶ Nada va a la nube: desactivamos el backup automático y al servidor no llegan horarios.
▶ Y el token está cifrado con una clave del Keystore, sin logs.
▶ Menos datos sensibles, más confianza.
Juan cierra con los riesgos.

## 32 · Lo que todavía no está resuelto · Juan
Somos claros con lo que falta.
▶ Los puntos se calculan en el teléfono y el servidor confía, con un tope de 240 por día. Lo resolvemos con Play Integrity y verificación en el servidor.
▶ Los pagos están simulados: el cobro real va en el piloto.
▶ La probamos solo en el emulador, porque ninguno tiene Android: faltan teléfonos reales, batería y TalkBack.
▶ Y la adopción no está medida: eso se mide en un piloto de un barrio.

## 33 · Camino al mercado · Juan
El camino tiene cuatro pasos. Primero, un piloto con uno o dos comercios de un barrio.
▶ Después, medir canjes y pausas válidas por semana.
▶ Con eso, definir el precio con los comercios.
▶ Y recién ahí escalar, con un panel para comercios y verificación en el servidor.
▶ Cada paso responde una pregunta: ¿lo usan?, ¿lo pagan?, ¿se puede escalar?
Abril cierra.

## 34 · Cierre · Abril
Para cerrar, tres números. El usuario paga cero pesos.
▶ Los cuatro requisitos funcionales están implementados.
▶ Y hay seis comercios de ejemplo listos para un piloto.
▶ Con Take a Break, desconectarse deja de ser un castigo y pasa a tener premio.

## 35 · Preguntas · Todos
Gracias.
▶ ¿Preguntas?

---

## Si preguntan (responde quien tenga el tema)

- **¿Quién paga el sistema?** (Joaquín) El comercio, con una suscripción mensual. El usuario nunca paga.
- **¿Por qué no cobrar al usuario?** (Joaquín) Porque el que más lo necesita es el que menos va a pagar por desconectarse. El negocio está en el comercio.
- **¿Cuánto cuesta la suscripción?** (Joaquín) No está definido: se fija con los comercios del piloto.
- **¿Se puede hacer trampa?** (Juan) Una app modificada puede informar hasta 240 puntos por día. Play Integrity y verificar en el servidor es trabajo futuro, y está documentado como limitación.
- **¿Por qué no el acelerómetro?** (Valentín) No da información que los eventos de pantalla no den, y gasta batería.
- **¿Y si no hay red al canjear?** (Juan) La app avisa y no descuenta nada. El código lo tiene que generar el servidor, que valida stock y saldo.
- **¿Qué pasa si el comercio no entrega el premio?** (Juan) El canje queda activo hasta que se confirma con el PIN; si vence, los puntos vuelven.
- **¿Por qué inyección manual y no Hilt?** (Joaquín) Con un solo AppContainer alcanza para el tamaño de la app y evita generación de código.
- **¿Cómo lo probaron sin un Android?** (Valentín) En el emulador de Android Studio, con un plan de 10 casos, y con tests de escenarios que simulan los eventos de Android.
- **¿Es accesible?** (Abril) Botones de 56 dp y acciones abajo, al alcance del pulgar. La revisión con TalkBack en un teléfono real queda pendiente.
