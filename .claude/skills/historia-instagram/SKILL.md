---
name: historia-instagram
description: Escribe el prompt completo para generar una historia de Instagram (1080 × 1920) con el estilo «Cuaderno de estudio» de AdelinBTC Academy (papel cuadriculado, titular rotulado a mano, pegatinas kawaii, pósits y botón tecla), para anunciar una guía, un curso, una herramienta, un vídeo o cualquier novedad de la web; y las portadas de las historias destacadas. Úsala siempre que se pida una historia, un story, una imagen vertical para Instagram, una portada de destacada o «un anuncio para redes» de algo de la web.
---

# Historia de Instagram, en el estilo «Cuaderno de estudio»

Entregas **un prompt de imagen completo y desde cero** (para ChatGPT, Gemini u otro generador) y las instrucciones para publicarla. No generas la imagen: la genera el admin.

**Rehecha de cero el 06-12-2026.** El estilo anterior (render 3D de plástico blanco y naranja, titular condensado, banda azul noche) era de antes del rediseño de la web y el admin lo retiró: «las historias llevan el antiguo estilo». No lo recuperes ni mezcles nada suyo. Una historia es ahora **una página del cuaderno**: lo mismo que las portadas de las guías y las pegatinas ([`ESTILO.md`](../../../ESTILO.md) § «Las pegatinas del cuaderno» y § «Portadas y pegatinas»), puesto en vertical. Quien la vea tiene que reconocer la web al pulsar el enlace.

**🔴 El modelo aprobado es la historia de Chainlink (07-12-2026)**: su imagen, [`referencia-chainlink.webp`](./referencia-chainlink.webp), y su prompt, [`modelo-chainlink.md`](./modelo-chainlink.md). **Léelos antes de escribir una historia**: es el listón de energía, composición y textos. Cada historia nueva parte de ese prompt, adaptado entero y desde cero, y **se entrega con la imagen de referencia** para que el generador vea el diseño que buscamos (ver § 5). Si el admin aprueba otra mejor, se guarda igual y se cambia esta línea.

---

## 1 · Antes de escribir: lee la pieza

No inventes nada. Todo lo que diga la historia tiene que estar en la web.

1. **Abre lo que se anuncia**: `src/app/guias/<slug>/page.tsx`, el curso en `scripts/cursos/<slug>/curso.json`, la herramienta en `src/lib/herramientas.ts`, `/premium` en `src/app/premium/page.tsx`.
2. **Mira su portada**, si la tiene (`portada` en `src/lib/guides.ts`, `public/cursos/<slug>/portada-cuaderno.webp`). El titular y los personajes de la historia **salen de ella**: mismo titular, misma palabra en fluorescente, mismos personajes en otra postura.
3. **Comprueba que se puede enlazar**: una guía en `BORRADORES` sin publicar da 404 al público. Si no está publicada, avisa antes de escribir nada.
4. **Apunta su logro**: el campo `badge` de la guía en `src/lib/guides.ts` (o el logro del curso). Va nombrado en la esquina superior derecha de la historia, junto al quiz: es regla fija (ver la tabla del estilo).
5. **Los tres pósits son reales**: una cifra del texto, una herramienta de la página, algo concreto que el lector se lleva. Nunca una rentabilidad ni nada que la pieza no cumpla.
6. **Una rebaja** se anuncia con el precio anterior tachado, que tiene que ser el más bajo de los 30 días previos (directiva Ómnibus). Nada de «oferta limitada» sin fecha de fin.

---

## 2 · La página, en proporciones de la altura

| Tramo | Qué va |
|---|---|
| 0 – 8 % | Papel vacío: ahí Instagram pinta el nombre de la cuenta y la barra de progreso |
| 8 – 30 % | La etiqueta a la izquierda y, **en la esquina superior derecha, la medalla del logro**; debajo, el titular rotulado a mano y la nota manuscrita |
| 30 – 58 % | El dibujo: las pegatinas, grandes y en acción, con los tres pósits alrededor |
| 58 – 66 % | El botón tecla. **Sin flecha** (la quitó el admin el 07-12-2026) |
| 68 – 92 % | **El recuadro del enlace**: grande y ancho (unos 4/5 del ancho), dibujado a rotulador, con una pestaña pequeña en su borde de arriba («TOCA AQUÍ»). **Por dentro, vacío**: solo la cuadrícula. Ahí pone el admin el sticker de enlace |
| 92 – 100 % | Papel vacío |

**Siempre en proporciones, nunca en píxeles**: el generador ignora los píxeles. La regla del recuadro vacío va **al principio** del prompt (KEY RULE) y se repite en el FORBIDDEN. Nunca «si no cabe, hazlo más pequeño».

## 3 · El estilo, pieza a pieza

| Pieza | Cómo va siempre |
|---|---|
| Papel | Blanco, con la cuadrícula de libreta muy tenue en lila, de borde a borde y también dentro del recuadro del enlace. Sin degradados, viñetas ni luces |
| Etiqueta | Una tecla pequeña: cápsula con contorno de rotulador, relleno pastel del color de la sección y texto en tinta, en mayúsculas («GUÍA NUEVA · GRATIS», «CURSO NUEVO», «VÍDEO NUEVO»…) |
| **Logro** | **Regla fija del admin (06-12-2026): toda historia de una pieza con quiz nombra su logro en la esquina superior derecha.** Una pegatina de medalla amarilla con su cinta, ladeada, y a su lado, a mano y en dos líneas: «QUIZ + LOGRO» y el nombre exacto del logro («GUARDIÁN POSCUÁNTICO»). Queda por debajo del 8 % de arriba, a la altura de la etiqueta, y no pisa el titular. Si la pieza no tiene quiz ni logro (una herramienta, un vídeo), no se pone |
| Titular | Rotulado a mano en tinta azul marino muy oscura (`#1d1b33`), en mayúsculas, grueso y **muy grande**, dos o tres líneas, con **una sola palabra repasada con fluorescente amarillo** (`#ffd23f`). **Tiene que decir claro qué se explica** (el nombre del proyecto o del tema, pedido por el admin el 07-12-2026), y además **es un gancho** (una pregunta, una provocación, un dato que choca) que pare el dedo al pasar historias. La portada se lee en la web; la historia compite con todo Instagram |
| Nota | Una o dos líneas en letra manuscrita de boli, más fina, en tinta: qué es y por qué importa |
| Dibujo | Los personajes kawaii de la portada, como pegatinas troqueladas: contorno de rotulador en tinta, pastel plano, borde blanco grueso y sombra lila suave. **Espectacular, no ilustrativo** (pedido por el admin el 07-12-2026: «tiene que llamar mucho más la atención»): un momento de clímax, en diagonal, con los personajes desbordando su tramo, una explosión de rayos de rotulador en fluorescente plano detrás, rayitas de velocidad, confeti de estrellas y algún personaje en el aire. Sin salir del estilo: todo sigue plano, a rotulador y en pastel, sin brillos ni 3D. Si la pieza es de un proyecto, **su logo** en una moneda (y se adjunta, como en las portadas) |
| Datos | Tres **pósits** pastel (menta, coral suave y cielo), ladeados, con una tira de celo arriba y el texto a mano en mayúsculas, 3-4 palabras cada uno. No tapan a los personajes |
| Botón | Una **tecla** grande: cara naranja (`#ff8a1f`), canto inferior sólido más oscuro (`#a65000`), contorno de rotulador y texto blanco en mayúsculas muy gruesas, 2-3 palabras («LÉELA GRATIS», «VER EL VÍDEO», «EMPIEZA EL CURSO») |
| Recuadro del enlace | Debajo del botón, un marco grande y ancho de esquinas redondeadas, trazado a rotulador en tinta con línea discontinua gruesa, una tira de celo en cada esquina de arriba y una pestaña tipo etiqueta en el borde superior con «TOCA AQUÍ». Dentro, nada: ni dibujo, ni texto, ni flecha |
| Paleta | Tinta `#1d1b33`, amarillo fluorescente `#ffd23f`, naranja `#ff8a1f` y los pasteles de las pegatinas. Nada más |

**El color de la sección** tiñe solo la etiqueta (y, si se quiere, un pósit): guías, cielo `#d9f3fd`; cursos, lila `#ece8ff`; Diario, azul `#e4e7ff`; Portfolio, menta `#d9f5e9`; Premium, naranja `#ffead6`; foro, coral `#ffe2e7`; diccionario y logros, amarillo `#fff3c4`. El botón es siempre naranja: es la acción principal de la marca.

**Prohibido siempre**: 3D, plástico brillante, fotorrealismo, degradados, brillos y resplandores; fondos oscuros o bandas de color; personas, caras y manos reales; gráficos de precios y velas; emojis; logotipos que no sean el de la pieza; marcas de agua; y cualquier texto que no esté en el prompt. Los personajes son tiernos y con humor, nunca violentos ni que den miedo.

---

## 4 · La plantilla

Se copia entera y se rellenan los huecos entre corchetes. **En inglés, con los textos de la imagen en español** entre « », con sus tildes y sus signos de apertura. Completa y desde cero cada vez: nunca «como la anterior».

```
Create a vertical illustration for an Instagram story, 9:16 aspect ratio (1080 × 1920), that looks like a page of a hand-drawn study notebook, but bursting with energy: it must stop a thumb scrolling through stories. It announces [QUÉ SE ANUNCIA, en una frase].

KEY RULE — A BIG EMPTY LINK BOX: from 68 % to 92 % of the image height there is a large, wide hand-drawn frame (about four fifths of the image width, centred). The INSIDE of that frame contains ONLY the notebook paper with its faint grid: no drawing, no text, no doodle, no sticker, no arrow, no shadow. It is reserved for a link added later. There is NO arrow anywhere in the image. Do not shrink the frame to make room for anything else.

COMPOSITION, by proportions of the image height:
· Top 8 %: empty paper.
· From 8 % to 30 %: the small label on the left and the achievement badge in the top right corner, on the same row; below them the HUGE hand-lettered headline and the handwritten note, left-aligned with a generous left margin.
· From 30 % to 58 %: the scene, the climax of the image, very large and dynamic, built on a diagonal from bottom left to top right, with three sticky notes around it.
· From 58 % to 66 %: the big key-shaped button, centred.
· From 68 % to 92 %: the big empty link box.
· From 92 % to 100 %: empty paper, only the grid.

LANGUAGE OF THE ON-IMAGE TEXT: every text in the image is in SPANISH, written exactly as given between « », with all accents and opening punctuation marks. Do not translate it and do not add any other text.

PAPER: pure white notebook paper with a very faint lilac grid, covering the WHOLE image evenly from edge to edge, including the inside of the link box. No gradients, no vignette, no lighting effects, no dark areas.

LABEL: a small keyboard-key-shaped pill with a hand-drawn marker outline in very dark navy ink (#1d1b33), filled with flat soft [COLOR DE LA SECCIÓN, nombre y hex], with the uppercase text «[ETIQUETA]» in navy ink.

ACHIEVEMENT BADGE, in the top right corner, just below the empty top 8 %, on the same row as the label and never overlapping the headline: a small kawaii medal sticker, a round yellow medal (#ffd23f) with a smiling face and a short lilac ribbon, tilted about 8 degrees, with its thick white die-cut border. Right next to it, handwritten in navy ink, uppercase, in two short lines:
«QUIZ + LOGRO»
«[NOMBRE DEL LOGRO]»

HEADLINE: right below, hand-lettered with a thick marker in very dark navy ink (#1d1b33), uppercase, VERY LARGE, slightly irregular like real handwriting but perfectly readable, in [dos o tres] lines:
«[LÍNEA 1]»
«[LÍNEA 2]»
«[LÍNEA 3]»
The word «[PALABRA]» is gone over with a flat yellow highlighter stroke (#ffd23f), slightly uneven at the ends.

NOTE: below the headline, in thinner handwritten pen lettering in navy ink, two lines:
«[NOTA, LÍNEA 1]»
«[NOTA, LÍNEA 2]»

SCENE (the climax, spectacular and full of action, tender and funny, never violent or scary): [un momento de clímax: el héroe en el aire haciendo algo que cuenta la pieza, un grupo que lo sigue y, si encaja, un pequeño villano tierno que fracasa; gesto y expresión de cada uno]. Behind the main characters, a big radiating burst of thick hand-drawn marker rays filled with flat yellow highlighter (#ffd23f), like an explosion of light drawn in a notebook, plus speed lines, swirls, and confetti of tiny stars, dots and hearts. Everything in the scene stays above 58 % of the image height.

THREE STICKY NOTES around the scene, never covering the characters' faces: small square paper notes, each slightly tilted, each with a little strip of translucent tape on top, flat pastel fills (one soft mint #d9f5e9, one soft coral pink #ffe2e7, one soft sky blue #d9f3fd), marker outline, and handwritten uppercase text in navy ink:
«[DATO 1]»
«[DATO 2]»
«[DATO 3]»

BUTTON: a big wide keyboard-key-shaped button, centred: flat orange face (#ff8a1f), a solid darker orange bottom edge (#a65000) that makes it look like a raised key, hand-drawn marker outline in navy ink, and the text «[BOTÓN]» in white, uppercase, very bold rounded letters. No arrow.

LINK BOX: right below the button, a large, wide frame with rounded corners, drawn with a thick dashed marker line in navy ink (#1d1b33), a small strip of translucent tape on each top corner, and a small tab-shaped label sitting on the middle of its top edge, filled with flat highlighter yellow (#ffd23f), with the uppercase text «TOCA AQUÍ» in navy ink. The inside of the frame is completely empty: only the paper grid.

STYLE (very important, it must be exactly this): illustration as if hand-drawn with a marker in a notebook. Outline stroke in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if made by hand, with rounded ends. FLAT PASTEL colour fills, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft coral pink (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Each character has a THICK WHITE die-cut border around it, like a sticker stuck on the page, with a soft diffuse lilac shadow (#8f7cff at 25 % opacity) slightly below. Kawaii aesthetic but funny, rounded proportions and slightly big heads. The energy comes from the pose, the diagonal, the burst and the motion lines, never from 3D or lighting effects.

DO NOT include: anything inside the link box, any arrow, any text not given between « », 3D style, glossy plastic, photorealism, gradients, glows or shine, neon, dark backgrounds or coloured bands, real people, faces or hands, price charts, candlesticks, emojis, comic-book sound-effect words, watermarks, other logos.
```

**La referencia va siempre adjunta.** El prompt empieza con esta línea, antes de todo lo demás:

«Use the attached reference image ONLY as a guide for the overall style, layout, proportions, energy and level of detail we want. Do not copy its characters, scene, texts, numbers or logo: everything you draw and write comes from this prompt.»

**Si la pieza es de un proyecto con logo** (una guía de una criptomoneda), se adjuntan las dos imágenes, primero el logo y después la referencia, y la primera línea pasa a ser: «The FIRST attached image is ONLY the exact logo to draw on the coin. The SECOND attached image is ONLY a guide for the overall style, layout, proportions, energy and level of detail we want: do not copy its characters, scene, texts, numbers or logo.» El logo, de `disenos/logos/<slug>.png`, como en las portadas.

**Si se anuncia un vídeo**, la miniatura se adjunta y va dentro de una hoja pegada con celo, recta y sin perspectiva, con la orden de copiarla tal cual; el titular de la historia dice otra cosa que el de la miniatura.

**Poco texto, y que pique.** El titular, como mucho 3 palabras por línea; la nota, dos líneas; cada pósit, 3-4 palabras. Los pósits llevan lo más llamativo que sea verdad en la pieza (una cifra que impresiona, un reto, un desastre real), no un índice de secciones. Cuanto más texto, más faltas mete el generador.

---

## 5 · Lo que entregas

1. **El prompt**, en un único bloque de código, listo para copiar, y **los archivos que van con él en el mismo mensaje**: siempre la referencia (`.claude/skills/historia-instagram/referencia-chainlink.webp`) y, si hay, el logo o la miniatura, en el orden que dice el prompt.
2. **Cómo publicarla**: sticker de enlace con la URL completa sin `www` (`https://adelinacademy.com/…`) y su texto («Leer la guía», «Ver el vídeo»…), dentro del recuadro, centrado y grande. Si el generador mete algo dentro, se regenera.
3. **Qué revisar**: que no haya flecha y que el recuadro esté vacío por dentro, el nombre del logro, las tildes, la «¿» y la «¡» de apertura, la Ñ y el logo. Si falla algo, se regenera.
4. **Una línea con las decisiones**: de dónde sale el titular, qué escena y qué tres datos, para que el admin pueda pedir cambios concretos.

Si se pide **una serie** (gancho → dato → llamada a la acción), cada historia lleva su prompt entero con el papel, la letra y la paleta repetidos palabra por palabra. Solo la última lleva el botón y el recuadro del enlace; las demás, nada en ese tramo.

---

## 6 · Portadas de historias destacadas

Mismo estilo, en pequeño. Instagram las recorta en círculo.

- Cuadrada, 1080 × 1080, con todo dentro de un círculo central de 900 px.
- **Fondo blanco liso**, sin cuadrícula (a ese tamaño ensucia).
- **Un aro dibujado a rotulador** como borde, grueso y algo irregular, en el color base de la sección (cielo `#2fbff5` para guías, lila `#8f7cff` para cursos, naranja `#ff8a1f` para Premium…).
- Dentro, **una sola pegatina** kawaii que diga de qué va la destacada, grande (unos dos tercios del aro), con su borde blanco troquelado y su sombra lila. Se pide con el prompt base de las pegatinas de `ESTILO.md`, cambiando el fondo verde croma por blanco y añadiendo el aro.
- Sin texto. Cada destacada, un personaje distinto: antes de proponer uno, mira las pegatinas que ya existen en `public/cuaderno/` y `public/anuncios/`.
