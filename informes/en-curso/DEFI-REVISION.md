# Revisión de «DeFi y stablecoins» (`defi-y-stablecoins`)

Leídas las 17 lecciones, los 6 bancos (131 preguntas), `curso.json` y los puntos 2, 4, 6 y 9 de `CURSOS.md`. No se ha abierto `informes/` ni se ha cambiado ningún archivo. Cuentas rehechas en `/private/tmp/claude-501/s/787244880363/scratchpad/defi-rev/cuentas.py`. Se han contrastado en internet solo los datos que se citan abajo con su enlace; las demás cifras no se han comprobado fuera del curso.

**Nota: 10 sobre 20, con un 0 en exámenes.** Según el punto 9, un 0 impide publicar.

## 1. Errores graves

Ordenados por el daño que hacen al alumno.

**1. Pérdida impermanente: caer un 50 % no es lo mismo que subir un 50 %** (`03-03-la-perdida-impermanente.html`)
- Gráfico: «El resultado es el mismo si el precio sube o baja en esa proporción», con la barra «Cambia un 50 %» = 2 %.
- Con la fórmula de la propia lección, +50 % da 2,0 % y −50 % da 5,7 %. Con 25 %: 0,6 % al subir y 1,0 % al bajar.
- Se contradice en la misma página: «Es la misma si, en lugar de doblar, cae a la mitad» (5,7 %). La simetría es entre ×2 y ÷2, no entre +50 % y −50 %.
- El ejercicio manda buscar «el valor más cercano en el gráfico»: quien lo haga con una caída saca casi un tercio de la pérdida real.

**2. Impacto en el precio: confunde lo que pagas de media con lo que se mueve el precio** (`03-01-como-funciona-un-amm.html`; también `ds-m3-04`)
- «Una orden que es el 1 % del fondo mueve el precio alrededor de un 1 %. Una que es el 10 %, más de un 11 %.»
- 1 % y 11,1 % son el sobrecoste medio. El precio del fondo se mueve un 2,0 % y un 23,5 %.
- La propia lección lo enseña después: «El nuevo precio es […] 2.469 dólares por ether», desde 2.000.

**3. Partir la orden no reduce el impacto** (`03-04-deslizamiento-y-ordenes-adelantadas.html`; también la respuesta correcta de su pregunta)
- «Parte las órdenes grandes en varias pequeñas.»
- Con x × y = k, comprar 2 ETH de una vez cuesta 5.000 $; en dos compras de 1, 5.000 $; en veinte de 0,1, 5.000 $. Solo cambia que pagas más gas.
- Únicamente ayuda si entre una y otra los arbitrajistas devuelven el fondo a su precio, o si se reparte entre fondos distintos. La lección no lo dice.

**4. Una tolerancia baja limita el sándwich, no lo impide** (`03-04-…`)
- «Con una tolerancia del 1 %, el ataque no habría sido posible.»
- Falso con los mismos números: el atacante compra con unos 106 $ en vez de 2.000 $, tu orden entra y él gana unos 22 $ antes de gas. Lo que lo frena es que el gas no compense.
- Contradice la frase correcta de la misma lección: «La tolerancia que fijas es el máximo que alguien puede quitarte».

**5. El año récord ha caducado** (`05-01-lo-que-puede-salir-mal.html`)
- «El año récord sigue siendo 2022, con unos 3.800 millones de dólares robados.»
- Chainalysis publicó el 17-12-2026 que 2026 es el récord, con unos 10.000 millones: https://cointelegraph.com/news/crypto-theft-hits-record-10b-2026-ai-security-threats-chainalysis. El curso se revisó el 13-11-2026.
- Otras fuentes citan una cifra de 2025 revisada al alza (4.340 millones, frente a los 3.410 del gráfico). Solo la he visto en un resumen de búsqueda: hay que mirarla en el informe original, y con ella `ds-m5-02`.

**6. El canje de los particulares: el curso dice dos cosas** (`01-02-stablecoins-respaldadas-por-reservas.html`, `01-04-cuando-se-pierde-la-paridad.html`, `ds-m1-09`, `ds-f-05`)
- 1.2: «Tu derecho práctico no es al dólar del emisor, sino al precio de mercado.» 1.4: MiCA exige «Permitir a los titulares el reembolso al valor nominal».
- La política de Circle permite a un particular del EEE canjear USDC a la par, con registro, verificación e IBAN. No fija un mínimo; el plazo previsto es de 5 días hábiles, aplazable en tensión: https://www.circle.com/en/legal/mica-redemption-policy
- Un residente en España recibe el consejo equivocado justo para el día del desvío, y dos preguntas dan por mala una respuesta defendible.

**7. El ejercicio de liquidación contradice la regla que acaba de explicar** (`04-02-liquidaciones-y-oraculos.html`)
- «Supón que cae un 5 % más y que un liquidador paga la mitad de la deuda», con 2.000 $ de garantía y 1.200 $ de deuda.
- Con umbral del 80 %, la garantía queda en 1.425 $ y el factor en 0,95 exacto. La ayuda de Aave permite liquidar el 100 % con 0,95 o menos, y también si garantía o deuda valen menos de 2.000 $: https://aave.com/help/borrowing/liquidations
- Se liquidaría entera: el alumno pierde 1.260 $ de garantía, no 630 $. La lección menciona las «posiciones pequeñas» sin decir la cifra, y el ejercicio cae dentro.

**8. «Nadie puede bloquear tus fondos»** (`02-01-de-la-plataforma-al-contrato.html`, `ds-m2-02`)
- «Ganas que nadie pueda bloquear tus fondos y pierdes a quien reclamar.»
- La 1.2 enseña que el emisor puede bloquear tu dirección, y esta misma lección que «alguien puede congelarlo». El examen premia la frase falsa.

**9. La cuenta final** (`05-03-tu-lista-antes-de-depositar.html`)
- «113 $ (5,6 %)». 113,40 ÷ 2.000 = 5,67 %: es 5,7 %. Sale en la tabla, el gráfico y la cifra destacada.
- Más importante: resta gas y caída del token antes de aplicar el 19 %, cuando la 5.2 enseña que se tributa por el valor del día del cobro. La nota lo avisa, pero la cuenta central practica lo contrario de lo enseñado.
- «Sobre 2.000 euros, son cuarenta o sesenta al año»: no descuenta el gas de 30 $ de su propio ejemplo. Quedan unos 10-30, antes de impuestos.

**10. Una causa atribuida sin fuente** (`02-02-wallet-firmas-y-aprobaciones.html`)
- «La mayoría de los robos a particulares empiezan con una firma hecha de buena fe»; más abajo, «Una parte importante». Son dos afirmaciones distintas.
- Se apoyan junto al dato de Chainalysis (158.000 casos, 713 millones, que sí coincide con lo publicado). No he encontrado en la cobertura del informe ningún desglose por causas. Además, los 158.000 son incidentes; las víctimas, unas 80.000.

## 2. Tropiezos, lección por lección

**1.1** «un token que se envía»: «token» no se define en todo el curso. «El margen de los contratos se deposita en stablecoins»: margen y derivados, sin explicar. «Rondaba los 300.000 millones»: los rastreadores dan unos 280.000 a finales de 2026; conviene releerlo. La lección no anuncia qué se llevará hecho el alumno.

**1.2** «letras del Tesoro», «fondos del mercado monetario» y «creadores de mercado», sin explicar. «Gana dos céntimos por token, sin riesgo»: hay riesgo si el canje se cierra, como cuenta la 1.4. Su pregunta repite el ejemplo de los pasos con 0,97 en vez de 0,98.

**1.3** La tabla del 150 %: «Emites, como máximo, 1.000 $» y «El ether cae un 20 %… El programa actúa». Parece que hiciera falta un 20 %; quien emite el máximo está en el límite con la primera caída. «Se cubría con una reserva»: la cifra de Anchor va sin fuente concreta («prensa especializada»).

**1.4** «La pérdida máxima es del 6 %» es el respaldo, no lo que pierde quien vende a 0,90. En la tabla de causas, la fila «Agujero en las reservas» tiene un guion por ejemplo. «MiCA» no se enlaza, y su ficha existe.

**2.1** Bien explicada. «agregador» aparece antes de definirse. Cuatro capas de riesgo contadas en abstracto, sin un euro.

**2.2** El mejor contenido práctico del módulo. Falta un ejemplo real de lo que se lee en la ventana de la wallet. «Las wallets modernas simulan la operación»: no todas.

**2.3** «Cuatro comisiones para una ida y vuelta»: en un pool de dos monedas suelen ser dos aprobaciones. «Varios de los mayores robos de la historia… han sido a puentes»: ni un nombre, fecha o cifra. Pide a gritos un caso.

**3.1** El error 2. Por lo demás, la mejor explicación del curso. «ether» se usa desde la 1.3 sin decir qué es.

**3.2** Se entiende. «0,7 ether y 2.830 dólares, o 1,4 ether y 1.410 dólares» sale sin explicación hasta la lección siguiente.

**3.3** El error 1. «La raíz cuadrada de 2.000 ÷ 4.000» aparece sin decir de dónde sale: es el párrafo que hay que leer dos veces.

**3.4** Errores 3 y 4. 235 palabras seguidas sin pieza (máximo 220). «MEV» no se enlaza, y su ficha existe.

**4.1** «Es una caída que ocurre con cierta frecuencia»: sin dato. «El que limita cuánto puedes pedir al principio» no recibe nombre, y es el que el alumno verá en pantalla en el ejercicio.

**4.2** Error 7. Describe los préstamos relámpago sin nombrarlos ni enlazarlos (no hay ficha `flash-loan`). «Una de las piezas que más veces se ha usado para vaciar un protocolo»: sin un solo caso.

**4.3** `curso.json` promete «Las cuatro fuentes reales»; la lección da cinco. Separa el staking («alguien paga») de la emisión de tokens («Nadie: se crean»), aunque su tabla dice que el staking también se paga «con emisión». «Un 8 % anual tarda más de doce años» es interés simple, justo tras enseñar el compuesto (serían nueve).

**5.1** Error 5. La tabla dice que el abandono depende «En parte» de ti; el cierre, «Solo lo último depende de ti».

**5.2** Bien acotada sobre lo que no hay criterio; coincide con el análisis de Cuatrecasas (5-3-2025). Faltan dos cosas que ese análisis sí recoge: los intereses que pagas por un préstamo no se deducen, y la comisión de mover fondos entre tus wallets es irrelevante en el IRPF. Tampoco dice qué pasa fiscalmente si te liquidan la garantía.

**5.3** Error 9. «Hay que vigilarlo de una manera que no exige una cuenta bancaria»: se lee dos veces.

## 3. Los ejercicios

- **Los 17 se pueden hacer sin gastar.** Es un acierto. Ninguno está en su ficha `prose-ejercicio` ni da tiempo estimado.
- **Ninguno da un resultado con el que corregirse.** La 3.4 pide «la diferencia para una orden de 1.000» y no dice que son 45 $. La 4.1 pide tres factores y no los da (con umbral del 80 %: 3,2, 1,6 y 1,14).
- **No hay ni un `cuaderno`.** «Guarda la lista», «Apunta las dos respuestas», «Guarda la hoja»: nada se guarda en la web. No hay, por tanto, ningún `uso` que comprobar.
- **Se retoma poco:** la lista de stablecoins (1.1 → 1.2 → 1.4) y el umbral (4.1 → 4.2). El tope por stablecoin de la 1.4, el coste de la 2.3 y el perfil de la 5.1 no se piden en la hoja final.
- **Difíciles de terminar para un principiante:** 1.3 y 2.1 mandan a documentación técnica, casi siempre en inglés, sin un ejemplo resuelto. En la 3.2 no se nombra dónde está el volumen de 30 días. La 5.2 pide reconstruir diez operaciones, y quien no tiene se queda solo con las columnas.
- **Cuentas que salen:** compras de 0,1, 1 y 2 ETH; rendimiento del fondo; ejemplo de ×2 y de −90 %; sándwich de 2.000 $; tabla de caídas de la 4.1; liquidación de la 4.2; APR a APY; 41 % para doblar el precio.
- **Cuentas que no salen:** las de los errores 1, 2, 3, 4, 7 y 9.

## 4. Los exámenes

**Se aprueban sin estudiar.** La correcta es la opción más larga en 106 de 131 preguntas (81 %):

| Banco | Preguntas | Exigidas | Correcta la más larga |
|---|---|---|---|
| Módulo 1 | 18 | 20 | 83 % |
| Módulo 2 | 18 | 20 | 83 % |
| Módulo 3 | 19 | 20 | 79 % |
| Módulo 4 | 18 | 20 | 72 % |
| Módulo 5 | 18 | 20 | 89 % |
| Final | 40 | 50 | 80 % |

- **En las lecciones, la correcta es la A en 12 de 12 preguntas.**
- **Falsas que son una broma:** «Que el token es de color verde», «El color de la página», «Qué color tiene la web», «Qué logotipo tiene», «Enviarle la frase semilla».
- **Dos respuestas defendibles:** `ds-m1-09` y `ds-f-05` (canje en el EEE) y `ds-f-31` (las posiciones en bucle caen primero, sobre todo, porque van muy cerca del umbral).
- **Premia algo falso:** `ds-m2-02`. La explicación de `ds-m3-04` repite el error 2.
- **Copian el ejemplo de la lección con sus mismos números:** `ds-m1-12`, `ds-m2-15`, `ds-m3-03`, `ds-m3-10`, `ds-m3-12`, `ds-m4-04`, `ds-m4-05`, `ds-m4-09`, `ds-m4-16`, `ds-f-21`, `ds-f-22`, `ds-f-25`. Cuentas con datos nuevos de verdad: `ds-f-18` y `ds-f-29`.
- **Enunciado en negativo:** `ds-m4-14`. **Sin `tipo`:** todas.
- **Reparto:** la 3.4 tiene 2 preguntas en su banco (mínimo 3).
- **Ningún caso junta dos módulos**, que es lo que haría útil el final.

## 5. El patrón

`curso.json` no lleva `"patron": 2`. No se cumple:

- **Apertura:** sin diagnóstico, sin anuncio de la pieza final.
- **Pieza final:** «Tu lista antes de depositar» no es un objetivo del curso, no se construye por partes y solo aparece en la última lección.
- **Repaso:** ninguna lección abre preguntando por la anterior.
- **Cierre de módulo:** ningún «Antes del examen» en los cinco.
- **Tipos:** ninguna lección lleva `tipo`. Casos con fechas hay dos (TerraUSD y USDC); se piden tres.
- **El problema y el error típico:** casi ninguna abre con una persona y una cantidad; no hay apartado de error típico con su coste.
- **Última lección:** no es un taller, no repite el diagnóstico, no explica el examen final ni recomienda Fiscalidad.
- **Bloques:** 13 lecciones con menos de dos que pregunten.

## 6. La nota

| Criterio | Nota | Cita y motivo |
|---|---|---|
| 1 · Promesa y objetivos | 1 | «Calcular el factor de salud de un préstamo con garantía y el precio al que se liquidaría»: concretos y enseñados, pero el examen casi solo repite los números de la lección y falta la pieza final |
| 2 · Temario | 1 | «Ese beneficio sale de algún sitio, y lo verás en la lección 3.3»: bien encadenado, pero sin repasos y con solape entre 3.2 y 4.3 |
| 3 · Explicación | 1 | «El fondo no sabe cuánto vale el ether»: clara; la frenan «token», «ether» y «margen» sin definir y la raíz cuadrada sin justificar |
| 4 · Ejemplos y casos | 2 | «Usa el mismo fondo de la lección 3.1»: paso a paso y con hilo. Los fallos de cálculo se penalizan en el 6 |
| 5 · Práctica | 1 | «Guarda la lista: la completarás en las próximas lecciones»: todas practican, nada se guarda ni se corrige |
| 6 · Fuentes y cifras | 1 | «El año récord sigue siendo 2022»: caducada. Otras, sin fuente. Roza el 0; lo evitan Chainalysis, Aave y la consulta V0648-24, citadas con nombre |
| 7 · Piezas visuales | 1 | Correctas, pero 13 gráficos y los 13 de barras; `prose-hitos` se usa para listas sin fechas («Utilización baja») |
| 8 · Exámenes | 0 | «Que el token es de color verde»: memoria, bromas y la correcta delatada por su longitud |
| 9 · Redacción | 1 | «Un protocolo de dos semanas con tres auditorías sigue siendo un protocolo de dos semanas»: muy buena, con 14 frases de más de 40 palabras |
| 10 · Ficha pública | 1 | «No recomienda ningún protocolo ni promete rentabilidades»: honesta, pero no tiene entrada en `src/lib/cursos-seo.ts`: ni «para quién es», ni preguntas, ni búsqueda |
| **Total** | **10 / 20** | |

## 7. Qué pierde quien aplica cada consejo en el peor momento

| Consejo | Peor momento | Qué pierde, y qué falta decir |
|---|---|---|
| 1.4 · «no tener en una sola stablecoin más de lo que estarías dispuesto a ver temblar» | La moneda va a cero, como UST | Todo lo que tenga en ella. «Temblar» y el 15 % del ejercicio se quedan cortos: el tope debe ser lo que aceptas perder entero |
| 1.4 · Comparar vender y aguantar | Sábado, USDC a 0,88 | Un 12 % si vende. Falta la tercera salida del residente en el EEE: pedir el canje a la par, con espera y sin garantía de plazo |
| 1.2 · Repartir entre dos emisores | Crisis común | Las dos caen a la vez. La lección lo avisa bien |
| 2.2 · «busca una herramienta de revocación» | Llega desde un anuncio falso | El saldo de la wallet. Es el cebo que la lección describe; falta decir cómo llegar a una fiable |
| 2.2 · Aprobar el importe exacto | El contrato es malicioso | Ese importe, no el resto. Consejo sólido |
| 2.3 · Retirar desde una plataforma a la red elegida | Red equivocada o retiradas paradas | Todo el envío, o el acceso durante días. La prueba pequeña que propone lo limita |
| 3.3 · Leer la pérdida en el gráfico | La moneda cae a la mitad | Espera un 2 % frente a guardar y es un 5,7 %. En valor, el fondo pierde un 29 % de lo aportado |
| 3.4 · Partir la orden | Prisa por salir, red saturada | El mismo impacto más el gas de cada trozo. En el fondo del ejemplo, nada ganado |
| 3.4 · Tolerancia del 0,1-0,5 % | Hay que salir en plena caída | Las órdenes fallan una tras otra y cada una paga gas. Falta decidir antes hasta dónde subirla |
| 4.2 · Factor de salud de 2 | Caída del 50 % | Llega justo a 1: aguanta hasta ahí, no más. Debajo, liquidación más penalización |
| 4.2 · «conservas parte de la posición» | Préstamo pequeño o factor de 0,95 o menos | Se liquida entera. Con 2.000 $ de garantía y 1.200 $ de deuda, 60 $ de penalización y no 30 |
| 4.1 · Pedir prestado para no vender | Te liquidan | Vendes igual, en mínimos y con penalización; puede haber además una ganancia que declarar. La lección no lo menciona |
| 4.1 · Depositar sin pedir | Todos quieren salir | El acceso al dinero, o parte si queda deuda incobrable. Bien explicado |
| 5.1 · Tope por protocolo | El contrato se vacía | El tope entero, y ya se dice. Falta que varios compartan stablecoin u oráculo |
| 5.3 · «dos o tres puntos al año» | Año normal, sin fallos | Con 2.000 $ quedan 10-30 $ tras el gas, antes de impuestos, a cambio de arriesgar los 2.000 |

## 8. Lo que está bien y conviene conservar

- **El hilo «¿quién paga?»**, de la 1.1 a la 5.3. Es la idea que hace útil el curso.
- **Las cuatro preguntas** sobre una stablecoin (1.2) y **las señales de Terra** (1.3), que no piden saber programar.
- **USDC en marzo de 2023** (1.4): el 92 de respaldo frente al 88 de mercado se entiende a la primera.
- **La compra paso a paso** de la 3.1 y el mismo fondo reutilizado en el sándwich.
- **Guardar frente a aportar** (3.3) y el token que cae un 90 %: 632 $ frente a 1.100 $.
- **El préstamo de 10.000 y 6.000 $**, que pasa de la 4.1 a la 4.2 con sus números bien hechos.
- **Decir lo que Hacienda no ha dicho** (5.2) sin inventarlo.
- **Defender que no entrar es un buen resultado** (5.3). Poca gente que vende un curso lo escribe.
- **Que todos los ejercicios se hagan sin gastar** y muchos sin conectar la wallet.

## 9. Las tres cosas que más lo mejorarían

1. **Corregir los diez errores antes que nada**, empezando por 3.3, 3.1 y 3.4, y releer las cifras de la 5.1 con el informe de Chainalysis de diciembre de 2026.
2. **Rehacer los seis bancos**: 20 y 50 preguntas, opciones de longitud parecida, sin bromas, la mitad o más con datos nuevos o casos, y varios que junten módulos.
3. **Construir la pieza final desde el módulo 1**: una parte de «Tu lista antes de depositar» al cerrar cada módulo, en su cuaderno y con un ejemplo relleno; la 5.3 como taller; y con ello el diagnóstico, los repasos, «Antes del examen» y la ficha pública.
