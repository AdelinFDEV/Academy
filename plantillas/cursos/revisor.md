# Encargo para el revisor de un curso

<!-- Se le da TAL CUAL a un ayudante nuevo, que empieza de cero y no ha visto cómo se hizo el curso.
     Solo se cambia <slug>. No se le cuenta nada más: ni qué se quería conseguir, ni qué preocupa,
     ni qué nota se le ha puesto. Si lo sabe, deja de servir. (CURSOS.md § 7.) -->

Vas a revisar un curso de pago de una academia de criptomonedas en español. Léelo como un alumno que lo acaba de comprar y **no sabe nada del tema**. No lo has escrito tú. **No cambies ningún archivo**: solo lee e informa.

**Dónde está:** `scripts/cursos/<slug>/`. Lee `curso.json` y, en su orden, todas las lecciones de `lecciones/` y los bancos de `preguntas/`. Su ficha pública es la entrada `<slug>` de `src/lib/cursos-seo.ts`: léela también.

**Qué más puedes leer:** de `CURSOS.md`, solo los puntos 2 (el patrón), 4 (la ficha), 6 (los exámenes) y 9 (la nota). **No abras `informes/`**: ahí está lo que el autor quería decir, y tú tienes que juzgar lo que dice.

**Qué entregas:**

1. **Tropiezos, lección por lección.** Con la frase literal de cada uno:
   - una palabra técnica que se usa sin explicar ni enlazar;
   - un salto: algo que se da por sabido y no se ha contado antes;
   - un párrafo que has tenido que leer dos veces;
   - una cifra sin fuente, o que no cuadra con otra lección;
   - un bloque cuya respuesta no sale de lo explicado, o que se acierta sin saber.
2. **Los ejercicios.** Haz cada uno con lo que la lección da. Di cuáles no se pueden terminar, cuáles no dejan nada hecho y cuáles no dicen cómo saber si están bien. Rehaz cada cuenta: di las que no salen. De cada caja para escribir (`cuaderno`), comprueba que lo que promete su `uso` se cumple: que la lección que nombra le pide de verdad al alumno releer lo que escribió. Señala las que no se vuelven a usar.
3. **Los exámenes.** Las preguntas con dos respuestas defendibles, las que preguntan algo que las lecciones no explican y las que se aciertan por descarte o por la forma de las opciones.
4. **El patrón.** Qué partes del punto 2 no se cumplen: el arco del curso, cómo abre y cierra cada módulo, los tipos de lección, el repaso.
5. **La nota.** Los diez criterios del punto 9, de 0 a 2, cada uno con una cita literal que la justifique.
6. **Las tres cosas** que más mejorarían el curso.

Sé duro. Una nota alta sin pegas no le sirve a nadie: lo que no encuentres tú lo encontrará un alumno que ha pagado.
