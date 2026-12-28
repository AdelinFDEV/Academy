# Revisión · Curso «Seguridad cripto»

**Fecha:** 27-12-2026 · **Slug:** `seguridad-cripto` · **Última revisión anterior:** 08-11-2026 · **Patrón:** 1 → 2
**Aprobación del admin:** aprobada el 27-12-2026, con las tres propuestas del punto 5 y, además, arreglar la respuesta más larga en exámenes y preguntas de lección

## 1 · Medición

`npm run check:curso -- seguridad-cripto`, antes de tocar nada (resumen; el detalle, lección a lección, sale al ejecutarlo):

```

Seguridad cripto · patrón 1 · 5 módulos, 17 lecciones, 481 palabras de media, 7 con ejercicio, revisado el 2026-11-08

  Para el patrón 2
    ! objetivos que no se pueden comprobar («entender», «saber»)
    ! menos de 3 lecciones de tipo «caso»
    ! la última lección no es un taller (la pieza final)
    ! lecciones sin tipo: 17
    ! lecciones con menos de dos bloques que pregunten: 14
    ! la lección 1.1 no lleva el diagnóstico (un bloque con "diagnostico": true)
    ! lecciones que no abren con un repaso: 16
    ! ejercicios fuera de su pieza: 7
    ! módulos que cierran sin «Antes del examen»: 5
    ! la última lección no repite el diagnóstico
    ! bancos por debajo del doble de lo que sale: 6
    ! bancos con preguntas sin tipo: 6
    ! bancos con lecciones poco preguntadas: 3
    ! preguntas con el enunciado en negativo
    ! la ficha, sin «para quién es» ni preguntas frecuentes

Sin incumplimientos · 92 puntos que mirar
Esto cuenta; no lee. La nota de calidad la ponen quien lo lee y su revisor: CURSOS.md § 9.
```

Las 17 lecciones miden entre 350 y 623 palabras (el listón son 900-1.400). Anuncian 199 minutos y se leen en unos 100.

## 2 · Nota de calidad (CURSOS.md § 9)

Vale la más baja: **11 de 20**. Por debajo de 13, la guía manda rehacer módulos enteros.

| Criterio | Mía | Revisor | Por qué |
|---|---|---|---|
| 1 · Promesa y objetivos | 1 | 1 | «Entender cómo se pierde el dinero» no se puede comprobar; la descripción promete «blindar tus cuentas» sin objetivo que lo recoja |
| 2 · Temario | 2 | 1 | El módulo 2 usa la seed phrase, que se explica en el 3; la 1.3 pide «2FA con app», que se explica en la 5.1 |
| 3 · Explicación | 1 | 1 | «Dirección», «red», «token», «firmar» y «conectar la wallet» se usan sin definir. La 4.3 mete siete conceptos en dos párrafos |
| 4 · Ejemplos y casos | 1 | 1 | Ningún ejemplo resuelto ni en euros; ningún personaje que reaparezca. El reparto de la 2.4 es «la mayor parte / lo justo / poco» |
| 5 · Práctica | 1 | 1 | Ejercicio en 9 de 17, y varios no se pueden terminar (revocar permisos, buscar en la CNMV) o no dejan nada hecho («piensa a quién…») |
| 6 · Fuentes y cifras | 1 | 1 | Las cifras son de los informes de 2024 y ya hay los de 2025. Un dato de SIM swapping es de 2021 |
| 7 · Piezas visuales | 1 | 1 | Dos gráficos sin datos detrás: el reparto de la 2.4 y «cuánto protege cada segundo factor» de la 5.1 |
| 8 · Exámenes | 1 | 1 | En los módulos, 16 de 75 preguntas piden aplicar; hay respuestas de broma («un bar donde se paga con bitcoin») y preguntas copiadas de los bloques |
| 9 · Redacción | 2 | 2 | Lo mejor del curso: clara, cercana y sin relleno |
| 10 · Ficha pública | 1 | 1 | No tiene «para quién es» ni preguntas frecuentes |
| **Total** | **12** | **11** | |

## 3 · Lo que el curso promete y no hace

- La descripción dice que cada lección «termina con algo que hacer»: 8 de 17 no tienen ejercicio.
- Dice que cada lección «se apoya en datos» de cinco organismos: 8 no citan ninguno.
- La 5.3 recuerda «lo que prometía este curso en su primera lección», y la 1.1 no lo dice.
- La 2.3 manda crear una wallet y guardar la seed phrase un módulo antes de enseñarlo; la 2.4 dice lo contrario.
- La 4.4 y la 5.2 se contradicen sobre cómo comprobar una dirección.

## 4 · Cifras releídas (27-12-2026)

| Dato del curso | Lección | Sigue valiendo | Lo nuevo (a releer en la fuente primaria al escribir) |
|---|---|---|---|
| 2.200 M$ robados en 2024, +21 % (Chainalysis) | 1.1 | Es del año anterior | Unos 3.400 M$ en 2025, según Chainalysis (dic. 2025) |
| 43,8 % por claves privadas comprometidas | 1.1 | Mal aplicado: es de hackeos, sobre todo a plataformas | En 2025, las carteras de particulares fueron el 20 % de lo robado (713 M$) |
| 9.300 M$ en fraudes con cripto en EE. UU., 5.800 M$ de inversión (FBI, 2024) | 1.1, 4.2 | Es del año anterior | 11.366 M$ y 7.200 M$ en 2025 (FBI IC3, abril de 2026). Nuevo y útil para la 5.3: 1.400 M$ en falsos «recuperadores» |
| Estafas: ingresos +40 % en pig butchering (Chainalysis, 2024) | 4.2 | Es del año anterior | Al menos 14.000 M$ en estafas en 2025; suplantaciones, +1.400 % |
| Bybit, 1.500 M$, «el mayor robo de la historia» (feb. 2025) | 1.1, 2.1 | Comprobar que sigue siendo el mayor | — |
| SIM swapping: 68 M$ y 1.611 denuncias en 2021 (FBI) | 4.4 | Viejo, y la frase que lo sigue no se entiende | Buscar el dato del IC3 de 2025 |
| Mt. Gox, FTX, BadgerDAO (121 M$), MiCA art. 75, BIP39 | 2.1, 3.1, 4.3 | Sí; faltan la fuente y la fecha en el texto | — |
| Nota de la CNMV de julio de 2026 | 4.2 | Sin comprobar: va sin título | Releer en cnmv.es |

## 5 · Tres decisiones del admin, antes de empezar

1. **Cinco módulos o seis.** El último módulo («Tu plan») mete teoría nueva: contraseñas, segundo factor y envíos. El patrón pide que ahí no entre teoría. Propuesta: sacar «Cuentas blindadas» y «Enviar y firmar» a un módulo propio («Tus cuentas y tus envíos») y dejar el último solo para «La primera hora» y «Tu plan de seguridad». Serían 6 módulos y 19 lecciones. Mover módulos está prohibido con alumnos dentro; hoy no hay ninguno Premium, así que ahora se puede.
2. **Qué se escribe en la web y qué solo en papel.** El curso enseña que las palabras de la cartera no se escriben nunca en un teclado. Propuesta: en las cajas, solo decisiones y reglas (el reparto, la regla de retirada, las reglas fijas, qué haré en la primera hora). Dónde están las copias y quién lo sabe, **solo en papel**, y la lección lo dice así.
3. **Los exámenes.** No se tocan por lo de la respuesta más larga, como quedó dicho. Pero hay respuestas de broma, una pregunta en negativo con tres respuestas defendibles y siete copiadas de los bloques. Propuesta: corregir esas (sin alumnos, no afecta a nadie), marcar el tipo de todas y añadir preguntas de caso hasta 20 por módulo y 50 en el final.

## 6 · Lección por lección

Todas se refuerzan hasta la medida con lo que les falta (repaso al abrir, un caso o un ejemplo en euros, el error típico, ejercicio en su tarjeta), no con relleno. Un personaje con sus cifras acompaña todo el curso.

| # | Lección | Tipo | Qué está bien | Qué falla | Qué se hace |
|---|---|---|---|---|---|
| 1.1 | Hackeos, estafas y errores | idea | La tabla de los tres tipos de pérdida | Cifras de 2024; el 43,8 % mal aplicado; usa «wallet», «red» y «firma» sin explicar | Refuerzo: cifras de 2025, el diagnóstico, anunciar la pieza final y decir lo que el curso no promete |
| 1.2 | Lo que no se puede deshacer | idea | La comparación banco / blockchain | Pregunta con respuestas de broma; sin ejercicio | Refuerzo: un caso de envío irrecuperable, con cifra |
| 1.3 | Tu mapa de riesgos | taller | La idea de «el esfuerzo crece con la cantidad» | Dice 3 frentes y la tabla tiene 4; pide cosas que se enseñan después | Refuerzo: parte 1 del plan, con versión para quien aún no tiene cripto |
| 2.1 | El exchange y la custodia | caso | Los tres casos | Sin fuente ni fecha; no dice cómo comprobar que un exchange está autorizado | Refuerzo: los casos contados, y la comprobación paso a paso |
| 2.2 | Hot wallet y cold wallet | idea | «La wallet guarda tus claves, no tus monedas» | Se apoya en la seed phrase sin haberla explicado | Refuerzo: explicarla aquí en dos líneas |
| 2.3 | La autocustodia, sin mitos | cuenta | La tabla de riesgos | La más corta (350 palabras); su orden contradice a la 2.4 | De nuevo: el proceso de la recuperación de prueba |
| 2.4 | Cómo repartir | taller | Los tres perfiles | Gráfico sin datos; ningún ejemplo en euros | Refuerzo: parte 2 del plan, con un reparto de ejemplo |
| 3.1 | Qué es una seed phrase | idea | La regla «nadie legítimo te la pide» | «12 o 24» frente a «entre 12 y 24»; bloque que mezcla dos preguntas | Refuerzo |
| 3.2 | Cómo guardar tu seed phrase | cuenta | Los dos peligros, frente a frente | Manda mover fondos a una wallet nueva sin haber enseñado a enviar | Refuerzo: el proceso entero, paso a paso |
| 3.3 | Passphrase y herencia | taller | Separa lo práctico de lo legal | «Piensa a quién se lo confiarías» no deja nada hecho | Refuerzo: parte 3, en papel |
| 4.1 | Phishing y falso soporte | caso | La tabla de los cuatro resortes | Ni un caso real, ni una cifra, ni ejercicio | Refuerzo: un caso real y un ejercicio de reconocer mensajes |
| 4.2 | Inversiones falsas | caso | Las tres reglas | El «caso» es un esquema inventado; no enseña el buscador de la CNMV | Refuerzo: un caso real y la búsqueda paso a paso |
| 4.3 | Permisos de tokens | caso | Explica un riesgo que casi nadie cuenta | La más difícil y de las más cortas; el ejercicio no se puede terminar y cuesta dinero | De nuevo: más despacio, con BadgerDAO, y un ejercicio que solo mira |
| 4.4 | Direcciones falsas y robo del número | caso | — | Dos temas sin relación; dato de 2021; frase ininteligible | De nuevo: el robo del número como caso; las direcciones falsas pasan a «Enviar» |
| 5.1 | Cuentas blindadas | cuenta | El orden de qué proteger | Gráfico con porcentajes inventados | Refuerzo, y pasa al módulo nuevo |
| 5.2 | Enviar y firmar sin errores | cuenta | La rutina de los cinco pasos | Se contradice con la 4.4 | Refuerzo, y pasa al módulo nuevo |
| 5.3 | Si algo sale mal, y tu plan | taller | La primera hora; a quién acudir | El plan aparece de golpe y la mitad viene ya escrito | Se parte en dos: «La primera hora» y el cierre «Tu plan de seguridad» |

## 7 · Lo que le falta para el patrón 2

| Qué | Lo tiene | Qué se añade |
|---|---|---|
| Tipo de cada lección | No | Los de la tabla |
| Repaso al abrir cada lección | No | 18 bloques |
| Diagnóstico en la 1.1 y en la última | No | Cinco creencias: «en un exchange autorizado mi dinero está garantizado», «con una cold wallet no me pueden estafar»… |
| «Antes del examen» en cada módulo | No | 6 |
| Ejercicio en su pieza, en todas | 9 de 17, sin pieza | Todos |
| Pieza final, por partes | Solo al final | «Tu plan de seguridad», una parte por módulo |
| Bancos de 20 y 50, repartidos y con su tipo | 15 y 40, sin tipo | Unas 45 preguntas nuevas de caso |
| Ficha completa (`CURSO_SEO`) | No | Entera, y su auditoría SEO |

## 8 · Efecto en los alumnos

Ninguno hoy: no hay alumnos Premium. Los slugs de las lecciones no cambian. Las dos lecciones que se parten conservan su slug en la primera mitad.

## 9 · Lo aprendido, ya escrito en la guía

- Un cuaderno no pide nunca un secreto (CURSOS.md § 2, «El ejercicio»).
- Un gráfico solo con cifras de la hoja de datos; `check:curso` avisa del que no lleva números.
- Una pregunta de examen no repite un bloque de la lección; `check:curso` lo avisa.
- La descripción del curso se comprueba frase a frase contra el curso escrito (pasada 5 de la revisión).
- Todo ejercicio tiene versión para quien todavía no tiene nada.

## 10 · Hoja de datos nueva, leída en la fuente primaria el 27-12-2026

| Id | Dato | Matiz | Fuente | ¿Caduca? |
|---|---|---|---|---|
| F1 | Más de 3.400 M$ robados en 2025; 1.500 M$, de Bybit (febrero) | De enero a principios de diciembre, no el año entero | Chainalysis, 18-12-2025, chainalysis.com/blog/crypto-hacking-stolen-funds-2026/ | Cada diciembre |
| F2 | 713 M$ robados a carteras de particulares en 2025: 158.000 robos, al menos 80.000 víctimas; el 20 % del total (44 % en 2024) | Estimación a la baja; sin Bybit sería el 37 % | La misma | Cada diciembre |
| F3 | 181.565 denuncias y 11.366 M$ en fraudes con criptomonedas en 2025 (+22 %) | Solo EE. UU. y solo lo denunciado | FBI IC3, 2025 Internet Crime Report, pág. 19, ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf | Cada abril |
| F4 | Inversiones falsas con criptomonedas: 61.559 denuncias y 7.228 M$ (+25 %) | Lo mismo | La misma, pág. 20 | Cada abril |
| F5 | SIM swapping: 971 denuncias y 17,4 M$ en 2025 (982 y 26 M$ en 2024; 1.075 y 48,8 M$ en 2023) | Lo mismo: va a menos | La misma, tablas de tres años | Cada abril |

No se usa la cifra de «1.400 M$ en falsos recuperadores» que dan algunos medios: en el informe no aparece así.

## 11 · Estado (27-12-2026)

- **Escrito entero:** 6 módulos, 20 lecciones, 170 preguntas (20 por módulo y 50 en el final) y la ficha (`CURSO_SEO`). `check:curso` sin incumplimientos.
- **Segundo revisor: 13 de 20.** Encontró 18 errores, varios peligrosos para el alumno (ensayo de borrar la aplicación sin avisar de que se borra lo que haya dentro; dar por sentado que la dirección de recepción nunca cambia; no decir cómo se vacía la cartera vieja). Corregidos todos, y sustituidas las preguntas repetidas del final.
- **Tercer revisor: 17 de 20, sin ningún 0.** Listo. Sus 13 errores y sus contradicciones, también corregidos.
- **Avisos que se dejan:** 3.1 y 4.4 pasan en menos de 15 palabras del tope de texto seguido, y 5.1 y 6.1 miden algo más de 1.400; son explicaciones de seguridad.
- **Ficha de Marta:** un año comprando, 100 € al mes. Parte de 2.000 € en la plataforma y 400 en el móvil. Módulo 2: decide 10/10/80 y tope de 500. Módulo 3: crea una cartera nueva en el móvil y pasa los 400. Módulo 4: cartera de pruebas en Ethereum con 100 €. Módulo 5: cartera en frío, mueve 1.760. Hermano: Dani, no sabe de cripto. Amiga: Lucía, sí.
- **Caducan:** cifras de Chainalysis (diciembre) y FBI (abril); los pasos del registro de ESMA (lección 2.1), que sigue siendo un CSV provisional; los menús de la CNMV (4.2).
