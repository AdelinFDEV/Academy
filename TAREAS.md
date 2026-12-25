# Tareas pendientes

Lo que está por hacer y no cabe en `SEO-PLAN.md`, que va solo de posicionamiento.

Vive en el repo **a propósito**, igual que el plan de SEO: la memoria local de Claude (`~/.claude/`) no viaja entre ordenadores, así que lo que solo esté ahí se pierde en cuanto se cambia de máquina.

**Cómo se mantiene, y es lo que decide si sirve de algo:**

- **Al cerrar una tarea se BORRA de aquí**, no se marca. El historial ya lo guarda git (`git log -- TAREAS.md`); este archivo responde a una sola pregunta, «¿qué toca ahora?», y una tarea cerrada compite por la atención con las que siguen abiertas.
- Al borrarla, **su resultado tiene que quedar en algún sitio**: el commit, y si cambia el día a día, la línea que toque en `AGENTS.md` o en el documento de su área.
- **Nunca escribas aquí una cifra que envejece.** Escribe el comando que la calcula. Es la misma lección que costó una limpieza entera en `AGENTS.md`, donde llegó a haber tres recuentos distintos del diccionario en tres párrafos.

Y lo que obliga a lo anterior: **este archivo se mantiene al día siempre**. Si está desactualizado no es neutro —manda a trabajar en cosas ya hechas—, que es exactamente lo que pasó el 07-09-2026 con la ficha de `exchange`.

---

## 🔴 Bloqueante — está mal en producción ahora mismo

- [ ] **Datos del titular en `src/lib/legal.ts`.** Siguen con texto de relleno (`[Nombre y apellidos del titular]`, `[PFA o SRL…]`, `[CUI…]`, `[Domicilio…]`) y **se publican tal cual** en `/aviso-legal` y `/privacidad`. Identificar al prestador es una obligación legal, no un adorno. Lo tiene que dar el admin.

---

## ▶ RELEVO — rediseño de la web en el estilo público (rama `rediseno-conversion`)

**Si vienes a seguir con el rediseño, lee este apartado entero antes de tocar nada.** Lo escribió, el 25-12-2026, la sesión que rehízo toda la parte pública, para que otra sesión continúe sin su memoria.

### Dónde está todo

- **Rama `rediseno-conversion`, subida a GitHub el 25-12-2026 con todo el trabajo**: la portada, el acceso y el registro, el interior de las guías adaptado, el foro entero y todas las páginas públicas de la lista de abajo. Qué lleva: `git log master..rediseno-conversion --oneline`. **No está fusionada en `master`**, que es de donde sale la web publicada: sigue con el diseño anterior hasta que el admin pida publicarla, y antes hay que ejecutar el SQL de la tarea 00w. El commit, la subida y la fusión los decide siempre él; nunca se hacen sin que lo pida.
- **La norma del estilo**: [`ESTILO-PUBLICO.md`](./ESTILO-PUBLICO.md). Su tabla «Las referencias vivas» dice, página por página, qué archivos la forman y qué prefijo de clases usa.
- **Estado de las comprobaciones** (25-12-2026): `npm run check && npx tsc --noEmit` pasan, y todas las páginas públicas responden. Se trabaja con `npm run dev`; **nunca `next build`** con el servidor de desarrollo abierto.
- **`.env.development.local`** (no entra en git): lleva una clave pública de prueba de Cloudflare para que la casilla de «no soy un robot» salga siempre en local. Es temporal: **se borra cuando el admin diga «quítala»**.

### Hecho: lo que ve la visita SIN sesión, rehecho desde cero

Portada (`/`) · foro (`/foro` y sus pantallas) · acceso, registro y recuperación de contraseña · el interior de las guías (adaptado desde un solo sitio) · `/cursos` · la ficha de cada curso (`/cursos/<slug>`) · la verificación de certificados (`/cursos/verificar/<codigo>`) · `/herramientas/portfolio` · `/herramientas/diario` · `/glosario` · la ficha de cada término (`/glosario/<slug>`) · `/calculadora` · `/premium` · el listado `/guias` · `/aviso-legal`, `/privacidad` y `/cookies` · el aviso de cookies · la 404 · la página de error.

Con sesión solo se rehízo **`/premium/gracias`** (la que sale tras pagar). En el panel, el Diario y el aula únicamente se borró CSS antiguo que ya nadie usaba; **su diseño no se ha tocado**.

Cada página se miró a 1440, 820 y 375 px de ancho sin que nada se saliera por los lados. **Ninguna se ha visto con una sesión real** (primera casilla de abajo).

### Falta 1: cerrar lo público

- [ ] **Revisión del admin a ojo**, en ordenador y en móvil, de las páginas de la lista «Hecho».
- [ ] **Probar con una sesión real, gratis y Premium.** Nadie ha podido entrar: las vistas con sesión se comprobaron forzando el estado en el código. Falta ver de verdad `/premium` para quien ya es Premium, `/premium/gracias` tras un pago, los estados del alumno en la ficha de curso, y guardar y quitar un término desde su ficha (`GuardarTermino.tsx` llamaba a un `DELETE /api/terms` que no existe; ahora usa POST, como el listado).
- [ ] **El resto de la web, la que pide sesión, sigue en el estilo «Cuaderno»**: portada con sesión, panel, aula, Diario y Portfolio de dentro, cuenta y logros. Es el apartado «Falta 2» de abajo. Al rehacer la portada con sesión se podrán borrar `GuideSearch.tsx` y sus estilos (`guide-search-ventana.css` y su base en `globals.css` y `home.css`).
- [ ] **La ventanita del diccionario** (`src/components/FichaTermino.tsx`, `glosario-popup.css`) sigue en estilo «Cuaderno» y se abre en páginas públicas con enlaces a términos (los hilos del foro). La ficha de término lleva una propia y sobria (`DefinicionRapida.tsx`, clases `.tf-pop`): cuando la general tenga su versión sobria, esa copia se borra.
- [ ] **Decisiones del admin**: (1) el hero de `/herramientas/portfolio` enseña en grande las cifras reales de la cartera, sean las que sean; (2) `/premium` termina con el descargo entero (`DisclaimerRiesgo`), muy largo en el móvil: en las fichas del Portfolio y del Diario se quitó el 19-11-2026; (3) la ficha de término no lleva llamada a mitad del texto, solo arriba y al final; (4) quien ya es Premium ve la tarjeta de Premium al final de la ficha de curso («Ya tienes acceso») y no en `/cursos`.
- [ ] **Cuatro palabras de `/herramientas/diario` sin ficha en el diccionario**: profit factor, breakeven, curva de capital y ratio riesgo/beneficio. Toca crearlas (Parte B de `PLANTILLA-DICCIONARIO.md`) y enlazarlas.
- [ ] **Piezas repetidas que deberían subir a `src/components/pub/pub.css`**: el sello del hero (`.ht-sello`, `.pm-sello`, `.gr-sello`, `.pe-sello`), los pasos numerados (`.cat-pasos`, `.gu-pasos`, `.pm-pasos`), la tarjeta «Con tu cuenta gratis» (`.dc-ventajas`, `.gu-ventajas`, `.tcta-ventajas`), los filtros y la paginación (`.dc-chip` y `.gu-chip`, `.dc-pag` y `.gu-pag`), las preguntas en dos columnas (`.ht-faq`, `.pm-faq`) y el bloque de compra (`.fc-compra` y sus iguales `.ht-`).
- [ ] **Menor**: `PortadaCurso.tsx` no admite `priority` y la portada del hero de la ficha carga perezosa; `BlogMobileMenu.tsx` lleva el precio escrito a mano; `npm run check:seo -- cursos/psicologia-del-trading "psicología del trading"` da fallos de datos (ese curso no tiene entrada en `CURSO_SEO`); en el móvil, la miniatura de varias guías deja ver un trozo del rótulo (pide un punto de encuadre por guía en `src/lib/guides.ts`); seis guías antiguas llevan el título con mayúsculas a la inglesa; una respuesta de `riesgo-de-contraparte` lleva un `<a>` escrito en un campo de texto (la página lo pinta como enlace; el JSON-LD lo lleva tal cual).

### Falta 2: lo de dentro (con sesión), que sigue en el estilo «Cuaderno»

El admin lo dijo así el 25-12-2026: **«haz toda la web y ya está»**. O sea, lo de dentro pasa también al estilo público. No dio orden ni detalles: **antes de empezar, confírmale por dónde**. [`ESTILO.md`](./ESTILO.md) describe cómo están hoy esas pantallas, no cómo deben quedar; al rehacer cada una se borra su estilo antiguo y, cuando no quede ninguna, `ESTILO.md` y la fila «pantalla de dentro» de `AGENTS.md` se ponen al día.

Orden propuesto, de lo más visto a lo menos:

- [ ] **La portada con sesión.** En `src/app/page.tsx`, quien ha entrado ve `HeroCuaderno`, `GuidesHomeSection` y `CursosHome` (estilo antiguo); quien no, `HeroInicio`, `GuiasInicio` y `CursosInicio` (estilo nuevo). Hay una lámina con **cuatro bocetos que el admin aún no ha elegido**: `disenos/lamina-portada-sesion.png`. Enséñasela y que elija.
- [ ] **El panel**: `/dashboard`, `/dashboard/perfil`, `/dashboard/logros`, `/dashboard/certificados` y `/dashboard/estadisticas` (`src/app/dashboard/`, con `dashboard.css`, `perfil/perfil.css`, `logros/logros.css`…).
- [ ] **El Diario de dentro**: `/dashboard/trading` (`src/app/dashboard/trading/`, los `diario-*.css`). Es lo más grande con diferencia: `wc -l src/app/dashboard/trading/*.css`.
- [ ] **El Portfolio de dentro**: `/portfolio` (`src/app/portfolio/`).
- [ ] **El aula**: `/aula/<curso>`, la lección, el examen y el certificado (`src/app/aula/`, `aula.css`, `src/components/aula/`).
- [ ] **`/cuenta` y `/logros`.**
- [ ] **`/admin`**: nadie lo ha pedido. Preguntar antes de tocarlo.

Qué rutas piden sesión lo dice `protectedRoutes` en `src/proxy.ts`. **No hay cuenta de prueba en el repositorio**: para ver estas pantallas hace falta que el admin dé una, o que las mire él.

### Cómo se trabajó, para seguir igual

- **Lo que pidió el admin**, palabra por palabra en `ESTILO-PUBLICO.md`: desde cero, directo, minimalista y profesional; **sin pegatinas ni dibujos** (solo se conservan las portadas de cursos y guías); **el estilo antiguo y su CSS se borran, no se tapan**; tiene que funcionar en el móvil; y cada página lleva su llamada, a la cuenta gratis o a Premium según el contexto.
- **Lo ya aprobado no se toca**: la portada en PC sin sesión, y en ella la franja roja del foro con sus bocadillos («déjalo así»).
- **Sección nueva = lámina con cuatro bocetos antes de construir.** Los retoques pequeños, directos. Para las páginas públicas de esta tanda dio libertad total y no hicieron falta.
- **El método que funcionó para varias páginas a la vez**: un agente por página, dueño solo de sus archivos, y un revisor detrás de cada uno. `pub.css`, `site-nav.css`, `pie.css`, `globals.css` y `src/lib/` solo los toca quien coordina. Al final, un barrido de lo que se ha quedado sin uso (componentes, CSS, imágenes de `public/cuaderno/`).
- **No se rehace el SEO** de las guías ya revisadas: aquí solo cambia el diseño.

## Nuevo diseño «Cuaderno de estudio» (elegido el 17-11-2026)

Todo el detalle del estilo está en [`ESTILO.md`](./ESTILO.md) y la referencia visual en `disenos/version-o-equilibrio.html`. **Regla de trabajo, por lo que pasó el 16-11-2026** (un rediseño entero hecho de golpe y rechazado al final): **se monta una sola sección, el admin la aprueba y solo entonces se extiende**.

Estado (17-11-2026): **la web ENTERA está rehecha y ya en `master`** (commit `c3d2881`, subido a GitHub; la rama `diseno-cuaderno` apunta al mismo commit), con la base global clara y dos repasos completos (pulido general y móvil). Todo pasa `tsc`, `npm run check` y `check:glosario`, y las páginas públicas responden. **Nada se ha visto en un navegador**: lo revisa el admin.

- [ ] **Revisión final del admin a ojo**, en escritorio y en el móvil, con sesión Free, Premium y admin (el Diario, el Portfolio, el aula, el panel y el admin solo se ven con sesión). Al aprobarlo: commit en la rama y fusión a master cuando el admin lo diga.
- [ ] **`/logros` pública no la ve nadie**: `src/proxy.ts` la tiene en `protectedRoutes` (sin sesión va a /login) y con sesión redirige a /dashboard/logros. Está rediseñada; decidir si se abre.
- [ ] **Miniaturas de YouTube en la portada**: se cargan de `i.ytimg.com` (Google) sin pasar por el consentimiento. Ya era así antes; revisar con `PLATAFORMA.md` (analítica y consentimiento).
- [ ] **Textos desfasados dentro de dos guías** (contenido SEO): «haz clic» en xrp (`page.tsx:398`), «80%» sin espacio, «badge» en fiscalidad (`page.tsx:839`), el aviso legal hecho a mano con ⚖️ en fiscalidad (`page.tsx:217`, choca con «un solo descargo»).
- [ ] **Deuda de eslint `react-hooks`** que ya existía (no la rompió el rediseño): `aula/AulaCuerpo.tsx:77`, `aula/Examen.tsx:86`, `aula/RitmoSelector.tsx:45`, `aula/bloques/CalculadoraTramos.tsx:48`, `aula/bloques/SimuladorFifo.tsx:44`.

## Funcionalidades pedidas

### 00w. Registro con Outlook e iCloud (24-12-2026): falta el SQL

- [ ] **Ejecutar en Supabase [`scripts/enforce-email-domain.sql`](./scripts/enforce-email-domain.sql), entero.** Lo hace el admin, en el SQL Editor; se puede lanzar más de una vez. **Antes de publicar la rama `rediseno-conversion`**: la web de esa rama ya admite Outlook e iCloud, y sin el SQL Supabase rechaza el alta con un mensaje genérico. Después, probar un registro con un `@outlook.com` y otro con un `@icloud.com`.

### 00m. Guía «Criptomonedas poscuánticas»: publicada el 08-12-2026, lo que queda

`/guias/criptomonedas-poscuanticas` está publicada y en `GUIDES` (consulta «criptomonedas poscuánticas»), enlazada desde `/guias/computacion-cuantica-bitcoin` y desde las fichas de criptografía poscuántica, de retículos y de firma basada en hash. Con ella entran dos fichas nuevas del diccionario, `criptografia-de-reticulos` y `firma-basada-en-hash`, que se despliegan con ella y la enlazan. Datos y fuentes: `informes/guia-criptomonedas-poscuanticas-hoja-de-datos.md`.

- [ ] **Revisar cifras en marzo de 2027**: QRL 2.0 (versión candidata anunciada el 4-12-2026), Cellframe 5.9 y 6.0, el desbloqueo de Quantus (septiembre de 2027).

### 00v. Tanda 5 de borradores (Bittensor, Ethena, Aave y Quant), rehechos el 20-12-2026: lo que queda

**Bittensor** se rehízo y reauditó el 20-12-2026 con el método de diez pasos (emisión, staking y redes leídos en la propia cadena por su RPC; CoinGecko, que va retrasado, y Kraken; la quema de la versión 508 y las firmas poscuánticas de diciembre; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-bittensor-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Bittensor: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Bittensor, al publicarla**: ascenderla a `GUIDES` y enlazarla desde la ficha `inferencia`, que ya la nombra. Después, `npm run check:seo -- guias/bittensor "qué es bittensor"`.
- [ ] **Bittensor, al revisarla**: comprobar en la cadena cuánto quema de verdad la tasa de la versión 508 frente a la estimación de unos 1.000 TAO al día.

**Ethena** se rehízo y reauditó el 20-12-2026 con el mismo método (panel de transparencia y sus API públicas: respaldo por activo y por exchange, fondo de reserva y rendimiento de sUSDe; DefiLlama y CoinGecko; inversión de Tether; dictamen de ESMA; simulador con la cobertura actual; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-ethena-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Ethena: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Ethena, al publicarla**: ascenderla a `GUIDES` y enlazarla desde la ficha `delta-neutral`, que ya la nombra. Después, `npm run check:seo -- guias/ethena "qué es ethena"`.
- [ ] **Ethena, después del 08-01-2027**: comprobar qué han hecho los exchanges con MiCA con USDe al acabar el plazo de ESMA y corregir la sección `espana`, las preguntas y el quiz.

**Aave** se rehízo y reauditó el 20-12-2026 con el mismo método (DefiLlama; la app oficial, con tipos reales del día; CoinGecko; la propuesta del foro de gobernanza del 17-12-2026 que cierra el déficit de rsETH; documentación de v4; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-aave-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Aave: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Aave, al revisarla**: si se aprobó en cadena el cierre del déficit de Core, qué pasó con el de Arbitrum y si llegó la actualización de Aavenomics con recompras.

**Quant** se rehízo y reauditó el 20-12-2026 con el mismo método (CoinGecko, Kraken y Ethplorer; comunicado de UK Finance; elección de The Clearing House; simulador de licencias con el precio y el volumen de hoy; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-quant-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Quant: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Quant, al publicarla**: ascenderla a `GUIDES` y enlazarla desde las fichas que ya la nombran (`erc-20` e `interoperabilidad`). Después, `npm run check:seo -- guias/quant "qué es quant qnt"`.
- [ ] **Quant, en el primer semestre de 2027**: si arranca la red de The Clearing House y si algún acuerdo menciona QNT.

### 00u. Tanda 4 de borradores (Toncoin, Hedera y Rain), rehechos el 20-12-2026: lo que queda

**Toncoin** se rehízo y reauditó el 20-12-2026 con el método de diez pasos (configuración de la red, validadores, ritmo de bloques y stake del elector por tonapi; emisión calculada en la red; CoinGecko y Kraken; canal público de Durov; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas de los mensajes de Durov). La hoja de datos, en `informes/guia-toncoin-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Toncoin: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Toncoin, fechas que obligan a volver**: el 21-02-2027, cuando pueden moverse los 1.081 millones congelados; y cualquier novedad del caso Durov en Francia.

**Hedera** se rehízo y reauditó el 20-12-2026 con el mismo método (nodo espejo: oferta, staking, 31 nodos, USDC y la suma de los bloques del 19-12-2026; tesorería del consejo con datos del 08-12; tarifas oficiales, sin cambios; CoinGecko y Kraken; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-hedera-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Hedera: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Hedera, al publicarla**: ascenderla a `GUIDES` y enlazarla desde las fichas que ya la nombran (`grafo-aciclico-dirigido`, `tolerancia-a-fallos-bizantinos` y `memo`). Después, `npm run check:seo -- guias/hedera "qué es hedera"`.
- [ ] **Hedera, a primeros de enero de 2027**: comprobar si se liberaron los ~3.520 millones de HBAR previstos para el cuarto trimestre (nodo espejo, `network/supply`) y corregir la sección `hbar`, los riesgos, las preguntas y el quiz.

**Rain** se rehízo y reauditó el 20-12-2026 con el mismo método (CoinGecko; DefiLlama, que recalculó su serie y la guía lo cuenta; contrato leído por la RPC de Arbitrum, sin cambios de lógica; nota de Consumo, multa a Kalshi, comunicado de ESMA y aviso de Kraken; medidor con las cifras nuevas; piezas comunes, quiz con las respuestas repartidas; preguntas; tres capturas). La hoja de datos, en `informes/guia-rain-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Rain: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Rain, al revisarla**: el TVL de DefiLlama (si vuelve a cambiar de cálculo), la resolución sobre Polymarket y la implementación del contrato (ranura ERC-1967).

### 00t. Tanda 3 de borradores (Uniswap, Canton y Sui), rehechos el 19 y el 20-12-2026: lo que queda

**Uniswap** se rehízo y reauditó el 19-12-2026 con el método de diez pasos (volumen y depósitos en DefiLlama y en su web, UNI emitidos y quemados leídos en el contrato, CoinGecko, gobernanza, API de las plataformas; piezas comunes y preguntas; tres capturas). La hoja de datos, en `informes/guia-uniswap-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Uniswap: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.

**Canton** se rehízo y reauditó el 20-12-2026 con el mismo método (CoinGecko y el par CC/EUR de Kraken; oferta real frente a la curva oficial; firmas poscuánticas del 19-12-2026; estado de JPM Coin y de DTCC; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-canton-hoja-de-datos.md`, apunta también lo que se dejó fuera por no tener fuente primaria (USDC nativo, CCIL). No se creó ninguna ficha.

- [ ] **Canton: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Canton, al revisarla**: `OFERTA_HOY` y `FECHA_HOY` de `GuideCantonEmision`, el ritmo real de emisión del texto y del quiz, y si JPM Coin ya funciona en Canton.

**Sui** se rehízo y reauditó el 20-12-2026 con el mismo método (la red por GraphQL, porque su JSON-RPC pública ya no responde: protocolo, gas, validadores, staking, época y fondo de almacenamiento; API oficial de circulación; CoinGecko y Kraken; firmas poscuánticas del 09-12-2026; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-sui-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Sui: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Sui, al revisarla**: el recorte de la subvención (hacia el 12-01-2027) baja el rendimiento del staking del texto, del recuadro y del quiz; `useState("0,57")` de `GuideSuiComisiones`.

### 00s. Tanda 2 de borradores (NEAR, Bitcoin Cash y Avalanche), rehechos el 19-12-2026: lo que queda

**NEAR** se rehízo y reauditó el 19-12-2026 con el método de diez pasos (la red por su RPC: suministro, inflación, fragmentos, bloque, validadores y almacenamiento; CoinGecko; explorador de NEAR Intents; blog oficial; notas de nearcore; API de las plataformas; secciones nuevas de España y preguntas; tres capturas). La hoja de datos, en `informes/guia-near-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **NEAR: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **NEAR, fechas que obligan a volver**: la activación de HSP-029 (no antes de mediados de febrero de 2027), que cambia las cuentas del staking y el quiz.

**Bitcoin Cash** se rehízo y reauditó el 19-12-2026 con el mismo método (precios de BTC, BCH, BSV y XEC en CoinGecko; operaciones, comisiones, potencia y bloques por las API de Blockchair y mempool.space; especificación oficial de la mejora de 2026; sentencia COPA contra Wright; API de las plataformas; preguntas; tres capturas). La hoja de datos, en `informes/guia-bitcoin-cash-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Bitcoin Cash: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Bitcoin Cash, al publicarla**: ascenderla a `GUIDES`, enlazarla desde la ficha `hard-fork` y desde la guía de Litecoin (la frase de la partición de 2017, sección `laboratorio`). Después, `npm run check:seo -- guias/bitcoin-cash "qué es bitcoin cash"`.
- [ ] **Bitcoin Cash, al revisarla**: los precios de `GuideBitcoinCashReparto`, la mejora de cada 15 de mayo y si la DGT publica una consulta sobre divisiones.

**Avalanche** se rehízo y reauditó el 19-12-2026 con el mismo método (emisión, validadores y staking en la P-Chain; explorador oficial; documentación de Helicon y del token; CoinGecko; API de las plataformas; secciones nuevas de España y preguntas; tres capturas). La hoja de datos, en `informes/guia-avalanche-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Avalanche: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Avalanche, al publicarla**: ascenderla a `GUIDES` y enlazarla desde las fichas que ya la nombran (`subred`, `finalidad`, `grafo-aciclico-dirigido` y `mecanismo-de-consenso`). Después, `npm run check:seo -- guias/avalanche "qué es avalanche"`.
- [ ] **Avalanche, al revisarla**: cambiar las cifras de Blockworks por las del informe del cuarto trimestre de 2026 cuando salga, y `OFERTA_ACTUAL` de `GuideAvalancheStaking`.

### 00r. Tanda 1 de borradores (BNB, TRON y Stellar), rehechos el 19-12-2026: lo que queda

**BNB** se rehízo y reauditó el 19-12-2026 con el método de diez pasos (cifras releídas en la propia red por su RPC pública, en los avisos oficiales de quema, en la página de staking, en CoinGecko, DefiLlama y las API de las plataformas; calculadora nueva con la fórmula oficial de la quema; secciones nuevas de staking, Binance y España paso a paso, Hacienda y preguntas; cuatro capturas reales). La hoja de datos, en `informes/guia-bnb-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **BNB: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada. Hasta tenerlas, no está lista para publicar.
- [ ] **BNB, al publicarla**: ascenderla a `GUIDES` con su `publicadaEl` y enlazarla desde las fichas que ya la nombran (`quema-de-tokens`, `evm` y `capa-1`). Después, `npm run check:seo -- guias/bnb "qué es bnb"`.
- [ ] **BNB, fechas que obligan a volver**: el 31-12-2026 (cierre de las cuentas de Binance en España) y la 38.ª quema (mediados de enero de 2027): actualizar la tabla, `QUEDAN` y `PRECIO_HOY` de `GuideBnbQuema`.

**TRON** se rehízo y reauditó el 19-12-2026 con el mismo método (recibos de 21 envíos reales de USDT leídos por TronGrid; parámetros de la red; suministro, quema, votos y rendimiento por la API de Tronscan; transparencia de Tether; API de las plataformas; sección nueva sobre la emisión, que demuestra que TRX ya no es deflacionario; España y Hacienda; preguntas; tres capturas). La hoja de datos, en `informes/guia-tron-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **TRON: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **TRON, al revisarla**: el precio de la energía (lo votan los superrepresentantes) y el suministro neto, que puede volver a bajar si sube el uso; las constantes de `GuideTronEnvio`.

**Stellar** se rehízo y reauditó el 19-12-2026 con el mismo método (la red por su API Horizon; el reparto de los XLM y el plan poscuántico en el panel oficial; DefiLlama; fondos tokenizados por RWA.xyz citado en prensa; API de las plataformas; secciones nuevas de España y Hacienda y preguntas; tres capturas). La hoja de datos, en `informes/guia-stellar-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Stellar: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Stellar, fechas que obligan a volver**: la etapa 2 del plan poscuántico (primer trimestre de 2027). Al revisarla, el reparto de la fundación y los fondos tokenizados.

### 00q. Capturas reales en las guías ya publicadas (19-12-2026)

Desde el 19-12-2026 toda guía lleva al menos tres capturas reales de sus fuentes clave (skill `capturas-guia`, `<GuiaCaptura>`), y `npm run check` lo exige a las auditadas o publicadas desde esa fecha. Las cinco últimas se cerraron sin ellas.

- [ ] **Ponerles capturas** a Litecoin, Zcash, Monero, Cardano y Chainlink (Chainlink ya tiene alguna: comprobar cuántas). Proponérselo al admin al cerrar la tanda 1 (BNB, TRON y Stellar).

### 00p. Cardano, Chainlink y Litecoin: publicadas, lo que queda

Las tres las publicó el admin desde `/admin/acciones` y el 19-12-2026 se ascendieron a `GUIDES`. Sus fechas de `publicadaEl` (03-12, 07-12 y 16-12-2026) se dedujeron del orden del listado público, porque la tabla `guias_publicadas` no se pudo leer. Enlaces entrantes nuevos: Litecoin desde `mineria-fusionada`, `segwit`, `confirmacion` y `moneda-de-privacidad`; Chainlink desde `mediana`, `interoperabilidad` y `oraculo` (con una frase nueva y la cifra de DefiLlama del 06-12-2026); Cardano desde `delegacion` y `epoca`. Datos y fuentes: `informes/guia-litecoin-hoja-de-datos.md` y `informes/guia-chainlink-hoja-de-datos.md`.

- [ ] **Repetir `npm run check:seo`** en las tres tras desplegar («qué es cardano», «qué es chainlink», «qué es litecoin»).
- [ ] **Al publicar Bitcoin Cash**: enlazarla desde la frase de la partición de 2017, en la sección `laboratorio`.
- [ ] **Fechas que obligan a volver**: el 10-07-2027 (norma europea) y el halving (finales de julio o primeros de agosto de 2027). Las confirmaciones de las plataformas y las comisiones, cada vez que se revise.

### 00o. Guías de Zcash y Monero: publicadas el 08-12-2026, lo que queda

`/guias/zcash` y `/guias/monero` se rehicieron y reauditaron el 08-12-2026 con el método de diez pasos, y el admin las publicó ese mismo día. Están en `GUIDES`, se enlazan la una a la otra y reciben enlaces desde seis fichas del diccionario (`moneda-de-privacidad`, `prueba-de-conocimiento-cero`, `clave-de-visualizacion`, `configuracion-de-confianza`, `conjunto-de-anonimato` y `fungibilidad`): `check:seo` sin fallos en las dos. Los datos y sus fuentes, en `informes/guia-zcash-hoja-de-datos.md` y `informes/guia-monero-hoja-de-datos.md`.

- [ ] **Fichas con cifras de Zcash del 14-11-2026** (`conjunto-de-anonimato`, `prueba-de-conocimiento-cero`, `moneda-de-privacidad`): llevan su fecha, pero conviene ponerlas al día con la hoja de datos.
- [ ] **Fechas que obligan a volver.** Zcash: la votación del fondo de los poseedores (abre el 17-12-2026), NU7.1 (bloques de 20 s y el 8 % de las becas; sin fecha) y la transposición de DAC8 en España. Monero: el cierre de retiradas de KuCoin (31-12-2026) y la activación de FCMP++ (sin fecha; un desarrollador habla de junio de 2027). Las dos: el 10-07-2027.
- [ ] **Monero dice que ninguna plataforma autorizada en Europa la vende**: revisarlo cada vez que una la retire o la vuelva a listar.
- [ ] **Search Console a las 4-6 semanas**: posición y clics de «qué es zcash» y «qué es monero».

### 00l. Guía «Computación cuántica y Bitcoin»: publicada el 06-12-2026, lo que queda

`/guias/computacion-cuantica-bitcoin` está publicada y en `GUIDES`, con sus enlaces entrantes puestos. Con ella entraron once fichas del diccionario (computación cuántica, cúbit, algoritmo de Shor, RSA, criptografía poscuántica, firma digital, curva elíptica, función hash, soft fork, BIP y Taproot), la skill `capturas-guia` y las piezas `GuiaCaptura` y `GuiaCita`. Los datos y sus fuentes, en `informes/guia-computacion-cuantica-bitcoin-hoja-de-datos.md`.

- [ ] **Colocar sus tres pegatinas: toca el 07-12-2026** (lo dijo el admin el 06-12: «las pondremos mañana»). Son de ESTA guía, `/guias/computacion-cuantica-bitcoin`, y de ninguna otra. Los prompts completos están en `PEGATINAS-PENDIENTES.md` § «Computación cuántica y Bitcoin». El admin genera las imágenes y avisa de dónde las deja; se recorta el verde croma, se pasan a webp y se colocan con el atributo `pegatina` de su `<GuiaSeccion>` en `src/app/guias/computacion-cuantica-bitcoin/page.tsx`:
  - **Gato que asoma de una caja, medio dormido y medio despierto** → sección 2, `id="que-es"` («Qué es la computación cuántica y por qué amenaza a la criptografía») → `public/cuaderno/gato-caja-pegatina.webp`
  - **Candado sonriente que abraza su llave** → sección 3, `id="que-protege"` («Qué protege a Bitcoin: firmas y huellas, no RSA») → `public/cuaderno/candado-llave-pegatina.webp`
  - **Tortuga con casco de obra que lleva un candado nuevo** → sección 6, `id="redes"` («Qué está haciendo cada red contra la computación cuántica») → `public/cuaderno/tortuga-obra-pegatina.webp`
  Al colocarlas se borra su apartado de `PEGATINAS-PENDIENTES.md` y esta tarea, en el mismo commit.
- [ ] **Revisarla en febrero de 2027**: los nueve colaboradores de Bitcoin prometieron borradores antes de acabar enero, y Solana vence el 31-03-2027. La cabecera de `page.tsx` dice qué caduca y de dónde sale cada cifra.
- [ ] **Citas sin su publicación original**: las de Adam Back, Nic Carter y Filippo Valsorda van como resumen de su postura, tomadas de la prensa. Si se localizan los originales, se pueden pasar a cita literal.

### 00j. Diario de Trading en dos partes: el de trading y uno tradicional (19-11-2026)

Lo pidió el admin el 19-11-2026. El Diario se parte en dos, **conectados entre sí**:

- **El diario de trading**, el que ya existe (operaciones, estadísticas, riesgo).
- **Un diario tradicional, por desarrollar**: la entrada de cada día, donde además de escribir se puede **adjuntar la operación de ese día** del diario de trading, y también sentimientos, fotos y lugares.

- [ ] Diseñar y construir el diario tradicional y su conexión con el de trading (datos, tablas, subida de fotos, permisos: solo Premium, como el Diario).
- La página pública `/herramientas/diario`, rehecha el 24-12-2026, **ya no lo anuncia**: solo cuenta lo que el Diario hace hoy. Cuando el diario tradicional exista, se añade allí.

### 00k. Página del Diario: una sección con imágenes reales (19-11-2026)

- [ ] En `/herramientas/diario` (la página de venta, sin sesión), añadir **una sección con capturas reales del diario** funcionando, en vez de solo maquetas. Lo pidió el admin el 19-11-2026. Las capturas tienen que ser de una cuenta de prueba, sin datos de nadie.

### 00h. Diario: capturas de antes y después de cada operación (13-11-2026)

Cada operación admite dos imágenes opcionales, la del gráfico antes de entrar y la de después de cerrar (`TjCapturas.tsx`, `/api/trades/captura`, `src/lib/diarioCapturas.ts`). Van a un bucket privado, recodificadas a WebP por el servidor.

- [ ] **Probarlo con una sesión real**: subir, pegar con Ctrl+V, arrastrar, cambiar, quitar, ampliar, y que borrar la operación o reiniciar el diario se lleve las capturas. Solo se ha verificado que compila.
- [ ] **Anunciarlo en la ficha `/herramientas/diario` y en el anuncio del Diario de las guías** cuando esté probado: hoy ninguna de las dos lo menciona.

### 00i. Quince guías de criptomonedas más en borrador: lo que queda (14-11-2026)

Canton, Sui, Toncoin (ahora Gram), Hedera, Rain, Bittensor, Quant, Ethena y Aave están escritas, **auditadas enteras (Fases 0-17)** y en `BORRADORES` con `auditada` puesta. Con ellas se vacía la lista de `GUIAS-PENDIENTES.md`. Para que nada enlace a una página en blanco se crearon **76 fichas nuevas del diccionario**, todas ampliadas (`npm run check:glosario` en verde, 199 términos). En producción dan 404 a quien no es admin hasta que se publiquen.

- [ ] **Publicarlas en orden**, porque se enlazan entre sí y un borrador da 404 al público. Antes van las de la tanda del 13-11 (00g). Después (Zcash y Litecoin ya están publicadas, ver 00o y 00p): NEAR (Ethereum, Solana, Cardano), Bitcoin Cash (enlaza a Litecoin), Avalanche, Uniswap, Canton, Sui, Toncoin, Hedera (Canton), Rain (Uniswap), Bittensor, Ethena, Aave (Uniswap, Chainlink) y Quant (Chainlink, Canton). Para comprobar qué enlaza cada una: `grep -o 'href="/guias/[^"]*' src/app/guias/<slug>/page.tsx`.
- [ ] **Después de publicar cada una**: ascenderla de `BORRADORES` a `GUIDES` (con su `publicadaEl`, el día en que se publicó), colocar sus dos enlaces entrantes (Fase 10) y repetir `npm run check:seo -- guias/<slug> "<nombre>"`. Hoy solo fallan esas dos comprobaciones, enlaces entrantes y sitemap, que un borrador no puede cumplir. Las auditorías dejaron preparadas las frases exactas donde enlazarlas; las más directas están en las fichas nuevas, que ya nombran la moneda (p. ej. `hard-fork` → Bitcoin Cash, `sharding` → NEAR, `amm` → Uniswap, `token-de-deposito` → Quant y Canton, `oraculo` → Aave).
- [ ] **Revisar las cifras que caducan antes de publicar.** Todas las guías llevan precio, capitalización y datos de red a 14-11-2026, y varias calculadoras tienen constantes fechadas en su componente (`GuideCantonEmision`, `GuideEthenaCobertura`, `GuideQuantLicencias`, `GuideBittensorReparto`, `GuideHederaComisiones`, `GuideSuiComisiones`, `GuideAvalancheStaking`, `GuideBitcoinCashReparto`, `GuideRainProporciones`). Las más volátiles: Rain (proyecto reciente: cifras, desbloqueos, situación con la DGOJ), Ethena (composición del respaldo de USDe y plazo de ESMA), NEAR (HSP-029, que baja la emisión), Toncoin (descongelación del 21-02-2027) y Avalanche (tasa de Helicon hasta el 21-12-2026).
- [ ] **Criterios fiscales sin consulta de la DGT**: las guías y fichas lo dicen así en el texto, pero conviene que alguien con criterio fiscal los revise. Los principales: monedas recibidas en un hard fork (Bitcoin Cash, ficha `hard-fork`), tokens alfa de Bittensor, liquidaciones en Aave, staking líquido (la ficha cita la V0612-26 por resúmenes: leer el original) y envíos sin memo.

### 00g. Ocho guías de criptomonedas en borrador: lo que queda (13-11-2026)

BNB, TRON y Stellar (rehechas el 19-12-2026, ver 00r) están escritas, auditadas y en `BORRADORES` (`src/lib/guides.ts`). **Cardano y Chainlink ya están publicadas y en `GUIDES` (ver 00p).** Cardano se rehízo y reauditó el 03-12-2026** (cifras releídas en la cadena, calculadora en `<Practica>`, listas en `<PanelDatos>`, secciones de España y preguntas, fichas nuevas `utxo`, `pool-de-staking` y `tesoreria`):  **Chainlink se rehízo y reauditó el 06-12-2026** con el mismo método (cifras releídas en sus contratos de Ethereum, en data.chain.link, DefiLlama y CoinGecko; simulador en `<Practica>`; secciones de staking, España y preguntas; ficha nueva `prueba-de-reservas`, que ya la enlaza): tiene sus tres pegatinas (eslabón mensajero, pájaros en el cable y búho), y su portada del cuaderno (`/guias/chainlink-cuaderno.webp`, del 07-12-2026). La hoja de datos, en `informes/guia-chainlink-hoja-de-datos.md`. Las demás dan 404 en producción a quien no es admin hasta que se publiquen. **Ethereum (15-11-2026) y Solana (16-11-2026) están publicadas** y ascendidas a `GUIDES`, con sus enlaces entrantes; a Solana solo le falta entrar en el sitemap, que llega al desplegar su ascenso.

- [ ] **Antes de publicar cada una de las de 00i: reauditarla contra las reglas de hoy**, como se hizo con BNB, TRON y Stellar el 19-12-2026: el método de diez pasos de `/admin/guias-instrucciones` § «Revisar una guía a fondo», con las piezas comunes (`<GuiaSeccion>` con su «En una línea», `<PanelDatos>`, `gbc-pasteles`, `<Practica>`) y **al menos tres capturas reales de sus fuentes** (regla del 19-12-2026, que `npm run check` exige). Las publicadas (blockchain, Worldcoin, Render, Hyperliquid, XRP, fiscalidad, diario de trading, Ethereum y Solana) ya llevan las piezas comunes desde el 03-12-2026, pero fue solo diseño: sus cifras no se han releído.
- [ ] **Pegatinas: toda guía lleva entre 2 y 4** (regla del admin, 03-12-2026; detalle en `/admin/guias-instrucciones`). Cardano ya tiene dos (caracol y urna). **Faltan:** Solana tiene una (el cronómetro) y le falta al menos otra; blockchain, Worldcoin, Render, Hyperliquid, XRP, fiscalidad, diario de trading y Ethereum no tienen ninguna; y los borradores, al revisarlos. **Los prompts ya están escritos en [`PEGATINAS-PENDIENTES.md`](./PEGATINAS-PENDIENTES.md)**, ordenados por guía; falta que el admin las genere y colocarlas.
- [ ] **Publicarlas desde `/admin/acciones`** (lo hace el admin), una cada dos o tres días. **El orden importa por los enlaces entre ellas**: Ethereum la primera (la enlazan Solana, BNB y TRON) y TRON antes que Stellar (Stellar la enlaza). Orden propuesto: BNB, TRON, Stellar (Ethereum, Solana, Cardano, Chainlink y Monero ya están publicadas).
- [ ] **Después de publicar cada una**: ascenderla de `BORRADORES` a `GUIDES` (con su `publicadaEl`, el día en que se publicó), darle al menos dos enlaces entrantes desde guías o fichas ya publicadas (Fase 10) y repetir `npm run check:seo -- guias/<slug> "<moneda>"`. Hoy fallan solo esas dos comprobaciones, enlaces entrantes y sitemap, que un borrador no puede cumplir.
- [ ] **Revisar las cifras que caducan** antes de publicar cada una. Las que más: los rendimientos de staking de ETH, SOL y ADA. En **Chainlink**, las recompensas del staking están pagadas hasta el 17-03-2027: pasada esa fecha, comprobar en la bóveda (`0x9969…d813`, `getRewardBuckets`) si se renovaron y rehacer el 4,32 %. **Solana, ya publicada**: la inflación de SOL que da el texto («rondaba el 3,7 %» a mediados de 2026, línea 283 de `page.tsx`) parece alta para el calendario que la misma guía explica (8 % desde febrero de 2021, −15 % al año, sale ≈ 3,4 %): contrastarla con la fuente y, si cambia, rehacer el 5,3 / 3,7 / 1,6 % de la cuenta.
- [ ] **Binance ya no opera en España** (sin licencia MiCA desde el 01-07-2026). Repasar dónde la web la nombra como una opción para comprar: sale en las guías de fiscalidad y de Hyperliquid y en `src/lib/glosario.ts`. No se ha tocado nada de eso.
- [ ] **El aviso «imágenes sin lazy ni priority» (3)** que da `check:seo` en todas las guías y fichas: viene de la plantilla común, no del contenido. Sin investigar.

### 00f. Cinco cursos nuevos: lo que queda (13-11-2026)

Los cinco cursos pedidos el 12-11-2026 están escritos, subidos y **publicados** desde el 13-11-2026: `coinmarketcap-y-coingecko`, `bitcoin-y-dca`, `futuros-y-apalancamiento`, `analisis-tecnico-sin-humo` y `defi-y-stablecoins`. Sus paletas, motivos e ilustraciones están en el registro de `CURSOS.md`. Queda:

- [ ] **Auditoría SEO de las cinco fichas de curso.** Se publicaron sin ella por orden del admin.
- [ ] **Probar con una sesión real** el aula, un examen y el PDF del certificado de uno de los cursos nuevos: se verificaron con `tsc`, la compilación y maquetas, no con una cuenta.

### 00c. SEO del Diario de Trading: lo que falta (10-11-2026)

Hecho el 10-11-2026: la ficha `/herramientas/diario` tiene título y descripción centrados en «diario de trading», la respuesta «Qué es un diario de trading» arriba, cuatro preguntas nuevas (qué es, si es gratis, por qué no un Excel, si usa IA: **no**, y así se dice) y su `WebApplication` con el precio de Stripe en el JSON-LD. Términos nuevos en el diccionario: `diario-de-trading` y `win-rate`, enlazados desde `revenge-trading` y `efecto-disposicion`. Guía nueva y gratuita `/guias/como-hacer-un-diario-de-trading`, con calculadora de R y esperanza, quiz y logro «Bitácora al Día». **Nunca se anuncia el Diario como «con IA»**. Falta, en orden:

- [ ] **Capturas reales del Diario** (las pasa el admin) para la ficha, con su `alt`: hoy todo son maquetas decorativas y Google Imágenes no ve nada.
- [ ] **`check:seo` de las demás guías** con el script corregido el 10-11-2026 (antes se saltaba los `<p>` con clase). Como control, `guias/xrp "xrp"` da tres fallos que ya estaban: densidad 2,69 % (techo 2,5), una frase de más de 40 palabras y un solo enlace entrante (huérfana).
- [ ] **Mirar en Search Console** qué consultas trae `/herramientas/diario` a las 4-6 semanas del despliegue, y ajustar la palabra clave a los datos.

### 00b. Un vídeo explicativo de cada herramienta, para el home (31-10-2026)

Pedido por el admin el 31-10-2026: grabar un vídeo corto de cada herramienta que enseñe cómo se usa, y colocarlo en el home.

- [ ] **Grabar los vídeos** (los graba el admin): Diario de Trading, Portfolio Adelin, Predicción de Precio y los Cursos.
- [ ] **Decidir dónde van en el home.** La sección Premium de la portada ya no existe (24-12-2026): pueden ir en las tarjetas del hero o en la ficha de cada pieza. La Predicción de Precio no tiene sección en la portada: si lleva vídeo, necesita sitio propio.
- [ ] **Al montarlos**: alojarlos en YouTube y servirlos desde `youtube-nocookie.com`, que ya está permitido en la CSP (`next.config.ts`). Ojo: `GuideVideoEmbed` mete el iframe nada más cargar; en el home conviene una portada con botón de play que solo cargue el vídeo al pulsar, para no frenar la página.


### 00a. Telegram, retirado entero (05-11-2026)

Decidido por el admin el 05-11-2026: **no hay Telegram en ningún sitio**. Hecho en el código: fuera el bot (webhook y comandos), la vinculación de cuentas (`/api/telegram/*`, la tarjeta de `/cuenta` y el aviso del dashboard), los crons `telegram-sync` y `promo-premium`, los avisos al admin, los avisos de guías y vídeos (`announce.ts`), `/admin/comunidad`, Telegram en `/admin/premium` y en Objetivos (métrica, canal de ideas y calendario, gráficas de Crecimiento), los enlaces del pie y de redes, los textos de Premium y de la página de gracias, `BOT.md` y `ANUNCIO-TELEGRAM.md`. Lo que no era de Telegram y vivía en su cron (la foto diaria de YouTube y la red de seguridad de los cobros de Stripe) pasó a `/api/cron/diario`. Copia de todos los datos en `backups/telegram-2026-11-05/` (local, fuera de git). **El SQL que borra sus tablas y columnas está ejecutado** (comprobado en Supabase el 12-11-2026: ni las 8 tablas ni las 3 columnas de `profiles` existen). Falta:

- [ ] **Quitar las variables de Telegram en Vercel**: todas las `TELEGRAM_*` (token del bot, ids de canal, enlace de invitación, secreto del webhook…). Ya no las lee nadie. Y la `TELEGRAM_BOT_TOKEN` que sigue en el `.env.local` de cada ordenador.
- [ ] **Apagar el bot en Telegram**: borrar su webhook (`deleteWebhook`) o el bot entero desde @BotFather, y decidir qué pasa con los canales (cerrarlos o dejar un último mensaje que lleve a la web).
- [ ] **El aviso de que se acaba el Premium** iba por Telegram a quien había cancelado y le quedaban 3 días. Ya no existe: decidir si se manda por email (`cancel_warning_period_end` en `profiles` sigue sirviendo para no repetirlo).
- [ ] **Pedido por el admin el 05-11-2026: revisar la seguridad y que todo funcione solo desde la web, ahora que no hay Telegram.**
  - **Gestionar la cuenta desde el dashboard:** el usuario tiene que poder hacer ahí todo lo que antes pasaba por el bot o por Telegram: ver su plan, renovar o cancelar Premium (portal de Stripe), cambiar contraseña y 2FA, borrar su cuenta y escribir a soporte. Hecho el 06-11-2026: todo vive en «Mi perfil» (`/dashboard/perfil`) y `/cuenta` redirige allí; el portal de Stripe vuelve a `/dashboard/perfil#suscripcion`. Queda revisar que el flujo entero funciona sin Telegram (sobre todo renovar y cancelar).
  - **Seguridad:** repasar las rutas que tocaban Telegram (webhook de Stripe, borrado de cuenta, cambio de rol desde la tabla de usuarios de `/admin`) y que el resto sigue protegido (RLS de `profiles`, `CRON_SECRET` del cron nuevo, limitador).
  - **Ni una mención ni lógica de Telegram:** buscar en el código, los textos, el SQL, las variables de entorno y los emails (`grep -rni telegram src scripts *.md`) y que no quede nada que dependa de él. Lo que sí queda a propósito: comentarios que explican que se retiró y los scripts SQL históricos.

### 000. Herramientas retiradas (31-10-2026)

Hecho en el código: fuera Watchlist, Liberaciones de Tokens, Radar Diario, Mi Portfolio, la Calculadora de Riesgo, la landing `/herramientas` y el Trading en Directo, con su CSS, sus APIs, sus textos y sus menús; sus URLs responden 410 (`src/lib/retiradas.ts`). Falta:

- [ ] **Borrar de Google el rastro del Trading en Directo** (pedido por el admin el 08-11-2026).
  - **Por qué:** el servicio ya no existe y no se ofrece, y no se puede anunciar en ningún sitio (`AGENTS.md`). Pero el 08-11-2026, al buscar la web en Google, debajo de la portada seguían saliendo como enlaces destacados «Trading en Directo» y «Herramientas de trading e…» (la landing `/herramientas`, también retirada). Quien llega por ahí cree que el servicio sigue, pulsa y se encuentra «Esta página ya no existe». Es una promesa falsa en el escaparate más visible de la web, y el admin la quiere fuera.
  - **Lo que ya está hecho, y no hay que repetir:** en la web no queda nada. Comprobado el 08-11-2026 en producción: `/trading-en-directo`, `/herramientas`, `/radar-diario` y `/calendario-de-liberaciones` responden **410 Gone** con `X-Robots-Tag: noindex` (`src/lib/retiradas.ts` + `src/proxy.ts`), ninguna está en el sitemap, el código del servicio se borró el 31-10-2026 y la última frase que hablaba de «operativa en directo» (`TerminoVideo.tsx`) se cambió ese día. En Supabase, `cursos_aviso_check` ya no admite la variante `directo` (aplicado y comprobado el 08-11-2026). Lo que enseña Google es su caché de antes del 31-10.
  - **Lo que falta, y solo puede hacerlo el admin desde Search Console** (Claude no tiene acceso):
    1. *Indexación → Retiradas → Nueva solicitud → Quitar temporalmente la URL*, una por una: `https://adelinacademy.com/trading-en-directo` y `https://adelinacademy.com/herramientas`. Las saca de los resultados en uno o dos días; sin esto, Google tarda semanas en volver a pasar.
    2. *Sitemaps*: reenviar `sitemap.xml`.
    3. Opcional: *Inspección de URLs* de cada una para confirmar que Google ya ve el 410.
  - **Cómo se cierra:** buscar `site:adelinacademy.com directo` y `site:adelinacademy.com herramientas` en Google. Si no sale ninguna de las dos, se borra esta tarea. La retirada temporal dura unos seis meses; para entonces el 410 ya las habrá sacado para siempre.


### 00. La web es solo guías (empezado el 10-10-2026)

Decidido por el admin el 10-10-2026: **no hay noticias, ni entradas, ni categorías, ni comentarios**. La academia son **guías ultra detalladas de criptomonedas**. Ya está hecho en el código: retirado todo el sistema de entradas (páginas, admin, comentarios, «me gusta», guardados, RSS, avisos, noticias del bot, la métrica de Objetivos y los 5 logros de leer y guardar); `/post/…`, `/categoria/…` y `/rss.xml` responden 410 (`src/lib/retiradas.ts`) y 4 entradas redirigen a su guía (`next.config.ts`). Copia de todo en `backups/` (local, fuera de git). **El SQL que borra sus tablas y los logros retirados está ejecutado**, y `/post/…`, `/categoria/…` y `/rss.xml` dan 410 en producción y no están en el sitemap (comprobado el 12-11-2026). Falta:

- [ ] **Borrar las 11 portadas** de las entradas del bucket `media` de Supabase (empiezan por `17882…`; la lista exacta, en `backups/entradas-2026-10-10.json`). El 12-11-2026 seguían las 11 y ningún archivo del código las usa.
- [ ] **Reenviar el sitemap en Search Console.**
- [ ] **Plantilla común de guía de criptomoneda**, para que cada guía nueva sea contenido y no código: mismas secciones y diseño, y una «última revisión» visible.
- [ ] **CSS muerto en `src/app/globals.css`**: los estilos de la página de entrada (`.post-*`), el feed (`.feed-*`, `.hero-post-*`), los comentarios, la barra de categorías (`.cat-nav-*`), `/articulos` (`.articulos-*`), el índice y la barra de lectura (`.toc-*`, `.reading-progress*`) y lo del admin (`.admin-top-post*`, `.admin-donut*`, `.admin-bar-*`, `.users-reads`). No se pinta nada, pero pesa. Quitarlo con cuidado: algunos bloques comparten reglas con cosas vivas.

### 0b. Curso «Fiscalidad cripto en España»: publicado el 15-11-2026, lo que queda

Escrito entero el 15-11-2026 en `scripts/cursos/fiscalidad-cripto-espana/`: 7 módulos, 24 lecciones, 105 preguntas de módulo y 40 del final (salen 25). Informe con fuentes y URL en [`informes/curso-fiscalidad-cripto-espana.md`](./informes/curso-fiscalidad-cripto-espana.md), con las decisiones que cambiaron el temario arriba del todo (DAC8 sin transponer, FIFO como criterio administrativo, recompra sin consulta de la DGT). Treinta fichas nuevas del diccionario (`irpf`, `permuta`, `base-del-ahorro`, `modelo-721`, `dac8`, `regla-de-la-recompra`…), logro «Contribuyente Blindado» con su icono en `logros.tsx`, paleta dorada `#e6b455`. Falta:

- [ ] **Lo que queda de la auditoría SEO de la ficha `/cursos/fiscalidad-cripto-espana`** (hecha el 16-11-2026, `check:seo` sin fallos en local). Consulta objetivo: «curso de fiscalidad sobre criptomonedas», la que más impresiones trae al sitio (132 en Search Console sumando sus variantes, 0 clics). Montado: title con el año («Curso de fiscalidad de criptomonedas 2026»), `<h1>` con «curso», «Para quién es», la sección «Al día a noviembre de 2026» con lo reciente que recoge el temario (el hueco frente a los cursos que salen a su lado, de 2022 a 2025), preguntas frecuentes visibles, 15 términos enlazados al diccionario, el precio a la vista con su `Offer` y su `CourseInstance` en el JSON-LD, y OpenGraph propio (`src/lib/cursos-seo.ts` + `FichaCurso.tsx`), y un anuncio propio en la guía de fiscalidad (`curso-fiscalidad` en `GuiaAnuncio.tsx`). Queda, todo del admin: **mirarla en el móvil** (la sección «Para quién es» es nueva), **autor visible** en la ficha (hoy no sale quién escribe el curso) y una **experiencia propia** (Fase 8.1). Y a las 4-6 semanas, Search Console: posición y clics de esas consultas.
- [ ] **Leer a mano en la web de la DGT** las consultas que la investigación solo pudo contrastar con dos fuentes secundarias: V1604-18, V0999-18, V0808-18, V0525-25 y V1550-25. El curso se apoya en ellas para el FIFO y la valoración.
- [ ] **Lecturas prudentes escritas sin criterio publicado**, para que las revise alguien con criterio fiscal: liquidación de colateral, tokens de gobernanza y regalías de NFT (lección 4.1 y 4.2), comisión de un traspaso propio y de un puente (2.2), hard forks (3.2), y el ejemplo numérico de minería (3.3).
- [ ] **Recomprobar antes de cada campaña**: el año del `title` y la sección `alDia` de la ficha (`src/lib/cursos-seo.ts`: una fecha vieja ahí miente); la transposición de DAC8 y la orden de los modelos 042/172/175/721 (lección 1.3 y ficha `dac8`, que lleva la fecha en su definición), el interés de demora (4,0625 %), los límites de la obligación de declarar de 2026 y las fechas de la campaña de 2027 (lección 6.1), y la firmeza de la STSJPV 37/2025 (lección 2.3).
- [ ] **La guía pública `/guias/fiscalidad-cripto-espana` tiene errores que destapó esta investigación** y no se ha tocado: las sanciones del modelo 721 (mezcla los arts. 198 y 199 LGT), la obligación de presentar Patrimonio (no es al superar 700.000 € netos: es con cuota a ingresar o patrimonio bruto de más de 2.000.000 €), «comunidades bonificadas al 100 %», la recompra «se les aplica el art. 33.5.e» dicha como hecho, «FIFO obligatorio» y el contador de DAC8 «en marcha». Corregirla es reescribirla en parte: lleva su auditoría SEO.

**Pedido por el admin el 05-11-2026: implementar el primer curso de punta a punta y comprobarlo todo antes de abrirlo.** No basta con que el contenido esté escrito; hay que recorrerlo como un alumno:

- [ ] **Desbloqueo de módulos:** cada módulo se abre solo al aprobar el examen del anterior, y no antes. Probar también los atajos: entrar por URL directa a una lección de un módulo bloqueado, recargar a mitad de examen o abrirlo en dos pestañas.
- [ ] **Exámenes:** preguntas sorteadas y corregidas en el servidor (`src/lib/cursos-examen.ts`), nota mínima 5, la espera de 24 h tras suspender, y que la nota guardada sea la que se enseña. Comprobar que la respuesta correcta no viaja al navegador antes de corregir.
- [ ] **Certificado:** que se entregue completo al aprobar el examen final, con la nota (40 % media de módulos + 60 % final), descargable, y que el código abra su página pública de verificación (`/cursos/verificar/<codigo>`). Que el logro del curso salga en `/dashboard/logros`.

### 0d. Curso «Seguridad cripto» — publicado el 08-11-2026

Pedido por el admin el 08-11-2026, con la orden de publicarlo sin esperar su aprobación al terminar. Informe con fuentes en [`informes/curso-seguridad-cripto.md`](./informes/curso-seguridad-cripto.md). Escrito en `scripts/cursos/seguridad-cripto/`: 5 módulos, 17 lecciones, 75 preguntas de módulo y 40 del final (salen 25). Paleta violeta `#a78bfa`, logro «Caja Fuerte» (escudo con cerradura en `logros.tsx`), aviso «formacion» generalizado para cualquier curso y 12 términos nuevos en el diccionario (`autocustodia`, `sim-swapping`, `envenenamiento-de-direcciones`, `chiringuito-financiero`, `pig-butchering`, `aprobacion-de-token`, `passphrase`, `esquema-ponzi`, `ingenieria-social`, `airdrop`, `malware`, `explorador-de-bloques`). Certificado y logro entregados al admin. Falta:

- [ ] **Recorrerlo como alumno** con las comprobaciones de la sección 0b, y los bloques de cada lección en móvil.
- [ ] **Auditoría SEO de la ficha `/cursos/seguridad-cripto`** (AUDITORIA-SEO.md entera): no se ofreció antes de publicar porque el admin pidió no esperar. Al final, `npm run check:seo -- cursos/seguridad-cripto "seguridad cripto"`.

### 0c. Curso «Psicología del trading» — publicado el 08-11-2026

Aprobado el diseño el 08-11-2026 (informe en [`informes/curso-psicologia-trading.md`](./informes/curso-psicologia-trading.md)). Escrito entero en `scripts/cursos/psicologia-del-trading/`: 6 módulos, 24 lecciones, 90 preguntas de módulo y 40 del final (salen 25). Hecho también: los 12 términos nuevos del diccionario, los bloques `prospectiva`, `rachas` y `calculadora-r`, el aviso «formacion» de `DisclaimerRiesgo.tsx` y el logro «Sangre Fría» en la categoría **Cursos**, que se gana solo con aprobar el examen final (la categoría Temple con sellos se retiró el mismo día, a petición del admin). **Publicado el 08-11-2026 con el «sí» del admin** (SQL del aviso «formacion» ejecutado; `cursos` pasa a `acceso: "premium"` en `herramientas.ts` y sale del «Pronto» del dashboard). Su certificado se guarda en la vitrina: una balda en la portada del dashboard, debajo del perfil, y la página `/dashboard/certificados`, abiertas aunque se deje Premium. Falta, en orden:

- [ ] **Recorrerlo como alumno** con las comprobaciones de la sección 0b (desbloqueo, exámenes, certificado) y además: los tres bloques nuevos en móvil y escritorio, el logro en la categoría Cursos de `/dashboard/logros`, y la vitrina: la balda de la portada del dashboard y `/dashboard/certificados` con su descarga en PDF.
- [ ] **Auditoría SEO de la ficha `/cursos/psicologia-del-trading`** (AUDITORIA-SEO.md entera): ofrecida al publicar, aún sin hacer. Al final, `npm run check:seo -- cursos/psicologia-del-trading "psicología del trading"`.

### 1. Foro de preguntas y respuestas

**El plan entero está en [`FORO.md`](./FORO.md)**: lo decidido, los principios, permisos, límites, modelo de datos, seguridad capa a capa, moderación, me gusta y etiquetas, orden de respuestas y ganadora, puntos y ranking, avisos, Google, lo legal y las pruebas para romperlo. Aquí solo el estado; el detalle no se repite, para que no se desincronice.

Lo esencial (06-11-2026): **leer es de todos y participar es solo de Premium**, en todo; sin perfiles visitables ni mensajes directos; respuestas con me gusta y las más valoradas arriba; etiquetas en las preguntas; respuesta ganadora que cierra el hilo; ranking con libro de puntos. **Primero la seguridad y la moderación; el diseño, al final.**

**Por qué interesa:** es el único contenido que **crece sin que nadie lo escriba**, y cada pregunta bien titulada es una URL que responde a una búsqueda real (`QAPage`).

**Abierto al público desde el 13-11-2026** (`foro_ajustes.modo = 'abierto'`, cambiado con `cambiarModo` y apuntado en el registro de moderación), por decisión del admin y **sin pasar por la beta cerrada** de la fase 13. El primer hilo es la bienvenida del admin: `/foro/1-el-foro-de-adelinbtc-academy-ya-esta-abierto-bienvenida-y-como-funciona`, en «La academia». Si algo sale mal, el interruptor de `/admin/foro` lo pasa a `lectura` o `cerrado` sin desplegar nada.

En construcción desde el 12-11-2026. Ese día se cerraron las once decisiones (§0 de `FORO.md`: **nada se revisa antes de publicar**, el filtro rechaza en el acto, réplicas de un nivel) y se reforzó la seguridad: el navegador no lee ni escribe ninguna tabla del foro, y todo pasa por `src/lib/foro/`. Las fases 0 a 3 y la 5 (imágenes, probada contra Storage) están hechas, y los cuatro SQL del foro están ejecutados y comprobados en Supabase: el esquema (`scripts/create-foro.sql`) y las funciones (`scripts/create-foro-funciones.sql`) están ejecutados y, con la clave anónima, no se lee ni se escribe ninguna tabla ni se llama a ninguna función (comprobado el 12-11-2026).

- [ ] **Fase 4 — API:** escrita (`src/lib/foro/` y `/api/foro/*`), con el filtro de texto probado (77 casos) y las rutas probadas sin sesión. **Falta probarla con sesiones de verdad**: gratuito, Premium, suspendido, 2FA a medias y campos de más. Necesita cuentas de prueba en Supabase, que hay que crear con permiso del admin y borrar después.
- [ ] **Casos de dos peticiones a la vez** del §9.4 de `FORO.md` (50 me gusta simultáneos, dos eligiendo ganadora): con esas mismas cuentas de prueba, contra la API.
- [ ] **Fase 6 — Moderación:** `/admin/foro` y sus rutas están escritos. **Falta que el admin lo use con su sesión** (con la verificación en dos pasos pasada).
- [ ] **Fases 7 y 8:** la base de datos y el servidor están hechos (avisos, puntos, recálculo diario, ranking, logros derivados). **Faltan sus pantallas** (campana, lista de avisos, ranking), que van con el diseño.
- [ ] **Fase 11 — Diseño:** están todas las pantallas: listado, categoría, hilo (responder, replicar, me gusta, etiquetas, ganadora, reportar, editar y borrar), `/foro/preguntar` con imágenes, `/foro/normas`, `/foro/ranking` y `/foro/mio` (reputación, avisos y mensajes propios). Rediseñadas desde cero el 12-11-2026 (marco común, color por categoría, podio en el ranking) y vistas pintadas con datos inventados en una maqueta local. Compila en producción. **Falta que el admin las use con su sesión**: nadie ha pulsado un botón con datos de verdad, y ahora que está abierto, los primeros en usarlas serán los alumnos. El foro sale para todos en la barra (con tres caras de la comunidad que se abren al pasar el ratón), en el menú y en la portada (sus dos últimas preguntas, bajo las guías). Falta la campana de avisos en la barra (el dashboard ya avisa de lo nuevo en su tarjeta del foro, 23-11-2026).
- [ ] **Revisar el texto de las normas** (`src/app/foro/normas/page.tsx`): es un borrador escrito sin revisión legal. Va con la fase 10.
- [ ] **Fase 12 — SEO:** hecho lo que no depende de tener contenido (`QAPage`, canónicas, `noindex` hasta que un hilo es indexable y el foro en el sitemap solo cuando esté abierto). **Falta**: el 410 de lo retirado, la caché de lo público y la auditoría SEO sobre el primer hilo real.
- [ ] **Fases 9 y 10, ya con el foro abierto**: romperlo (pendiente de cuentas de prueba) y legal (revisar las normas y cambiar términos y privacidad). La beta cerrada (13) se saltó por decisión del admin, y la apertura (14) se hizo el 13-11-2026: queda vigilar la cola de `/admin/foro` los primeros días.
- [ ] **Auditoría SEO del hilo de bienvenida** (Fase 16 de `AUDITORIA-SEO.md`) cuando sea indexable: con una respuesta y 48 horas publicado.
- [ ] **D15**, antes de la fase 6: si se reconoce a un expulsado que vuelve con otra cuenta (final de `FORO.md`).

---

### 2. Niveles de usuarios

Niveles de usuario **en toda la web**. No confundir con los hitos del Diario de Trading, que ya existen.

**Lo del diario está cerrado (26-09-2026).** La web prometía «retos y niveles» del diario como «próximamente». El admin decidió que los hitos cumplen esa promesa (`src/components/trading/TjMilestones.tsx`: siete familias con niveles y el mismo aviso que los logros), y los textos dicen ya «hitos con niveles» en el catálogo, el bot, `/premium` y la ficha `/herramientas/diario`. No hay «retos»: que no se vuelvan a anunciar. Desde el 26-09-2026 los hitos también son logros: el servidor los recalcula desde las operaciones (`src/lib/diarioLogros.ts`) y guarda una fila por nivel en `user_badges` (`diario-<hito>-<nivel>`), así que salen en `/dashboard/logros` y en la tarjeta del panel. Si esta tarea llega a calcular un nivel de usuario a partir de los logros, esos niveles ya están ahí.

**Con qué se conecta:**
- Ya existe medio sistema: **16 logros** en `src/lib/logros.tsx` (ocho de actividad, uno de pago y uno por guía, derivados de `GUIDES`), rachas diarias, y la tabla `user_badges`. Los niveles serían la capa de encima, no algo nuevo.
- La tarjeta del dashboard y `/dashboard/logros` ya pintan esa lista: un nivel visible saldría en los dos sitios sin duplicar nada.

**Preguntas para el admin:**
- ¿El nivel sale de los logros, de la racha, de las guías y cursos completados, o de una mezcla?
- ¿Da algo material (acceso, descuento) o es solo estatus? Si da algo material, hay que pensarlo con la suscripción delante.
- ¿Se ve entre usuarios —en el foro, por ejemplo— o es privado?

---

### 3. Perfil público y fotos de perfil — VA ANTES QUE EL FORO

**Decidido por el admin el 06-11-2026: se hace antes que el foro, y son 4 fotos.** Montado el 06-11-2026: `/dashboard/perfil` («Mi perfil», en el rail del dashboard y en el menú del usuario) con la foto, el alias (`src/lib/perfilPublico.ts`, que valida igual en el navegador y en `/api/perfil`), la vista previa de cómo se verá en el foro, qué podrá hacer allí según sea Premium o no, y toda la cuenta (plan y suscripción, contraseña, verificación en dos pasos —destacada solo si no está activada—, soporte por Instagram y borrado). `/cuenta` redirige aquí. La foto sale junto al nombre en la barra, el menú, el dashboard y el Diario. Falta:

- [ ] **Las 4 fotos definitivas, si el admin las quiere de otro estilo.** Hoy son 4 personajes en SVG dibujados a mano (toro, oso, ballena y astronauta, en `public/avatares/`): se ven nítidos a cualquier tamaño. Si se hacen con Gemini, WebP de ~256 px en la misma carpeta y cambiar solo el `src` de cada una en `AVATARES`; el `id` no se toca. Decidir si alguna es solo para Premium.
- [ ] **Los logros que el usuario elija mostrar** en su perfil público: se decide con el diseño del foro (fase G de `FORO.md`).

### 4. El diccionario en profundidad — plantarle cara a Binance

El recuento y qué fichas están ya en profundidad **no se escriben aquí, se preguntan**:

```bash
npm run check:glosario
```

La mayoría siguen siendo definiciones cortas de ~200 palabras. Las páginas de Binance Academy o Bit2Me para esos mismos términos rondan las **1.000-2.500**. Esa distancia es la razón de estar en posición 33 y no en la 5.

**El objetivo final es que todas tengan una ficha capaz de competir de tú a tú.** Pero no de golpe, y por un motivo que no es la pereza: ampliar cincuenta a la vez lleva a rellenar, y **una ficha larga y hueca posiciona PEOR que la corta de hoy**.

#### Por dónde empezar: lo que Google ya te está mandando

Datos reales de Search Console, del 29 de agosto al 3 de septiembre de 2026 (46 impresiones, 7 clics, posición media 33,7). **Cinco de las once consultas del sitio son definiciones**, y eso con las fichas cortas.

**Las tres que ya recibían impresiones están hechas**, y el recuento no se escribe aquí: sale de `npm run check:glosario`.

La siguiente tanda **sale del hilo que ya funciona**, no de adivinar: la consulta más buscada del sitio es «curso de fiscalidad sobre criptomonedas» (6 impresiones) y también aparece «cointracking hacienda». Es decir, el ángulo fiscal español tira. Los términos que lo tocan —`pnl`, `market-cap`, `oferta-circulante`— son los siguientes candidatos, y `pnl` el primero: es el que más se confunde con el que se acaba de ampliar.

**`staking` se amplió el 16-11-2026** porque Search Console le daba 20 impresiones («qué es staking» y «que es el staking») con una ficha de 233 palabras: ahora tiene 1.518, título «Qué es el staking y cuánto rinde de verdad», siete preguntas y una definición corta nueva (la anterior lo comparaba con un depósito bancario). Mirar a las 4-6 semanas su posición y sus clics.

⚠️ **Antes de escribir la siguiente, vuelve a mirar Search Console.** Con tres fichas profundas publicadas, los datos de agosto ya no son los que mandan.

**Regla de selección, y es la importante:** a partir de la cuarta ficha, **el orden lo decide Search Console, no la intuición**. Rendimiento → Consultas, y se amplían las que ya tengan impresiones. Ampliar un término que nadie busca es trabajo perdido por bueno que quede.

#### Las reglas para que Google no lo lea como relleno

Están **verificadas por `npm run check:glosario`**, que se niega a dar por buena una ficha que no las cumpla. Se aplican a partir de 450 palabras, así que las cortas de hoy no dan error: no se exige reescribirlas todas, solo que la que se amplíe se amplíe bien.

| Regla | Mínimo | Por qué |
|---|---|---|
| **Longitud** | 800-2.000 palabras | Por debajo no compite; por encima casi siempre sobra texto |
| **Estructura** | ≥ 3 `<h2>` | Un muro de párrafos no lo lee nadie, y Google no sabe de qué va cada parte |
| **Números** | al menos un dato o ejemplo con cifras | Cualquiera define «apalancamiento»; pocos ponen la cuenta. Es lo que no tiene el texto genérico |
| **Enlaces internos** | ≥ 3 | Es lo que convierte fichas sueltas en un cuerpo |
| **Apoyo visual** | 1 `.prose-chart`, tabla o `.prose-callout` | La misma exigencia que el resto del contenido |
| **Sin repetir la definición corta** | literal prohibida | La página ya muestra las dos: repetirla es duplicado interno |
| **Densidad del término** | < 2,5 % | Repetirlo en cada frase es la señal de relleno más vieja, y hoy penaliza |
| **Sin frases calcadas** | 0 entre fichas y 0 dentro | Reciclar párrafos al ampliar cincuenta es el atajo evidente, y es duplicado bajo tu propio dominio |

#### Y lo que ningún script puede comprobar

El guardarraíl mide señales, no calidad. Lo que de verdad separa tu ficha de la de Binance:

1. **El ángulo español.** Binance escribe para el mundo. Tú puedes hablar de Hacienda, del modelo 721, de cómo tributa eso en España. Es lo que ya te está trayendo la consulta más buscada.
2. **El error típico.** La estructura que ya usan tus fichas —qué es / por qué importa / **error típico**— es justo lo que no tienen las webs grandes, que se quedan en la definición.
3. **Números tuyos.** Un ejemplo con cifras reales de una operación vale más que tres párrafos de teoría.
4. **Escribir para quien empieza.** Es el lector al que apunta la academia, y el que peor tratan las webs de los exchanges.

⚠️ **No ampliar por lotes.** Una ficha, publicarla, y a la siguiente. Si se escriben diez seguidas se acaba reciclando estructura y frases sin darse cuenta — y eso es precisamente lo que el script caza.

---

## Menor, y ya identificado

- [ ] **Correo de contacto del dominio para las páginas legales.** Desde el 13-11-2026 el aviso legal, la privacidad, las cookies y las normas del foro remiten al mensaje directo de Instagram, porque el correo personal del admin no se publica en ningún sitio (pedido expreso). Es provisional: la Ley 365/2002 pide un correo de contacto. Cuando exista uno del dominio (p. ej. `contacto@adelinacademy.com`), se añade en `src/lib/legal.ts` y se enlaza en esas páginas.
- [ ] **Revisar la indexación en Search Console → Páginas.** El 03-10-2026 se pidió a mano la indexación de `/premium`, las guías `hyperliquid`, `render` y `worldcoin`, `/calculadora` y las fichas `pnl` y `staking`: comprobar cuáles han entrado. Mirar también el CTR del título nuevo de `/glosario/atl`.
- [ ] **Ficha pública de Logros.** Es la única de las cuatro herramientas sin página propia (Diario y Portfolio la tienen; la Predicción de Precio se usa sin cuenta). La plantilla existe (`src/app/herramientas/detalle.css`) y el catálogo solo necesita su `paginaPublica`.
