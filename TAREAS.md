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

## ▶ RELEVO — rediseño de la web en el estilo público (publicado el 25-12-2026)

**El rediseño está construido entero** (25-12-2026): todo lo que ve la visita sin sesión y todo lo que pide sesión. Queda lo que depende del admin.

- **La norma del estilo**: [`ESTILO-PUBLICO.md`](./ESTILO-PUBLICO.md). Su tabla «Las referencias vivas» dice, pantalla por pantalla, qué archivos la forman y qué prefijo de clases usa.
- **Publicado el 25-12-2026**: la rama `rediseno-conversion` se fusionó en `master`. El commit, la subida y la fusión los decide siempre el admin.
- **`.env.development.local`** (no entra en git): lleva una clave pública de prueba de Cloudflare para que la casilla de «no soy un robot» salga siempre en local. Es temporal: **se borra cuando el admin diga «quítala»**. Desde el 26-12-2026 su línea está comentada: con la clave de prueba, Supabase rechazaba el inicio de sesión en local (`captcha_failed`).
- **Nunca `next build`** con el servidor de desarrollo abierto.

**Cómo se comprobó lo de dentro:** con una copia de la web conectada a una base de datos simulada y cinco usuarios de ejemplo (gratis, Premium, admin y dos recién llegados), a 1440, 820 y 390 px. Se probó de principio a fin poner el capital y apuntar una operación, añadir, editar y eliminar una posición del Portfolio, completar una lección, aprobar un examen final y recibir y verificar su certificado.

- [ ] **Revisión del admin a ojo**, en ordenador y en móvil, de toda la web.
- [ ] **El aula, rehecha el 27-12-2026** (color de cada curso en todas las pantallas, corrección de examen guardada, respuestas que viajan entre dispositivos, temario cerrado durante el examen, lectura que se retoma donde se dejó): falta que el admin la vea con su cuenta. Probado con la base simulada a 1440, 900 y 390 px. Para probar con datos reales: un examen a medias en el móvil y seguido en el ordenador, y el PDF del certificado. Al publicar, quien tenga un examen empezado de antes encontrará el temario cerrado hasta entregarlo.
- [ ] **Probar con una cuenta real**, gratis y Premium, lo que la base simulada no puede enseñar: activar y quitar la verificación en dos pasos, cambiar la contraseña, `/premium/gracias` tras un pago, una suscripción cancelada, subir y ver capturas en el Diario, exportar el CSV, descargar el certificado en PDF desde Safari y Firefox, y guardar y quitar un término desde su ficha.
- [ ] **Decisiones del admin**: (1) el hero de `/herramientas/portfolio` enseña en grande las cifras reales de la cartera, sean las que sean; (2) `/premium` termina con el descargo entero (`DisclaimerRiesgo`), muy largo en el móvil: en las fichas del Portfolio y del Diario se quitó el 19-11-2026; (3) la ficha de término no lleva llamada a mitad del texto, solo arriba y al final; (4) quien ya es Premium ve la tarjeta de Premium al final de la ficha de curso («Ya tienes acceso») y no en `/cursos`; (5) el Diario vuelve a tener el botón «Apuntar una operación» a la vista en todas sus pestañas, en la portada: el 30-11-2026 se quitó «Nueva operación» de la barra de pestañas; (6) el confeti del aula sale solo al aprobar el examen final, no en los de módulo.
- [ ] **Menor**: en la franja del foro de la portada (aprobada, no se toca sin preguntar), la etiqueta «Nuevo» en violeta sobre tinta tiene poco contraste.
- [ ] **Avisos de `check:seo`** (contenido, no diseño): en `cursos/psicologia-del-trading`, una frase de más de 40 palabras y la densidad de «psicología del trading» justo en el suelo (0,40 %); en `herramientas/diario`, no hay `BreadcrumbList` porque la página no enseña migas, y el enlace externo es el contacto por Instagram.
- [ ] **Deuda de eslint `react-hooks`**, anterior al rediseño y que no bloquea nada: `npx eslint src`.
- [ ] **Miniaturas de YouTube en la portada**: se cargan de `i.ytimg.com` (Google) sin pasar por el consentimiento. Ya era así antes; revisar con `PLATAFORMA.md` (analítica y consentimiento).

## Funcionalidades pedidas

### 00zd. Guías antiguas puestas al día (28-12-2026)

Rehechas o corregidas nueve guías publicadas con las búsquedas reales: fiscalidad, blockchain, XRP, Worldcoin, Render, Hyperliquid, Ethereum, Solana y diario de trading. Datos y fuentes, en `informes/guia-<slug>-hoja-de-datos.md` (los de fiscalidad, en `informes/revision-curso-fiscalidad-cripto-espana.md`, punto 4). Queda:

- [ ] **Ethereum**: Glamsterdam se espera el 26-01-2027, sin confirmar. Al activarse, pasarla a hecho.
- [ ] **Fiscalidad**: cuando salga la orden de la Renta 2026 (marzo de 2027), cambiar fechas y casillas 1800-1814. Si se aprueba la ley de la DAC8, su apartado.
- [ ] **Comprobar en su fuente original**: avisos de la FCA y de Singapur sobre Hyperliquid, medidas de Portugal, Hong Kong, Kenia, Indonesia, Filipinas y Tailandia sobre Worldcoin, y si hay recurso al Supremo por la sentencia de la Audiencia Nacional. Hoy están con prensa.
- [ ] **Vídeos de Worldcoin y de Render**: ver si lo que cuentan sigue siendo cierto (Worldcoin ya no regala monedas a gente nueva desde el 01-06-2026).
- [ ] **Search Console, tanda del 29-12-2026: nueve páginas.** **Sin hacer: el 29-12-2026 Google respondió «Cuota superada» ya en la primera (`/glosario`, que sigue sin indexar), así que no se pidió ninguna y siguen pendientes las nueve.** **Tope: 9 peticiones al día**, nunca agotar el cupo (lo pidió el admin el 28-12-2026; Google corta en unas 10). En este orden: `/glosario` (sin indexar desde agosto), `/guias/solana`, `/guias/como-hacer-un-diario-de-trading`, y las fichas `/glosario/` `blockchain`, `nft`, `altcoin`, `stop-loss`, `kyc` y `apalancamiento`. Antes de pedir cada una, inspeccionarla: si es una ficha y ya está en Google, no se gasta y entra la siguiente. Tanda posterior: `cold-wallet` y el resto de fichas sin indexar. Necesita el Chrome del admin abierto con su sesión.
- [ ] **Comprobar si han entrado** XRP, Render, Cardano y el curso de Psicología, pedidas el 28-12-2026 porque no estaban en Google (ese día se pidieron también fiscalidad, Worldcoin, Quant, Hyperliquid, blockchain y Ethereum).
- [ ] **A las 4-6 semanas de subirlas**, Search Console: comparar impresiones y clics de las nueve con los de antes.


### 00zb. Los cursos, al patrón definitivo (27-12-2026)

La guía quedó cerrada ese día ([`CURSOS.md`](./CURSOS.md), **patrón 2**): cómo es todo curso por dentro (punto 2), seis fases para uno nuevo y el método para mejorar uno que ya existe (punto 10). Cómo está cada curso, y qué le falta para el patrón:

```bash
npm run check:curso                 # todos
npm run check:curso -- <slug>       # uno, lección a lección
```

**Aprobado entero por el admin el 27-12-2026**, que pidió aplicarlo paso a paso y sin que se olvide nada. **En este orden**, para tocar cada curso una sola vez:

- [ ] **7 · DeFi y stablecoins: APARCADO por el admin (28-12-2026), nota de partida 10 de 20.** No seguir hasta que él lo diga. Hecho: datos, diseño (6 módulos, 19 lecciones, Marina y el protocolo inventado Almenara), módulos 1 a 5 con sus bancos, la 6.1 y la ficha pública. Falta: la 6.2 (tiene el texto viejo), `modulo-6.json`, `final.json` (es el viejo), la lectura entera, el informe y el revisor. **No subirlo así.** Todo está en `informes/en-curso/`: el curso nuevo en `defi-nuevo/`, su ficha pública en `defi-ficha-cursos-seo.txt`, y `ENCARGO-DEFI.md`, `DEFI-DATOS.md` y `DEFI-REVISION.md`. En `scripts/cursos/defi-y-stablecoins/` sigue el curso de siempre, el que está publicado, para no bloquear las subidas. **Al retomarlo:** copiar `defi-nuevo/` encima, quitando `05-03-tu-lista-antes-de-depositar.html`, y devolver la ficha a `src/lib/cursos-seo.ts`.
- [ ] **8 · Futuros y Análisis técnico: APLAZADOS por el admin (28-12-2026).** No empezarlos hasta que él lo diga. Les falta lo del patrón 2 (repaso, tipos, cierre de módulo, bancos más largos) y su ficha (`CURSO_SEO`).

**Encargo del admin (27-12-2026):** al cerrar Seguridad cripto, seguir con los demás cursos publicados, **uno a uno y sin paradas intermedias**, en el orden de esta lista. La revisión de cada uno se escribe igual, y las decisiones que se tomen en ella se le cuentan al entregarlo.

Cada curso se revisa con su informe (`plantillas/cursos/revision.md`) y su revisor, **no se vuelve a subir sin el sí del admin**, y al cumplirlo todo se le pone `"patron": 2`. Al revisar cada curso se arregla también la respuesta más larga y las respuestas de broma, en los exámenes y en las preguntas de las lecciones (el admin cambió de criterio el 27-12-2026: «así lo dejamos ya todo hecho»).

**Para decidir con el admin, visto al rehacer Psicología:** el Diario vacío dice «A partir de 30 operaciones, tus números empiezan a decir la verdad» y el hito «Muestra fiable» empieza en 30. Con 30 operaciones, un método que acierta el 55 % sale en pérdidas el 23 % de las veces. Proponer 100 y matizar los sellos «Con ventaja» y «Sólido», que hoy salen desde la primera operación.

**Cuando haya alumnos:** mirar qué preguntas se fallan más y en qué lección se deja cada curso (`CURSOS.md` § 10, paso 4). Hoy no hay datos.

### 00zc. Tres guías decididas en vez de cursos (27-12-2026)

Desarrolladas en [`GUIAS-PENDIENTES.md`](./GUIAS-PENDIENTES.md), «Otras ideas». Como toda guía, con su auditoría y sus capturas:

- [ ] **Staking**: de dónde sale lo que te pagan.
- [ ] **Herencia**: qué pasa con tus criptomonedas si te pasa algo.
- [ ] **MiCA**: qué protege al inversor y qué no.

### 00w. Registro con Outlook e iCloud: probar con cuentas reales

- [ ] El SQL (`scripts/enforce-email-domain.sql`) está ejecutado (comprobado el 25-12-2026: `normalizar_email` ya trata `@me.com` como iCloud). Falta **probar un registro real** con un `@outlook.com` y otro con un `@icloud.com`.

### 00m. Guía «Criptomonedas poscuánticas»: publicada el 08-12-2026, lo que queda

`/guias/criptomonedas-poscuanticas` está publicada y en `GUIDES` (consulta «criptomonedas poscuánticas»), enlazada desde `/guias/computacion-cuantica-bitcoin` y desde las fichas de criptografía poscuántica, de retículos y de firma basada en hash. Con ella entran dos fichas nuevas del diccionario, `criptografia-de-reticulos` y `firma-basada-en-hash`, que se despliegan con ella y la enlazan. Datos y fuentes: `informes/guia-criptomonedas-poscuanticas-hoja-de-datos.md`.

- [ ] **Revisar cifras en marzo de 2027**: QRL 2.0 (versión candidata anunciada el 4-12-2026), Cellframe 5.9 y 6.0, el desbloqueo de Quantus (septiembre de 2027).

### 00v. Tanda 5 de borradores (Bittensor, Ethena, Aave y Quant), rehechos el 20-12-2026: lo que queda

**Bittensor** se rehízo y reauditó el 20-12-2026 con el método de diez pasos (emisión, staking y redes leídos en la propia cadena por su RPC; CoinGecko, que va retrasado, y Kraken; la quema de la versión 508 y las firmas poscuánticas de diciembre; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-bittensor-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Bittensor: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Bittensor, al revisarla**: comprobar en la cadena cuánto quema de verdad la tasa de la versión 508 frente a la estimación de unos 1.000 TAO al día.

**Ethena** se rehízo y reauditó el 20-12-2026 con el mismo método (panel de transparencia y sus API públicas: respaldo por activo y por exchange, fondo de reserva y rendimiento de sUSDe; DefiLlama y CoinGecko; inversión de Tether; dictamen de ESMA; simulador con la cobertura actual; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-ethena-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Ethena: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Ethena, después del 08-01-2027**: comprobar qué han hecho los exchanges con MiCA con USDe al acabar el plazo de ESMA y corregir la sección `espana`, las preguntas y el quiz.

**Aave** se rehízo y reauditó el 20-12-2026 con el mismo método (DefiLlama; la app oficial, con tipos reales del día; CoinGecko; la propuesta del foro de gobernanza del 17-12-2026 que cierra el déficit de rsETH; documentación de v4; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-aave-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Aave: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Aave, al revisarla**: si se aprobó en cadena el cierre del déficit de Core, qué pasó con el de Arbitrum y si llegó la actualización de Aavenomics con recompras.

**Quant** se rehízo y reauditó el 20-12-2026 con el mismo método (CoinGecko, Kraken y Ethplorer; comunicado de UK Finance; elección de The Clearing House; simulador de licencias con el precio y el volumen de hoy; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-quant-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Quant: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Quant, en el primer semestre de 2027**: si arranca la red de The Clearing House y si algún acuerdo menciona QNT.

### 00u. Tanda 4 de borradores (Toncoin, Hedera y Rain), rehechos el 20-12-2026: lo que queda

**Toncoin** se rehízo y reauditó el 20-12-2026 con el método de diez pasos (configuración de la red, validadores, ritmo de bloques y stake del elector por tonapi; emisión calculada en la red; CoinGecko y Kraken; canal público de Durov; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas de los mensajes de Durov). La hoja de datos, en `informes/guia-toncoin-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Toncoin: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Toncoin, fechas que obligan a volver**: el 21-02-2027, cuando pueden moverse los 1.081 millones congelados; y cualquier novedad del caso Durov en Francia.

**Hedera** se rehízo y reauditó el 20-12-2026 con el mismo método (nodo espejo: oferta, staking, 31 nodos, USDC y la suma de los bloques del 19-12-2026; tesorería del consejo con datos del 08-12; tarifas oficiales, sin cambios; CoinGecko y Kraken; piezas comunes, quiz con las respuestas repartidas y una pregunta nueva; preguntas; tres capturas). La hoja de datos, en `informes/guia-hedera-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Hedera: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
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
- [ ] **Bitcoin Cash, al revisarla**: los precios de `GuideBitcoinCashReparto`, la mejora de cada 15 de mayo y si la DGT publica una consulta sobre divisiones.

**Avalanche** se rehízo y reauditó el 19-12-2026 con el mismo método (emisión, validadores y staking en la P-Chain; explorador oficial; documentación de Helicon y del token; CoinGecko; API de las plataformas; secciones nuevas de España y preguntas; tres capturas). La hoja de datos, en `informes/guia-avalanche-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Avalanche: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Avalanche, al revisarla**: cambiar las cifras de Blockworks por las del informe del cuarto trimestre de 2026 cuando salga, y `OFERTA_ACTUAL` de `GuideAvalancheStaking`.

### 00r. Tanda 1 de borradores (BNB, TRON y Stellar), rehechos el 19-12-2026: lo que queda

**BNB** se rehízo y reauditó el 19-12-2026 con el método de diez pasos (cifras releídas en la propia red por su RPC pública, en los avisos oficiales de quema, en la página de staking, en CoinGecko, DefiLlama y las API de las plataformas; calculadora nueva con la fórmula oficial de la quema; secciones nuevas de staking, Binance y España paso a paso, Hacienda y preguntas; cuatro capturas reales). La hoja de datos, en `informes/guia-bnb-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **BNB: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **BNB, fechas que obligan a volver**: el 31-12-2026 (cierre de las cuentas de Binance en España) y la 38.ª quema (mediados de enero de 2027): actualizar la tabla, `QUEDAN` y `PRECIO_HOY` de `GuideBnbQuema`.

**TRON** se rehízo y reauditó el 19-12-2026 con el mismo método (recibos de 21 envíos reales de USDT leídos por TronGrid; parámetros de la red; suministro, quema, votos y rendimiento por la API de Tronscan; transparencia de Tether; API de las plataformas; sección nueva sobre la emisión, que demuestra que TRX ya no es deflacionario; España y Hacienda; preguntas; tres capturas). La hoja de datos, en `informes/guia-tron-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **TRON: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **TRON, al revisarla**: el precio de la energía (lo votan los superrepresentantes) y el suministro neto, que puede volver a bajar si sube el uso; las constantes de `GuideTronEnvio`.

**Stellar** se rehízo y reauditó el 19-12-2026 con el mismo método (la red por su API Horizon; el reparto de los XLM y el plan poscuántico en el panel oficial; DefiLlama; fondos tokenizados por RWA.xyz citado en prensa; API de las plataformas; secciones nuevas de España y Hacienda y preguntas; tres capturas). La hoja de datos, en `informes/guia-stellar-hoja-de-datos.md`. No se creó ninguna ficha.

- [ ] **Stellar: 3 pegatinas**: sus prompts, en `PEGATINAS-PENDIENTES.md`. La portada del cuaderno ya está colocada.
- [ ] **Stellar, fechas que obligan a volver**: la etapa 2 del plan poscuántico (primer trimestre de 2027). Al revisarla, el reparto de la fundación y los fondos tokenizados.

### 00x. Once guías en borrador: Shiba Inu, Pepe, Venice, JUST, Morpho, Pump.fun, Sky, Aster, Algorand, Internet Computer y Ethereum Classic (27-12-2026)

Escritas, auditadas, con capturas, quiz, pieza interactiva y logro. Datos y fuentes: `informes/guia-<slug>-hoja-de-datos.md`. Con ellas entran cinco fichas del diccionario (`memecoin`, `entorno-de-ejecucion-de-confianza`, `boveda`, `curva-de-emision` y `funcion-aleatoria-verificable`) y el filtro «Meme coins» de `/guias`, que aparece solo cuando hay publicada una guía con la etiqueta `TAG_MEME`.

- [ ] **Portadas** (`-cuaderno.webp`) de Shiba Inu, Pepe, Morpho, Sky, Aster, Algorand, Internet Computer y Ethereum Classic (Venice, JUST y Pump.fun ya la tienen): los prompts están en `disenos/portadas-doce-guias.md` y el logo de cada una en `disenos/logos/`. Al colocarla, campo `portada` en `src/lib/guides.ts`.
- [ ] **Fechas que caducan**, para revisar antes de publicar:
  - Morpho: la DAO va a debatir si activa la comisión del protocolo (apartados 6 y 10, quiz 3).
  - JUST: ronda de quema de enero de 2027 (apartado 6 y preguntas).
  - Venice: recortes de emisión del 5-1, 5-2 y 5-3-2027.
  - Pump.fun: liberación mensual hacia el 12 de cada mes; fin del compromiso de recompra, abril de 2027.
  - Sky: la penalización de MKR sube al 7 % hacia marzo de 2027 (respuesta de arriba, apartado 2, conversor y quiz 1). Se lee en el contrato 0xA1Ea1bA18E88C381C724a75F23a130420C403f9a (`fee`).
  - Aster: quema quincenal; el equipo empieza a cobrar en septiembre de 2027.
  - Algorand: el bono por bloque baja un 1 % cada 33 días; votos y sorteo poscuánticos, previstos para 2027.
  - Internet Computer: el ajuste al convertir la recompensa y el rendimiento por plazo cambian a diario.
  - Ethereum Classic: propuesta Wasp, primer trimestre de 2027; cierre de ETC Cooperative.
- [ ] **Al publicar cada guía, enlazarla** (Fase 10). Frases exactas; los números de línea se mueven:
  - Venice: guía de NEAR (chat privado) y de Bittensor; fichas `inferencia` y `quema-de-tokens`.
  - JUST: guía de TRON, tras «la que le cede un tercero, que la alquila.»: «Uno de esos mercados es JustLend, de JUST.»; fichas `recompra-de-tokens`, `quema-de-tokens` (fila «Por recompra») y `token-de-gobernanza`.
  - Morpho: guía de Aave («El segundo de la lista, Morpho»); fichas `boveda` (nombra Morpho), `token-de-gobernanza`, `deuda-incobrable` y `lending`.
  - Pump.fun: guía de Solana («crear y lanzar una moneda cuesta casi nada»); fichas `memecoin`, `curva-de-emision` (la nombran) y `recompra-de-tokens` (hito del 10-10-2025).
  - Sky: fichas `deuda-incobrable` (hito «12-13 mar 2020 · MakerDAO»), `depeg` y `dao`; guía `que-es-la-blockchain` («MakerDAO, Uniswap DAO»).
  - Aster: guía de Hyperliquid; fichas `wash-trading`, `contrato-perpetuo` y `libro-de-ordenes`.
  - Algorand: guías de criptomonedas poscuánticas («En Algorand, por ejemplo,») y Cardano; fichas `funcion-aleatoria-verificable` (la nombra), `slashing` y `prueba-de-participacion`.
  - Internet Computer: fichas `web3`, `token-envuelto` y `tolerancia-a-fallos-bizantinos`; guía de Render.
  - Ethereum Classic: fichas `hard-fork`, `gobernanza` (ya la nombran), `ataque-del-51` y `confirmacion`; guía de Ethereum.
  - Shiba Inu: fichas `memecoin` («Dogecoin, Shiba Inu»), `quema-de-tokens` (tras «Divide siempre entre el total»), `bridge` (tras «Varios de los mayores robos de la historia del sector fueron a puentes.») y `market-cap`; guía de Uniswap (tras «Hay copias de casi todo, con el mismo nombre y el mismo logotipo.»).
  - Pepe: fichas `memecoin` (tras «Desde entonces se han creado millones de copias de esa idea.»), `market-cap` (tras «hunde el precio mucho antes de llegar a esa cifra») y `quema-de-tokens` (tras «Reduce las monedas que existen; no crea compradores.»); guía de Uniswap, en la misma frase que Shiba Inu.
- [ ] **Shiba Inu, en marzo de 2027**: volver a leer la quema, el uso de Shibarium y si se ha pagado algo de SOU.

### 00za. Bitcoin, Lighter y Dogecoin: publicadas el 27-12-2026, lo que queda

Ascendidas a `GUIDES` y con sus enlaces entrantes puestos (fichas y guías). Llevan su portada como imagen al compartir (`openGraph.images` y `twitter`).

- [ ] **Fechas que obligan a volver**: Dogecoin, el 31-12-2026 (House of Doge deja el nombre); Lighter, el desbloqueo de equipo e inversores, hasta el 28-1-2027 (apartados 6 y 9 y quiz 4).
- [ ] **Search Console a las 4-6 semanas**: «qué es bitcoin», «lighter lit» y «qué es dogecoin».

### 00z. Siete guías en borrador: LayerZero, Dash, Filecoin, VeChain, Stacks, Pyth Network y Aptos (27-12-2026)

Escritas, auditadas, con capturas, quiz, pieza interactiva y logro. Datos y fuentes: `informes/guia-<slug>-hoja-de-datos.md`. Con ellas entra la ficha `ipfs`.

- [ ] **Portadas** (`-cuaderno.webp`) de Dash, Filecoin, Stacks, Pyth Network y Aptos (LayerZero y VeChain ya la tienen): los prompts están en `disenos/portadas-puesto-101-en-adelante.md` y los logos en `disenos/logos/`. Al colocarla, campo `portada` en `src/lib/guides.ts`.
- [ ] **Fechas que caducan**, para revisar antes de publicar:
  - VeChain: del 8 al 15-1-2027 se vota si la fundación deja de sostener VeBetterDAO (apartado 5 y riesgos). Publicarla antes o releer esa parte.
  - LayerZero: cada día 20 hay un desbloqueo menos (texto, riesgos, ejemplo y `MESES`, `PRECIO` y `CIRCULANTE` de `GuideLayerzeroDesbloqueos.tsx`); el 31-3-2027 cambian el staking y las votaciones.
  - Pyth Network: último desbloqueo, hacia el 20-5-2027 (apartados 6 y 9, calculadora y quiz 5); informes mensuales de ingresos y compras.
  - Dash: firmas nuevas, a mediados de marzo de 2027; norma europea, el 10-7-2027; bajada de la recompensa, hacia septiembre de 2027.
  - Filecoin: el panel de datos (pagos, capacidad, salto de datos de diciembre) y los precios.
  - Stacks: pago de cada ciclo de dos semanas y sBTC en circulación (apartados 4 y 7 y calculadora); revisión de la emisión prevista para 2027.
  - Aptos: si se programa el tope de 2.100 millones (apartado 5, preguntas y quiz 3); tasa del staking; Shelby.
- [ ] **Al publicar cada guía, enlazarla** (Fase 10). Se busca la frase; los números de línea se mueven:
  - LayerZero: fichas `recompra-de-tokens` («El de LayerZero fue una sola operación»: enlazar y dejar «fue, casi todo, una sola operación») e `interoperabilidad` (tras «ese es el tamaño real de tu riesgo.»: «En abril de 2026 bastó una para robar 292 millones de dólares a una aplicación que usaba LayerZero.»); guía de Chainlink (fila «Mensajes entre redes (CCIP)»: «. Compite con LayerZero»).
  - Dash: fichas `masternode` («La idea la popularizó Dash» y, tras «aunque entonces la máquina deja de cobrar.»: «En la guía de Dash tienes las cuentas de un año, con calculadora.») y `moneda-de-privacidad` («Dash», en la tabla); guías de Monero («es el caso de Zcash, que explica la guía de Zcash»: «, y de Dash») y Litecoin (al final del párrafo «La ventaja de los 2,5 minutos casi desaparece.»: «Dash, que nació de su código, lo resolvió con ordenadores que firman cada pago en segundos.»).
  - Filecoin: fichas `ipfs` («Filecoin», en el primer párrafo) y `token-de-utilidad` (tras «sea cual sea su cotización»: «En Filecoin ni eso: el servicio nuevo se paga con una stablecoin.»); guías de Render (tras «las cuatro tensiones que más se le señalan.»: «A Filecoin, la red DePIN de almacenamiento, le pasa algo parecido: reparte mucha más moneda de la que cobra a sus clientes.»), Bittensor («inferencia, almacenamiento, predicciones») y NEAR (tras «y liberar sitio tiene premio.»: «No sirve para guardar archivos grandes: para eso hay redes como Filecoin.»).
  - VeChain: guías de blockchain (`ex: "VeChain, IBM Food Trust"`) y Hedera (tras «no es una promesa de uso.»: «En VeChain pasó con Walmart o BMW.»); fichas `delegacion` («En VeChain, por ejemplo, delegas con un NFT y sales al acabar el turno del validador.») y `dao` (tras «Casi todas dependen de una fundación»: «VeBetterDAO, en VeChain, es un caso claro: la fundación paga sus servidores.»; revisar tras la votación de enero).
  - Stacks: fichas `capa-2` (tras «sin operador que agrupe nada.»: «Stacks también se presenta como capa 2 de Bitcoin, aunque para sacar tus bitcoins dependes de un grupo de firmantes.»), `token-envuelto` (tras «bitcoin dentro de Ethereum.»: «Otro es sBTC, bitcoin dentro de Stacks.») y `multifirma` (tras «la propia red comprueba que hay firmas suficientes.»: «Así se guardan los bitcoins de sBTC, en Stacks: 15 firmantes y 11 firmas para moverlos.»).
  - Pyth Network: guías de Chainlink («Pyth, RedStone o Chronicle» y «Pyth recoge los datos directamente») y Aave (tras «puede disparar liquidaciones.»: «Ya pasó en 2021 con un precio erróneo de Pyth, en aplicaciones de Solana.»); ficha `oraculo` («Depende de un tercero y puede publicar con retraso»: «, como se ve en Pyth»).
  - Aptos: guías de Sui («Aptos, otra red fundada por exempleados de Meta»), Solana (tras «no tienen por qué esperar el uno al otro.»: «Aptos también trabaja en paralelo, pero comprueba los choques después.») y criptomonedas poscuánticas (tras «cada usuario tiene que activarla en su cuenta.»: «Aptos sumó esa opción el 21 de diciembre de 2026.»; antes, ver si cambia el recuento de «las nueve»); ficha `lenguaje-move` («hoy lo usan Sui y Aptos»).

### 00y. Guías del puesto 61 al 100 en borrador: Jupiter, PancakeSwap, Cosmos, Starknet, Midnight, Mantle, Pearl, Injective, XDC Network y Beldex (27-12-2026)

Escritas, auditadas, con capturas, quiz, pieza interactiva y logro. Datos y fuentes: `informes/guia-<slug>-hoja-de-datos.md`. Con ellas entran las fichas `agregador-de-dex` y `masternode`.

- [ ] **Portadas** (`-cuaderno.webp`) de Jupiter, PancakeSwap, Midnight, Mantle, XDC Network, Beldex y Pearl (Cosmos, Starknet e Injective ya la tienen): los prompts están en `disenos/portadas-puesto-61-100.md` y los logos en `disenos/logos/`. Al colocarla, campo `portada` en `src/lib/guides.ts`.
- [ ] **Fechas que caducan**, para revisar antes de publicar:
  - Cosmos: el 12-1-2027 Circle pausa el USDC de Noble; la conexión IBC con Ethereum está parada desde el 10-12-2026; votaciones del rediseño de ATOM, de finales de enero a finales de febrero de 2027.
  - Starknet: liberaciones del 15 de enero, febrero y marzo de 2027 (apartados 5, 6 y 9, calculadora y quiz 3) y cualquier votación o red de pruebas de la capa 1 (respuesta de arriba, apartado 7 y quiz 4).
  - Midnight: hacia el 4-3-2027 cierra midnight.gd.
  - PancakeSwap: el fondo de staking acaba el 11-2-2027; paso de BNB Chain al reparto 88/12 (apartado 2 y su tabla).
  - Jupiter: votación sobre los JUP recomprados, anunciada para principios de 2027 (apartado 6); cotizaciones de la calculadora.
  - Mantle: precio y tesorería (y las cuatro constantes de `GuideMantleTesoreria.tsx`); si se aprueba comprar MNT con los ingresos.
  - Pearl: el cambio PIP-3 puede activarse en cualquier momento (apartado 6 y quiz 4); fin del bloqueo del equipo hacia el 9-5-2027 (apartados 4 y 9); ficha de Together AI (apartado 3); precios y tarjetas de la calculadora.
  - Injective: recompra cada 28 días (la siguiente, hacia el 20-1-2027); inflación y castigo cambian por votación; posible informe del robo de agosto o de la parada de noviembre (apartado 9).
  - XDC Network: si la quema y las recompensas nuevas pasan a la red principal, cambian los apartados 5 y 6, la calculadora y los quiz 3 y 4; otra salida anual de monedas hacia febrero de 2027.
  - Beldex: versión nueva tras la 7.0.4 y aviso 240 de su GitHub (apartado 3); norma europea el 10-7-2027; fin de la suspensión de la reserva el 30-9-2028. Las órdenes del simulador llevan fecha y hora.
- [ ] **Al publicar cada guía, enlazarla** (Fase 10). Se busca la frase; los números de línea se mueven:
  - Jupiter: fichas `recompra-de-tokens` («El fundador de Jupiter planteó»), `slippage` (tras «para conseguir mejor precio.»: «En Solana, el más usado es Jupiter.»), `impacto-en-el-precio` (tras «Usa un agregador.») y `agregador-de-dex` (la nombra en la tabla y las preguntas); guía de Solana (tras «con órdenes que se ejecutan casi al instante.»: «Para comparar precios entre ellos se usa Jupiter.»).
  - PancakeSwap: guía de BNB (tras «en un exchange descentralizado»: «, como PancakeSwap») y de Uniswap (tras «la propia web elige la ruta más barata entre ellos.»: «PancakeSwap hace lo mismo en BNB Chain.»); fichas `dao` (tras «de unas pocas carteras con muchos votos»: «, como en PancakeSwap en octubre de 2026,») y `perdida-impermanente` («como los de Uniswap»: «o PancakeSwap»).
  - Cosmos: fichas `slashing` (fila «Cosmos Hub»), `subred` («El Cosmos Hub activa las transferencias por IBC»), `interoperabilidad` («las redes de Cosmos»), `memo` («EOS y Cosmos (ATOM)») y la del pool de staking (fila «Cosmos»).
  - Starknet: guías de criptomonedas poscuánticas («En Algorand, NEAR o Starknet la protección es opcional») y Ethereum («Arbitrum, Optimism, Base o zkSync son capas 2.»: cambiar zkSync por Starknet); fichas `prueba-de-conocimiento-cero`, `capa-2` y `rollup` («zkSync, Starknet»).
  - Midnight: guías de Cardano («Midnight es una red hermana»), Monero (al final del párrafo «Otras monedas ofrecen privacidad como una…»: «En Midnight ni siquiera es la moneda la que oculta, sino cada aplicación.») y Zcash (al final del párrafo «Zcash es una moneda de privacidad, pero de un tipo…»: «Otra vía es la de Midnight, que esconde los datos de las aplicaciones y deja su moneda a la vista.»).
  - Mantle: fichas `tesoreria` (tras «Hay tres preguntas que la cifra no responde.»: «La de Mantle, por ejemplo, anunciaba 1.033 millones de dólares en diciembre de 2026, y más de la mitad era su propia moneda.»), `capa-2` (tras «pero estás confiando en un equipo, no en Ethereum.»: «Es el caso de Mantle en diciembre de 2026.») y `dao` (tras «quien controle tres millones decide el resultado sin ayuda de nadie.»: «No es teoría: en noviembre de 2026, siete carteras pusieron casi todos los votos de una decisión de Mantle.»).
  - Pearl: guías de Bittensor (tras «trabajo de inteligencia artificial y se hace staking.»: «Otra red que paga por cálculos de IA, pero minando, es Pearl.») y Render (tras «es Bittensor.»: «Y Pearl paga a las tarjetas gráficas por minar con ese mismo tipo de cálculo.»); fichas `minero` (tras «dejaron fuera a los procesadores.»: «Hoy siguen minando en redes como Pearl.») y `ataque-del-51` (tras «alquilar la potencia de esta red durante una hora?»: «En Pearl, por ejemplo, dos direcciones cobraban el 61 % de los bloques a finales de 2026.»).
  - Injective: fichas `exploit` («el hackeo de Injective se llevó»), `validador` («en el hackeo de Injective: varios»), `quema-de-tokens` (fila «Varios exchanges y protocolos con ingresos propios»: «, como Injective») y `slashing` (fila nueva antes de Polkadot: «Injective · Previsto, pero hoy está a cero · Hoy no»).
  - XDC Network: ficha `masternode` («XDC Network», en la tabla); `validador` (tras «que tienen que ponerse de acuerdo.»: «En alguna son muchas menos: en XDC Network, 108.»); `oferta-circulante` (tras «ni las que todavía no se han emitido.»: «En XDC Network, por ejemplo, el 41 % de las monedas existentes no circula.»); `quema-de-tokens` (tras «no crea compradores.»: «Y conviene comprobar que ocurre: en XDC Network se anuncia, pero en diciembre de 2026 solo funcionaba en pruebas.»); guía de Quant (tras «con cualquiera de esas redes.»: «XDC Network, otra habitual de esas noticias, es una red pública para financiar el comercio.»).
  - Beldex: ficha `masternode` («Beldex», en la tabla); `moneda-de-privacidad` («Monero oculta siempre» → «Monero oculta siempre, igual que Beldex, que parte de su código»); `conjunto-de-anonimato` (tras «la gente que decide entrar en ella.»: «En Beldex, cada firma se esconde entre diez.»); `dilucion` (tras el párrafo «Una liberación de tokens no crea monedas…»: «El caso extremo es Beldex: en 2021, un solo bloque multiplicó por siete sus monedas.»); guía de Monero (tras «Dieciséis candidatos son pocos»: «(Beldex, que copió su código, usa diez)»).

### 00r. Seis guías en borrador: Polkadot, Arbitrum, Polygon, Ondo, Kaspa y Pi Network (27-12-2026)

Escritas, auditadas y en `BORRADORES`, con su hoja de datos en `informes/` y cinco fichas nuevas (`parachain`, `cadena-lateral`, `accion-tokenizada`, `mainnet`, `presupuesto-de-seguridad`). Lo que falta:

- [ ] **Las portadas de Polkadot, Arbitrum, Polygon y Pi Network** (Kaspa y Ondo ya la tienen): el admin tiene los prompts y los logos (`disenos/logos/`). Al llegar, a `public/guias/<slug>-cuaderno.webp` y a su campo `portada`.
- [ ] **Al publicar cada guía, enlazarla desde las fichas nuevas**, donde ya se nombra en texto (los enlaces se quitaron el 27-12-2026 para no llevar a un 404): `polkadot` en parachain («Polkadot»), presupuesto-de-seguridad («Polkadot»); `polygon` en cadena-lateral («Polygon»); `ondo` en accion-tokenizada («Ondo»); `kaspa` en presupuesto-de-seguridad («Kaspa»); `pi-network` en mainnet («Pi Network»).
- [ ] **Fechas que caducan**: Kaspa baja la recompensa el **4-1-2027** (apartados 4 y 6 y simulador); Ondo libera tokens el **18-1-2027** y tiene juicio a finales de enero (apartados 7 y 9, simulador y quiz); Polygon rebaja el staking el **1-2-2027**; Acala (Polkadot) cierra el 10-2-2027. Si se publican después, se rehace esa parte antes.
- [ ] **Al publicar, enlaces entrantes** desde lo que ya nombra cada proyecto:
  - Polkadot: fichas `subred`, `slashing` y `staking`; guía de Bittensor («construida con la tecnología de Polkadot»).
  - Arbitrum: guías de Ethereum, Uniswap, Rain y Aave; ficha `capa-2`.
  - Polygon: fichas `permuta` («sustituye su token antiguo por uno nuevo»), `capa-2` y `evm`.
  - Ondo: guías de blockchain (`ex: "Ondo Finance…"`) y Canton; fichas `tokenizacion` y `token-de-gobernanza`.
  - Kaspa: fichas `grafo-aciclico-dirigido`, `prueba-de-trabajo`, `confirmacion` y `asic`; guía de Hedera.
  - Pi Network: fichas `actividad-economica`, `oferta-circulante` y `airdrop`; guía de Stellar.

### 00q. Capturas reales en las guías ya publicadas (19-12-2026)

Desde el 19-12-2026 toda guía lleva al menos tres capturas reales de sus fuentes clave (skill `capturas-guia`, `<GuiaCaptura>`), y `npm run check` lo exige a las auditadas o publicadas desde esa fecha. Las cinco últimas se cerraron sin ellas.

- [ ] **Ponerles capturas** a Litecoin, Zcash, Monero, Cardano y Chainlink (Chainlink ya tiene alguna: comprobar cuántas). Proponérselo al admin al cerrar la tanda 1 (BNB, TRON y Stellar).

### 00p. Cardano, Chainlink y Litecoin: publicadas, lo que queda

Las tres las publicó el admin desde `/admin/acciones` y el 19-12-2026 se ascendieron a `GUIDES`. Sus fechas de `publicadaEl` (03-12, 07-12 y 16-12-2026) se dedujeron del orden del listado público, porque la tabla `guias_publicadas` no se pudo leer. Enlaces entrantes nuevos: Litecoin desde `mineria-fusionada`, `segwit`, `confirmacion` y `moneda-de-privacidad`; Chainlink desde `mediana`, `interoperabilidad` y `oraculo` (con una frase nueva y la cifra de DefiLlama del 06-12-2026); Cardano desde `delegacion` y `epoca`. Datos y fuentes: `informes/guia-litecoin-hoja-de-datos.md` y `informes/guia-chainlink-hoja-de-datos.md`.

- [ ] **Repetir `npm run check:seo`** en las tres tras desplegar («qué es cardano», «qué es chainlink», «qué es litecoin»).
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

Canton, Sui, Toncoin (ahora Gram), Hedera, Rain, Bittensor, Quant, Ethena y Aave están escritas, **auditadas enteras (Fases 0-17)** y **publicadas y en `GUIDES`** (las últimas, Hedera, Quant, Bittensor y Ethena, el 26-12-2026; `BORRADORES` está vacío). Con ellas se vacía la lista de `GUIAS-PENDIENTES.md`. Para que nada enlace a una página en blanco se crearon **76 fichas nuevas del diccionario**, todas ampliadas (`npm run check:glosario` en verde, 199 términos).

- [ ] **Revisar las cifras que caducan antes de publicar.** Todas las guías llevan precio, capitalización y datos de red a 14-11-2026, y varias calculadoras tienen constantes fechadas en su componente (`GuideCantonEmision`, `GuideEthenaCobertura`, `GuideQuantLicencias`, `GuideBittensorReparto`, `GuideHederaComisiones`, `GuideSuiComisiones`, `GuideAvalancheStaking`, `GuideBitcoinCashReparto`, `GuideRainProporciones`). Las más volátiles: Rain (proyecto reciente: cifras, desbloqueos, situación con la DGOJ), Ethena (composición del respaldo de USDe y plazo de ESMA), NEAR (HSP-029, que baja la emisión), Toncoin (descongelación del 21-02-2027) y Avalanche (tasa de Helicon hasta el 21-12-2026).
- [ ] **Criterios fiscales sin consulta de la DGT**: las guías y fichas lo dicen así en el texto, pero conviene que alguien con criterio fiscal los revise. Los principales: monedas recibidas en un hard fork (Bitcoin Cash, ficha `hard-fork`), tokens alfa de Bittensor, liquidaciones en Aave, staking líquido (la ficha cita la V0612-26 por resúmenes: leer el original) y envíos sin memo.

### 00g. Ocho guías de criptomonedas en borrador: lo que queda (13-11-2026)

BNB, TRON y Stellar (rehechas el 19-12-2026, ver 00r) están publicadas y en `GUIDES` (BNB, Bitcoin Cash y Avalanche, el 26-12-2026). **Cardano y Chainlink ya están publicadas y en `GUIDES` (ver 00p).** Cardano se rehízo y reauditó el 03-12-2026** (cifras releídas en la cadena, calculadora en `<Practica>`, listas en `<PanelDatos>`, secciones de España y preguntas, fichas nuevas `utxo`, `pool-de-staking` y `tesoreria`):  **Chainlink se rehízo y reauditó el 06-12-2026** con el mismo método (cifras releídas en sus contratos de Ethereum, en data.chain.link, DefiLlama y CoinGecko; simulador en `<Practica>`; secciones de staking, España y preguntas; ficha nueva `prueba-de-reservas`, que ya la enlaza): tiene sus tres pegatinas (eslabón mensajero, pájaros en el cable y búho), y su portada del cuaderno (`/guias/chainlink-cuaderno.webp`, del 07-12-2026). La hoja de datos, en `informes/guia-chainlink-hoja-de-datos.md`. Las demás dan 404 en producción a quien no es admin hasta que se publiquen. **Ethereum (15-11-2026) y Solana (16-11-2026) están publicadas** y ascendidas a `GUIDES`, con sus enlaces entrantes; a Solana solo le falta entrar en el sitemap, que llega al desplegar su ascenso.

- [ ] **Pegatinas: toda guía lleva entre 2 y 4** (regla del admin, 03-12-2026; detalle en `/admin/guias-instrucciones`). Cardano ya tiene dos (caracol y urna). **Faltan:** Solana tiene una (el cronómetro) y le falta al menos otra; blockchain, Worldcoin, Render, Hyperliquid, XRP, fiscalidad, diario de trading y Ethereum no tienen ninguna; y los borradores, al revisarlos. **Los prompts ya están escritos en [`PEGATINAS-PENDIENTES.md`](./PEGATINAS-PENDIENTES.md)**, ordenados por guía; falta que el admin las genere y colocarlas.
- [ ] **Revisar las cifras que caducan** antes de publicar cada una. Las que más: los rendimientos de staking de ETH, SOL y ADA. En **Chainlink**, las recompensas del staking están pagadas hasta el 17-03-2027: pasada esa fecha, comprobar en la bóveda (`0x9969…d813`, `getRewardBuckets`) si se renovaron y rehacer el 4,32 %.
- [ ] **Binance ya no opera en España** (sin licencia MiCA desde el 01-07-2026). Repasar dónde la web la nombra como una opción para comprar: sale en `src/lib/glosario.ts`. No se ha tocado nada de eso.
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

Escrito el 15-11-2026 y rehecho entero el 28-12-2026 (sin subir: ver «00zb», punto 4). Lo que sigue describe la primera versión. Informe con fuentes y URL en [`informes/curso-fiscalidad-cripto-espana.md`](./informes/curso-fiscalidad-cripto-espana.md), con las decisiones que cambiaron el temario arriba del todo (DAC8 sin transponer, FIFO como criterio administrativo, recompra sin consulta de la DGT). Treinta fichas nuevas del diccionario (`irpf`, `permuta`, `base-del-ahorro`, `modelo-721`, `dac8`, `regla-de-la-recompra`…), logro «Contribuyente Blindado» con su icono en `logros.tsx`, paleta dorada `#e6b455`. Falta:

- [ ] **Lo que queda de la auditoría SEO de la ficha `/cursos/fiscalidad-cripto-espana`** (hecha el 16-11-2026, `check:seo` sin fallos en local). Consulta objetivo: «curso de fiscalidad sobre criptomonedas», la que más impresiones trae al sitio (132 en Search Console sumando sus variantes, 0 clics). Montado: title con el año («Curso de fiscalidad de criptomonedas 2026»), `<h1>` con «curso», «Para quién es», la sección «Al día a noviembre de 2026» con lo reciente que recoge el temario (el hueco frente a los cursos que salen a su lado, de 2022 a 2025), preguntas frecuentes visibles, 15 términos enlazados al diccionario, el precio a la vista con su `Offer` y su `CourseInstance` en el JSON-LD, y OpenGraph propio (`src/lib/cursos-seo.ts` + `FichaCurso.tsx`), y un anuncio propio en la guía de fiscalidad (`curso-fiscalidad` en `GuiaAnuncio.tsx`). Queda, todo del admin: **mirarla en el móvil** (la sección «Para quién es» es nueva), **autor visible** en la ficha (hoy no sale quién escribe el curso) y una **experiencia propia** (Fase 8.1). Y a las 4-6 semanas, Search Console: posición y clics de esas consultas.
- [ ] **Lecturas prudentes sin criterio publicado**, para que las mire alguien con criterio fiscal: están en el punto 7 del informe de la revisión (recompra de criptomonedas, minería, pools, tokens envueltos, comisiones pagadas en cripto y quiebras extranjeras). El curso las cuenta como lecturas, no como normas.
- [ ] **Recomprobar antes de cada campaña**: el calendario, mes a mes y con su lección, está en el punto 6 de [`informes/revision-curso-fiscalidad-cripto-espana.md`](./informes/revision-curso-fiscalidad-cripto-espana.md). Además, el año del `title` y la sección `alDia` de la ficha (`src/lib/cursos-seo.ts`: una fecha vieja ahí miente).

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
