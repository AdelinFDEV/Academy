---
name: hilo-x
description: Escribe un hilo para X (Twitter) que anuncia algo de la web de AdelinBTC Academy (una guía, un curso, una herramienta, un vídeo), con sus tuits contados y estructurados, la llamada a la acción con el enlace, y el prompt de la imagen de cada tuit en el estilo «Cuaderno de estudio». Úsala siempre que se pida un hilo, un tuit, un post para X o Twitter, «algo para Twitter» o las imágenes de un hilo.
---

# Hilo para X, con sus imágenes

Entregas **el texto de cada tuit, listo para copiar**, y **un prompt de imagen completo por tuit**. No publicas nada ni generas las imágenes: lo hace el admin. Creada el 06-12-2026.

## 1 · Antes de escribir: lee la pieza

1. **Abre lo que se anuncia** (`src/app/guias/<slug>/page.tsx`, `curso.json`, `src/lib/herramientas.ts`) y, si es una guía con hoja de datos en `informes/`, también. **Todo dato del hilo tiene que estar en la web**, con la misma cifra y el mismo matiz. Nada de memoria.
2. **Comprueba que el enlace responde 200** en producción. Un borrador sin publicar da 404.
3. **Nada que la web no pueda sostener**: ni rentabilidades, ni «va a subir», ni urgencia inventada, ni un rumor dado por hecho. En X se pierde el matiz: si un dato necesita su «según» o su fecha, los lleva.

## 2 · La estructura

Por defecto, **tres tuits**. Si se piden más, el primero y el último no cambian de función.

| Tuit | Función | Cómo |
|---|---|---|
| 1 | **El gancho** | El hecho más llamativo y la tensión («lo que se dijo» frente a «lo que es»). Promete lo que viene y cierra con 👇. Sin enlace: X enseña menos los tuits con enlace, y el primero es el que viaja |
| Los del medio | **La historia avanza** | Una sola idea por tuit, contada en prosa y enlazada con la anterior. Tiene que servir aunque no se pulse nada |
| El último | **Qué hacer y la llamada a la acción** | Tres o cuatro puntos prácticos y el enlace completo, sin `www`, en su propia línea al final |

## 🔴 El listón de calidad (pedido por el admin el 07-12-2026)

El primer hilo de Chainlink fue rechazado: «los tuits no tienen conexión, naturalidad ni ningún tipo de sentido» y «no vuelvas a hacer tuits de tan baja y mala calidad». Eran tres listas de datos sueltos con emojis delante. **Un hilo es una historia que se cuenta en voz alta, no un resumen de la guía.**

- **Un solo ejemplo concreto recorre todo el hilo**, el mismo que usa la guía (en Chainlink, tu préstamo con ether de garantía). El lector se ve dentro desde la primera frase.
- **Cada tuit responde a la pregunta que deja el anterior** y abre la siguiente: problema → «¿y por qué fiarse?» → «aun así, puede fallar» → dónde leerlo entero. Si se puede cambiar el orden de los tuits sin que se note, el hilo está mal.
- **Prosa natural, frases completas**, como se lo contarías a un amigo. Nada de listas de viñetas con emojis salvo que de verdad sea una lista; nada de fechas y cifras amontonadas.
- **Una cifra por tuit como mucho**, la que hace falta para la historia. El resto, en la guía.
- **La prueba antes de entregar**: léelo en voz alta de corrido. Si suena a ficha técnica, a titular de periódico o a frases sueltas, se reescribe entero.

Modelo aprobado de cómo se encadena (Chainlink, segunda versión):

> 🧵 Pides un préstamo en cripto y dejas tu ether como garantía. Si el ether cae mucho, el contrato vende tu garantía. Pero la blockchain no sabe cuánto vale el ether: no ve nada de lo que pasa fuera. Alguien tiene que decírselo. Muchas veces, ese alguien es Chainlink 👇
>
> 2/ ¿Y por qué fiarse de lo que diga? Porque no lo dice uno solo. El precio del ether lo dan 31 operadores por separado, y se usa el valor del medio. Si uno miente, se queda en un extremo y no cuenta. Para engañar a la red tendrían que mentir 16 a la vez.
>
> 3/ Aun así, puede fallar. En 2022, el precio de LUNA se quedó clavado en 0,10 $ mientras se hundía. Hubo quien lo aprovechó, y dos aplicaciones perdieron casi 20 M$. Lo cuento entero en una guía gratis, con un simulador para engañar a la red: [enlace]

## 3 · Cómo se escribe cada tuit

- **280 caracteres como máximo, contados**, no a ojo. Un enlace cuenta siempre 23, y cada emoji, 2. Se cuenta con un script y se dice la cifra de cada tuit al entregarlo.
- **Frases cortas y una línea en blanco entre bloques.** En el móvil, un tuit sin aire no se lee.
- **Emojis, los mínimos**: el 🧵 y el 👇 del gancho. Viñetas con emoji solo si un tuit es de verdad una lista, y nunca en mitad de una frase. (En la web no se usan emojis; en X sí, con esta medida.)
- **Numerados** `2/`, `3/` a partir del segundo. El primero puede abrir con 🧵.
- **Sin hashtags** salvo que el admin los pida: restan sitio y no dan alcance. Sin mencionar cuentas ajenas.
- **Tuteo y voz activa**, como la web.

## 4 · La imagen de cada tuit

Una por tuit, **apaisada 16:9** (1600 × 900): es como X enseña entera una sola imagen. Estilo «Cuaderno de estudio», el mismo de las portadas de las guías y de las historias ([`ESTILO.md`](../../../ESTILO.md) § portadas; skill `historia-instagram`): papel blanco con cuadrícula lila tenue, titular rotulado a mano en tinta con una palabra en fluorescente amarillo, pegatinas kawaii troqueladas y pósits.

- **Cada imagen cuenta lo mismo que su tuit**, con un titular de 3-5 palabras distinto del texto del tuit.
- **Las tres parecen de la misma serie**: mismo papel, misma letra, mismos personajes en otra escena. Abajo a la derecha, pequeño, «1/3», «2/3», «3/3» dentro de un círculo de rotulador.
- **Solo la última lleva botón** (la tecla naranja). En X la imagen no es pulsable: el botón solo señala, el enlace va en el texto.
- **Poco texto**: titular, uno o dos pósits de 2-4 palabras y el número. Cuanto más texto, más faltas.
- **El logo del proyecto** se adjunta solo en las imágenes donde sale su moneda, y el prompt empieza entonces con «Use the attached image ONLY as the exact logo to draw on the coin.»
- Prompts **en inglés, completos y desde cero**, con los textos en español entre « ». Nunca «como la anterior».

**La plantilla** (se rellenan los corchetes):

```
Create a wide illustration for a social media post, 16:9 aspect ratio (1600 × 900), that looks like a page of a hand-drawn study notebook. It is image [N] of a series of [TOTAL] about [TEMA].

LANGUAGE OF THE ON-IMAGE TEXT: every text in the image is in SPANISH, written exactly as given between « », with all accents and opening punctuation marks. Do not translate it and do not add any other text.

PAPER: pure white notebook paper with a very faint lilac grid, covering the whole image evenly from edge to edge. No gradients, no vignette, no lighting effects, no dark areas.

HEADLINE, in the left half, hand-lettered with a thick marker in very dark navy ink (#1d1b33), uppercase, VERY LARGE, slightly irregular like real handwriting but perfectly readable, in [dos o tres] lines:
«[LÍNEA 1]»
«[LÍNEA 2]»
The word «[PALABRA]» is gone over with a flat yellow highlighter stroke (#ffd23f), slightly uneven at the ends.

SCENE, in the right half, large and full of action: [personajes kawaii, qué hace cada uno, gesto y expresión; tierna y con humor, nunca violenta ni que dé miedo].

STICKY NOTES: [uno o dos] small square paper notes, slightly tilted, each with a little strip of translucent tape on top, flat pastel fill ([colores]), marker outline, and handwritten uppercase text in navy ink:
«[PÓSIT 1]»
«[PÓSIT 2]»

[SOLO EN LA ÚLTIMA — BUTTON: under the headline, a wide keyboard-key-shaped button: flat orange face (#ff8a1f), a solid darker orange bottom edge (#a65000) that makes it look like a raised key, hand-drawn marker outline in navy ink, and the text «[BOTÓN]» in white, uppercase, very bold rounded letters.]

SERIES MARK: in the bottom right corner, small, the text «[N]/[TOTAL]» in navy ink inside a hand-drawn marker circle.

STYLE (very important, it must be exactly this): illustration as if hand-drawn with a marker in a notebook. Outline stroke in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if made by hand, with rounded ends. FLAT PASTEL colour fills, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft coral pink (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Each character has a THICK WHITE die-cut border around it, like a sticker stuck on the page, with a soft diffuse lilac shadow (#8f7cff at 25 % opacity) slightly below. Kawaii aesthetic but funny, rounded proportions and slightly big heads. A few tiny doodles (small stars, dots) scattered near the scene only.

DO NOT include: any text not given between « », 3D style, glossy plastic, photorealism, gradients, glows or shine, dark backgrounds or coloured bands, real people, faces or hands, price charts, candlesticks, emojis, watermarks, other logos, a rectangular frame.
```

## 5 · Lo que entregas

1. **Los tuits**, cada uno en su bloque de código, con sus caracteres contados.
2. **Un prompt de imagen por tuit**, cada uno en su bloque, y el logo enviado como archivo si alguna lo lleva.
3. **Cómo publicarlo**: se publica el primero con su imagen y los demás como respuesta, cada uno con la suya; el enlace solo en el último. Qué revisar en las imágenes: tildes, «¿», Ñ, el número de serie y el logo.
4. **Una línea con las decisiones** (qué gancho, qué dato, qué se dejó fuera), para que el admin pida cambios concretos.
