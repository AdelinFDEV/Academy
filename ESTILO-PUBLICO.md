# El estilo de las páginas públicas — directo y minimalista

**Desde el 24-12-2026 (rama `rediseno-conversion`) todo lo que ve una visita SIN sesión va en este
estilo.** Nació en la portada sin sesión y en el foro, aprobados por el admin sección a sección. El
estilo «Cuaderno de estudio» ([`ESTILO.md`](./ESTILO.md)) sigue mandando en el panel, el aula y las
guías por dentro; aquí no.

**Para qué sirve:** que la visita entienda en cinco segundos qué es la página y dé el paso
(registrarse o hacerse Premium). Profesional, directo y sin ruido: un sitio serio, no infantil.

**Se construye desde cero** (pedido por el admin el 24-12-2026): de lo antiguo no se reutiliza nada
salvo **las portadas** de los cursos y de las guías. Ni pegatinas, ni dibujos, ni mascotas, ni
ninguna pieza de `src/components/cuaderno/` excepto el botón (`Tecla`, en su versión sobria).

## Las referencias vivas (ábrelas antes de diseñar)

| Qué | Dónde |
|---|---|
| Lo común de las páginas públicas | `src/components/pub/pub.css` (clases `pb-`) |
| El hero de la portada | `src/components/HeroInicio.tsx` · `hero-inicio.css` |
| Guías, cursos, foro y vídeos en la portada | `GuiasInicio` · `CursosInicio` · `foro/ForoInicio` · `VideosInicio` y su CSS |
| El foro | `src/app/foro/foro.css` · `listado.css` |
| Cursos: el catálogo | `src/app/cursos/page.tsx` · `catalogo.css` (`cat-`) · `TarjetaCurso.tsx` |
| Cursos: la ficha y la verificación del certificado | `src/app/cursos/[slug]/FichaCurso.tsx` · `DatosCertificado.tsx` · `src/app/cursos/cursos.css` (`fc-` y `vc-`) |
| Fichas del Portfolio y del Diario | `src/app/herramientas/ficha.css` (`ht-`, lo común) · `portfolio/portfolio.css` (`pa-`) · `diario/diario.css` (`dt-`) |
| Diccionario: el listado | `src/app/glosario/GlosarioClient.tsx` · `glosario.css` (`dc-`) · `buscador.css` |
| Diccionario: la ficha de un término (la lectura larga) | `src/app/glosario/[termino]/page.tsx` · `ficha.css` (`tf-`) |
| Calculadora (la herramienta es el hero) | `src/app/calculadora/CalculadoraClient.tsx` · `calculadora.css` (`cp-`) |
| Premium y la página de gracias | `src/app/premium/premium.css` (`pm-`) · `gracias/gracias.css` (`gr-`) |
| El listado de guías | `src/app/guias/ListadoGuias.tsx` · `listado.css` (`gu-`). `guias.css` es del interior de las guías: no se toca |
| Legales | `src/components/LegalShell.tsx` · `IndiceLegal.tsx` · `legal-shell.css` (`lg-`). El texto legal no se reescribe |
| El aviso de cookies | `src/components/CookieBanner.tsx` · `cookie-banner.css` (`cb-`): dos teclas del mismo peso |
| La 404 y la página de error | `src/app/not-found.tsx` · `error.tsx` · `DestinosEstado.tsx` · `pagina-estado.css` (`pe-`) |
| La barra y el pie | `site-nav.css` · `pie.css` (no se tocan) |
| El registro y el acceso | `src/components/acceso/` |

En el navegador, sin sesión: `/`, `/foro`, `/cursos`, `/cursos/psicologia-del-trading`, `/herramientas/portfolio`, `/herramientas/diario`, `/glosario`, `/glosario/altcoin`, `/calculadora`, `/premium`, `/guias`, `/aviso-legal` y una dirección que no exista.

Cada página lleva **su prefijo de clases**, que no se repite: antes de estrenar uno, búscalo con `grep`. Lo que piden dos páginas iguales va a `pub.css`, no se copia.

## Los colores

| Uso | Color |
|---|---|
| Tinta (texto, franjas oscuras, la barra y el pie) | `#1d1b33` |
| Lila (franjas claras) · lila suave (fichas, chips) | `#d9d5f3` · `#ebe7fb` |
| Líneas de separación | `#d9d6ea` (sobre lila: `#b9b1e4`; sobre tinta: `#45416b`) |
| Texto secundario | `#5d5a75` (sobre tinta: `#cbc5ef`) |
| Violeta (el acento sobre claro; Premium) | `#5642d6` (más oscuro: `#4735b5`) |
| Amarillo (la acción principal; el acento sobre oscuro) | `var(--amarillo)` con letra en tinta |
| Naranja (crear cuenta con el correo) | `var(--naranja)` con letra en tinta |
| Verde (lo resuelto, lo gratis, lo que sube) | `#137a52` |
| Coral (el foro; avisos) | `#b8334b` (más oscuro: `#8f2339`) |

**Cada pieza tiene su color**, el mismo en toda la web. Para fondos con letra blanca se usa su tono
lateral (`var(--<color>-o)`), nunca el tono base, que no pasa el contraste:

| Pieza | Color |
|---|---|
| Cursos | lila (`--lila-o`) |
| Portfolio Adelin | menta (`--menta-o`) |
| Diario de Trading | azul (`--azul-o`) |
| Foro | coral |
| Guías | cielo (`--cielo-o`) |
| Diccionario | naranja (`--naranja-o`) |
| Calculadora | cielo (`--cielo-o`) |

Contraste mínimo 4,5:1 en todo texto. Blanco sobre amarillo, naranja, menta o cielo base NO pasa: ahí
la letra va en tinta.

## Las letras

- Titulares: `var(--letra-titular)`, peso 800, `letter-spacing: -0.045em`, interlineado 1–1,05.
  Grandes de verdad (`.pb-h1`, `.pb-h2`). Una parte del titular va en color (`.pb-color`): amarillo
  sobre oscuro, violeta sobre claro. **Nunca un bloque de color detrás de las letras.**
- Texto: `var(--letra-texto)`, peso 600; 800 para lo destacado. Nunca por debajo de 0,95 rem en móvil.
- Cursiva fina (`var(--letra-foro)`) solo para citar lo que escribe una persona (un post, una opinión).
- **La letra a mano (`--letra-mano`) no se usa.** Las letras se eligen solo en `src/lib/letras.ts`.

## La estructura de una página

```tsx
<div className="blog-page pb">
  <SiteNav … />
  <main className="pb-main">
    <section className="pb-franja pb-franja--tinta pb-franja--hero"><div className="pb-in">…</div></section>
    <section className="pb-franja pb-franja--lila"><div className="pb-in">…</div></section>
    <section className="pb-franja"><div className="pb-in">…</div></section>
  </main>
  <Footer />
</div>
```

- **Franjas a todo el ancho** que alternan tinta, lila y blanco (y, una vez por página como mucho, el
  color de la pieza). El contenido, centrado a 1.180 px (`.pb-in`), alineado con la barra y el pie.
  Nada «encapsulado»: ni paneles laterales oscuros ni una columna estrecha perdida en la pantalla.
- **El hero va en tinta, pegado a la barra**: se leen como una sola pieza. A la izquierda el `<h1>`,
  una entradilla de una o dos líneas y la llamada a la acción; a la derecha, algo REAL del producto
  (sus tarjetas, sus cifras, una muestra de lo que se ve dentro), no un adorno.
- **Líneas finas** para separar filas y columnas. Las listas de datos, en filas con línea, no en
  cajas dentro de cajas.
- **Los textos aprovechan el ancho** y los bloques quedan bien centrados y alineados entre sí.
- Tarjetas con esquinas de 20–28 px, sin contorno de rotulador ni sombras duras.
- **Sin pegatinas ni dibujos.** Lo visual lo ponen el color, la tipografía grande, los datos reales,
  una muestra sobria de la herramienta (hecha con HTML y CSS, con datos marcados como ejemplo si no
  son reales) y **las portadas** de los cursos y de las guías, que sí se usan. Los iconos, de
  `lucide-react`, pequeños y de una línea: acompañan un dato, no decoran.
- En monitores grandes la página crece igual que la portada (el `zoom` de `.pb-in`).

## Lo que al admin le gusta y lo que no

**Le gusta:** líneas de separación · titulares grandes en dos colores · fondos de color liso (como
mucho, con una forma grande y lisa detrás, en un tono casi igual al fondo) · datos reales a la vista ·
que cada cosa lleve a algún sitio · bloques bien centrados.

**No lo quiere (lo ha pedido quitar):** pegatinas, dibujos, mascotas y todo lo que dé aspecto
infantil · texto inclinado o a mano · rotulador fluorescente o bloques
detrás de las letras · puntos de luz, brillos y degradados de adorno · fondos pálidos sin intención ·
bandas o cantos de color en las tarjetas · flechas en las tarjetas · iconos en los encabezados ·
bloques anclados o `sticky` · celo, pósits, garabatos y trazos a mano · cifras inventadas · todo
blanco sin color · el contenido «encapsulado» en una caja pequeña.

## Los botones y las llamadas a la acción

Los botones son las teclas de siempre (`Tecla.tsx`, con su clic), sobrias dentro de `.pb-main`:
canto de 3 px, sin mayúsculas.

| Para | Pieza |
|---|---|
| La acción principal de la página | `<Tecla color="amarillo">` |
| Hacerse Premium | `<BotonPremium>` (`src/components/pub/BotonPremium.tsx`): amarillo con corona, a `/api/checkout` (o `href="/premium"` para explicarlo antes) |
| Registrarse | `<CtaRegistro next="/ruta">` (`src/components/pub/CtaRegistro.tsx`): «Continuar con Google» + «Crear cuenta con mi correo». **Siempre con `next`**, la ruta de la página: quien se registra desde la calculadora vuelve a la calculadora, no al panel |
| La secundaria | `<Tecla color="blanca">` (sobre blanco, con `className="pb-tecla-linea"`) |
| El cierre de una página de pago | `<TarjetaPremium aqui="…">`: lo que incluye Premium, el precio y el botón |

**Qué se pide en cada página** (la regla es el contexto, no la costumbre):

- **Lo gratuito** (diccionario, calculadora, guías): se pide **crear la cuenta gratis**, diciendo qué
  gana con ella de verdad (guardar, seguir su progreso…; compruébalo en el código). Premium, como
  mucho, se menciona una vez y abajo.
- **Lo de pago** (cursos, portfolio, diario): se pide **Premium**, con el precio a la vista (sale de
  `PREMIUM_PRICE_EUR`, nunca escrito a mano). Para quien no se decide, la cuenta gratis como segunda
  opción.
- **Según quién mira:** sin sesión → registro o Premium · con sesión y sin Premium → Premium · ya
  Premium → el botón que abre la herramienta (`destinoPorRuta`, `herramientas.ts`). Nunca se le pide
  registrarse a quien ya ha entrado.
- La llamada va **arriba** (en el hero), **a mitad** si la página es larga y **al final**. El pie ya
  lleva el registro: no se repite justo encima.
- Una sola acción principal por bloque. El botón dice lo que pasa al pulsarlo.

## Las etiquetas (`.pb-etiqueta`)

La base es translúcida, pensada para ir **sobre una portada o un color**. Sobre blanco o lila se usa
una variante lisa: `--tinta` (neutra), `--premium` (tinta con letra amarilla y la corona), `--gratis`
(verde), `--amarilla` (estados: «En curso», «El más reciente») y `--clara` («Ejemplo»). No se
reinventan en el CSS de cada página.

## El móvil

No es una versión reducida: se diseña igual de bien. Una columna, márgenes de 20 px, botones a todo
el ancho y de 48 px de alto como mínimo, nada que se salga por los lados, tablas que se convierten en
filas o se deslizan dentro de su caja, y los titulares sin palabras huérfanas.

## Reglas que no cambian

- **Se borra lo antiguo**: al rediseñar una página, su CSS y sus componentes anteriores desaparecen.
  No se tapa un estilo con otro. Antes de borrar algo compartido, se busca quién más lo usa.
- **CSS por módulo**: lo de una página, en su CSS; en `pub.css` solo lo que comparten varias.
- **No prometas lo que el producto no hace** y **ninguna cifra a mano**: salen de los datos.
- El SEO de la página no se pierde: un solo `<h1>`, los metadatos, la canónica y el JSON-LD se quedan
  como están, y lo que declara el JSON-LD sigue viéndose en la página.
- Un solo descargo de riesgo: `DisclaimerRiesgo`.
