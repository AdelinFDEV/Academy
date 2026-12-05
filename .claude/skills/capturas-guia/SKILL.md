---
name: capturas-guia
description: Enriquece una guía con imágenes reales, sacadas automáticamente — capturas de pantalla de otras webs (un anuncio oficial, un comunicado, una tabla, un explorador de bloques), de publicaciones de X, y retratos de las personas reales a las que se cita — y mantiene la carpeta de personajes para reutilizarlos de una guía a otra. Úsala siempre que una guía cite lo que alguien ha dicho, cuente una noticia o un anuncio, o enseñe algo que está en otra web; y siempre que se pida «una captura», «un pantallazo», «la foto de», «poner el tuit», «enriquecer la guía con imágenes» o «añadir a alguien a los personajes». No sirve para portadas ni pegatinas (eso es `ESTILO.md`) ni para historias de Instagram.
---

# Capturas y personajes para las guías

Una guía que dice «la NSA publicó un comunicado» convence menos que una que lo enseña. Esta skill saca esa prueba: la captura de la fuente, y el retrato de quien habla. Dos scripts lo hacen todo, sin instalar nada (manejan el Chrome del equipo y comprimen con `sharp`):

| Script | Qué deja |
|---|---|
| `scripts/capturar.mjs` | `public/capturas/<slug-guia>/<nombre>.webp` + su ficha en `src/lib/capturas.json` (URL, fecha, medidas) |
| `scripts/personaje.mjs` | `public/personajes/<slug>.webp` (400 × 400) + su ficha en `src/lib/personajes.json` (nombre, cargo, autor y licencia de la foto) |

Los dos `.json` son los registros: de ahí salen el pie «Fuente: …», el crédito de la foto y las medidas de la imagen. No se escriben a mano.

---

## 1 · Qué merece una imagen

Recorre la guía (o el documento de investigación) y apunta cada sitio donde una imagen **prueba o enseña** algo:

- **Una cita de una persona real** → su retrato de la carpeta de personajes y, si lo dijo en X, la captura de la publicación.
- **Un anuncio, comunicado o documento oficial** → la captura de su cabecera, con el titular y la fecha a la vista.
- **Un dato que está en una tabla o una gráfica ajena** → la captura de ese trozo (con `--selector`), no de la página entera.
- **Algo que el lector va a tener que usar** (un explorador, una pantalla de configuración) → la captura del paso.

Una imagen que solo adorna no entra: para eso están las pegatinas. Si de una cita no encuentras la publicación original, la cita va en texto con su enlace y sin captura; **nunca se recrea ni se maqueta una publicación** para que parezca una captura, porque sería fabricar una prueba.

## 2 · Antes de capturar: comprueba la cita

Todo el contenido es YMYL (`AGENTS.md` § 2), y una cita atribuida a una persona real es lo más delicado que lleva una guía.

1. **Lee la fuente primaria** (la publicación, el comunicado), no la noticia que la resume. Si solo existe la noticia, se cita la noticia: «según contó X a tal medio».
2. **Las palabras entre comillas son las suyas.** Si la original está en inglés, la traducción es tuya y se dice («traducción propia»); lo que es un resumen va sin comillas.
3. **Sin sesión.** Solo se captura lo que cualquiera ve sin entrar en una cuenta: nada tras un muro de pago ni de registro.
4. **Solo personas públicas hablando en público.** Nunca un particular, ni un mensaje privado, ni una respuesta de un usuario cualquiera.

## 3 · Capturar

```bash
S=.claude/skills/capturas-guia/scripts

# Una página: lo que cabe en la ventana (1200 × 800)
node $S/capturar.mjs --guia <slug> --nombre <nombre> --url <url>

# Solo un elemento: una tabla, una gráfica, un titular
node $S/capturar.mjs --guia <slug> --nombre <nombre> --url <url> --selector "<css>"

# Una publicación de X: su tarjeta oficial, en español y sin sesión
node $S/capturar.mjs --guia <slug> --nombre <nombre> --tweet <url>
```

Opciones: `--completa` (la página entera), `--ancho` / `--alto`, `--espera <ms>` (páginas que pintan tarde), `--ocultar "<css>,<css>"` (lo que estorbe), `--oscuro`, `--alt "<texto>"`, `--forzar` (rehacer una que existe).

- **`<nombre>` dice qué se ve**, no de dónde sale: `comunicado-nsa`, `tuit-adam-back-borradores`. Es parte de la URL de la imagen, que Google lee.
- **Capturas independientes se lanzan en paralelo**, en una sola tanda de llamadas.
- **Mira siempre el resultado con `Read`.** El script quita los avisos de cookies más comunes, pero una captura puede salir con un muro, un aviso nuevo o a medio cargar. Si estorba algo, repite con `--ocultar` o `--espera 4000`. Para dar con un `--selector`, abre la página en el navegador integrado y léela con `read_page`.
- **Captura lo justo.** El titular y el primer párrafo de un artículo, no el artículo: se enseña la fuente para comentarla, no se reproduce.
- Si una página bloquea a los navegadores automáticos (queda en blanco o pide un captcha), no se fuerza: se enlaza en texto y se sigue.

## 4 · Los personajes

Antes de dar de alta a nadie, mira quién está ya:

```bash
node $S/personaje.mjs --lista
```

Si está, se reutiliza tal cual. Si no:

```bash
node $S/personaje.mjs --slug adam-back --nombre "Adam Back" \
  --cargo "Consejero delegado de Blockstream" --wikipedia "Adam Back" --x adam3us
```

- **El retrato sale de Wikimedia Commons**, que es donde están las fotos con licencia libre. `--wikipedia` toma la foto principal del artículo en inglés; si esa no es libre, el script lo dice y no la baja. Entonces busca otra en Commons y pásala con `--commons "File:….jpg"`.
- **No vale la foto de perfil de X ni una foto de prensa**: tienen dueño y no dan permiso. Si no hay ninguna libre, `--sin-foto`: la persona queda en la carpeta y su cita se pinta con las iniciales. Solo si el admin entrega una foto con permiso se usa `--imagen`, que obliga a apuntar `--autor`, `--licencia` y `--fuente`.
- **El `--cargo` es lo que es hoy**, comprobado, en español y corto: es lo que acompaña al nombre en la cita. Si alguien cambia de puesto, se rehace su ficha con `--forzar`.
- **Mira el retrato con `Read`**: que sea esa persona (hay homónimos) y que el recorte no le corte la cara.
- **El `slug` de un personaje no se cambia**: las guías lo usan para encontrarlo.

## 5 · Colocarlas en la guía

- **Captura**: con `<GuiaCaptura archivo="/capturas/<guia>/<nombre>.webp">pie</GuiaCaptura>` (`src/components/guias/GuiaCaptura.tsx`). Las medidas, el `alt` y la línea «Fuente: solana.com, capturado el 5 de diciembre de 2026» salen solas de `capturas.json`; tú escribes solo el pie, que dice qué enseña la captura y por qué importa. `estrecha` para las verticales (una publicación de X). **La fuente va en texto, nunca enlazada**: en el cuerpo de una guía no hay enlaces externos y `check:seo` lo da por fallo.
- **`alt` que describe lo que se ve y por qué importa**: «Comunicado de la NSA del 2 de diciembre de 2026 pidiendo acelerar la criptografía poscuántica», no «captura de pantalla».
- **Cita**: con `<GuiaCita persona="<slug>" fuente="en X, el 3 de diciembre de 2026">frase</GuiaCita>` (`src/components/guias/GuiaCita.tsx`), que pinta el retrato o las iniciales, el nombre, el cargo y el crédito de la foto (`fotoAutor`, `fotoLicencia`), también en texto: una licencia CC exige nombrar al autor, y así se cumple sin enlazar fuera. `parafrasis` cuando no son sus palabras literales (sale sin comillas y con «Su postura, resumida»); `traducida` cuando la original estaba en otro idioma. Varias citas seguidas van en `<ul className="gbc-citas gbc-pasteles">`.
- **Estilo**: las piezas visuales siguen [`ESTILO.md`](../../../ESTILO.md) y `disenos/sistema.html`; si la pieza que necesitas (la figura de captura, la tarjeta de cita) aún no está en el sistema, se añade allí primero. El CSS propio de una guía, en su `[slug].css` ([`CODIGO.md`](../../../CODIGO.md)).
- **Peso y `alt` pasan por la Fase 12** de [`AUDITORIA-SEO.md`](../../../AUDITORIA-SEO.md), como cualquier otra imagen.

## 6 · Al terminar

Entrega al admin una lista corta: cada captura con su fuente, cada personaje nuevo con el origen de su foto, y **lo que no se pudo capturar y por qué**. Las capturas envejecen: una página cambia o desaparece, y por eso el pie lleva la fecha. Al revisar una guía a fondo, las capturas cuya fuente haya cambiado se rehacen con `--forzar`; la URL sale de `capturas.json`.
