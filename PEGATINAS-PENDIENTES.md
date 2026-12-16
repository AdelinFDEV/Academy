# Pegatinas pendientes de las guías

Los prompts de las pegatinas que faltan para cumplir la regla del 03-12-2026: **toda guía lleva entre 2 y 4 pegatinas**, mejor nuevas o en otra postura que repetidas (detalle en `/admin/guias-instrucciones`).

**Cómo se usa**

1. Copia el prompt entero de una pegatina y pásalo al generador. Cada prompt ya es el prompt base de `ESTILO.md` completo, en inglés, con su escena: no hay que añadir nada.
2. Deja la imagen en Descargas y avisa. El recorte del verde, la conversión a webp y la colocación en la guía se hacen después.
3. **Al colocar una pegatina, se borra de este documento** en el mismo commit. Cuando una guía se queda sin pendientes, se borra su apartado entero.

Todas son cuadradas y se ven a unos 112 px. Ninguna va en una sección de riesgos, errores o con el descargo.

**Estado**

| Guía | Tiene | Pendientes | Quedará con |
|---|---|---|---|
| [Solana](#solana) | 1 | 2 | 3 |
| [Qué es la blockchain](#que-es-la-blockchain) | 0 | 3 | 3 |
| [Worldcoin](#worldcoin) | 0 | 3 | 3 |
| [Render](#render) | 0 | 3 | 3 |
| [Hyperliquid](#hyperliquid) | 0 | 3 | 3 |
| [XRP](#xrp) | 0 | 3 | 3 |
| [Fiscalidad cripto en España](#fiscalidad-cripto-espana) | 0 | 3 | 3 |
| [Cómo hacer un diario de trading](#como-hacer-un-diario-de-trading) | 0 | 3 | 3 |
| [Ethereum](#ethereum) | 0 | 3 | 3 |
| [Computación cuántica y Bitcoin](#computacion-cuantica-bitcoin) (borrador) | 0 | 3 | 3 |

Cardano ya cumple (caracol y urna), Chainlink también (eslabón mensajero, pájaros en el cable y búho), Criptomonedas poscuánticas (candado con pasaporte, llave con lista y camaleón), Zcash (moneda tras la cortina, sobre con sello y cartera con mochila), Monero (moneda bajo la caja, corro de patitos y portátil minero) y Litecoin (hermanas moneda, liebre y tortuga y moneda de laboratorio). Los borradores se añaden aquí cuando se revisen.

---

<a id="solana"></a>

## Solana

`src/app/guias/solana/page.tsx` · Ya tiene 1 (el cronómetro, en «Por qué Solana es tan rápida»). Con estas dos llega a 3.

### 1. Un sol con gafas de sol que hace malabares

- **Sección:** «Qué es Solana y para qué se usa» (`id="que-es"`)
- **Idea:** Un sol con gafas de sol que hace malabares: el nombre de la red y todo lo que se mueve en ella.
- **Archivo:** `public/cuaderno/sol-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A cheerful round sun character wearing sunglasses, juggling three small things in the air: a coin, a little cube and a tiny game controller. Big confident smile, one foot slightly raised as if dancing. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 2. Tres servidores que se pasan un testigo

- **Sección:** «Quién valida Solana y por qué importa» (`id="validadores"`)
- **Idea:** Tres servidores que se pasan un testigo: los validadores trabajan en equipo.
- **Archivo:** `public/cuaderno/servidores-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: Three small computer server towers with faces, arms and legs, running in a line and passing a relay baton to one another. The first one is cheering, the middle one is concentrated with its tongue out, the last one stretches its arm to receive the baton. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="que-es-la-blockchain"></a>

## Qué es la blockchain

`src/app/guias/que-es-la-blockchain/page.tsx` · No tiene ninguna. Con estas tres llega a 3.

### 3. Un libro de cuentas viejo y sabio que se escribe a sí mismo con una pluma

- **Sección:** «El origen: un problema de confianza de 5.000 años» (`id="origen"`)
- **Idea:** Un libro de cuentas viejo y sabio que se escribe a sí mismo con una pluma.
- **Archivo:** `public/cuaderno/libro-contable-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: An old, wise ledger book character with round glasses and a small white moustache, standing upright and open, happily writing on its own page with a feather quill held in one hand. The pages show only simple wavy lines, no real writing. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 4. Tres bloques encadenados que van de la mano

- **Sección:** «Cómo funciona: bloques, hashes y consenso» (`id="como-funciona"`)
- **Idea:** Tres bloques encadenados que van de la mano.
- **Archivo:** `public/cuaderno/bloques-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: Three cube-shaped block characters standing in a row, each a different pastel colour, holding hands, with a short chunky chain link drawn between each pair. The first one waves hello, the middle one smiles with closed eyes, the last one proudly holds a small padlock. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 5. Un telescopio que mira lejos y se asombra

- **Sección:** «El potencial: lo que todavía no hemos visto» (`id="potencial"`)
- **Idea:** Un telescopio que mira lejos y se asombra.
- **Archivo:** `public/cuaderno/telescopio-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A small telescope character on a tripod, with a face on its tube, looking up and far away with a big open-mouthed expression of wonder. Three simple stars and a tiny planet float just above the end of the telescope, inside the sticker shape. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="worldcoin"></a>

## Worldcoin

`src/app/guias/worldcoin/page.tsx` · No tiene ninguna. Con estas tres llega a 3.

### 6. Un robot disfrazado de persona al lado de un niño

- **Sección:** «El problema que Sam Altman quiere resolver: ¿quién es humano?» (`id="origen"`)
- **Idea:** Un robot disfrazado de persona al lado de un niño: no se sabe quién es quién.
- **Archivo:** `public/cuaderno/robot-disfrazado-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A small friendly robot wearing a very obvious fake disguise (plastic glasses with a fake nose and moustache) standing next to a child. Both shrug with their palms up and look at each other, the robot with an innocent whistle face, the child with a raised eyebrow. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 7. Una esfera con cara que mira de cerca un ojo enorme

- **Sección:** «Cómo funciona: el Orb, World ID y World Chain» (`id="como-funciona"`)
- **Idea:** Una esfera con cara que mira de cerca un ojo enorme.
- **Archivo:** `public/cuaderno/esfera-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A round ball-shaped device character in soft lilac, with little legs and one big camera lens as its face, leaning forward to look very closely at a big friendly cartoon eye with long eyelashes that looks back, a little surprised. The eye belongs to a round head partly inside the sticker. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 8. Un carné con cara que enseña orgulloso su sello de «verificado»

- **Sección:** «Para qué sirve World ID más allá de cobrar tokens» (`id="casos-de-uso"`)
- **Idea:** Un carné con cara que enseña orgulloso su sello de «verificado».
- **Archivo:** `public/cuaderno/carne-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: An identity card character standing upright, with arms and legs, proudly pointing with its thumb at itself. On the card there is only a simple smiling face silhouette and a big round check mark stamp. No letters or numbers on the card. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="render"></a>

## Render

`src/app/guias/render/page.tsx` · No tiene ninguna. Con estas tres llega a 3.

### 9. Una tarjeta gráfica agotada sosteniendo un cubo enorme

- **Sección:** «El problema: renderizar en 3D es carísimo y lento» (`id="origen"`)
- **Idea:** Una tarjeta gráfica agotada sosteniendo un cubo enorme.
- **Archivo:** `public/cuaderno/grafica-cansada-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A graphics card character (a flat rectangular computer part with two round fans as eyes) sweating and puffing its cheeks while holding up a huge heavy 3D cube above its head with trembling arms. A couple of sweat drops fly off. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 10. Varias gráficas pequeñas que montan entre todas un puzle

- **Sección:** «Cómo funciona: un mercado de GPUs que se reparten el trabajo» (`id="como-funciona"`)
- **Idea:** Varias gráficas pequeñas que montan entre todas un puzle.
- **Archivo:** `public/cuaderno/puzle-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: Four tiny graphics card characters, each with two round fans as eyes, each carrying one large puzzle piece, bringing them together to complete a single picture of a simple mountain and sun. They look happy and cooperative, one of them gives a thumbs up. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 11. Una claqueta de cine con gafas de realidad virtual

- **Sección:** «Para qué se usa Render de verdad» (`id="casos-de-uso"`)
- **Idea:** Una claqueta de cine con gafas de realidad virtual.
- **Archivo:** `public/cuaderno/claqueta-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A movie clapperboard character with arms and legs, wearing chunky virtual reality goggles and reaching forward with both hands as if touching something invisible, mouth open in amazement. The clapperboard has only plain stripes, no writing. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="hyperliquid"></a>

## Hyperliquid

`src/app/guias/hyperliquid/page.tsx` · No tiene ninguna. Con estas tres llega a 3.

### 12. Una caja fuerte que abraza su propia llave

- **Sección:** «El dilema de operar con perpetuos» (`id="problema"`)
- **Idea:** Una caja fuerte que abraza su propia llave: la custodia es tuya.
- **Archivo:** `public/cuaderno/caja-fuerte-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A small safe (strongbox) character with a round dial as its nose, hugging a big key tightly against its chest with both arms, eyes closed and a relieved, content smile. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 13. Un libro abierto con dos filas de personajes que se dan la mano en el centro

- **Sección:** «Cómo funciona: un libro de órdenes dentro de una blockchain» (`id="como-funciona"`)
- **Idea:** Un libro abierto con dos filas de personajes que se dan la mano en el centro.
- **Archivo:** `public/cuaderno/libro-ordenes-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A big open book lying flat. On the left page a short queue of three tiny round characters in mint, on the right page a short queue of three tiny round characters in coral. The two at the front meet at the centre fold of the book and shake hands, smiling. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 14. Una caja regalo que baja en paracaídas, encantada

- **Sección:** «Hyperliquid en 2026: del airdrop de HYPE a líder de los perpetuos» (`id="estado-actual"`)
- **Idea:** Una caja regalo que baja en paracaídas, encantada.
- **Archivo:** `public/cuaderno/paracaidas-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A gift box character with a ribbon bow, floating down under a round parachute, legs dangling, arms raised in celebration and a huge excited smile. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="xrp"></a>

## XRP

`src/app/guias/xrp/page.tsx` · No tiene ninguna. Con estas tres llega a 3.

### 15. Un puente con cara que une dos islas y una moneda que lo cruza

- **Sección:** «El problema: mover dinero entre países es lento y caro» (`id="problema"`)
- **Idea:** Un puente con cara que une dos islas y una moneda que lo cruza.
- **Archivo:** `public/cuaderno/puente-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A small arched bridge character with a kind face on its side, stretching between two tiny round islands. A happy coin character with legs walks across the top of the bridge carrying a little suitcase. The coin has a plain smiling face, no symbols. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 16. Cinco robots en corro que levantan el pulgar a la vez

- **Sección:** «Cómo funciona: consenso sin minería» (`id="como-funciona"`)
- **Idea:** Cinco robots en corro que levantan el pulgar a la vez: se han puesto de acuerdo.
- **Archivo:** `public/cuaderno/pulgares-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: Five tiny round robot characters standing in a tight semicircle, all raising one thumb up at the same time and smiling. One of them is slightly late and raises its thumb with a sheepish grin. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 17. Un sobre con alas que adelanta a una paloma mensajera agotada

- **Sección:** «Para qué se usa XRP y el XRP Ledger» (`id="casos-de-uso"`)
- **Idea:** Un sobre con alas que adelanta a una paloma mensajera agotada.
- **Archivo:** `public/cuaderno/sobre-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A letter envelope character with small wings and a determined happy face, flying fast with speed lines, overtaking a tired carrier pigeon that pants with its tongue out and looks at the envelope in disbelief. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="fiscalidad-cripto-espana"></a>

## Fiscalidad cripto en España

`src/app/guias/fiscalidad-cripto-espana/page.tsx` · No tiene ninguna. Con estas tres llega a 3. Toda la guía trata de dinero e impuestos, así que van en las tres secciones más amables y lejos de sanciones, pérdidas y errores.

### 18. Un búho detective con lupa que asoma por encima de un montón de papeles. Es la lupa que ya existe, en otra postura y con personaje

- **Sección:** «Se acabó la opacidad: Hacienda ya tiene tus datos» (`id="hacienda-lo-sabe"`)
- **Idea:** Un búho detective con lupa que asoma por encima de un montón de papeles. Es la lupa que ya existe, en otra postura y con personaje.
- **Archivo:** `public/cuaderno/buho-detective-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A small owl character wearing a detective hat, peeking over the top of a neat pile of papers and holding a big magnifying glass in front of one eye, which looks huge through the lens. Curious and friendly expression, not threatening. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 19. Una cola de cajas

- **Sección:** «FIFO: la regla que decide cuánto ganas «en papel»» (`id="fifo"`)
- **Idea:** Una cola de cajas: la primera que llegó es la primera que se va.
- **Archivo:** `public/cuaderno/cola-cajas-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: Three cardboard box characters standing in a queue on a short conveyor belt. The one at the front steps off the belt waving goodbye with a smile, while the two behind wait patiently, the last one checking an imaginary wristwatch. The boxes are plain, with no labels. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 20. Una cámara de fotos que retrata a un cofre que posa

- **Sección:** «El olvidado: Impuesto sobre el Patrimonio» (`id="patrimonio"`)
- **Idea:** Una cámara de fotos que retrata a un cofre que posa: la foto de un solo día.
- **Archivo:** `public/cuaderno/camara-cofre-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A camera character on little legs taking a photo, with a small star-shaped flash, of a treasure chest character that poses with one hand on its hip and a big cheesy smile. The chest is closed, with no coins or symbols visible. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="como-hacer-un-diario-de-trading"></a>

## Cómo hacer un diario de trading

`src/app/guias/como-hacer-un-diario-de-trading/page.tsx` · No tiene ninguna. Con estas tres llega a 3.

### 21. Un cuaderno que se mira al espejo

- **Sección:** «Qué es un diario de trading y para qué sirve» (`id="que-es"`)
- **Idea:** Un cuaderno que se mira al espejo: el diario te enseña lo que hiciste de verdad.
- **Archivo:** `public/cuaderno/cuaderno-espejo-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A spiral notebook character with a pencil tucked behind its ear, standing in front of a small oval hand mirror on a stand and looking at its own reflection with a surprised but amused face, one hand on its chin. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 22. Un corazón y un cerebro echando un pulso

- **Sección:** «Apuntar las emociones: la columna que nadie rellena» (`id="emociones"`)
- **Idea:** Un corazón y un cerebro echando un pulso.
- **Archivo:** `public/cuaderno/pulso-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A heart character and a brain character arm-wrestling on a tiny table. The heart is red-faced and impulsive, pushing hard; the brain wears small glasses and stays calm with a slight smile. Friendly rivalry, both cute. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 23. Un calendario con su café que repasa una hoja con lupa

- **Sección:** «Cómo revisar tu diario: la rutina» (`id="revisar"`)
- **Idea:** Un calendario con su café que repasa una hoja con lupa.
- **Archivo:** `public/cuaderno/calendario-cafe-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A desk calendar character holding a cup of coffee in one hand and a magnifying glass in the other, carefully examining a sheet of paper with a simple zigzag line chart on it. Focused, satisfied expression. The calendar page shows only a plain check mark, no numbers or letters. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="ethereum"></a>

## Ethereum

`src/app/guias/ethereum/page.tsx` · No tiene ninguna. Con estas tres llega a 3.

### 24. Un globo terráqueo con teclado

- **Sección:** «Qué es Ethereum y en qué se diferencia de una moneda» (`id="que-es"`)
- **Idea:** Un globo terráqueo con teclado: «el ordenador mundial».
- **Archivo:** `public/cuaderno/ordenador-mundial-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A world globe character with a friendly face, sitting and typing happily on a small laptop resting on its legs. The laptop screen shows only a simple smiley shape. The globe has simple continent blobs, no real map detail. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 25. Un contrato enrollado con brazos de robot que se sella a sí mismo

- **Sección:** «Cómo funciona Ethereum: los contratos inteligentes» (`id="contratos"`)
- **Idea:** Un contrato enrollado con brazos de robot que se sella a sí mismo.
- **Archivo:** `public/cuaderno/contrato-robot-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A paper scroll contract character, partly unrolled, with two small robot arms and a tiny antenna, stamping its own page with a round rubber stamp that leaves a check mark. Proud, satisfied face. The page shows only wavy lines, no real writing. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 26. Un bloque grande y fuerte que lleva a caballito a tres pequeños y ligeros

- **Sección:** «Qué son las capas 2 de Ethereum y por qué existen» (`id="capas-2"`)
- **Idea:** Un bloque grande y fuerte que lleva a caballito a tres pequeños y ligeros.
- **Archivo:** `public/cuaderno/a-caballito-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A big, sturdy cube block character walking calmly and carrying three small, light cube characters stacked piggyback on its back. The small ones cheer with their arms up, one of them points forward; the big one smiles reassuringly. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

---

<a id="computacion-cuantica-bitcoin"></a>

## Computación cuántica y Bitcoin

`src/app/guias/computacion-cuantica-bitcoin/page.tsx` · Borrador del 06-12-2026, sin ninguna todavía. Con estas tres llega a 3. Se colocan con el atributo `pegatina` de su `<GuiaSeccion>`.

### 1. Un gato que asoma de una caja, medio dormido y medio despierto

- **Sección:** «Qué es la computación cuántica y por qué amenaza a la criptografía» (`id="que-es"`)
- **Idea:** Un gato en una caja, dormido y despierto a la vez: el cúbit, que es 0 y 1 mientras calcula.
- **Archivo:** `public/cuaderno/gato-caja-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A chubby cat peeking out of an open cardboard box, with one eye wide open and curious and the other eye closed and sleepy, one paw waving hello and the other paw resting under its cheek as if napping. Half a smile, half a yawn. Two small sparkles float above the box. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 2. Un candado sonriente que abraza su llave

- **Sección:** «Qué protege a Bitcoin: firmas y huellas, no RSA» (`id="que-protege"`)
- **Idea:** Un candado que abraza su llave: la clave privada que no se enseña a nadie.
- **Archivo:** `public/cuaderno/candado-llave-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A round, smiling padlock character with little arms, hugging a big old-fashioned key tightly against its chest like a teddy bear, eyes closed with happiness. A tiny heart floats next to it. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```

### 3. Una tortuga con casco de obra que lleva un candado nuevo

- **Sección:** «Qué está haciendo cada red contra la computación cuántica» (`id="redes"`)
- **Idea:** Una tortuga de obra con un candado nuevo a cuestas: Bitcoin cambia despacio, pero cambia.
- **Archivo:** `public/cuaderno/tortuga-obra-pegatina.webp`

```
Create an illustrated sticker, square (1:1), on a FLAT CHROMA GREEN BACKGROUND (#00FF00), uniform from edge to edge, with no shadows, gradients or textures in the background (it will be cut out afterwards), and with no text, letters or numbers anywhere.

SCENE: A determined little turtle wearing a construction hard hat, walking forward while carrying a big shiny new padlock on its shell, held with a strap. One front leg raised mid-step, a confident smile and a small drop of sweat on its forehead. Always in a cartoon key: tender and with humour, never violent or scary.

STYLE (very important, it must be exactly this): die-cut sticker illustration, as if hand-drawn with a marker in a notebook. Outline in very dark navy ink (#1d1b33), medium weight and slightly irregular, as if drawn by hand, with rounded ends. Fill with FLAT PASTEL colours, no gradients, no textures, no realistic shading, taken from this palette: soft mint (#d9f5e9) with green details (#2fc488); soft pinkish coral (#ffe2e7) with coral details (#ff6b81); cream (#fff3c4); soft orange (#ffead6) with orange details (#ff8a1f); soft lilac (#ece8ff) with lilac details (#8f7cff); soft sky blue (#d9f3fd) with blue details (#2fbff5). Cheeks with a touch of pink. Around the WHOLE silhouette, a THICK WHITE DIE-CUT BORDER, uniform, like the margin of a cut-out sticker, and behind it a soft, diffuse lilac shadow (#8f7cff at 25% opacity) shifted slightly downwards. Kawaii aesthetic but with humour, rounded proportions and slightly large heads.

COMPOSITION: the drawing fills almost the whole canvas, with minimal air around the white border. Clear silhouette, readable even at a very small size (it will be shown at about 112 px), so avoid fine details, backgrounds, floors, landscapes or loose elements outside the sticker's white border.

DO NOT include: text, logos, any background other than the flat chroma green, a painted "transparency" checkerboard, a rectangular frame, 3D style, photorealism, gradients or highlights. No chroma green colour inside the sticker.
```
