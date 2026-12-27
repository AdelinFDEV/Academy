# AULA — cómo funciona la plataforma de los cursos

**Esto no hace falta para escribir un curso.** El paso a paso para crearlo o mejorarlo está en [`CURSOS.md`](./CURSOS.md). Aquí está lo que ya está construido y vale para todos: las reglas de los exámenes, el certificado, los accesos y la plantilla visual. Ábrelo si vas a **tocar código** del aula, de `/cursos` o del certificado, o si dudas de cómo se comporta algo.

1. [Reglas de los exámenes](#1--reglas-de-los-exámenes)
2. [Certificado, vitrina y logro](#2--certificado-vitrina-y-logro)
3. [Accesos y seguridad](#3--accesos-y-seguridad)
4. [Dónde aparece un curso en la web](#4--dónde-aparece-un-curso-en-la-web)
5. [La tarjeta del curso en `/cursos`](#5--la-tarjeta-del-curso-en-cursos)
6. [El diccionario dentro del aula](#6--el-diccionario-dentro-del-aula)
7. [La plantilla visual del aula](#7--la-plantilla-visual-del-aula)
8. [Añadir un bloque interactivo](#8--añadir-un-bloque-interactivo)
9. [Qué probar al tocar el código](#9--qué-probar-al-tocar-el-código)
10. [El cuaderno, «Tu plan» y las marcas de los bloques](#10--el-cuaderno-tu-plan-y-las-marcas-de-los-bloques)

---

## 1 · Reglas de los exámenes

**Fuente única:** `src/lib/cursos-progreso.ts`. No se reescriben en otro sitio.

- Las lecciones de un módulo abierto se hacen en cualquier orden.
- El examen de un módulo se abre al completar **todas** sus lecciones.
- El módulo siguiente se abre al **aprobar** ese examen con `nota_minima` (5).
- Suspender obliga a esperar **24 horas** antes de repetir.
- **Con un examen empezado, el temario se cierra** (27-12-2026, pedido por el admin): hasta entregarlo no se abre ninguna lección, ni por la URL (`examenEnCurso`). No hay límite de tiempo. Vale también para el admin, para que vea lo mismo que el alumno.
- **Lo contestado y la corrección no se pierden** (27-12-2026). Mientras el examen está abierto, las respuestas se guardan en el navegador y en el servidor (`/api/cursos/examen/borrador`, en `curso_intentos.respuestas`), así que se puede seguir desde otro dispositivo. Una vez entregado, su página enseña siempre la corrección guardada (`correccionGuardada`): con un suspenso, qué lecciones repasar; con un aprobado, las explicaciones.
- El examen final se abre con todos los módulos aprobados, y se aprueba con **5** (`NOTA_MINIMA_FINAL`).
- **Las preguntas se sortean repartidas** (27-12-2026; `sortear`, en `src/lib/cursos-sorteo.ts`). En el examen de un módulo sale algo de cada lección; en el final, cada módulo aporta según las lecciones que tiene. Al repetir, dentro de cada grupo salen primero las que no estaban en el intento anterior. Antes se barajaba el banco entero: en un curso, uno de cada siete exámenes finales salía sin ninguna pregunta de su último módulo.
- Nota de 0 a 10: cada acierto suma 1 y **cada fallo resta 1/(opciones − 1)**. Contestar al azar da de media 0.
- **Certificado = 40 % media de los módulos + 60 % examen final.**
- El admin lo ve todo abierto y sin esperas, para revisar.
- **Rehacer el curso** (08-11-2026): quien ya tiene el certificado puede rehacerlo para mejorar la nota, con el botón de la portada del aula (`BotonRehacer` → `api/cursos/rehacer`). Se borran sus lecciones completadas y sus intentos de ese curso y el cronograma vuelve a empezar; **el certificado se conserva** mientras tanto. Al aprobar de nuevo el final, `emitirCertificado` lo **sobrescribe con la nueva nota, aunque sea más baja, y conserva el mismo código** (su verificación sigue valiendo).
- **Se corrigen las preguntas que siguen en el banco.** Si al subir el curso se retira una pregunta que estaba sorteada en un examen abierto, ese examen se corrige sin ella (antes se quedaba sin poder entregarse: el alumno no la veía y el servidor la seguía exigiendo).
- **Final aprobado sin certificado se repara solo.** Si la emisión falla justo al corregir, el alumno quedaba atascado: el final no se repite y no había certificado ni logro. `contextoAula()` lo detecta en la siguiente visita al aula y lo emite con la nota del intento aprobado (`repararCertificado` en `cursos-examen.ts`).
- Las respuestas correctas **nunca** llegan al navegador: `curso_preguntas` no tiene policies y todo se corrige en el servidor (`src/lib/cursos-examen.ts`).

---

## 2 · Certificado, vitrina y logro

**El certificado** es un solo componente: `src/components/aula/Certificado.tsx` (+ `certificado.css`). Lo pintan el aula, «Mis certificados» del panel y la vitrina (`VitrinaCertificados.tsx`, con su **muestra**: `muestra` = marca de agua «Muestra»). Cambiar el diseño ahí lo cambia en esos tres sitios. **Las páginas públicas ya no lo usan** (rediseño del 24-12-2026): la verificación (`/cursos/verificar/<codigo>`) y la muestra de la ficha del curso pintan los datos con `src/app/cursos/[slug]/DatosCertificado.tsx`, `/cursos` lleva su propia muestra con los mismos cinco campos, y `/premium` no enseña ninguna.

- Diseño (rehecho el 25-12-2026, sobrio): papel blanco con un marco doble del color del curso y todo centrado: la marca, «Certificado de aprovechamiento», el nombre en grande en Fraunces 800, el curso y el logro; debajo, en tres columnas, la media de los módulos, **la nota final** y el examen final; al pie, fecha, emisor «AdelinBTC Academy», código y dirección de verificación. Sin pegatinas, pósits ni papel rayado. **Hereda la paleta del curso** por `color`, oscurecida para que se lea sobre blanco.
- **Las clases son `ct-*` y solo viven en ese componente.** Cada diseño estrena prefijo (`cert-*`, `dp-*`, `cq-*`, ahora `ct-*`): el 12-11-2026 se cambió el diseño conservando los nombres, el servidor de desarrollo siguió sirviendo trozos del CSS viejo y las dos rejillas se mezclaron. **Si se vuelve a rehacer, se cambia el prefijo.**
- `.ct` solo fija la proporción (A4 apaisado) y hace de contenedor; el certificado es `.ct-hoja`. En el propio contenedor no se usa `cqw` (miraría al contenedor de fuera). Dentro, todo se mide en `--u` (1cqw): se ve igual en miniatura que impreso.
- **`completo`**: las tres páginas a tamaño completo (aula, `/dashboard/certificados/<codigo>`, `/cursos/verificar/<codigo>`) tienen que pasarlo. En una pantalla de 820px o menos, la hoja pierde la proporción fija y se recompone en vertical (letra pequeña con suelo de 10px), porque un A4 apaisado deja la letra en 3px en un móvil y en 6px en una tableta. Las miniaturas (vitrina, muestras) no lo llevan: siguen siendo un A4 apaisado en pequeño. Impreso, siempre apaisado.
- Un marco de fuera (la vitrina, una muestra) **no tiene que pintar fondo ni borde propios**: la hoja ya trae su papel, su radio y su sombra «de canto» (`0 6px 0` gris lateral). Si el marco la recorta (`overflow: hidden`), que deje sitio a esa sombra o la quite con `.su-marco .cq { box-shadow: none; }`.
- **Solo lleva datos reales**: nombre, curso, logro, las tres notas, fecha, código y su dirección de verificación. Nada de horas, avales ni organismos.
- **Sin encabezados**: el nombre y el curso son `<p>`, no `<h1>`/`<h2>`. Las muestras salen en la portada, `/premium` y `/cursos`, y un `<h1>` dentro les ponía un segundo título («Tu nombre aquí»).
- El nombre y el título del curso **se encogen solos** si son largos (`cuerpoSegunLargo`), para que no desborden.
- Se descarga con «Guardar como PDF» (`BotonImprimir`): A4 apaisado sin márgenes (`@page`), la regla `@media print` deja solo el certificado y fuerza a imprimir los fondos (`print-color-adjust: exact`), así sale el color del marco aunque el navegador tenga desmarcado «Gráficos de fondo».
- Se emite **solo** con el examen final aprobado (`emitirCertificado` en `cursos-examen.ts`, al corregir; o `repararCertificado` si aquella emisión falló), con un código de 10 caracteres y verificación pública en `/cursos/verificar/<codigo>`.
- **No se firma con el nombre de ninguna persona.**

**La verificación pública** (`/cursos/verificar/<codigo>`) enseña, además de los datos del certificado, **lo que sabe hacer quien lo aprueba**: los objetivos del curso y su tamaño (módulos, lecciones y horas), tal como están hoy. En la página del certificado, el alumno tiene **«Añadir a LinkedIn»** (`BotonLinkedIn.tsx`): un enlace al formulario de LinkedIn ya relleno, sin ningún script de terceros y sin el nombre del alumno en la dirección.

**La vitrina** (`src/components/VitrinaCertificados.tsx`) sale en `/dashboard/certificados`; la portada del panel solo los lista con su nota. Vive fuera de `/aula` a propósito: **lo ganado se descarga siempre, aunque se deje Premium.**

**El logro:**

- Se gana **solo con aprobar el examen final**. Va en la categoría **«Cursos»** de `/dashboard/logros`, junto a los de todos los cursos.
- Sale de `curso_certificados`, **nunca** de `user_badges` (esa tabla deja insertar desde el navegador).
- Su nombre es `logro` de `curso.json`.
- **Icono propio:** un SVG sencillo en `src/lib/logros.tsx` (como `PsicologiaBadgeIcon`) y su entrada en `CURSO_BADGE_ICON_BY_SLUG`. Sin entrada, sale un birrete genérico.

---

## 3 · Accesos y seguridad

Ya está montado; **un curso nuevo encaja tal cual**, sin tocar nada:

| Quién | Qué ve |
|---|---|
| Cualquiera, también Google | `/cursos` y la ficha `/cursos/<slug>`: título, descripción, objetivos y temario (títulos, resúmenes y minutos). **Nunca** el texto de las lecciones |
| Cuenta gratuita | Lo mismo, con el botón «Hazte Premium para empezar» |
| Premium y admin | El aula `/aula/<slug>`: lecciones, bloques, exámenes y certificado |

Tres barreras independientes protegen el aula: `src/proxy.ts` (sin sesión, al login), `exigirAula()`/`contextoAula()` en páginas y APIs (sin Premium, a la ficha o 403) y la base de datos (la policy de `curso_lecciones` solo deja leer a `premium`/`admin`; `curso_preguntas` sin policies).

**Intocable:** el catálogo y el temario públicos se leen con `createAdminClientOpcional()` (`src/lib/cursos.ts`). Si alguien lo «arregla», los cursos desaparecen de Google y de los listados.

---

## 4 · Dónde aparece un curso en la web

Todo sale solo de Supabase al publicarlo; no hay que tocar estas páginas:

| Dónde | Qué |
|---|---|
| `/cursos` | El catálogo: hero con los totales de todos los cursos y, debajo, una tarjeta por curso con su portada y el progreso del alumno (punto 5) |
| `/cursos/<slug>` | La ficha pública (indexable, entra sola en el sitemap) |
| `/aula/<slug>` | El aula: temario lateral plegable (tecla T), lecciones con el diccionario en popup, exámenes, certificado |
| `/premium` | La lista de cursos publicados y la muestra del certificado |
| `/dashboard` | La vitrina de certificados |
| `/dashboard/logros` | El logro, en «Cursos» |
| `/cursos/verificar/<codigo>` | La verificación pública de cada certificado |

---

## 5 · La tarjeta del curso en `/cursos`

El admin pidió el 08-11-2026 que **todos los cursos futuros salgan con el mismo formato y la misma lógica**; el diseño actual es del 24-12-2026, el de las páginas públicas ([`ESTILO-PUBLICO.md`](./ESTILO-PUBLICO.md)). La página `/cursos` es: un hero corto en azul noche con la llamada a Premium y los totales de todos los cursos (cursos, módulos, lecciones, exámenes y horas, que se suman solos) y **justo debajo, el catálogo**, una tarjeta por curso. Después, cómo funciona un curso, el certificado y el cierre de Premium. Nunca una portada gigante de un curso concreto. Todo lo pinta `src/app/cursos/page.tsx` desde Supabase, **sin tocar código por curso**, salvo la ilustración (abajo).

**Cómo es cada tarjeta, de arriba abajo** (`TarjetaCurso.tsx`):

1. **Su portada**, con el nivel encima (el dibujo va a la derecha y la izquierda queda libre). En el móvil la portada es una miniatura y el nivel va sobre el título. Etiquetas de estado: «El más reciente», «En curso» o «Aprobado».
2. Título (enlaza a la ficha) y subtítulo.
3. **Solo con sesión y algo hecho** (`avanceDe()`, que usa `estadoCurso()`, el mismo cálculo que el aula): «X de Y lecciones» con su barra y el siguiente paso, o «Aprobado con un N» y el enlace a su certificado.
4. Tres datos separados por una línea: módulos, lecciones y duración.
5. Quien ya es Premium tiene además la tecla que abre el aula («Empezar el curso», «Continuar el curso», «Entrar al curso»).

**Toda la tarjeta lleva a la ficha** `/cursos/<slug>`. La tarjeta de Premium (o, para quien ya lo es, la de su vitrina) ocupa el hueco que deje la última fila. Sin pegatinas, sellos ni efectos: el color lo ponen las portadas. Los estilos, en `src/app/cursos/catalogo.css` (prefijo `cat-`).

---

## 6 · El diccionario dentro del aula

**El alumno no sale del curso para entender un término** (sistema del 08-11-2026, pedido por el admin). En el aula, cada enlace a `/glosario/<slug>` se ve con subrayado punteado y un libro pequeño, y **al pulsarlo abre un popup en el centro de la pantalla** con el término y su definición corta (`definition`), con dos botones: «Cerrar» y «Ver explicación detallada», que abre la ficha completa del diccionario **en otra pestaña** para que la lección siga donde estaba.
- Lo hace `src/components/aula/GlosarioPopup.tsx`, que envuelve el cuerpo de cada lección; los estilos, en `src/app/aula/aula.css`.
- El servidor (`src/app/aula/[curso]/[leccion]/page.tsx`) busca en el HTML de la lección los enlaces al diccionario y le pasa **solo** las definiciones de esos términos, y solo si tienen ficha (`extended`).
- **Para que funcione no hay que hacer nada especial al escribir**: basta con enlazar el término de la forma de siempre, `<a href="/glosario/<slug>">término</a>`. Por eso la `definition` de cada término tiene que **entenderse sola**, en una o dos frases, sin depender del resto de la ficha: es lo que lee el alumno en el popup.

---

## 7 · La plantilla visual del aula

**Todos los cursos usan la misma plantilla, y un curso nuevo no trae ni una línea de CSS ni de código.** El curso pone el contenido, su `color` y su pegatina; la plantilla pone todo lo demás. Vive en tres sitios y en ninguno más: las cuatro páginas de `src/app/aula/`, las piezas de `src/components/aula/` y la hoja `src/app/aula/aula.css`. **Lo que se cambie ahí cambia en todos los cursos a la vez.**

Rehecha el 27-12-2026: el admin vio el aula anterior «blanca y sosa», con los ocho cursos idénticos. Desde entonces **el color del curso lleva la pantalla**, y cada curso se distingue de los demás sin hacer nada.

**Lo que el alumno ve:**

| Pieza | Qué hace | Dónde |
|---|---|---|
| Barra superior | «Salir», el curso (lleva a su portada), el porcentaje, «Seguir donde lo dejé», el botón «Temario» y los sonidos. Con un examen en curso: la pastilla «Examen en curso» y el temario con candado | `AulaShell.tsx`, `TemarioCerrado.tsx` |
| Elegir ritmo | La bienvenida, con la pegatina del curso, y cuatro tarjetas de colores, cada una con su icono | `aula/[curso]/page.tsx`, `RitmoSelector.tsx` |
| Portada del aula | **El siguiente paso como botón principal**, la tarjeta del avance en el color del curso con su pegatina, cuatro fichas del plan y el temario: **una tarjeta por módulo**, plegable, con el color de su estado | `aula/[curso]/page.tsx` |
| Temario | Las filas de cada módulo: hecha, la que toca, disponible o con candado. En las lecciones, en un panel que se abre desde la barra o con la tecla T | `FilasModulo.tsx`, `TemarioAula.tsx` |
| Lección | Módulo y título, sus datos en pastillas, **las lecciones del módulo** y, al acabar, la tarjeta de lo que viene y las paradas del módulo. Vuelve al punto donde se dejó de leer | `aula/[curso]/[leccion]/page.tsx`, `RecordarLectura.tsx` |
| Bloques | Una caja común (`Marco`) del tinte del curso, con la pastilla y el icono de su familia: comprobar, practicar, calcular, escribir, gráfico. El que repasa una lección anterior lo dice en su pastilla, con el nombre de esa lección | `bloques/comun.tsx` |
| Ejercicio | Una ficha con la cabecera del color del curso; debajo, el cuaderno donde se escribe | `aula.css` (`prose-ejercicio`), `bloques/Cuaderno.tsx` |
| «Tu plan» | Lo escrito en los cuadernos, junto y listo para imprimir | `aula/[curso]/plan/page.tsx` |
| Avisos | Lección o examen cerrados, y el temario cerrado por un examen en curso: una medalla con su icono, qué falta **con su enlace** y la pegatina del curso | `PantallaEstado.tsx` |
| Examen | Cuatro fichas y las normas antes de empezar, una pregunta por pantalla en su tarjeta, y el resultado con lo que conviene repasar y la corrección | `Examen.tsx` |

**Las reglas de la plantilla** (valen para cualquier pieza nueva del aula):

- **El color del curso entra solo por `--au-curso`**, y de él salen todos los tonos, definidos una vez al principio de `aula.css` (`--au-c`, `--au-tinte`, `--au-tinte-2`, `--au-fondo`, `--au-claro`). Nada de hexadecimales de un curso concreto en el CSS.
- **Sobre el color del curso, el texto es tinta (`#1d1b33`), nunca blanco**: los colores de los cursos son claros.
- **Las zonas oscuras no se tiñen**: son la tinta de la marca. Teñidas con el color del curso salía un gris sucio distinto en cada uno.
- **Los colores de estado son los mismos en todos los cursos**: verde, hecho o acertado; coral, fallado; amarillo, lo que toca y el examen; gris, cerrado. Y **un estado nunca se dice solo con color ni con transparencia**: lleva icono o texto. Al contestar una pregunta se marcan la buena (`is-buena`) y, si falló, la elegida (`is-mala`); las demás se quedan legibles (`is-neutra`).
- **Las opciones de una pregunta son siempre `.au-opciones` / `.au-opcion`**, las mismas en el bloque `pregunta` y en el examen. Un bloque nuevo con respuestas las reutiliza.
- **Ninguna pantalla deja al alumno sin salida.** Un aviso de «cerrado» dice qué falta y enlaza a ello; lo que se ofrece al acabar una lección sale de lo que al alumno le falta, no del sitio que ocupa la lección.
- **Nada se queda anclado al hacer scroll** (ni barras arriba ni abajo). **En móvil, nada flota sobre los botones de abajo.** El botón del temario va en la barra superior.
- **Se anima con `transform` y `opacity`** (`translate`, `rotate`, `scale`), y todo está en la lista de `prefers-reduced-motion` del final de `aula.css`. Si añades un movimiento, añádelo ahí.
- **El texto de la lección no se toca desde el aula**: usa el vocabulario `.prose-*`, que `aula.css` viste bajo `.au-texto` (el diccionario lo viste a su manera en `ficha.css`).
- **No se vuelve al blanco con líneas finas.** Si una pieza nueva queda blanca y sin color, no está terminada.

---

## 8 · Añadir un bloque interactivo

Solo si ninguno de los que hay sirve, y **con permiso del admin**. Su componente en `src/components/aula/bloques/`, su validador, su línea en `Bloque.tsx` y en `BLOQUES` de `subir-curso.mjs`, su CSS en `src/app/aula/aula.css`, y su fila en la tabla de [`CURSOS.md`](./CURSOS.md) § 5. Las animaciones, con `transform` y `opacity` (nunca `left`/`top` ni filtros animados: van a tirones en iPhone), y se apagan con `prefers-reduced-motion`.

---

## 9 · Qué probar al tocar el código

Con una cuenta Premium de prueba y con una gratuita, en ordenador y en móvil:

- [ ] El módulo siguiente no se abre hasta aprobar, tampoco escribiendo la URL de una lección bloqueada.
- [ ] Un suspenso obliga a esperar 24 horas; un aprobado guarda la nota que se enseña. Al recargar, la corrección sigue ahí.
- [ ] Con un examen empezado, el temario lleva candado y ninguna lección se abre; al entregar, vuelve a abrirse.
- [ ] Un examen a medias se retoma en la misma pregunta y con lo contestado, también desde otro navegador.
- [ ] Nada lleva a un callejón: lo que está cerrado dice siempre qué falta, con su enlace.
- [ ] En un curso con cuadernos: lo escrito se guarda solo, sigue ahí al recargar y sale en «Tu plan»; con un examen empezado, «Tu plan» se cierra y no se puede guardar; una cuenta gratuita no puede guardar.
- [ ] Un examen de módulo trae preguntas de todas sus lecciones, y el final, de todos los módulos.
- [ ] El certificado se emite al aprobar el final, con su nota, su color y su página de verificación; sale en la vitrina y se descarga en PDF, y el logro aparece en «Cursos».

---

## 10 · El cuaderno, «Tu plan» y las marcas de los bloques

Construido el 27-12-2026, con el patrón de los cursos ([`CURSOS.md`](./CURSOS.md) § 2). Cinco piezas, y todas valen para cualquier curso sin tocar código.

### El cuaderno: donde el alumno escribe

| Pieza | Dónde |
|---|---|
| El bloque: una caja de texto que se guarda sola | `src/components/aula/bloques/Cuaderno.tsx` |
| Su forma, el tope de largo y cómo se sacan del HTML | `src/lib/aula-cuaderno.ts` (lo comparten navegador y servidor) |
| Leer y guardar | `src/lib/cursos-cuaderno.ts` |
| La ruta que guarda | `src/app/api/cursos/cuaderno/route.ts` |
| La tabla | `curso_apuntes` (en `scripts/create-cursos.sql`) |

- **Dice para qué sirve antes de que el alumno escriba**: el campo `uso` («Para qué lo escribes: …») va encima de la caja. Una caja cuya respuesta no se vuelve a usar sobra, y `subir-curso.mjs` y `check:curso` no dejan pasar un cuaderno sin `uso`.
- **Se guarda por alumno, curso y `clave`.** Por eso la clave de un cuaderno no se cambia nunca: lo que los alumnos tenían escrito se quedaría huérfano. `subir-curso.mjs` y `check:curso` comprueban que no se repite dentro del curso.
- **El navegador no escribe en la tabla**: no tiene ninguna policy de escritura. Escribe el servidor, y antes comprueba lo mismo que la página de la lección (sesión Premium, ritmo elegido, ningún examen a medias, lección abierta) y, además, **que esa lección lleva de verdad un cuaderno con esa clave**. Lo máximo que un alumno puede guardar es una respuesta por cuaderno, de 4.000 caracteres.
- **Guarda con una pausa** (1,5 segundos sin teclear) y al salir de la caja; un texto vacío borra la fila. El limitador la cubre sola: `/api/cursos` está en el tramo de escritura.
- **Si falla, no se pierde nada**: el texto sigue en la caja, se dice, y hay un botón para reintentar. Si la tabla no existe todavía, la lección se ve igual y la caja avisa de que no ha podido guardar.
- **Rehacer el curso no borra lo escrito.** Borrar la cuenta, sí (la tabla cuelga de `auth.users`).
- No puntúa ni bloquea nada: quien no escribe, sigue.

### «Tu plan» (`/aula/<curso>/plan`)

Todos los cuadernos del curso con lo que el alumno ha escrito, en el orden del temario. Se imprime o se guarda en PDF: en el papel sale solo la hoja, con su cabecera (`@media print`, en `aula.css`).

- **Solo la tienen los cursos con cuadernos** (`tienePlan`); en los demás, 404. Su entrada está encima del temario, en la portada del aula, y en cada cuaderno.
- **Se llama como la última lección del curso**, que es la que termina la pieza.
- **Solo enseña las partes de las lecciones abiertas** (`partesDelPlan`): el título de un cuaderno es texto de la lección, y el de una lección cerrada no sale del servidor. De las demás, cuántas quedan.
- **Con un examen empezado, está cerrada**, como el temario: son los apuntes del alumno.
- Aquí no se escribe: cada parte se cambia en su lección.
- `plan` es una carpeta dentro de `/aula/<curso>/`: **ninguna lección puede llamarse así** (`RESERVADOS`, en `subir-curso.mjs`).

### La tarjeta del ejercicio

`<div class="prose-ejercicio">` en el HTML de la lección: una ficha con la cabecera del color del curso y su lápiz, el cuerpo blanco y, al pie, lo último que lleve dentro («Lo que te llevas»). Es la única pieza con el marco entero del color del curso. Dentro, solo texto, listas y pasos: un bloque dentro la partiría en dos (`trocear`).

### Las marcas de un bloque

Dos campos que cualquier bloque puede llevar en su JSON, además de sus datos. Los lee `Bloque.tsx` (`marcaDe`) y los pinta `Marco`, así ningún bloque tiene que saber nada de ellos:

| Marca | Qué pinta |
|---|---|
| `"repasa": "<slug>"` | La pastilla «Repaso» y, al lado, el título de esa lección con su enlace. Si el enunciado empezaba por «Repaso:», se lo quita |
| `"diagnostico": true` | «Antes de empezar» en la primera lección del curso; «Lo que creías al empezar» en la última |

Lo que necesitan de fuera (los títulos de las lecciones, si es la primera o la última, lo ya escrito en los cuadernos) lo pone la página de la lección con `LeccionProvider` (`src/components/aula/LeccionContexto.tsx`).
