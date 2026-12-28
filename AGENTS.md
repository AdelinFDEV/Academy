# AdelinBTC Academy — lo que hay que saber siempre

Este archivo **se carga en todas las sesiones**, así que solo contiene dos cosas:

1. **El enrutador** — qué vas a hacer y dónde están sus instrucciones.
2. **Los intocables** — las decisiones que se rompen solas si nadie las recuerda. Una línea cada una, con su puntero.

Todo lo demás vive en archivos que **se leen cuando tocan**. Es deliberado: un documento que lo cuenta todo se paga en cada petición, y acaba contando cosas que ya no son verdad.

---

## 1 · EL ENRUTADOR — antes de escribir una línea, abre lo que te toque

| Vas a hacer… | Lee **antes** de empezar |
|---|---|
| Una **guía** interactiva | `/admin/guias-instrucciones` |
| **Revisar a fondo** una guía o un borrador antes de publicarlo | `/admin/guias-instrucciones` § «Revisar una guía a fondo»: el método de diez pasos, con Cardano de modelo |
| **SEO** de cualquier página (guía, término, curso, ficha, hilo): cómo clasifica Google y el método | `/admin/seo-instrucciones` |
| Un **curso de pago** nuevo, o **mejorar uno que ya existe**: temario, lecciones, exámenes, portada, logro | [`CURSOS.md`](./CURSOS.md) — **entero, antes de empezar**. Su punto 2 es **el patrón** que siguen todos los cursos; después, seis fases con su puerta. Las plantillas, en `plantillas/cursos/`. Para uno que ya existe, su punto 10 |
| Tocar el **código del aula**, de `/cursos`, de los exámenes o del certificado | [`AULA.md`](./AULA.md) · su § 10, el cuaderno donde escribe el alumno, «Tu plan» y las marcas de los bloques |
| Un **término del diccionario**, corto o ampliado | [`PLANTILLA-DICCIONARIO.md`](./PLANTILLA-DICCIONARIO.md) |
| La **auditoría SEO** de lo que acabas de montar | [`AUDITORIA-SEO.md`](./AUDITORIA-SEO.md) · ver el punto 2 |
| Tocar el **limitador por IP**, el **bloqueo por país**, el middleware (`src/proxy.ts`) o **añadir un webhook** | [`SEGURIDAD-RATE-LIMIT.md`](./SEGURIDAD-RATE-LIMIT.md) |
| Tocar **muro de pago, portfolios, legal, analítica, sitemap, robots, canónicas, JSON-LD o el catálogo de herramientas** | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| Escribir **código**: CSS, tipos, hooks, guardarraíles | [`CODIGO.md`](./CODIGO.md) |
| **Diseñar o rediseñar** cualquier pantalla de la web, la pública o la que pide sesión (panel, Diario, Portfolio, aula, logros) | [`ESTILO-PUBLICO.md`](./ESTILO-PUBLICO.md) — directo, minimalista y profesional, desde cero: sin pegatinas ni dibujos (24 y 25-12-2026). Para lo de dentro, su apartado «Las pantallas de dentro» |
| Las **teclas**, los **sonidos**, el **puntero** o las portadas: lo que sigue vivo del estilo «Cuaderno de estudio» | [`ESTILO.md`](./ESTILO.md) |
| **Cambiar la tipografía** de toda la web (titulares o texto) | [`src/lib/letras.ts`](./src/lib/letras.ts): el único sitio donde se elige, con los pasos escritos arriba |
| Tocar el **foro** o el **perfil público** (alias, foto, avisos) | [`FORO.md`](./FORO.md) |
| Saber **qué toca ahora** · y **actualizarlo siempre** al cerrar algo | [`TAREAS.md`](./TAREAS.md) · si vienes a **seguir con el rediseño**, su apartado «RELEVO» va primero |
| Una **historia de Instagram** (o cualquier imagen vertical para redes) para anunciar algo de la web | La skill [`historia-instagram`](./.claude/skills/historia-instagram/SKILL.md): en el estilo «Cuaderno de estudio», con la historia de Chainlink (07-12-2026) como modelo aprobado: su prompt y su imagen de referencia, que se adjunta siempre al generador |
| Un **hilo o un tuit para X (Twitter)** que anuncie algo de la web, con sus imágenes | La skill [`hilo-x`](./.claude/skills/hilo-x/SKILL.md): tuits contados, llamada a la acción y un prompt de imagen por tuit, en el estilo del cuaderno |
| **Capturas de pantalla** de otras webs o de publicaciones de X, y **retratos de personas reales** citadas, para enriquecer una guía | La skill [`capturas-guia`](./.claude/skills/capturas-guia/SKILL.md): saca las capturas sola y mantiene la carpeta de personajes (`public/personajes/`) para reutilizarlos |
| Un **dibujo o pegatina** generado como imagen para la web (o el prompt para pedirlo) | [`ESTILO.md`](./ESTILO.md) § «🔴 Las pegatinas del cuaderno»: el prompt base, **siempre entero y en inglés**, y cómo se sube |
| La **portada de un curso o de una guía** (y la pegatina de la ficha de un curso) | [`ESTILO.md`](./ESTILO.md) § «🔴 Portadas y pegatinas de cursos y guías»: plantillas, escenas usadas y formatos. El paso a paso, en [`CURSOS.md`](./CURSOS.md) |
| Saber qué **pegatinas faltan** en las guías, o darle al admin sus prompts | [`PEGATINAS-PENDIENTES.md`](./PEGATINAS-PENDIENTES.md): un prompt completo por pegatina, ordenado por guía. Al colocar una, se borra de ahí |
| Apuntar o consultar **cursos y guías que queremos lanzar** en el futuro (ideas aún sin empezar) | [`CURSOS-PENDIENTES.md`](./CURSOS-PENDIENTES.md) · [`GUIAS-PENDIENTES.md`](./GUIAS-PENDIENTES.md) |

Las dos primeras filas son **la fuente de verdad** de las guías y del SEO: lo que diga el panel manda, y este archivo no lo repite a propósito — repetirlo es cómo se desincronizan. El panel de SEO es el «cómo y por qué», para cualquier página; `AUDITORIA-SEO.md` es el protocolo que se ejecuta fase a fase sobre una guía terminada.

**Las guías venden con `GuiaAnuncio`** (`src/components/GuiaAnuncio.tsx`): el anuncio de una pieza de pago, con imagen y botón. **Dos por guía como mínimo** (pedido por el admin el 13-11-2026): uno compacto un poco antes de la mitad y la tarjeta grande al final, antes del quiz, de piezas distintas y nunca antes de la respuesta. Sus reglas, en el panel de guías.

**Desde el 10-10-2026 la web es solo guías.** No hay entradas, noticias, categorías ni comentarios: se retiró todo el sistema, con sus tablas. `/post/…` y `/categoria/…` responden **410** (`src/lib/retiradas.ts`). No lo vuelvas a crear sin que el admin lo pida.

**Desde el 31-10-2026 la web vive de tres piezas de pago —Diario de Trading, Portfolio Adelin y Cursos— y las guías son gratuitas, todas.** Las herramientas son cuatro: Diario, Portfolio Adelin, Predicción de Precio y Logros. Se retiraron Watchlist, Liberaciones de Tokens, Radar Diario, Mi Portfolio, la Calculadora de Riesgo, la landing `/herramientas` y el **Trading en Directo** (el servicio ya no se ofrece: no lo anuncies en ningún texto); sus URLs responden **410**. Al quitar algo, **se borra para siempre todo su código**: componentes, CSS, rutas, textos que lo prometen.

**Desde el 05-11-2026 no hay Telegram en ningún sitio**: ni canal, ni bot, ni vinculación de cuentas, ni avisos. Se retiró entero, con sus tablas. Las redes son Instagram y YouTube, y el contacto directo es Instagram (`INSTAGRAM_DM_URL`). No lo vuelvas a meter sin que el admin lo pida. El único cron es `/api/cron/diario`: el mantenimiento del foro y borrar las visitas de más de 400 días.

**Desde el 13-11-2026 hay `/admin/acciones`**: ahí esperan las guías y los cursos ya construidos y con su SEO hecho, y el admin los publica (o los devuelve a borrador) con un botón. Guías: `BORRADORES` + tabla `guias_publicadas` (`src/lib/guiasVisibles.ts`); cursos: `cursos.published`. Tras publicar una guía, en la siguiente sesión se asciende de `BORRADORES` a `GUIDES`. El foro sigue en su sección.

**Desde el 18-11-2026 no hay Nova ni ninguna mascota**: ni la asistente del Diario de Trading, ni sus avisos, ni un personaje animado en ningún sitio. Se borró entera, con su código y los textos que la nombraban. No la vuelvas a crear ni a nombrar sin que el admin lo pida.

**Desde el 13-11-2026 la analítica del panel es una sola página (`/admin`)**, con su medición propia de visitas (`PLATAFORMA.md`): no hay `/admin/users` ni `/admin/premium`, ni las tablas `site_visits` y `guide_visits`. **Tampoco hay `/admin/objetivos`**: ni objetivos, ni calendario, ni diario del negocio, ni libro de dinero, ni foto diaria de YouTube. Se borró entero, con sus tablas. No lo vuelvas a crear sin que el admin lo pida.

---

## 2 · 🔴 LA AUDITORÍA SEO SE HACE SIEMPRE, SIN PREGUNTAR

**Desde el 14-11-2026 no se pregunta: se ejecuta.** Lo pidió el admin: una guía en `BORRADORES` tiene que quedar **lista para publicar, con SEO y todo, a falta solo de la portada**.

Antes de escribir una guía se leen enteros `/admin/guias-instrucciones`, `/admin/seo-instrucciones` y [`AUDITORIA-SEO.md`](./AUDITORIA-SEO.md), y se trabaja al pie de la letra. Al terminar de montar el contenido se ejecuta **[`AUDITORIA-SEO.md`](./AUDITORIA-SEO.md) entero**, línea por línea, de la Fase 0 a la Fase 17, sobre esa guía. Son 18 fases —intención de búsqueda, hueco frente a los rivales, snippet, respuesta arriba del todo, encabezados, palabra clave con suelo y techo, legibilidad, E-E-A-T, enlazado saliente y entrante, datos estructurados, imágenes, rastreo, apoyos visuales y conversión— y **cada fase se corrige antes de pasar a la siguiente**. El informe de la Fase 17 se entrega al admin, y el campo `auditada` del borrador lleva la fecha.

Cuatro reglas:

1. **Se hace siempre**, aunque la guía sea corta o urgente. Una guía corta compite en Google igual que una de 3.000 palabras.
2. Lo que solo se puede hacer tras publicar (la Fase 16 contra la página pública y los enlaces entrantes de la Fase 10) **se deja preparado** y se aplica al publicar.
3. Aplica también a **contenido existente que se reescriba a fondo**: cambiar la mitad del cuerpo es publicar otra página en la misma URL.
4. Los scripts van **al final** de la auditoría, no al principio. Confirman lo que ya has arreglado; **no lo descubren por ti**.

Por qué es más severo que en una web normal: Google clasifica el contenido sobre dinero, inversión e impuestos como **YMYL**, y le aplica el listón más alto de su sistema de evaluación. Aquí **todo** el contenido es YMYL.

---

## 3 · LOS INTOCABLES

Ninguno lo caza el compilador y todos se han roto, o han estado a punto, al menos una vez. **El detalle está en el archivo de la derecha; lo que no puede faltar es el aviso.**

### Contenido

| Regla | Detalle |
|---|---|
| **Publicar es un gesto del admin, desde `/admin/acciones`.** Una guía nueva se da de alta en `BORRADORES` (`src/lib/guides.ts`), **nunca directamente en `GUIDES`**: en `GUIDES`, desplegar la publica y no hay vuelta atrás. Un curso se sube como borrador: `subir-curso.mjs` nunca publica, y `"published": true` en su `curso.json` solo significa «está terminado». Tú lo dejas construido y auditado; el botón lo pulsa él | `/admin/guias-instrucciones` |
| **SIEMPRE: toda palabra técnica, o que merezca explicarse, se define en el diccionario y se enlaza en su primera aparición**, en toda guía, curso o texto. Si no existe, **se crea en el momento y ya como ficha detallada** (Parte B de la plantilla: 1.200-1.600 palabras, sus cinco `<h2>`, FAQ, `seoTitle` y `seoDescription`; nunca la versión corta de 150-250, pedido por el admin el 10-11-2026), **sin esperar a que nadie lo pida**, y antes de publicar. Ante la duda, se crea. Es la que más se olvida, porque el texto «se entiende igual». El admin lo pidió expresamente el 08-11-2026 | [`PLANTILLA-DICCIONARIO.md`](./PLANTILLA-DICCIONARIO.md) |
| **🔴 SIEMPRE: toda guía lleva capturas reales de sus fuentes clave** (el aviso oficial, el comunicado, el explorador, DefiLlama), sacadas con la skill [`capturas-guia`](./.claude/skills/capturas-guia/SKILL.md) y puestas con `<GuiaCaptura>`: **tres como mínimo**. Es una de las piezas principales de una guía, no un adorno. **Sin ellas, la guía no está terminada**, igual que sin portada del cuaderno. Se olvidó en cinco guías seguidas y el admin lo llamó «un fallo muy grave» (19-12-2026). `npm run check` lo vigila en toda guía auditada o publicada desde esa fecha | `/admin/guias-instrucciones` · skill `capturas-guia` |
| **🔴 SIEMPRE: una guía nace de una lista de búsquedas reales** (`npm run busquedas -- "tema"`), ocho como mínimo, guardada en `scripts/busquedas-guias.json` con el apartado o la pregunta que contesta cada una, y termina con cinco preguntas frecuentes o más. Mencionarlo de pasada no es contestarlo. Nueve guías publicadas no lo cumplían (28-12-2026). Lo vigila `npm run check` | `/admin/guias-instrucciones` · `AUDITORIA-SEO.md`, Fase 1 |
| **`term` no se cambia jamás**: es la clave de `saved_terms`, y tocarlo deja huérfanos los favoritos de todos los usuarios | [`PLANTILLA-DICCIONARIO.md`](./PLANTILLA-DICCIONARIO.md) |
| **Un curso no se escribe sin informe aprobado.** Primero la investigación con fuentes y URL en `informes/`, después el curso | [`CURSOS.md`](./CURSOS.md) |
| **Cada curso, su propia paleta**, distinta de la de los anteriores (campo `color`); su certificado la hereda. Hay un registro de paletas usadas | [`CURSOS.md`](./CURSOS.md) |
| **Comprueba el destino antes de enlazarlo.** Un término sin `extended` da **404** y una guía que no esté en `GUIDES` no existe | paneles de `/admin` |

### Plataforma

| Regla | Detalle |
|---|---|
| **El catálogo y el temario públicos de los cursos se leen con `createAdminClientOpcional()`.** Si alguien lo «arregla», lo de pago vuelve a ser **404 e invisible** para Google y para los listados | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **En `portfolio_positions` y `dca_compras` no se añade ninguna policy de escritura.** El admin escribe con la clave de servicio desde la API. La clave anónima va en el navegador de cualquiera | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **El marco legal es RUMANO**, no español. El RGPD no cambia; las leyes nacionales sí | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **Ningún script de terceros con cookies fuera de `src/lib/consent.ts`.** Nada de Google se carga hasta que el visitante acepta | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **El sitio vive SIN `www`, y nunca al revés.** Vercel ofrece marcada una casilla que hace justo lo contrario | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **`robots.txt` bloquea POR PREFIJO.** Antes de elegir la URL de una página pública nueva, compárala con cada `Disallow`: que no coincida exactamente no basta, tiene que **no empezar igual** | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **Nunca una canónica en un `layout.tsx`.** En Next la heredan todas las rutas hijas, y le pone la misma URL a media web | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **No declares en JSON-LD nada que el visitante no pueda ver.** Google lo llama spam de datos estructurados | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **Nunca metas en el sitemap una ruta que redirige o exige sesión.** La protección vive en `src/proxy.ts`, así que mirar el `page.tsx` no basta | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **El catálogo de herramientas es fuente única** (`src/lib/herramientas.ts`). No hagas una segunda lista | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **Un solo descargo de responsabilidad**: `DisclaimerRiesgo.tsx`. Nunca escribas un aviso legal a mano en una página | [`PLATAFORMA.md`](./PLATAFORMA.md) |
| **Toda ruta que llame un sistema externo se da de alta en `EXENTAS`** (`src/lib/rate-limit.ts`). Si no, cae en el tramo normal y algún día devuelve 429 a Stripe o a Google: se pierde el pago o el rastreo, y no lo ve nadie | [`SEGURIDAD-RATE-LIMIT.md`](./SEGURIDAD-RATE-LIMIT.md) |
| **No prometas lo que el producto no hace.** Abre su código y compruébalo antes de escribirlo | [`PLATAFORMA.md`](./PLATAFORMA.md) |

### Código

| Regla | Detalle |
|---|---|
| **Nunca `any`, nunca `catch (err: any)`** | [`CODIGO.md`](./CODIGO.md) |
| **Nunca `new Date(x.toLocaleString(…))`** — relee la fecha en la zona de la máquina y la desplaza. Traicionero porque en UTC da bien | [`CODIGO.md`](./CODIGO.md) |
| **CSS por módulo.** Si una clase solo la usa una sección, va en el `.css` de esa sección, no en `globals.css` | [`CODIGO.md`](./CODIGO.md) |
| **Cada guía nueva, su propio `[slug].css`** — y su alta en `GUIDES`, o es invisible para Google | [`CODIGO.md`](./CODIGO.md) |
| Antes de usar una API de Next que no reconozcas, verifícala en https://nextjs.org/docs — **no en `node_modules`** | — |

### Proceso

| Regla | Detalle |
|---|---|
| **Al cerrar una tarea, bórrala de `TAREAS.md` en el MISMO commit.** No se marca la casilla: se borra, porque el historial ya lo guarda `git log -- TAREAS.md` y una tarea cerrada compite por la atención con las abiertas. Dejarlo «para luego» es no hacerlo | [`TAREAS.md`](./TAREAS.md) |
| **El SQL para Supabase se da COMPLETO, en un solo bloque en el chat**, listo para copiar y ejecutar entero. Nunca «ejecuta los bloques X e Y de tal archivo»: el admin copia y ejecuta siempre todo lo que se le da. Por eso ese SQL tiene que poder lanzarse entero y más de una vez sin romper nada (`if not exists`, `drop … if exists` antes de `add`, `on conflict do nothing`). Al script del repo se añade igual, como historial | — |
| **`TAREAS.md` es el estado real del proyecto, no un archivo de solo lectura.** Si está desactualizado manda a trabajar en cosas ya hechas — pasó el 07-09-2026 con la ficha de `exchange`, ya escrita y aún listada como «Primero» | [`TAREAS.md`](./TAREAS.md) |

---

## 4 · LOS CUATRO GUARDARRAÍLES

```bash
npm run check && npx tsc --noEmit        # el código. Lo corre solo el hook de pre-push
npm run check:seo -- guias/<slug> "<kw>" # la página servida. Fase 16 de la auditoría
npm run check:glosario                   # el texto de las fichas ampliadas
npm run check:curso -- <slug>            # un curso contra el patrón y las medidas de CURSOS.md. Sin slug, los mide todos
```

Los cuatro salen con código 1 si algo falla, y dicen qué y dónde. **Solo el primero está en el hook**: los otros necesitan credenciales o el servidor levantado, y en CI no hay secretos. La excepción es `check:curso`, que el primero pasa también a los cursos terminados (`"published": true`): un curso que incumple el listón no sale de la máquina.

Dos advertencias que valen por todo lo demás:

- **Pásale a `check:seo` la palabra clave objetivo de la guía.** Sin ella la deduce del slug, y el slug y la consulta que se quiere ganar rara vez coinciden.
- **Salir en verde no es haber acabado.** `check:seo` mide lo que se puede contar, y **aprueba una página que cumple todas las métricas y no responde a nada**. El criterio está en las fases de [`AUDITORIA-SEO.md`](./AUDITORIA-SEO.md).

Lo que está hecho y cómo se hizo: [`SEO-PLAN.md`](./SEO-PLAN.md) — los 13 puntos, cerrados y verificados en producción. No hace falta abrirlo para trabajar.

---

## 5 · CÓMO SE MANTIENE ESTE ARCHIVO

**Solo entra aquí lo que se aplica en todas las sesiones.** Todo lo demás va a su archivo y aquí se queda una línea diciendo cuándo abrirlo.

Y una lección que costó una limpieza entera el 07-09-2026: **las cifras envejecen y se contradicen**. Este archivo llegó a decir 43, 49 y 50 términos del diccionario en tres párrafos distintos, y 30 URLs de sitemap cuando ya había 90. Donde puedas, **escribe el comando que da el número en vez del número**:

```bash
curl -s https://adelinacademy.com/sitemap.xml | grep -c "<loc>"
grep -c '  slug: "' src/lib/glosario.ts
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
