# Discurso · Take a Break: presentación final (10 minutos)

**Clics.** Para pasar de diapositiva se aprieta `→` una vez. Dentro del texto, cada ▶ es otro `→`: apriétenlo justo antes de decir lo que sigue. Con `←` se retrocede un paso. `T` muestra un cronómetro y `F` pone pantalla completa.

**Quién habla.** Arriba a la derecha de cada diapositiva dice quién habla. La consigna pide que participen todos con su voz (voz sintética = desaprobado). Cada integrante habla en un solo bloque seguido, así cada uno puede grabar su parte por separado:

| Orden | Integrante | Qué cuenta | Diapositivas | Tiempo |
|---|---|---|---|---|
| 1 | Abril | Problema y funcionalidades | 1–8 | 2:15 |
| 2 | Joaquín | Arquitectura, calidad y viabilidad comercial | 9–13 | 1:55 |
| 3 | Valentín | Detección, pruebas, impacto social y privacidad | 14–18 | 2:00 |
| 4 | Juan | Backend, riesgos, próximos pasos y cierre | 19–24 | 1:55 |

**Tiempos.** Unas 1150 palabras: a 140 palabras por minuto son 8:15, y con clics, animaciones y pases queda en unos 9:30. Ensayen con `T` encendido: si alguien se pasa, que recorte su parte y no la del siguiente.

**Pases.** Son solo tres cambios de voz. Cada uno termina nombrando a quien sigue, así al unir los videos el cambio se nota.

**Grabar por separado.** Cada uno abre el deck directo en su primera diapositiva: `index.html#1.0` (Abril), `#9.0` (Joaquín), `#14.0` (Valentín) y `#19.0` (Juan), y aprieta `F`. Graben pantalla y voz juntas, con `T` encendido para ver el tiempo. Dejen un segundo de silencio al empezar y al terminar, para que sea fácil cortar y unir. Lean el guion de su bloque tal cual, sobre todo la frase de pase del final.

---

## 1 · Portada · Abril
Buenas. Somos Abril, Joaquín, Valentín y Juan, y esto es Take a Break: una app que premia el tiempo lejos del celular con premios reales en comercios del barrio.

## 2 · Quién presenta qué · Abril
Yo cuento el problema y qué hace la app; Joaquín, la arquitectura y el negocio; Valentín, la detección de pausas y el impacto; y Juan, el backend, los riesgos y el cierre.

## 3 · Querer usar menos el celular no alcanza · Abril
Mucha gente quiere usar menos el celular.
▶ Lo intenta y lo deja: las apps de screen time o de bloqueo se abandonan a los pocos días.
▶ Porque te muestran estadísticas o te bloquean, pero no te dan nada a cambio.
▶ Falta un incentivo positivo y tangible.

## 4 · El usuario no presiona nada · Abril
Nuestra propuesta: el usuario deja el teléfono bloqueado y la app detecta la pausa sola.
▶ La valida con reglas de horario y duración.
▶ Cada minuto válido es un punto.
▶ Y los puntos se canjean en un comercio. No hay botón de empezar.

## 5 · Primer uso · Abril
La primera vez, la app explica la idea en tres pasos y se entra con Google o con email.
▶ Pide un solo permiso obligatorio, el acceso a datos de uso, que es lo que permite detectar las pausas. Los avisos y la batería son recomendados, y sin ellos la app sigue funcionando.

## 6 · Inicio y Explorar · Abril
Inicio muestra el saldo, la racha, las horas de la semana y los premios que ya te alcanzan.
▶ En Explorar están los premios cercanos, ordenados por distancia.
▶ Hay buscador y filtros por lo que me alcanza o por tipo de comercio, y todo funciona sin conexión.

## 7 · Del premio al mostrador · Abril
El detalle del premio dice cuánto te queda o cuánto te falta.
▶ Al canjear aparece un código con QR, con el brillo al máximo y la hora con segundos, para que no sirva una captura. El cajero confirma con el PIN del local, sin instalar nada.
▶ Y en Mis canjes quedan ordenados por estado.

## 8 · Actividad y avisos · Abril
En Actividad está el historial por semana o por mes, y cada pausa muestra cuánto sumó y por qué.
▶ Cuando una pausa suma, llega un aviso que abre directo la pantalla que corresponde.
▶ Y todo está pensado para usarse con una mano. De cómo está construida les cuenta Joaquín.

## 9 · Capas · Joaquín
Gracias. La app usa MVVM con Clean Architecture: la interfaz en Compose habla con un ViewModel.
▶ El ViewModel usa casos de uso, Kotlin puro, que dependen de interfaces de repositorio.
▶ Las implementaciones usan Room para la base local y Retrofit para la red.
▶ La regla clave: Room es la única fuente de verdad. La red actualiza Room y la pantalla se entera sola.

## 10 · Tres sincronizaciones · Joaquín
Hay tres tareas en segundo plano. La detección corre cada 15 minutos; Valentín la cuenta en un momento.
▶ Los puntos se mandan al servidor como un total por día, y el servidor confirma el saldo.
▶ El catálogo se actualiza cada 6 horas, solo con lo que cambió.
▶ Sin red, esperan. Lo único que exige conexión es el canje.

## 11 · Tests · Joaquín
Tenemos 229 tests unitarios, con el dominio al 100 % de cobertura.
▶ 17 tests instrumentados en el emulador y 79 en el backend.
▶ Y GitHub Actions corre todo en cada pull request: si la cobertura baja del 80 %, el PR no pasa. Ahora, ¿esto puede ser un negocio?

## 12 · Modelo de negocio · Joaquín
El usuario no paga: el comercio paga una suscripción mensual, y con eso se financian los premios.
▶ El comercio gana visibilidad y clientes nuevos; el ingreso es comercios por suscripción.
▶ Es el modelo de Pasito, que premia pasos. Nosotros premiamos el descanso digital.

## 13 · Costos y competencia · Joaquín
Los costos son bajos: el backend es chico, el comercio no necesita una app y sumar uno es una fila en el catálogo. El mapa se cobra por uso; eso lo validamos en el piloto.
▶ Y el lugar está libre: las demás apps miden o bloquean, Pasito premia caminar, y nadie premia desconectarse. Valentín sigue con la detección de pausas.

## 14 · Detección · Valentín
Gracias. La detección no corre todo el tiempo: WorkManager la despierta cada 15 minutos.
▶ Lee los eventos de pantalla que Android ya registra, desde el último punto que procesó.
▶ Valida las pausas, calcula los puntos, los guarda y avisa.
▶ Como Android guarda esos eventos aunque la app esté cerrada, no se pierde ninguna pausa.

## 15 · Reglas · Valentín
Las reglas evitan premiar cualquier cosa. De 23 a 9 no suma: no premiamos dormir.
▶ Hay un mínimo de 30 o 45 minutos, un tope de 180 por pausa y de 240 puntos por día.
▶ Si había música o una llamada activa, no suma, porque no fue un descanso. Tampoco si se cambió la hora.
▶ Son parámetros, así que se ajustan sin tocar la lógica.

## 16 · Pruebas · Valentín
Cada regla la probamos con una situación real: cenar una hora suma 60; leer hasta las 23:45 suma solo 30; poner música, cero.
▶ Son 16 escenarios que corren en el CI.
▶ Y recorrimos la app entera en el emulador: 8 de 10 casos aprobados, los otros 2 cubiertos por tests, y 5 problemas encontrados y corregidos. ¿Y qué cambia en la vida real?

## 17 · Impacto social · Valentín
Ganan tres: el usuario, que pasa menos tiempo en la pantalla y gana algo gratis; el comercio chico, que consigue clientes; y el barrio, porque la gente compra en la zona.
▶ Lo medimos con pausas válidas, rachas, canjes confirmados y comercios activos. Las metas las fijamos en el piloto: hoy no tenemos datos reales y no los vamos a inventar.

## 18 · Privacidad · Valentín
Guardamos solo cuándo se prende y se apaga la pantalla, la ubicación es aproximada y solo con la app abierta, nada se sube a la nube y el token está cifrado.
▶ Menos datos sensibles, más confianza. Juan sigue con el servidor.

## 19 · Backend · Juan
Gracias. El backend es una API en Ktor con Postgres. El acceso devuelve un JWT, y las contraseñas se guardan con bcrypt.
▶ La app baja el catálogo, solo con lo que cambió, y sube el total de puntos de cada día.
▶ Los canjes se crean con un UUID del teléfono y el comercio confirma con su PIN.
▶ Lo importante: las pausas y sus horarios nunca llegan al servidor.

## 20 · Un canje nunca se cobra dos veces · Juan
El usuario canjea un café: el servidor genera el código, que vence en 10 minutos.
▶ Si se corta la red y la app reintenta con el mismo UUID, el servidor devuelve el mismo canje sin descontar otra vez.
▶ Y si nadie lo usa, vence y los puntos vuelven. Sin red, no se descuenta nada.

## 21 · Concurrencia y seguridad · Juan
Si dos personas canjean el último stock, o el mismo saldo, a la vez, la base bloquea el registro: uno pasa y el otro recibe un error.
▶ El PIN tiene 5 intentos, y hay un test que verifica que las contraseñas nunca quedan en texto plano.

## 22 · Riesgos y próximos pasos · Juan
Somos claros con lo que falta: los puntos se calculan en el teléfono, con un tope de 240 por día; lo resolvemos con Play Integrity. Los pagos están simulados, y solo la probamos en el emulador.
▶ El camino: un piloto con uno o dos comercios, medir, fijar el precio con ellos y recién ahí escalar.

## 23 · Cierre · Juan
Para cerrar: el usuario paga cero pesos, los cuatro requisitos funcionales están implementados y hay seis comercios listos para un piloto.
▶ Con Take a Break, desconectarse deja de ser un castigo y pasa a tener premio.

## 24 · Gracias · Juan
Gracias por escucharnos.

---

## Si hay preguntas después del video (responde quien tenga el tema)

- **¿Por qué no cobrar al usuario?** (Joaquín) Porque el que más lo necesita es el que menos va a pagar por desconectarse. El negocio está en el comercio.
- **¿Cuánto cuesta la suscripción?** (Joaquín) No está definido: se fija con los comercios del piloto.
- **¿Se puede hacer trampa?** (Juan) Una app modificada puede informar hasta 240 puntos por día. Play Integrity y verificar en el servidor es trabajo futuro, y está documentado como limitación.
- **¿Por qué no el acelerómetro?** (Valentín) No da información que los eventos de pantalla no den, y gasta batería.
- **¿Qué pasa si el comercio no entrega el premio?** (Juan) El canje queda activo hasta que se confirma con el PIN; si vence, los puntos vuelven.
- **¿Por qué inyección manual y no Hilt?** (Joaquín) Con un solo AppContainer alcanza para el tamaño de la app y evita generación de código.
- **¿Cómo lo probaron sin un Android?** (Valentín) En el emulador de Android Studio, con un plan de 10 casos, y con tests de escenarios que simulan los eventos de Android.
- **¿Es accesible?** (Abril) Botones de 56 dp y acciones abajo, al alcance del pulgar. La revisión con TalkBack en un teléfono real queda pendiente.
