# CURSOS — cómo se construye un curso, y cómo se mejora uno que ya existe

**Léelo entero antes de escribir una línea.** Es la fuente de verdad, y sirve para dos cosas:

- **Un curso nuevo:** el patrón (punto 2) y las seis fases, en orden (puntos 3 a 8).
- **Un curso que ya existe:** el [punto 10](#10--mejorar-un-curso-que-ya-existe), que lo mide con el mismo listón y lo lleva al patrón.

Versión definitiva del 27-12-2026 (**patrón 2**). Sale de medir los ocho cursos publicados y de recorrer la web como alumno, de la ficha al certificado. Cómo funciona la plataforma por dentro (reglas de los exámenes, certificado, accesos, diseño del aula) está en [`AULA.md`](./AULA.md).

## El mapa: seis fases, cada una con su puerta

**No se pasa de fase con la puerta cerrada.** Si algo falla después, se vuelve a la fase donde nació el fallo.

| Fase | Qué sale de ella | La puerta: no se sigue hasta que… | Punto |
|---|---|---|---|
| **1 · Investigar** | `informes/curso-<slug>.md`, entero | **…el admin aprueba el informe** | 3 |
| **2 · Imagen y ficha** | Color, portada, pegatina, icono del logro y la ficha pública | …los prompts están entregados, y el icono y la ficha, dados de alta | 4 |
| **3 · Lecciones** | Primero **dos lecciones piloto**; después, el resto | **…el admin ve las piloto en el aula y da el visto bueno**; y al acabar, `check:curso` sin ningún ✗ en las lecciones | 5 |
| **4 · Exámenes** | Un banco por módulo y el del final | …`check:curso` sin ningún ✗ en los exámenes, y `subir-curso.mjs --probar` limpio | 6 |
| **5 · Revisar** | Cinco pasadas, un revisor que no lo ha escrito y la nota | …la nota **más baja** de las dos suma **17 de 20 o más**, sin ningún 0, y `check:curso` no da ningún ✗ | 7 |
| **6 · Subir y publicar** | Borrador subido y la auditoría SEO de la ficha | …**el admin pulsa «Publicar»** | 8 |

Los únicos ✗ que pueden seguir abiertos al revisar son los de «Imagen», si el admin aún no ha entregado los dibujos: se cierran antes de publicar.

Al empezar, la tarea se da de alta en `TAREAS.md` y la idea se borra de `CURSOS-PENDIENTES.md`; al cerrar, se borra de `TAREAS.md` en el mismo commit.

1. [Qué es un buen curso aquí](#1--qué-es-un-buen-curso-aquí)
2. [El patrón: cómo es todo curso por dentro](#2--el-patrón-cómo-es-todo-curso-por-dentro)
3. [Fase 1 · Investigar y el informe](#3--fase-1--investigar-y-el-informe)
4. [Fase 2 · La imagen y la ficha](#4--fase-2--la-imagen-y-la-ficha)
5. [Fase 3 · Escribir las lecciones](#5--fase-3--escribir-las-lecciones)
6. [Fase 4 · Los exámenes](#6--fase-4--los-exámenes)
7. [Fase 5 · Revisar](#7--fase-5--revisar)
8. [Fase 6 · Subir y publicar](#8--fase-6--subir-y-publicar)
9. [La nota de calidad](#9--la-nota-de-calidad)
10. [Mejorar un curso que ya existe](#10--mejorar-un-curso-que-ya-existe)
11. [Cómo mejora esta guía](#11--cómo-mejora-esta-guía)

**Los modelos.** Ante una duda de forma, se abre el modelo y se iguala. Son del patrón anterior: valen por cómo explican, no por su estructura, que es la del punto 2.

| Para… | Modelo |
|---|---|
| Una lección que explica una idea | `scripts/cursos/defi-y-stablecoins/lecciones/04-03-*.html` |
| Una lección con cuentas y normas | `scripts/cursos/fiscalidad-cripto-espana/lecciones/02-03-*.html` |
| Preguntas de examen con casos | `scripts/cursos/fiscalidad-cripto-espana/preguntas/final.json` |
| El temario de un informe | `informes/curso-psicologia-trading.md`, su punto 3 |
| La investigación de un informe | `informes/curso-fiscalidad-cripto-espana.md` |
| La ficha para Google | la entrada `fiscalidad-cripto-espana` de `src/lib/cursos-seo.ts` |

**Las plantillas**, en `plantillas/cursos/`: `informe.md` (curso nuevo), `leccion.html` (la lección entera, con todas las piezas), `revisor.md` (el encargo del revisor) y `revision.md` (curso que ya existe).

---

## 1 · Qué es un buen curso aquí

**Un curso no es una guía larga.** La guía responde a una pregunta y es gratis; el curso deja al alumno **sabiendo hacer algo** que antes no sabía, y con una pieza hecha por él: su plan, su ficha, su lista. Es lo que se paga.

Seis ideas mandan sobre todo lo demás:

1. **Se empieza por el final.** Primero, qué sabrá hacer el alumno; después, cómo se comprueba; y solo entonces, las lecciones. Todo objetivo se enseña, se practica y se examina. Lo que no sirve a ningún objetivo, sobra.
2. **Primero el ejemplo resuelto, después el suyo.** El alumno ve la cuenta hecha paso a paso antes de que se le pida hacerla.
3. **Se aprende recordando.** Contestar una pregunta enseña más que releer. Por eso cada lección pregunta, y siempre explica la respuesta.
4. **Lo importante vuelve.** Lo de ayer se pregunta hoy, lo del módulo anterior al abrir el siguiente, y todo junto antes de cada examen. Está escrito en el patrón, no se deja a la memoria de quien escribe.
5. **De lo concreto a lo general.** Una persona, una cantidad, un día; luego la regla; luego el nombre técnico.
6. **Honesto siempre.** Cada cifra con su fuente y su matiz, y lo que no se sabe, dicho.

<details>
<summary>En qué se apoya</summary>

- Las preguntas de práctica y el repaso espaciado son las dos técnicas de estudio con mejor evaluación de las diez que revisaron Dunlosky y otros en 2013; releer y subrayar, de las peores (*Psychological Science in the Public Interest*, https://doi.org/10.1177/1529100612453266).
- Alternar ejemplos resueltos con ejercicios, y usar cuestionarios para aprender, son dos de las siete recomendaciones de la guía del Instituto de Ciencias de la Educación de EE. UU. (Pashler y otros, 2007, https://ies.ed.gov/ncee/WWC/Docs/PracticeGuide/20072004.pdf).
- Que objetivos, material, actividades y evaluación encajen entre sí, y que los objetivos se puedan medir, es la base de la rúbrica de Quality Matters para cursos en línea (https://qualitymatters.org/qa-resources/rubric-standards/higher-ed-rubric).

</details>

### Las reglas que no se negocian

| Regla | Por qué |
|---|---|
| **Primero el informe aprobado, después el curso** | El temario, las fuentes y el logro se deciden una vez, con el admin |
| **Cada afirmación, con su fuente y su URL en el informe**, y con su matiz en la lección (muestra, país, periodo; correlación no es causa) | Todo es dinero: una cifra sin fuente hunde el curso entero |
| **No se promete lo que el curso no hace.** Ni ganancias, ni «dominar», ni resultados | Normativa de consumo. Y la promesa honesta vende mejor |
| **Se enseña a decidir, nunca qué comprar.** Ningún exchange, moneda ni protocolo se recomienda | No es asesoramiento |
| **Toda palabra técnica se enlaza al diccionario** en su primera aparición en cada lección. Si falta una ficha que el curso necesita de verdad, se crea detallada (punto 5) | El alumno la lee en un popup, sin salir de la lección |
| **El curso es contenido, no código.** Ni CSS, ni estilos a mano, ni un bloque nuevo sin permiso | Todos los cursos se ven igual porque usan las mismas piezas |
| **Cada curso, su color**, distinto de los demás | Se reconoce de un vistazo, también su certificado |
| **Nada de emojis** ni de vídeos, plantillas o descargas que no existan | Dirección de diseño, y no prometer lo que no hay |
| **Publicar es un gesto del admin**, desde `/admin/acciones` | Subir nunca publica |
| **Un curso publicado no se vuelve a subir sin su «sí»** | Al subirlo, el cambio le llega al alumno en el acto (punto 10) |

---

## 2 · El patrón: cómo es todo curso por dentro

**Todos los cursos se arman igual.** Quien termina uno ya sabe moverse por el siguiente, y quien escribe no decide la estructura cada vez: decide el contenido.

Un curso dice que sigue este patrón con `"patron": 2` en su `curso.json`. Con esa marca, `check:curso` le exige todo lo de este punto; sin ella, se lo apunta como pendiente.

### El curso: un arco en cinco partes

| Parte | Qué hace | Regla |
|---|---|---|
| **Lección 1.1 · La apertura** | Dice qué sabrá hacer el alumno, qué se llevará hecho y le da un primer resultado útil | Lleva **el diagnóstico**: cuatro o cinco afirmaciones para marcar verdadero o falso. Son creencias muy extendidas que resultan falsas y, mezclada entre ellas, al menos una verdad que sorprende. Salen del informe |
| **Módulo 1 · El mapa** | Qué es y qué no es el tema, y qué dicen los datos | Lo justo para que el resto se entienda. Nada de historia por la historia |
| **Módulos centrales · Las herramientas** | Cada uno enseña **una** capacidad | Cada módulo es la casa de un objetivo del curso, y su examen lo comprueba |
| **Último módulo · Tu plan** | Convierte lo aprendido en decisiones propias | Aquí no entra teoría nueva importante |
| **Última lección · El cierre** | Termina la pieza final | Es un taller, se titula con la pieza («Tu plan por escrito»), **repite el diagnóstico** de la 1.1, cuenta cómo es el examen final y recomienda el curso que sigue |

**Tamaño:** de 5 a 7 módulos de 3 a 5 lecciones (el último puede tener dos: es el del plan, y no se rellena con teoría); entre 17 y 24 lecciones, de tres horas y media a cinco y media.

**La pieza final** es lo que el alumno se lleva hecho: un plan, una lista, un método, un reglamento. Tiene nombre, es el **último objetivo** del curso (así sale en la ficha), se anuncia en la lección 1.1, se construye por partes al final de cada módulo y se termina en la última lección. Es el único objetivo que no se examina: se comprueba haciéndolo.

### El módulo: abre, enseña, practica y cierra

| Momento | Dónde | Qué lleva |
|---|---|---|
| **Abre** | Primera lección | Su repaso es del **módulo anterior**, y su problema arranca de lo que el alumno ya sabe |
| **Enseña** | Todas | Lecciones de al menos **dos tipos distintos**, y al menos una cuenta o un caso (salvo en el último módulo, que es el del plan) |
| **Practica** | Última lección | Su ejercicio es una **parte de la pieza final**: «Tu plan, parte 2 de 5» |
| **Cierra** | Última lección | El apartado **«Antes del examen»**: las cuatro o cinco ideas del módulo y un bloque que las mezcla |
| **Examen** | Al completar las lecciones | 10 preguntas de su banco |

El título del módulo dice el tema en pocas palabras. Su `descripcion` dice lo que el alumno sabrá hacer al aprobarlo, en una frase.

### La lección: cuatro tipos

No todas las lecciones enseñan lo mismo, así que no todas se arman igual. El tipo se decide en el informe y se escribe en `curso.json` (`"tipo"`).

| Tipo | Cuándo | Su centro, en este orden | No puede faltar |
|---|---|---|---|
| `idea` | Hay que entender un concepto | La idea con palabras corrientes → un ejemplo con números → lo que se confunde con ella, frente a frente | Una comparación: `prose-vs` o una tabla |
| `cuenta` | Hay que saber calcular algo o seguir un proceso | La cuenta resuelta paso a paso → la misma con un dato cambiado → cuándo deja de valer | `prose-pasos`, y un ejercicio que se corrige solo |
| `caso` | Algo que pasó lo enseña mejor que la teoría | Qué pasó, con fechas → por qué pasó → las señales que había → qué se podía haber comprobado | `prose-hitos`, con su fuente y su fecha |
| `taller` | El alumno hace su parte de la pieza final | Un ejemplo ya relleno → su versión, paso a paso → la lista para comprobarla | El ejercicio es el centro de la lección, no su final |

Un curso entero de lecciones `idea` es un libro. **En cada curso hay al menos tres casos reales** y, si el tema tiene números, una cuenta en cada módulo menos el último.

### Lo que llevan todas, y en este orden

| | Parte | Qué hace | Cómo se sabe que está bien |
|---|---|---|---|
| 1 | **En esta lección** (`prose-resumen`) | Da la respuesta, no la anuncia | Quien solo lea esto se lleva la idea |
| 2 | **Repaso** (un bloque) | Pregunta por la lección anterior. En la primera de un módulo, por el módulo anterior. La 1.1 lleva aquí el diagnóstico. El aula le pone sola la etiqueta «Repaso» y el nombre de esa lección | Hay que recordar para contestar: no se acierta por descarte |
| 3 | **El problema** | Una situación en la que el alumno se reconoce | Hay una persona, una cantidad o una duda real |
| 4 | **El centro**, según su tipo | Lo de la tabla de arriba | Se entiende sin saber nada de antes |
| 5 | **El error típico** | Dónde se equivoca casi todo el mundo y cuánto cuesta | Es un error real, con su coste |
| 6 | **Comprobación** (un bloque) | Hace usar lo recién explicado, en un caso nuevo | No se contesta copiando una frase del texto |
| 7 | **Ejercicio** (`prose-ejercicio`) | El alumno lo hace con sus datos. Si hay que escribir, justo después va su `cuaderno` | Deja algo hecho, y dice cómo saber si está bien |
| 8 | **Antes del examen** | Solo en la última lección de cada módulo | Cuatro o cinco ideas y un bloque que mezcla todas las lecciones |
| 9 | **Quédate con esto** (`prose-callout--tip`) | Dos o tres frases: la idea, el dato y qué hacer con ello | Es lo último de la lección |

Tres casos en los que el orden cambia:

- **En un `taller`**, el centro y el ejercicio son lo mismo. Después del problema va el ejemplo ya relleno, y el ejercicio ocupa el centro: no hay un segundo ejercicio al final.
- **En la última lección de un módulo**, el ejercicio es siempre la parte de la pieza final, sea cual sea su tipo. Si la lección es una `cuenta`, la cuenta se practica en la comprobación.
- **En la última lección del curso**, entre «Antes del examen» y «Quédate con esto» van dos apartados más: **«Lo que creías al empezar»**, con las mismas afirmaciones del diagnóstico, y **«Y ahora qué»**, que cuenta cómo es el examen final y recomienda el curso que sigue.

### Las medidas

Las mismas que comprueba `check:curso`. Se cambian en los dos sitios a la vez.

| Qué | Medida |
|---|---|
| Palabras de una lección, sin los bloques | De 900 a 1.400 |
| Apartados (`<h2>`) | De 4 a 7 |
| Caja «En esta lección» | De 40 a 90 palabras |
| Piezas visuales distintas | Dos o más |
| Bloques | De 2 a 5, sin contar los cuadernos, y al menos dos **preguntan** (un gráfico no pregunta) |
| Texto seguido sin una pieza ni un bloque | 220 palabras como mucho |
| Párrafo | 100 palabras como mucho; lo normal, entre 40 y 70 |
| Frase | 24 palabras de media como mucho; ninguna de más de 40 |
| Negritas en los párrafos | Una por apartado; 8 como mucho. Las de los pasos, las listas y el ejercicio no cuentan |
| Columnas de una tabla | 4 como mucho: en el móvil, la quinta obliga a desplazarse de lado |
| Dos lecciones seguidas | Nunca las mismas piezas en el mismo orden |
| `minutos` | Palabras (con los bloques) entre 130, más un minuto por bloque |

Una lección que no llega suele tener la idea sin ejemplo o sin práctica; una que se pasa suele ser dos. **No se rellena para llegar:** se añade el ejemplo, el caso o el error que falta.

### El ejercicio

Va en su propia pieza, una ficha con la cabecera del color del curso, y dentro no se mete ningún bloque:

```html
<div class="prose-ejercicio">
<h2>Ejercicio: calcula tu precio medio</h2>
<p><strong>Tiempo:</strong> 10 minutos. <strong>Necesitas:</strong> tus tres últimas compras, o las del ejemplo.</p>
<ol class="prose-pasos">
  <li><strong>Apunta</strong> la fecha, la cantidad y el precio de cada una.</li>
  <li><strong>Suma</strong> lo pagado y divídelo entre lo comprado.</li>
</ol>
<p><strong>Lo que te llevas:</strong> tu precio medio de compra, el número con el que sabrás si vas ganando.</p>
</div>
```

| Clase de ejercicio | Qué hace el alumno | Cómo se corrige |
|---|---|---|
| **Cuenta** | Repite la cuenta de la lección con sus números | Un bloque `pregunta` justo después: se da la cuenta con otros datos y elige el resultado |
| **Comprobación** | Busca un dato real en la fuente que enseña la lección (un explorador, CoinGecko, su exchange) | La lección dice dónde está y qué aspecto tiene |
| **Decisión** | Escribe una regla suya: cuánto, cuándo, qué no hará. En un `cuaderno`, si el curso la vuelve a usar | Una lista de dos o tres condiciones que su regla tiene que cumplir |
| **Parte de la pieza** | Rellena su parte del plan (última lección del módulo). Siempre en un `cuaderno` | El ejemplo relleno de la lección, o el `ejemplo` del propio cuaderno |

- Toda lección tiene el suyo, de 5 a 15 minutos, que se puede hacer **sin gastar un euro** y sin abrir una cuenta nueva. Y **lo puede hacer quien todavía no tiene nada**: si pide «tus datos», da también los del ejemplo. Lo mismo si pide «la tuya» (tu plataforma, tu moneda, tu wallet): lleva una de ejemplo, con su nombre, y se hace entero con ella antes de publicarlo.
- **Lo que se escribe, se escribe en la web.** Justo después del ejercicio va un bloque `cuaderno` por cada cosa que el alumno tiene que escribir: se guarda solo y viaja con su cuenta. Nada de «apúntalo en un papel».
- **Una caja, solo donde lo escrito se vuelve a usar.** Vale para una decisión, una regla o una cifra del alumno que forma parte de la pieza final o que una lección posterior le hará releer. Si la respuesta no se vuelve a usar, la caja sobra y el ejercicio se queda en su tarjeta: escribir por escribir es una redacción de colegio.
- **Una caja no pide nunca un secreto.** Ni claves, ni palabras de una cartera, ni contraseñas, ni dónde están escondidas: eso va en papel, y la lección lo dice. Tampoco importes, documentos de identidad ni años sin declarar: eso se queda en la hoja del alumno. En la web se escriben decisiones y reglas.
- **Cada caja dice para qué.** Su campo `uso` le cuenta al alumno, antes de que escriba, dónde va a volver a leerlo: «Lo releerás en el módulo 5, el día que bitcoin caiga y dudes». Y lo que promete se cumple: la lección que se nombra le pide abrir «Tu plan» y releerlo.
- **«Tu plan»** (`/aula/<curso>/plan`) junta todos los cuadernos del curso en el orden del temario, y se imprime. Es la pieza final, hecha: por eso los cuadernos de las últimas lecciones de cada módulo son sus partes, y el título de cada uno tiene que entenderse solo, fuera de su lección.
- Donde encaje de verdad, se hace en una herramienta de la academia (Diario de Trading, Portfolio Adelin, Predicción de Precio). Abre antes su código y comprueba que hace lo que vas a decir. **Y al cambiar una herramienta, se busca en los cursos quién la usa:** once lecciones de Psicología pedían un campo del Diario que ya se había quitado.

### El repaso: cuándo vuelve cada cosa

| Cuándo | Qué se pregunta | Con qué |
|---|---|---|
| Al abrir cada lección | La lección anterior | Bloque con `"repasa": "<slug>"` |
| Al abrir cada módulo | El módulo anterior | Lo mismo, apuntando a cualquier lección de ese módulo |
| A mitad de lección | Lo recién explicado, en un caso nuevo | Bloque de comprobación |
| Al cerrar el módulo | Todas sus lecciones, mezcladas | «Antes del examen» |
| En el examen del módulo | El módulo | 10 preguntas |
| En la última lección | Las creencias del primer día | El diagnóstico, con las mismas afirmaciones |
| En el examen final | Todos los módulos, repartidos | 25 preguntas |

### Los exámenes y la ficha, en dos líneas

- **Exámenes** (punto 6): bancos del doble de lo que sale, repartidos por lección y por módulo, con cada pregunta marcada como `recordar`, `aplicar` o `caso`, y al menos la mitad de las dos últimas.
- **Ficha** (punto 4): la misma para todos: qué sabrás hacer, para quién es y para quién no, el temario, cómo se aprueba y siete preguntas frecuentes en el mismo orden.

---

## 3 · Fase 1 · Investigar y el informe

Copia `plantillas/cursos/informe.md` a `informes/curso-<slug>.md` y rellénalo entero. Los pasos, en orden:

**Paso 1 · El final.** Escribe en una frase qué sabrá **hacer** el alumno y qué pieza se lleva **hecha**, con su nombre. Si solo sale «entender X», todavía no hay curso: hay una guía.

**Paso 2 · Lo que ya enseñamos.** Lee los temarios de los demás cursos y anota cada solape:

```bash
python3 -c "
import json,glob
for f in sorted(glob.glob('scripts/cursos/*/curso.json')):
    c=json.load(open(f)); print('\n##',c['titulo'])
    for m in c['modulos']: print(m['orden'],m['titulo'],'·',' | '.join(l['titulo'] for l in m['lecciones']))"
```

Lo que ya está en otro curso **se enlaza y no se repite**. Si al quitar lo repetido quedan menos de cinco módulos, la idea se junta con otra o se hace como guía.

**Paso 3 · Lo que enseñan los rivales.** De tres a cinco cursos en español sobre lo mismo: qué cubren y qué les falta a todos. Ese hueco es la razón de ser del nuestro. No se usan como fuente.

**Paso 4 · Las fuentes.** Por orden de peso:

1. **Supervisores y organismos oficiales:** ESMA, CNMV, BIS, IOSCO, BOE, AEAT, DGT, EBA, EIOPA y los reglamentos (MiCA, MiFID II).
2. **Estudios revisados por pares**, con revista y año. Si solo se ha podido leer el resumen, se dice.
3. **La fuente primaria del dato:** la propia red, la documentación oficial del proyecto, CoinGecko para precios.
4. **Libros de práctica reconocidos**, como marco y **nunca como prueba**. Donde un libro y un estudio discrepan, manda el estudio.

Nunca: blogs de brokers, webs de cursos rivales ni cifras redondas sin estudio detrás («el 90 % pierde el 90 % en 90 días»).

**Paso 5 · La hoja de datos.** Cada cifra, con su matiz, su URL, el día en que se leyó y **si caduca**. **Lo que no está en la hoja no se escribe en el curso.** Las cuentas propias se comprueban con un script.

**Paso 6 · Las creencias equivocadas.** Las cinco o seis cosas que casi todo el mundo cree sobre el tema y son falsas, cada una con la fuente que la desmiente; y una o dos verdades que sorprenden. Con ellas se hacen el diagnóstico de la lección 1.1, los bloques de verdadero o falso y las respuestas falsas de los exámenes.

**Paso 7 · La tabla que lo sostiene todo.** Objetivo → módulo que es su casa → ejercicio donde se practica → dónde se examina. Un hueco en esa tabla es un fallo del temario, y aquí cuesta un minuto arreglarlo.

**Paso 8 · El temario**, con el arco del punto 2:

- **Una lección, una idea**, escrita como la pregunta que responde. Si hacen falta dos preguntas, son dos lecciones.
- Cada lección, con su **tipo**, su ejemplo o caso, sus bloques, su ejercicio y sus fuentes.
- Nada se usa antes de explicarse. Cuando una idea vuelve, se dice dónde se vio: «En la lección 2.1 viste…».
- **Un hilo:** una persona o una cartera inventada, con sus números, que reaparece. Así cada ejemplo nuevo cuesta menos de seguir.
- **La pieza final**, repartida: qué parte se rellena al cerrar cada módulo.

**Paso 9 · Lo que no se va a afirmar.** Una lista. Evita que se cuele a mitad de escribir.

**Paso 10 · La ficha.** La búsqueda que se quiere ganar, el título, para quién es y para quién no, y las preguntas frecuentes (punto 4). Se decide ahora porque es la promesa, y el curso se escribe para cumplirla.

**Puerta:** se presenta al admin con lo que decide él —promesa, pieza final, temario, color, logro y las dudas— y **se espera su sí**. Si cambia algo, se anota arriba del informe.

---

## 4 · Fase 2 · La imagen y la ficha

### El color

Sale del campo `color` de `curso.json` y tiñe solo la portada, la ficha, el aula entera y el certificado. No se toca CSS.

- Que **no se parezca** al de ningún curso de la tabla. Busca otra familia, no otro tono.
- Que **case con el tema** y sea **claro y luminoso**: encima va siempre texto en tinta (`#1d1b33`), nunca blanco.
- Que no choque con las herramientas (Diario `#ff9a4d`, Portfolio `#4f9dff`) ni con el dorado de la casa `#e6b455`.

**Registro de cursos** (cada curso nuevo se añade aquí en su mismo commit):

| Curso | Slug | `color` | Nivel | Pieza final | Al acabar recomienda |
|---|---|---|---|---|---|
| Bitcoin y DCA a largo plazo | `bitcoin-y-dca` | `#fbbf24` ámbar | básico | Tu plan de DCA | Seguridad cripto |
| Seguridad cripto | `seguridad-cripto` | `#a78bfa` violeta | básico | Tu plan de seguridad | Cómo leer CoinMarketCap y CoinGecko |
| Cómo leer CoinMarketCap y CoinGecko | `coinmarketcap-y-coingecko` | `#ff8a7a` coral | básico | Tu revisión en diez minutos | DeFi y stablecoins, o Análisis técnico sin humo |
| DeFi y stablecoins | `defi-y-stablecoins` | `#22d3ee` cian | intermedio | Tu lista antes de depositar | Fiscalidad cripto en España |
| Análisis técnico sin humo | `analisis-tecnico-sin-humo` | `#a3e635` verde lima | intermedio | Tu método en una página | Futuros y apalancamiento |
| Futuros y apalancamiento | `futuros-y-apalancamiento` | `#f472b6` rosa | intermedio | Tu reglamento | Psicología del trading |
| Psicología del trading | `psicologia-del-trading` | `#5ec8c4` turquesa | intermedio | Tu plan psicológico | Fiscalidad cripto en España |
| Fiscalidad cripto en España | `fiscalidad-cripto-espana` | `#e6b455` dorado | intermedio | Tu expediente fiscal | Seguridad cripto |

Libre para el siguiente: verde esmeralda `#34d399`. Después habrá que abrir familia (rojo ladrillo, marrón, gris azulado). Descartados por cercanía: naranja teja `#fb923c` (el Diario), índigo `#818cf8` (Seguridad) y azul cobalto `#6f9bff` (el Portfolio).

### Los dos dibujos

Todo curso lleva **portada** (`/cursos` y su ficha) y **pegatina** (portada de la web y aula). Sin los dos, no está terminado.

1. Los dos prompts, completos y en inglés, salen de las plantillas de [`ESTILO.md`](./ESTILO.md) § «🔴 Portadas y pegatinas de cursos y guías». La escena no se parece a ninguna de su tabla. **Se le dan al admin**, que genera las imágenes y las deja en `public/`.
2. Se convierten a la carpeta del curso:
   ```bash
   node -e "require('sharp')('public/ORIGINAL-GRANDE.jpg').resize({width:1600}).webp({quality:84}).toFile('public/cursos/<slug>/portada-cuaderno.webp')"
   node -e "require('sharp')('public/ORIGINAL-PEQUENO.png').trim().resize({width:330,height:330,fit:'inside'}).webp({quality:88}).toFile('public/cursos/<slug>/pegatina.webp')"
   ```
   La pegatina tiene que traer **fondo transparente**: compruébalo antes (un PNG puede venir con extensión `.jpg`).
3. Míralas antes de darlas de alta: en la portada, el dibujo a la derecha, la mitad izquierda despejada, sin texto y con la cuadrícula entera.
4. Alta: la portada en `PORTADA_IMAGEN` (`src/app/cursos/PortadaCurso.tsx`) y la pegatina en `PEGATINA_CURSO` (`src/lib/cursosPegatinas.ts`). Si una imagen cambia, **otro nombre de archivo**: el navegador guarda la anterior.
5. La escena nueva se añade a la tabla de `ESTILO.md`.

### La ficha, igual en todos

La ficha (`/cursos/<slug>`) pinta sola el hero, el temario, cómo se aprueba y el certificado. Lo demás es la promesa del curso, que se decidió en el informe, y lo pone cada curso en `CURSO_SEO` (`src/lib/cursos-seo.ts`). **Se escribe ahora, antes que las lecciones**: el curso se escribe para cumplirla.

| Campo | Qué lleva |
|---|---|
| `title` | 48 letras como mucho, con la búsqueda delante |
| `description` | De 110 a 160 letras, con la búsqueda |
| `h1` | Si la búsqueda no es el nombre del curso |
| `para.si` | Tres o cuatro situaciones en las que el alumno se reconoce |
| `para.no` | Dos o tres: a quién no le sirve, y qué no va a encontrar |
| `terminos` | Los términos técnicos de la ficha, enlazados al diccionario |
| `faq` | Las siete preguntas de abajo, en este orden |
| `alDia` | Solo si el tema cambia con el tiempo (normas, campañas) |

Las preguntas frecuentes de todo curso. Las tres últimas son iguales en todos: se copian de una ficha que ya las tenga.

1. La duda propia del tema, con las palabras con que se busca.
2. ¿Necesito experiencia previa? (Si hay un curso que conviene hacer antes, con su enlace.)
3. ¿Qué me llevo hecho al terminar? (La pieza final.)
4. Lo que el curso no hace ni sustituye. («¿Sustituye a un asesor fiscal?»)
5. ¿El certificado es un título oficial?
6. ¿Cuánto cuesta el curso?
7. ¿Hay algo gratis para empezar? (Una guía de la web, con su enlace.)

Ninguna respuesta escribe a mano lo que la ficha ya calcula (las horas, el número de lecciones, la fecha de revisión): caduca en cuanto cambia el curso.

### El logro

Un nombre corto y con carácter, que no repita otro de la web, y **su icono propio** en `src/lib/logros.tsx` (`CURSO_BADGE_ICON_BY_SLUG`). El icono dice lo mismo que el nombre.

---

## 5 · Fase 3 · Escribir las lecciones

### Los archivos

```
scripts/cursos/<slug>/
  curso.json                  ← datos del curso, módulos y lecciones
  lecciones/MM-LL-<slug>.html ← el texto de cada lección (01-01-…, 01-02-…)
  preguntas/modulo-<n>.json   ← un banco por módulo
  preguntas/final.json        ← el banco del examen final
```

El contenido vive en Supabase; estos archivos son su copia con historial y la forma cómoda de escribirlo.

```json
{
  "slug": "psicologia-del-trading",
  "patron": 2,
  "titulo": "Psicología del trading",
  "subtitulo": "Una frase para la tarjeta del catálogo.",
  "descripcion": "El párrafo que vende el curso en su ficha.",
  "objetivos": ["Cinco o seis. El último es la pieza final."],
  "nivel": "intermedio",
  "portada": null,
  "color": "#5ec8c4",
  "aviso": "formacion",
  "logro": "Sangre Fría",
  "preguntas_final": 25,
  "revisado": "2026-11-08",
  "orden": 1,
  "published": false,
  "modulos": [
    {
      "orden": 1,
      "titulo": "Título del módulo",
      "descripcion": "Lo que el alumno sabrá hacer al aprobarlo.",
      "nota_minima": 5,
      "preguntas_examen": 10,
      "lecciones": [
        { "slug": "slug-unico-de-la-leccion", "tipo": "idea", "titulo": "…", "resumen": "Gancho para el temario público.", "minutos": 13, "archivo": "01-01-slug-unico-de-la-leccion.html" }
      ]
    }
  ]
}
```

| Campo | Qué saber |
|---|---|
| `slug` | La URL `/cursos/<slug>` y la clave del logro. **No se cambia una vez publicado**. `verificar` está reservado |
| `patron` | `2` cuando el curso cumple el punto 2 entero. La web no lo usa: lo lee `check:curso` |
| `titulo` | Va en la tarjeta y en el certificado: corto, y con las palabras con las que se busca |
| `subtitulo` | Una línea, de 60 a 100 letras: lo que el alumno aprende a hacer, no el tema |
| `descripcion` | Cuatro frases: el problema, el recorrido, la pieza que se lleva y **lo que el curso no hace** |
| `objetivos` | 5 o 6. **Cada uno empieza por un verbo que se pueda comprobar**: calcular, comparar, distinguir, decidir, escribir, montar. No valen «entender», «conocer» ni «saber». El último es la pieza final |
| `color` | El color del curso: punto 4 |
| `aviso` | El descargo de `DisclaimerRiesgo.tsx`: `formacion` (trading e inversión), `fiscal`, `general`. Una variante nueva se añade **dentro de ese componente** y en el `check` de `cursos.aviso` (SQL) |
| `logro` | El nombre del logro. Corto, con carácter, que no repita otro de la web |
| `portada` | Se deja en `null`. Es la imagen que sale al compartir la ficha: sin ella sale la general de la academia. La portada del curso va por el punto 4 |
| `nivel` | `básico`, `intermedio` o `avanzado`, así escrito: en minúscula y con su tilde |
| `preguntas_final` | Cuántas salen en el final: 25 |
| `revisado` | El día en que se releyeron las cifras. Se cambia solo si de verdad se han releído |
| `orden` | Posición en el catálogo. Que no empate con otro curso |
| `modulos[].titulo` | El tema, en menos de 45 letras |
| `modulos[].descripcion` | Una frase: lo que el alumno sabrá hacer al aprobarlo |
| `lecciones[].slug` | **Único en toda la tabla**, no solo en el curso. **No se cambia nunca.** `examen` y `certificado` están reservados |
| `lecciones[].tipo` | `idea`, `cuenta`, `caso` o `taller` (punto 2). La web no lo usa todavía |
| `lecciones[].titulo` | Menos de 60 letras. Dice de qué va, sin «Introducción a» |
| `lecciones[].resumen` | De 60 a 160 letras. Sale **público** en la ficha y arriba de la lección: es el gancho, la pregunta que la lección responde. **No repite la caja «En esta lección»**, que va justo debajo y da la respuesta |
| `lecciones[].minutos` | Palabras (contando los bloques) entre 130, más un minuto por bloque |

### Primero, dos lecciones piloto

Antes de escribir el curso entero se escriben **dos lecciones**: la 1.1 y la primera de tipo `cuenta` o `caso`. Se miden, se suben como borrador y **el admin las ve en el aula**. Con su visto bueno se escribe el resto con ese molde; con sus cambios, se corrige el molde antes de repetirlo en veinte.

Después se avanza **módulo a módulo**: se escribe uno completo, se mide con `check:curso` y se relee antes de empezar el siguiente.

### Las piezas

Copia `plantillas/cursos/leccion.html`: trae la lección entera en su orden y todas las piezas listas para copiar.

| Quiero… | Pieza |
|---|---|
| Que se recuerde una cifra | `prose-dato` |
| Enfrentar dos opciones | `prose-vs` |
| Comparar varias cosas por los mismos datos | `prose-table` (cuatro columnas como mucho) |
| Enseñar un orden de pasos | `prose-pasos` |
| Contar algo que pasó, con fechas | `prose-hitos` |
| Que se vea una diferencia de tamaño | `prose-chart` (ancho = valor / el más alto × 100) |
| Que se vea una evolución o varias series | bloque `grafico` |
| Dejar una fórmula o una regla | `<blockquote><strong>…</strong></blockquote>` |
| Avisar | `prose-callout` con `--info`, `--warning` o `--danger` (este, solo si se puede perder dinero) |

Cada pieza se elige por lo que enseña. **Si al quitarla no se pierde nada, sobra.** Un gráfico solo lleva cifras de la hoja de datos: barras con «mucho» y «poco», o con porcentajes sin fuente, son un adorno que parece un dato. El `--warning` se guarda para el error típico, que lleva toda lección; `--info`, solo cuando hay algo que aclarar. Tres avisos por lección dejan de ser avisos.

### Los bloques interactivos

Se escriben dentro del HTML, con el JSON exacto que pide cada uno:

```html
<div data-bloque="pregunta"><script type="application/json">
{ "repasa": "slug-de-la-leccion-anterior", "enunciado": "…", "opciones": ["…", "…", "…", "…"], "correcta": 1, "explicacion": "…" }
</script></div>
```

| Bloque | Para qué | Datos |
|---|---|---|
| `pregunta` | Comprobación rápida con explicación | `{ enunciado, opciones[], correcta (desde 0), explicacion }` |
| `verdadero-falso` | Desmontar mitos, de uno en uno | `{ titulo?, afirmaciones: [{ texto, verdadero, explicacion }] }` |
| `clasificar` | Llevar tarjetas a su grupo | `{ titulo, instrucciones?, grupos: [{ id, nombre }], elementos: [{ texto, grupo, explicacion? }] }` |
| `ordenar` | Poner pasos en orden | `{ titulo, instrucciones?, pasos: [] }` ← en el orden correcto, mínimo 3 |
| `grafico` | Barras, línea o área animadas | `{ tipo: "barras"\|"linea"\|"area", titulo?, subtitulo?, nota?, formato?: "eur"\|"pct"\|"num", apilado?, datos: [{ etiqueta, … }], series: [{ clave, nombre, color? }] }` |
| `tramos` | Escala por tramos (impuestos) | `{ titulo, etiqueta, tramos: [{ hasta \| null, tipo }], valorInicial, max, paso?, nota? }` |
| `fifo` | Simulador FIFO de lotes | `{ titulo, activo, compras: [{ fecha, cantidad, precio, comision? }], venta: { cantidad, precio, comision? } }` |
| `prospectiva` | Medir la aversión a la pérdida (moneda) | `{ titulo, perdida, ganancias: [] (tres o más, de menor a mayor), nota? }` |
| `rachas` | Simular rachas de un método | `{ titulo, operaciones (10-500), acierto (%), ganancia_r?, perdida_r?, nota? }` |
| `calculadora-r` | Tamaño de posición y R | `{ titulo, capital, riesgo, entrada, stop, objetivo?, nota? }` |
| `cuaderno` | Escribir la respuesta de un ejercicio. Se guarda sola y sale en «Tu plan» | `{ clave, titulo, uso, ayuda?, ejemplo? }` ← `clave` única en el curso, en minúsculas y con guiones, que **no se cambia nunca**; `uso`, dónde va a releer el alumno lo que escribe |

Dos marcas, que valen en cualquier bloque que pregunte:

| Marca | Dónde | Para qué |
|---|---|---|
| `"repasa": "<slug>"` | En el primer bloque de la lección, antes del primer apartado | Dice qué lección se repasa: la anterior o, al abrir módulo, una del módulo anterior. El aula pinta con ella la etiqueta «Repaso» y el nombre de esa lección: en el enunciado no hace falta escribir «Repaso:» |
| `"diagnostico": true` | En el `verdadero-falso` de la lección 1.1 y en el de la última, con las mismas afirmaciones | Marca el antes y el después del curso. El aula lo rotula «Antes de empezar» en la primera y «Lo que creías al empezar» en la última |

- **Los que preguntan** son `pregunta`, `verdadero-falso`, `clasificar` y `ordenar`. Los demás enseñan o calculan: cuentan como bloque, no como pregunta. El `cuaderno` va aparte: ni pregunta ni cuenta en el tope.
- **Preguntan por usar la idea, no por repetir la frase.** Mejor un caso con números que «¿qué es X?».
- **La explicación enseña:** dice por qué es la buena y qué falla en la que más engaña.
- En los bloques de `pregunta`, **la correcta cambia de sitio** (no siempre la primera) **y no es la más larga**.
- A lo largo del curso se usan **al menos cuatro tipos distintos**, y el repaso no es siempre una `pregunta`.
- Si ninguno sirve, se propone uno nuevo en el informe y se espera permiso ([`AULA.md`](./AULA.md) § 8).

### Cómo se escribe

- Como se le explicaría a un amigo: de tú, frases cortas y una idea por párrafo.
- **La idea clave de cada apartado, en `<strong>`.** Una, no cinco.
- El título de cada apartado dice algo: «El banco que tenía las reservas», no «Contexto».
- Las cuentas se comprueban de verdad (un script basta) antes de escribir la cifra.
- Cada cifra nombra su fuente en el texto (quién y cuándo). Sin enlaces externos. En la hoja de datos se apunta si se leyó el original o solo un resumen, y quien añade un dato apunta su URL en el momento.
- **Un ejemplo real se comprueba en su propia página el día que se escribe**, y cada cifra viva lleva su plataforma y su fecha. En CoinMarketCap, dos lecciones enseñaban una etiqueta que la ficha ya no mostraba.
- **El nombre de un protocolo, un token o una empresa inventados se busca antes de usarlo** (DefiLlama, CoinGecko y la lista de avisos de la ESMA). En DeFi, «Faro» se parecía a dos protocolos reales y a una entidad de la lista de la ESMA.
- **Las señales y las reglas se prueban con el caso real del propio curso.** En CoinMarketCap, la lista de alarmas no detectaba el fraude que contaba la lección de al lado. Y cada señal lleva su número: «poco volumen» no se puede comprobar.
- **Lo que la ficha promete que se descarga tiene que estar en un cuaderno.** «Cópialo en una hoja» no llega a «Tu plan».
- **Una regla se enuncia antes de usarla.** Si la lección 4 la aplica y la 5 la explica, se adelanta la explicación.
- **Un precio «al cierre» se toma con el día cerrado.** El de hoy todavía se mueve: se usa el de ayer. En Bitcoin se tomó antes de medianoche y hubo que rehacer 14 lecciones.
- **Un porcentaje de caída o de subida lleva su moneda y su medida**: dólares o euros, dentro del día o a cierre. Y **el peor momento se calcula, no se supone**: en Bitcoin, la caída que se contaba como la peor (−41 %) no lo era (−54 %).
- **Un consejo que protege dice hasta dónde.** «Limita» no es «impide»: se rehace la cuenta con el consejo aplicado y se mira cuánto se pierde todavía.
- **Cuidado con «nadie», «siempre» y «todos» al lado de una cifra.** «En esas denuncias nadie rompió ningún sistema» era falso: el informe incluía también robos de datos.
- Una cifra que caduca lleva su fecha, o se enseña a consultarla en vez de escribirla.
- Los números, a la española: `1.250,50 €`, `4,5 %`.
- Un recurso propio (guía publicada u otro curso) se enlaza **cuando aporta el ejemplo o el detalle**, dos por lección como mucho y con el destino comprobado.

### El diccionario

1. Al escribir, apunta cada palabra técnica: siglas, anglicismos, conceptos, métricas.
2. Mira cuáles existen: `grep '  slug: "' src/lib/glosario.ts`.
3. Enlaza cada una **en su primera aparición en cada lección**: `<a href="/glosario/<slug>">término</a>`. No hace falta más: el popup sale solo.
4. **Crea las que el curso necesita de verdad**, ya como ficha detallada ([`PLANTILLA-DICCIONARIO.md`](./PLANTILLA-DICCIONARIO.md), Parte B). Lo que se explica bien en la propia frase no necesita ficha.
5. La `definition` tiene que **entenderse sola** en una o dos frases: es lo que lee el alumno en el popup.
6. `npm run check:glosario`.

**El aviso legal** es el del campo `aviso`. Nunca se escribe uno a mano en una lección.

**Puerta:** `npm run check:curso -- <slug>` sin ningún ✗ en las lecciones, y cada ! mirado: se arregla o se sabe por qué se queda.

---

## 6 · Fase 4 · Los exámenes

| Banco | Preguntas | Salen | Reparto |
|---|---|---|---|
| Cada módulo (`modulo-<n>.json`) | **20** | 10 | Al menos 3 de cada lección |
| Final (`final.json`) | **50** | 25 | Cada módulo, en proporción a sus lecciones, y al menos 2 de cada lección |

De una lección `taller` basta una pregunta en cada banco: enseña a hacer la pieza, no teoría nueva. Los cursos anteriores al patrón tienen bancos de 15 y de 40: se amplían al revisarlos, y por debajo de eso no se sube ninguno.

**Por qué el doble de lo que sale:** quien suspende repite a las 24 horas. Con un banco corto le vuelven a salir casi las mismas preguntas y aprueba de memoria.

**Por qué repartido:** el sorteo reparte solo (algo de cada lección en un módulo; cada módulo según sus lecciones en el final), pero no puede sacar lo que no hay. Si un módulo tiene 3 preguntas de 50, en el final saldrán siempre esas 3, y las mismas.

```json
[
  {
    "clave": "pt-m1-01",
    "leccion": "slug-de-la-leccion",
    "tipo": "caso",
    "enunciado": "…",
    "opciones": ["…", "…", "…", "…"],
    "correcta": 2,
    "explicacion": "Por qué esa es la correcta. Sale al corregir."
  }
]
```

- `clave`: única en el curso, con su prefijo: `<prefijo>-m<n>-NN` y `<prefijo>-f-NN`. **Una clave es una pregunta para siempre** (punto 10): si se rehace un banco, las preguntas nuevas estrenan prefijo (`sc2-` en vez de `sc-`).
- `leccion`: la que el alumno repasa si falla.
- `tipo`, uno de tres:

| Tipo | Qué pide | Cuántas |
|---|---|---|
| `recordar` | Un dato o una definición que hay que saber | La mitad como mucho |
| `aplicar` | Usar una regla o hacer una cuenta con datos nuevos | Entre las dos, **la mitad o más** |
| `caso` | Una persona, una situación y una decisión que tomar | |

- En el final, además, casos que juntan dos módulos. Llevan la `leccion` de la idea que más pesa, y cuentan para el módulo de esa lección.
- **Se examina el objetivo, no la memoria.** Solo se pregunta lo que las lecciones explican, y **ninguna pregunta repite un bloque de la lección ni otra de otro banco**, tampoco con otros nombres: el alumno ya la ha contestado. El final se escribe con los enunciados de los módulos delante.
- **Cuatro opciones plausibles.** Las falsas son los errores que de verdad comete la gente: salen de las creencias equivocadas del informe. Nada de bromas, ni de «todas las anteriores», ni de enunciados en negativo («¿cuál NO es…?»).
- **Reparte la posición de la correcta** entre 0, 1, 2 y 3. Lo cómodo es escribirla la primera y pasar al final `node scripts/barajar-preguntas.mjs <slug>`. Una pregunta con `"fijo": true` no se baraja: para números en orden. **Solo mientras se escribe:** el script se niega con un curso dado por terminado.
- **La correcta no es la más larga.** Es la pista que más delata: quien no sabe, elige la respuesta mejor explicada y acierta. Las cuatro opciones miden parecido, y en un banco la correcta es la más larga en una de cada cuatro preguntas, no más de cuatro de cada diez. Vale igual para las preguntas de las lecciones.
- La explicación dice por qué, con la fuente si es una cifra. En las preguntas no hay enlaces. **Nunca nombra una opción por su sitio** («la segunda», «la última»): al barajar deja de ser verdad y acaba señalando la buena como mala. Se cita su texto.

**Los cursos anteriores al patrón** tienen la correcta como la más larga en casi todas sus preguntas. Se arregla al revisar cada curso (decidido por el admin el 27-12-2026), junto con las respuestas falsas que son una broma: sin cambiar el orden de las opciones ni el sentido de la pregunta.

**Puerta:** `npm run check:curso -- <slug>` sin ningún ✗ en los exámenes, y `node --env-file=.env.local scripts/subir-curso.mjs <slug> --probar` sin errores.

---

## 7 · Fase 5 · Revisar

Quien acaba de escribir no ve sus fallos. Por eso la revisión tiene dos partes.

**Primera parte: cinco pasadas propias**, cada una buscando una sola cosa, de la primera lección a la última:

1. **La máquina.** `npm run check:curso -- <slug>`: cero ✗, y cada ! mirado.
2. **Los datos.** Cada cifra, fecha y norma, contra la hoja de datos del informe; y las que caducan, otra vez en su fuente. Cada cuenta, rehecha.
3. **El alumno que no sabe nada.** Se lee seguido, sin volver atrás. Se apunta cada palabra sin explicar, cada salto y cada párrafo que se tiene que leer dos veces.
4. **La práctica.** Se hacen todos los ejercicios y se contesta cada bloque. El ejercicio que no se puede acabar con lo explicado se arregla. Y de cada paso que borra, envía, firma o cambia algo se pregunta: **¿qué pierde el alumno que lo hace en el peor momento?** Si la respuesta es su dinero o su acceso, el aviso va dentro del paso, no después. **Una regla urgente se prueba en el peor día:** «sácalo hoy» no sirve si abrir otra cuenta tarda una semana; lo que tarda se deja decidido antes.
5. **El patrón y la promesa.** El arco, los módulos, los tipos y el repaso del punto 2, y la tabla de objetivos del informe, ya con el curso escrito. Y la `descripcion`, frase a frase: lo que dice que hace «cada lección» tiene que ser verdad en todas. Lo que se escribe en un cuaderno se vuelve a abrir en alguna lección de en medio, no solo el último día, y el `uso` dice en cuál. Cada «lo verás en la 6.2» y cada `uso` de un cuaderno se abre y se comprueba al final: en Bitcoin, dos promesas no las cumplía nadie.

**Segunda parte: el revisor.** Otro ayudante, **que empieza de cero y no ha visto cómo se hizo el curso**, lo lee como un alumno. Se le da el encargo de `plantillas/cursos/revisor.md` tal cual, cambiando solo el nombre del curso. No se le cuenta qué se quería conseguir ni qué preocupa: si lo sabe, deja de servir. Devuelve sus tropiezos lección por lección, los ejercicios que no le salen, las preguntas de examen dudosas y su nota.

- **Vale la nota más baja** de las dos, criterio por criterio.
- Cada tropiezo del revisor **se arregla o se apunta por qué se queda**.
- Si su nota tenía algún 0 o no llegaba a 17, tras arreglarlo se le encarga otra vez a un revisor nuevo.

La nota (punto 9), los tropiezos y lo que no se pudo comprobar se apuntan en el último apartado del informe.

**Puerta:** 17 de 20 o más con la nota más baja, sin ningún 0, y `check:curso` sin ningún ✗.

---

## 8 · Fase 6 · Subir y publicar

```bash
npm run check:curso -- <slug>                                        # ¿está al nivel?
node --env-file=.env.local scripts/subir-curso.mjs <slug> --probar   # ¿está roto algo?
node --env-file=.env.local scripts/subir-curso.mjs <slug>            # sube el borrador
```

Mientras se escribe, `"published": false`: lo que falte es un aviso. Al terminar, `"published": true` significa «está acabado»: lo que falte pasa a ser un error, y **`subir-curso.mjs` no lo sube si `check:curso` da algún ✗**. Ninguno de los dos valores publica.

La [auditoría SEO](./AUDITORIA-SEO.md) de la ficha **se hace siempre, sin preguntar**, con el curso ya subido, y se cierra con `npm run check:seo -- cursos/<slug> "<búsqueda>"`. La ficha en sí se escribió en la Fase 2.

**Ojo con el botón:** desde que todas las lecciones tienen texto y hay alguna pregunta, el curso sale en `/admin/acciones` como «Listo para publicar», **esté revisado o no**. Al admin se le dice que puede publicarlo solo al cerrar esta fase.

### Recorrerlo como alumno

En ordenador y en móvil:

- [ ] La ficha se entiende sin saber nada del tema, y dice para quién no es.
- [ ] Una cuenta gratuita ve el temario, y el aula la devuelve a la ficha.
- [ ] Todos los bloques se ven y funcionan; ninguna tabla se sale de la pantalla.
- [ ] El popup del diccionario se abre en cada término.
- [ ] Un examen de módulo se hace, se corrige y manda a repasar la lección correcta.
- [ ] El certificado sale con el color, el nombre y el logro del curso.

Las reglas generales del aula (candados, esperas, notas) ya están probadas y no cambian por curso: solo se repasan si se ha tocado código ([`AULA.md`](./AULA.md) § 9).

### Publicar

1. Si el curso usa código nuevo (portada, pegatina, icono, ficha), **primero se despliega el código**, con el «súbelo» del admin.
2. El admin lo ve en `/admin/acciones`, en «Listo para publicar», y pulsa él.
3. Comprueba en producción la ficha, la tarjeta y los totales de `/cursos`, y que el aula pide sesión.
4. Enlázalo desde las guías y las fichas que hablan de su tema, y ponlo como curso recomendado en la última lección del que va antes (registro del punto 4).
5. Repasa los textos que anuncian los cursos (Premium, portada, panel) si cambia lo que se puede prometer.
6. Cierra: registro de cursos, tabla de escenas, `TAREAS.md` con las fechas en que caducan sus cifras, y el [punto 11](#11--cómo-mejora-esta-guía).

El SQL que haga falta se da **completo, en un solo bloque** y repetible, y se copia a `scripts/create-cursos.sql`.

---

## 9 · La nota de calidad

Diez criterios, de 0 a 2. La ponen **quien ha escrito el curso y el revisor**, cada uno por su lado y con una cita que la justifique; vale la más baja. `check:curso` ayuda, pero no lee.

| Criterio | 0 | 1 | 2 |
|---|---|---|---|
| **1 · Promesa y objetivos** | Vagos: «entender», «conocer» | Claros, pero alguno no se practica o no se examina | Cada objetivo se enseña, se practica y se examina |
| **2 · Temario** | Lista de temas sueltos, o repite otro curso | Ordenado, con algún salto o solape | Cada lección se apoya en la anterior y el final junta todo |
| **3 · Explicación** | Definiciones de manual | Se entiende, con algún tramo abstracto | Un principiante lo sigue sin volver atrás |
| **4 · Ejemplos y casos** | Pocos o sin números | Ejemplos con números, sueltos | Resueltos paso a paso, con un hilo que reaparece |
| **5 · Práctica** | Solo leer | Ejercicios en parte de las lecciones | Todas practican, y suman una pieza final |
| **6 · Fuentes y cifras** | Cifras sin fuente o caducadas | Con fuente; falta algún matiz o fecha | Todas con quién, cuándo y su matiz, releídas |
| **7 · Piezas visuales** | Muros de texto, o adornos | Correctas, pero siempre las mismas | Cada una enseña algo y varían |
| **8 · Exámenes** | Preguntan de memoria | Mezcla, con casos flojos | La mitad o más piden aplicar o resolver un caso, y la explicación enseña |
| **9 · Redacción** | Tecnicismos o relleno | Clara, con frases largas | Directa, cercana y sin una palabra de más |
| **10 · Ficha pública** | Solo título y subtítulo | Con descripción honesta | Con «para quién es», preguntas y su búsqueda resuelta |

**Lectura:** 17-20, listo · 13-16, refuerzo · menos de 13, se rehacen módulos enteros. **Un 0 en cualquiera impide publicar**, sume lo que sume.

---

## 10 · Mejorar un curso que ya existe

Mismo listón, otro camino. **Se hace un curso cada vez**, y se empieza por el que peor sale:

```bash
npm run check:curso              # todos, una línea por curso
npm run check:curso -- <slug>    # uno, lección a lección
```

**Paso 1 · Medir.** Copia `plantillas/cursos/revision.md` a `informes/revision-curso-<slug>.md` y pega la salida.

**Paso 2 · Leer.** El curso entero, como alumno, con las cinco pasadas del punto 7, y con su revisor. Se pone la nota de calidad y se apunta, lección por lección, qué está bien y qué falla. **Lo que está bien no se toca.**

**Paso 3 · Releer las cifras** en su fuente. Un curso con todas sus cifras de hace un año necesita esto antes que nada.

**Paso 4 · Mirar a los alumnos**, cuando los haya: qué preguntas de examen se fallan más (`curso_intentos`) y en qué lección se deja el curso (`curso_progreso`). Una pregunta que falla casi todo el mundo señala una lección que no se entiende, o una pregunta mal hecha.

**Paso 5 · Decidir, lección por lección:**

| Nivel | Cuándo | Qué se hace |
|---|---|---|
| **Nada** | Cumple | No se toca |
| **Retoque** | Una cifra vieja, una frase larga, un término sin enlazar | Se corrige |
| **Refuerzo** | La idea es buena, pero falta el ejemplo, el error típico o el ejercicio | Se añade la parte que falta |
| **De nuevo** | No se entiende, o no llega ni a la mitad de la medida | Se escribe otra vez con la plantilla, con el mismo `slug` |

**Paso 6 · Llevarlo al patrón.** Lo que el punto 2 pide y se puede añadir sin perjudicar a nadie:

| Qué se añade | Cómo |
|---|---|
| El tipo de cada lección | `"tipo"` en `curso.json` |
| El repaso al abrir, el diagnóstico y «Antes del examen» | Dentro de las lecciones que ya hay |
| El ejercicio en su pieza | Se envuelve el que hay, o se escribe el que falta |
| La pieza final, si no la tiene, y sus cuadernos | En las últimas lecciones de cada módulo. Donde hoy dice «apúntalo en un papel», un `cuaderno` |
| Preguntas hasta llegar a 20 y 50, y el reparto | **Con claves nuevas.** Las que hay no se tocan |
| El tipo de cada pregunta | `"tipo"`: no cambia nada de lo que ve el alumno |
| La ficha completa | `CURSO_SEO` |

Cuando lo cumple todo, se le pone `"patron": 2`.

**Paso 7 · Pensar en quien ya lo está haciendo.** Lo que se sube a un curso publicado **le llega al alumno en el acto**:

| Cambio | Qué pasa | Norma |
|---|---|---|
| Reescribir una lección con el mismo `slug` | Conserva su progreso | Se puede |
| Cambiar el `slug` de una lección | Para la web es otra: se pierde lo hecho y queda la vieja | **Nunca** |
| Añadir una lección a un módulo | A quien iba por ahí se le abre una pendiente; quien aprobó el módulo no lo pierde | Se puede, avisando al admin |
| Mover una lección de sitio, dentro de su módulo o a otro | Conserva su progreso: el script la aparta antes de colocarla (desde el 28-12-2026) | Se puede. Antes, mirar si alguien ha aprobado ese módulo |
| Añadir un módulo | Quien aún no ha aprobado el final tiene uno más por delante; los certificados no cambian | Solo si el admin lo aprueba |
| Quitar una lección o un módulo | El script no lo borra: avisa, y deja la lección al final de su módulo | Se consulta con el admin |
| Cambiar el orden de los módulos | Los exámenes aprobados se quedan pegados al número, no al tema | **Nunca** |
| Añadir preguntas | Entran en los sorteos siguientes | Se puede |
| Corregir una errata en una pregunta | No afecta | Se puede, sin mover las opciones |
| **Cambiar el orden o el sentido de las opciones** | Los exámenes guardan **la posición** elegida: se estropean los que están a medias y las correcciones ya guardadas | **Nunca con la misma `clave`**: se retira la pregunta y se crea otra con clave nueva |
| Volver a barajar un banco publicado | Lo mismo, en todas a la vez | **Nunca** |
| Cambiar la `clave` de un cuaderno, o quitarlo | Lo que los alumnos tenían escrito ahí deja de salir en su lección y en «Tu plan» | **Nunca** la clave. Quitarlo, solo con el admin |
| Cambiar el nombre del curso o el color | Cambian también los certificados ya emitidos | Solo si lo pide el admin |

**Paso 8 · Presentarlo.** Al admin se le da el informe de revisión: la nota, qué se propone y qué no se toca. **Se espera su sí.** Con ese sí, un curso que ya existe **se rehace entero de una vez**, sin lecciones piloto ni paradas intermedias, y se le entrega terminado (decidido por el admin el 27-12-2026: las paradas son para los cursos nuevos).

**Paso 9 · Hacerlo**, módulo a módulo, con las Fases 3 y 4. Antes de escribir se fija **la ficha del personaje**: nombre, cifras, familia, y qué ha cambiado al cerrar cada módulo. Si varios escriben a la vez, todos la llevan; sin ella, la misma persona acaba con dos hermanos distintos y con un dinero que ya había movido. Con ella van **las reglas comunes** del curso, una sola vez y con sus números (cuándo baja el riesgo, cuál es el límite, qué se escribe en la web), **una línea del tiempo del personaje** (qué sabe y qué ha hecho en cada módulo: en Fiscalidad cuadraban los euros y chocaban las fechas) y los nombres que puede usar cada módulo para las demás personas, para que ninguna lección contradiga a otra. **Antes de escribir se ponen a prueba con los casos feos:** varias cosas abiertas a la vez, el valor justo en el límite, dos reglas que mandan cosas distintas, y cómo se sale de cada freno. El plan de Psicología necesitó dos revisiones por no hacerlo. La última lección se escribe al final, copiando su plan de ejemplo del `ejemplo` de cada cuaderno. Y al juntar los módulos **se lee el curso entero de un tirón**: hay fallos que ninguna lección enseña por separado. Se trabaja en los archivos: mientras no se sube, el alumno no ve nada. **Dos reglas que se cumplen a la vez se suman antes de escribirlas:** en Bitcoin, «36 compras o más» y «parar cinco años antes» exigían ocho años y no lo decía nadie.

**Quien ha escrito el curso no se pone la nota.** La pone un revisor nuevo, que no ha visto el curso ni la revisión anterior (`plantillas/cursos/revisor.md`). Por debajo de 17 se corrige y lo lee **otro** revisor nuevo. Bitcoin pasaba todos los controles y salió con un 14: el control cuenta, no lee.

**Un curso con precios o con normas lleva en su informe la lista de qué tocar y cuándo**, lección por lección.

**Paso 10 · Medir otra vez.** Nota nueva, `check:curso` sin ✗, `--probar` limpio y la fecha `revisado` al día. Si se ha reescrito la mitad, la auditoría SEO de la ficha se repite.

**Paso 11 · Subirlo**, solo con el «sí» del admin, y comprobar una lección cambiada en producción.

**Cuándo toca revisar un curso, aunque nadie lo pida:** cuando caduca una cifra de su hoja de datos, cuando cambia una norma que explica (Fiscalidad, antes de cada campaña) y, como mucho, una vez al año.

---

## 11 · Cómo mejora esta guía

Cada curso tiene que salir mejor que el anterior, y eso solo pasa si lo aprendido se queda escrito **aquí**:

1. **Al cerrar un curso o una revisión**, se contestan tres preguntas: ¿qué hubo que rehacer?, ¿qué corrigieron el admin y el revisor?, ¿qué salió mejor que en el modelo?
2. **La respuesta se convierte en una norma**, en el punto que le toca y en una línea. No se apunta la anécdota: se cambia la regla. Si contradice a otra, la vieja se borra.
3. **Si se puede contar, se añade a `scripts/revisar-curso.mjs`**, para que la próxima vez avise solo. Las medidas están en los dos sitios y se cambian a la vez.
4. **Si una lección nueva supera al modelo**, pasa a ser el modelo en la tabla del principio.
5. **Si cambia el patrón, sube su número.** Los cursos con el número viejo se quedan atrás y `check:curso` lo enseña: el que peor salga es el siguiente en revisarse.

Lo que nunca se hace es bajar el listón para que un curso pase.
