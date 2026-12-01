# Discurso · Take a Break: presentación final (10 minutos)

**Clics.** Para pasar de diapositiva se aprieta `→` una vez. Dentro del texto, cada ▶ es otro `→`: apriétenlo justo antes de decir lo que sigue. Con `←` se retrocede un paso. `T` muestra un cronómetro y `F` pone pantalla completa.

**Quién habla.** Arriba a la derecha de cada diapositiva dice quién habla. La consigna pide que participen todos con su voz (voz sintética = desaprobado). Cada integrante habla en un solo bloque seguido, así cada uno puede grabar su parte por separado:

| Orden | Integrante | Qué cuenta | Diapositivas | Tiempo |
|---|---|---|---|---|
| 1 | Valentín | Problema, propuesta y funcionalidades (sobre los videos de la app) | 1–9 | 3:00 |
| 2 | Juan | Arquitectura, detección de pausas, backend y calidad | 10–16 | 2:35 |
| 3 | Joaquín | Viabilidad comercial, riesgos y próximos pasos | 17–19 | 1:15 |
| 4 | Abril | Impacto social, privacidad y cierre | 20–23 | 1:05 |

**Tiempos.** Unas 1050 palabras: a 140 palabras por minuto son 7:30, y con clics, animaciones y pases queda en unos 9:00. Ensayen con `T` encendido: si alguien se pasa, que recorte su parte y no la del siguiente.

**Pases.** Son tres cambios de voz. Cada uno termina nombrando a quien sigue, así al unir los videos el cambio se nota.

**Grabar por separado.** Cada uno abre el deck directo en su primera diapositiva: `index.html#1.0` (Valentín), `#10.0` (Juan), `#17.0` (Joaquín) y `#20.0` (Abril), y aprieta `F`. Graben pantalla y voz juntas, con `T` encendido para ver el tiempo. Dejen un segundo de silencio al empezar y al terminar, para que sea fácil cortar y unir. Lean el guion de su bloque tal cual, sobre todo la frase de pase del final.

**Los videos (diapositivas 5 a 8).** Son grabaciones de la app real en el emulador, sin sonido. Cada uno arranca solo al entrar a la diapositiva, más rápido que en vivo, y se queda quieto en la última imagen. Valentín habla encima: los ▶ de esas diapositivas van cuando el video llega a lo que dice el texto. Si el video va más lento que la voz, esperen a que llegue antes de apretar.

---

## 1 · Portada · Valentín
Buenas. Somos Valentín, Juan, Joaquín y Abril, y esto es Take a Break: una app que premia el tiempo lejos del celular con premios reales en comercios del barrio.

## 2 · Quién presenta qué · Valentín
Yo cuento el problema y qué hace la app; Juan, cómo está construida; Joaquín, si es un negocio; y Abril, el impacto social.

## 3 · Querer usar menos el celular no alcanza · Valentín
Mucha gente quiere usar menos el celular.
▶ Lo intenta y lo deja: las apps de screen time o de bloqueo se abandonan a los pocos días.
▶ Porque te muestran estadísticas o te bloquean, pero no te dan nada a cambio.
▶ Falta un incentivo positivo y tangible.

## 4 · El usuario no presiona nada · Valentín
Nuestra propuesta: el usuario deja el teléfono bloqueado y la app detecta la pausa sola.
▶ La valida con reglas de horario y duración.
▶ Cada minuto válido es un punto.
▶ Y los puntos se canjean en un comercio. No hay botón de empezar. Les muestro la app funcionando.

## 5 · Primer uso · Valentín
La primera vez, tres pantallas explican la idea y no hay nada que configurar.
▶ Se crea la cuenta con email, o con Google, una sola vez.
▶ Y la app pide un único permiso obligatorio, el acceso a datos de uso: con eso ve cuándo se bloquea la pantalla, nunca qué apps usás. Los avisos y la batería son recomendados.

## 6 · Inicio y Explorar · Valentín
Inicio muestra el saldo, la racha y las horas de la semana, con los premios que ya te alcanzan.
▶ En Explorar están los premios cercanos, ordenados por distancia. A la derecha está la versión con mapa: ya está programada, solo falta la clave de la API de Google Maps.
▶ Se filtran por lo que te alcanza o por tipo de comercio, hay buscador, y todo funciona sin conexión.

## 7 · Del premio al mostrador · Valentín
El detalle dice cuánto te queda después del canje, y se confirma manteniendo apretado.
▶ Aparece un código con QR que genera el servidor, con el brillo al máximo y la hora con segundos, para que no sirva una captura.
▶ El cajero escribe el PIN del local, sin instalar nada, y el canje queda como usado en Mis canjes.

## 8 · Actividad y avisos · Valentín
En Actividad está el historial por semana o por mes, y cada pausa muestra cuánto sumó y por qué.
▶ Cuando una pausa suma, llega un aviso que abre directo el premio que ya te alcanza.
▶ Y todo está pensado para usarse con una mano.

## 9 · Reglas · Valentín
Las reglas evitan premiar cualquier cosa. De 23 a 9 no suma: no premiamos dormir.
▶ Hay un mínimo de 30 o 45 minutos, un tope de 180 por pausa y de 240 puntos por día.
▶ Si había música o una llamada activa, no suma, porque no fue un descanso. Tampoco si se cambió la hora.
▶ Son parámetros, así que se ajustan sin tocar la lógica. Juan cuenta cómo está construida.

## 10 · Capas · Juan
Gracias. La app usa MVVM con Clean Architecture: la interfaz en Compose habla con un ViewModel.
▶ El ViewModel usa casos de uso, Kotlin puro, que dependen de interfaces de repositorio.
▶ Las implementaciones usan Room para la base local y Retrofit para la red.
▶ La regla clave: Room es la única fuente de verdad. La red actualiza Room y la pantalla se entera sola.

## 11 · Tres sincronizaciones · Juan
Hay tres tareas en segundo plano. La detección corre cada 15 minutos.
▶ Los puntos se mandan al servidor como un total por día, y el servidor confirma el saldo.
▶ El catálogo se actualiza cada 6 horas, solo con lo que cambió.
▶ Sin red, esperan. Lo único que exige conexión es el canje.

## 12 · Detección · Juan
La detección no corre todo el tiempo: WorkManager la despierta cada 15 minutos.
▶ Lee los eventos de pantalla que Android ya registra, desde el último punto que procesó.
▶ Valida las pausas con las reglas, calcula los puntos, los guarda y avisa.
▶ Como Android guarda esos eventos aunque la app esté cerrada, no se pierde ninguna pausa.

## 13 · Backend · Juan
El backend es una API en Ktor con Postgres. El acceso devuelve un JWT, y las contraseñas se guardan con bcrypt.
▶ La app baja el catálogo, solo con lo que cambió, y sube el total de puntos de cada día.
▶ Los canjes se crean con un UUID del teléfono y el comercio confirma con su PIN.
▶ Lo importante: las pausas y sus horarios nunca llegan al servidor.

## 14 · Un canje nunca se cobra dos veces · Juan
El usuario canjea un café: el servidor genera el código, que vence en 10 minutos.
▶ Si se corta la red y la app reintenta con el mismo UUID, el servidor devuelve el mismo canje sin descontar otra vez.
▶ Y si nadie lo usa, vence y los puntos vuelven. Sin red, no se descuenta nada.

## 15 · Concurrencia y seguridad · Juan
Si dos personas canjean el último stock, o el mismo saldo, a la vez, la base bloquea el registro: uno pasa y el otro recibe un error.
▶ El PIN tiene 5 intentos, y hay un test que verifica que las contraseñas nunca quedan en texto plano.

## 16 · Tests en cada pull request · Juan
Tenemos 229 tests unitarios, con el dominio al 100 % de cobertura.
▶ 17 tests instrumentados en el emulador y 79 en el backend.
▶ GitHub Actions corre todo en cada pull request, y 16 escenarios prueban cada regla con una situación real: cenar una hora suma 60; con música, cero.
▶ Y recorrimos la app entera en el emulador: 8 de 10 casos aprobados y 5 problemas corregidos. Joaquín cuenta si esto puede ser un negocio.

## 17 · Modelo de negocio · Joaquín
Gracias. El usuario no paga: el comercio paga una suscripción mensual, y con eso se financian los premios.
▶ El comercio gana visibilidad y clientes nuevos; el ingreso es comercios por suscripción.
▶ Es el modelo de Pasito, que premia pasos. Nosotros premiamos el descanso digital.

## 18 · Costos y competencia · Joaquín
Los costos son bajos: el backend es chico, el comercio no necesita una app y sumar uno es una fila en el catálogo. El mapa se cobra por uso; eso lo validamos en el piloto.
▶ Y el lugar está libre: las demás apps miden o bloquean, Pasito premia caminar, y nadie premia desconectarse.

## 19 · Riesgos y próximos pasos · Joaquín
Somos claros con lo que falta: los puntos se calculan en el teléfono, con un tope de 240 por día; lo resolvemos con Play Integrity. Los pagos están simulados, y solo la probamos en el emulador.
▶ El camino: un piloto con uno o dos comercios, medir, fijar el precio con ellos y recién ahí escalar. Abril cierra con el impacto.

## 20 · Impacto social · Abril
Gracias. Ganan tres: el usuario, que pasa menos tiempo en la pantalla y gana algo gratis; el comercio chico, que consigue clientes; y el barrio, porque la gente compra en la zona.
▶ Lo medimos con pausas válidas, rachas, canjes confirmados y comercios activos. Las metas las fijamos en el piloto: hoy no tenemos datos reales y no los vamos a inventar.

## 21 · Privacidad · Abril
Guardamos solo cuándo se prende y se apaga la pantalla, la ubicación es aproximada y solo con la app abierta, nada se sube a la nube y el token está cifrado.
▶ Menos datos sensibles, más confianza.

## 22 · Cierre · Abril
Para cerrar: el usuario paga cero pesos, los cuatro requisitos funcionales están implementados y hay seis comercios listos para un piloto.
▶ Con Take a Break, desconectarse deja de ser un castigo y pasa a tener premio.

## 23 · Gracias · Abril
Gracias por escucharnos.

---

## Si hay preguntas después del video (responde quien tenga el tema)

- **¿Por qué no cobrar al usuario?** (Joaquín) Porque el que más lo necesita es el que menos va a pagar por desconectarse. El negocio está en el comercio.
- **¿Cuánto cuesta la suscripción?** (Joaquín) No está definido: se fija con los comercios del piloto.
- **¿Se puede hacer trampa?** (Juan) Una app modificada puede informar hasta 240 puntos por día. Play Integrity y verificar en el servidor es trabajo futuro, y está documentado como limitación.
- **¿Por qué no el acelerómetro?** (Juan) No da información que los eventos de pantalla no den, y gasta batería.
- **¿Qué pasa si el comercio no entrega el premio?** (Juan) El canje queda activo hasta que se confirma con el PIN; si vence, los puntos vuelven.
- **¿Por qué inyección manual y no Hilt?** (Juan) Con un solo AppContainer alcanza para el tamaño de la app y evita generación de código.
- **¿Cómo lo probaron sin un Android?** (Juan) En el emulador de Android Studio, con un plan de 10 casos, y con tests de escenarios que simulan los eventos de Android.
- **¿Los videos son de la app real?** (Valentín) Sí: es la app corriendo en el emulador contra el backend local. Las pausas se simularon con la pantalla de diagnóstico de la versión debug, porque una pausa real tarda media hora.
- **¿Es accesible?** (Valentín) Botones de 56 dp y acciones abajo, al alcance del pulgar. La revisión con TalkBack en un teléfono real queda pendiente.
