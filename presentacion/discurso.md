# Discurso · Take a Break: viabilidad comercial e impacto social

**Clics.** Para pasar de diapositiva se aprieta `→` una vez. Dentro del texto, cada ▶ es otro `→`: apriétenlo justo antes de decir lo que sigue. Con `←` se retrocede un paso.

**Tiempos.** Estimados a 140 palabras por minuto, sin ensayo: unos 12 min en total.

**Orden de la presentación.** Problema → propuesta → viabilidad comercial → impacto social → riesgos → arquitectura (guía, si el tiempo alcanza) → cierre.

---

## Diapositiva 1 · Portada
Buenas. Somos el equipo de Take a Break. Hoy vamos a mostrar por qué esta app puede sostenerse como negocio y qué impacto social tiene, y después cómo está construida.

## Diapositiva 2 · Querer usar menos el celular no alcanza
La mayoría de las personas quiere usar menos el celular.
▶ El problema es que lo intentan y lo dejan. Las apps de screen time o de bloqueo se abandonan a los pocos días.
▶ Exigen esfuerzo y no dan nada a cambio: se sienten como un castigo.
▶ Lo que falta es un incentivo positivo y tangible.

## Diapositiva 3 · Las soluciones actuales miden o bloquean
Las herramientas que existen se dividen en dos grupos: las que muestran estadísticas y las que bloquean.
▶ Digital Wellbeing informa, pero no premia.
▶ Forest y One Sec bloquean o piden iniciar una sesión, y eso se vive como castigo.
▶ Take a Break hace lo que ninguna hace: detecta la pausa sola y la premia. Hoy es un prototipo, con comercios de ejemplo.
▶ Nadie premia el descanso. Eso es lo que cambiamos.

## Diapositiva 4 · El usuario no presiona nada
El usuario no tiene que acordarse de nada. El teléfono queda bloqueado, por ejemplo en la cena, y la app detecta la pausa usando los eventos de pantalla que ya registra el sistema.
▶ La pausa se valida con reglas de horario y de duración.
▶ Cada minuto válido vale un punto.
▶ Los puntos se canjean en un comercio.
▶ Sin botón de empezar: solo se ve el resultado.

## Diapositiva 5 · Una pausa termina en un café
Veamos un caso concreto. Martina deja el teléfono sobre la mesa durante la cena, sin tocarlo.
▶ Esa noche, la app registra la pausa.
▶ Un rato después llega la notificación: la pausa quedó validada y suma puntos.
▶ Al día siguiente pasa por el café y canjea su premio.
▶ El usuario gana algo tangible, y el local gana una cliente nueva.

## Diapositiva 6 · El usuario no paga, el comercio sí
Acá empieza la parte comercial. El modelo se inspira en Pasito, una app que premia pasos con canjes en comercios.
▶ El comercio local paga una suscripción mensual para publicar sus premios.
▶ La plataforma usa esa suscripción para financiar el pool de premios.
▶ El usuario gana puntos y canjea sin pagar nada.

## Diapositiva 7 · ¿Quién paga y qué recibe cada uno?
▶ El comercio paga y recibe visibilidad, clientes nuevos y aparecer en el mapa.
▶ El usuario no paga nada y recibe puntos y premios reales.
▶ La plataforma cubre sus costos con las suscripciones y tiene un ingreso recurrente por cada comercio adherido.

## Diapositiva 8 · Ingreso = comercios × suscripción
El cálculo es simple: cada comercio adherido paga su suscripción mensual.
▶ Multiplicamos la cantidad de comercios por el precio de la suscripción.
▶ Ese resultado es el ingreso mensual. En el prototipo no hay pagos reales: se simulan con datos semilla.
▶ Hoy el backend tiene seis comercios de ejemplo.
▶ Cada usuario puede acumular hasta 240 puntos por día.
▶ Y cada punto equivale a un minuto válido de pausa.

> **Dato a completar antes de presentar:** precio de la suscripción mensual. Está marcado como “a definir” en la diapositiva.

## Diapositiva 9 · Costos bajos, y la detección no pesa en el servidor
▶ El backend es Ktor con Postgres, desplegable en Docker o en Render.
▶ El servidor no recibe pausas, solo puntos por día. Eso reduce datos y costo.
▶ El mapa usa Google Maps SDK, que se cobra por uso. Lo validamos antes de un piloto.
▶ La detección corre con WorkManager cada 15 minutos, sin procesos 24/7. Por eso casi no gasta batería.

## Diapositiva 10 · Nadie premia el descanso digital
▶ Digital Wellbeing, Forest y One Sec no entregan premios reales.
▶ Pasito premia con canjes, pero por caminar.
▶ Take a Break premia por desconectarse, con canjes en comercios locales.
▶ La diferencia no es la idea: es detectar sola la pausa y conectarla con un premio local.

## Diapositiva 11 · Tres beneficiarios, un mismo gesto
▶ El usuario gana menos pantalla y un premio concreto.
▶ El comercio local gana clientes nuevos. Sobre todo le sirve a los locales chicos o recién abiertos.
▶ El barrio gana, porque el canje lleva a la gente a comprar en la zona.

## Diapositiva 12 · Reglas que premian el descanso, no el insomnio
Antes de hablar de impacto, hay que hablar de abuso. De 23 h a 9 h no se suman minutos. Nadie gana puntos por dormir.
▶ Un mínimo de 30 minutos en semana y de 45 en fin de semana.
▶ Cada pausa suma hasta 180 minutos válidos.
▶ Y el tope diario es de 240 puntos.
▶ Estas reglas están en el código, en BreakRulesConfig.

## Diapositiva 13 · Indicadores para medir el impacto
Si el piloto arranca, medimos cinco cosas.
▶ Pausas válidas por usuario, desde el historial de la app.
▶ Racha de días activos.
▶ Canjes confirmados con el PIN del comercio, desde el backend.
▶ Comercios con premios activos.
▶ Las metas se definen con el piloto. Hoy no tenemos datos reales de usuarios, y no vamos a inventarlos.

## Diapositiva 14 · Privacidad por diseño
▶ La app guarda solo timestamps de pantalla.
▶ La ubicación se pide únicamente en primer plano, cuando el usuario abre el mapa.
▶ Y el servidor nunca recibe horarios de pausa. Menos datos sensibles, más confianza.

## Diapositiva 15 · Lo que todavía no está resuelto
Somos claros con los riesgos.
▶ Los puntos se calculan en el teléfono. El servidor confía, con el tope de 240 por día. Verificar las pausas del lado del servidor es trabajo futuro.
▶ Los pagos y las suscripciones están simulados. El cobro real va en el piloto.
▶ Los comercios no tienen panel propio: hoy el equipo carga los premios.
▶ La adopción de usuarios no está medida. Eso se mide en un piloto de un barrio.

## Diapositiva 16 · Camino al mercado, en cuatro pasos
▶ Primero, un piloto con uno o dos comercios de un barrio.
▶ Después, medir canjes y pausas válidas por semana.
▶ Luego, definir el precio de la suscripción con los comercios.
▶ Y por último, escalar con un panel para comercios y la verificación en el servidor.

## Diapositiva 17 · Capas que apuntan hacia el dominio
Ahora la arquitectura, en tres minutos. Está en capas, con MVVM y Clean Architecture. La primera es la UI en Compose.
▶ Compose habla con un ViewModel, que expone un StateFlow.
▶ El ViewModel usa casos de uso, que son Kotlin puro y viven en el dominio.
▶ Los casos de uso dependen de interfaces de repositorio, y esas interfaces las implementan los repositorios.
▶ Los repositorios usan Room y Retrofit.
▶ Room es la única fuente de verdad: la red actualiza Room, y la UI se entera por Flow.

## Diapositiva 18 · Detección sin un proceso corriendo 24/7
▶ WorkManager despierta cada 15 minutos.
▶ BreakSyncWorker lee los eventos nuevos desde el último checkpoint.
▶ UsageStatsManager entrega el registro de pantalla que ya mantiene el sistema.
▶ SyncBreaks valida las reglas y calcula los puntos.
▶ Room guarda el resultado, y si sumó puntos, la app avisa con una notificación.

## Diapositiva 19 · Backend: solo puntos y canjes
▶ La app se conecta con Retrofit y un AuthInterceptor.
▶ El acceso es con Google o con email, y devuelve un JWT.
▶ GET /rewards trae el catálogo, solo con los cambios desde la última sincronización.
▶ POST /points/daily recibe el total de puntos por día.
▶ POST /redemptions crea el canje con un UUID, así los reintentos no duplican.
▶ Y el comercio confirma la entrega con su PIN.

## Diapositiva 20 · Canje offline-first
Esto muestra el canje con conexión, sin conexión y al volver la red. Con conexión, el canje se hace al instante.
▶ Con conexión, el servidor responde 201 y genera el código.
▶ Sin conexión, el canje no llega al servidor, y no se descuentan puntos.
▶ El canje queda pendiente y guardado en Room, hasta que vuelva la red.
▶ Al volver la conexión, la app reenvía el canje. El servidor genera el código y valida stock y saldo.
▶ Con el mismo UUID, así un reintento no duplica el canje.
▶ Si ya existía, el servidor responde 200 y no lo duplica. Por eso un canje nunca se cobra dos veces.

> La diapositiva tiene 6 clics: uno por cada línea de la terminal y cada texto que aparece con ella.

## Diapositiva 21 · Stack y decisiones
▶ Kotlin con Compose, por la UI declarativa para carga, vacío, error y offline.
▶ Room, para la persistencia local y el offline-first.
▶ WorkManager, para tareas periódicas sin proceso permanente.
▶ Ktor con Exposed y Postgres, para la API y el libro de puntos.
▶ Google o email con JWT, y sesión cifrada en el teléfono.

## Diapositiva 22 · Bienestar para el usuario, clientes para el comercio
Para cerrar, tres números. El usuario paga cero pesos.
▶ El tope diario de 240 puntos evita el abuso.
▶ Y seis comercios de ejemplo están listos para un piloto.
▶ Desconectarse deja de ser un castigo y pasa a tener premio.

## Diapositiva 23 · Preguntas
Gracias por su atención.
▶ Quedamos disponibles para preguntas.

---

## Si preguntan

- **¿Quién paga el sistema?** El comercio, con una suscripción mensual. El usuario nunca paga. Esa suscripción financia los premios.
- **¿Por qué no cobrar al usuario?** Porque el usuario que más lo necesita es el que menos está dispuesto a pagar por desconectarse. El negocio está en el comercio.
- **¿Cuánto cuesta la suscripción?** Todavía no está definido. Se fija con los comercios en el piloto.
- **¿El usuario puede hacer trampa dejando el celular quieto?** Sí, hoy el servidor confía en los puntos del teléfono, con tope de 240 por día. Verificar las pausas del lado del servidor es trabajo futuro, y lo dejamos documentado como limitación.
- **¿Por qué no usar el acelerómetro?** Evaluamos que no aporta una señal que los eventos de pantalla no den, y gasta batería.
- **¿Por qué no geofencing ni ubicación en segundo plano?** Es un permiso sensible y el caso central no lo necesita. El mapa usa ubicación solo en primer plano.
- **¿Qué pasa si el comercio no cumple el canje?** El canje tiene un PIN que confirma la entrega. Si el canje está vencido o rechazado, el servidor lo marca así.
- **¿Qué tan probado está el concepto?** Pasito demostró que premiar una conducta saludable con canjes en comercios funciona. Nuestra hipótesis es que premiar la desconexión tiene la misma lógica, y eso se valida en el piloto.
