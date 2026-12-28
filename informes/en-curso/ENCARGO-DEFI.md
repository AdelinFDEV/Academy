# Encargo: rehacer un módulo del curso «DeFi y stablecoins»

Trabajas en `/Users/design/Documents/King/Academia`. El curso está en `scripts/cursos/defi-y-stablecoins/`. Varios ayudantes escriben a la vez, **cada uno un módulo**. Toca SOLO las lecciones de tu módulo y su banco (`preguntas/modulo-M.json`). **No toques `curso.json`, otros módulos ni nada fuera de esa carpeta. No hagas commit ni subas nada. No delegues.**

## Lee antes de escribir (entero)
1. `CURSOS.md`: puntos 1, 2, 5 y 6. Es la norma. 2. `plantillas/cursos/leccion.html`.
3. El molde de tono, largo y estructura: `scripts/cursos/seguridad-cripto/lecciones/02-03-la-autocustodia.html` y `04-05-tus-reglas-contra-las-estafas.html` (esta, si tu lección cierra módulo).
4. En `/private/tmp/claude-501/s/787244880363/scratchpad/`: `DEFI-DATOS.md` (cada dato, comprobado el 28-12-2026, con seis casos reales y una foto de cifras) y `DEFI-REVISION.md` (10 de 20: arregla TODO lo de tus lecciones y conserva lo de su punto 8). **Usan la numeración vieja, que solo cambia al final:** la vieja 5.2 se parte en 5.2 (ley) y 5.3 (impuestos, nueva); la vieja 5.3 es hoy la 6.2, y la 6.1 es nueva. El curso viejo está en `defi-viejas/`.
5. `curso.json` (estructura y tipos) y las lecciones de tu módulo. **Conserva lo que está bien.** No rellenes.

## Quién lee
Nivel intermedio: sabe qué es bitcoin y una wallet, pero nunca ha usado DeFi. Un concepto cada vez. El curso no recomienda ningún protocolo; los reales (Aave, Uniswap, USDC) salen como ejemplo de lectura, y se dice. **No entrar es un resultado válido**, y se dice sin sermón.

## Los hechos
- Solo afirmas lo que `DEFI-DATOS.md` da por correcto o la corrección que propone, lo que sale de una cuenta que rehagas con un script y lo que leas TÚ en la fuente original. Lo «no confirmado» no se usa. No te saltes verificaciones antibots. Usa `curl`, no el navegador.
- Las cifras vivas (tasas, tamaños, gas, precios) van en una tabla o recuadro con «a 28-12-2026»; **nunca en un examen**. Los protocolos cambian: se enseña la idea y se nombra el protocolo como ejemplo.
- Un porcentaje de caída lleva su moneda y su medida. «Limita» no es «impide»: todo consejo que protege dice hasta dónde. Chainalysis y DefiLlama cuentan distinto: no se mezclan.
- Los ejemplos de cuentas usan ether a 2.000 $ y **se dice que es un número redondo** (el 28-12-2026 valía 1.548 $).

## La persona
**Marina** (inventada). Tiene 14.000 € ahorrados: 8.000 de emergencia, 4.000 para un coche dentro de año y medio y **2.000 que podría perder enteros** sin que cambie su vida. Un compañero de trabajo le enseña **Almenara** (protocolo INVENTADO; se dice cada vez que se presenta), que paga «un 12 % en dólares digitales». Marina no deposita nada hasta terminar su lista. El alumno puede usar Almenara o uno suyo.

**Almenara. No inventes otras cifras para él:** protocolo de préstamos en Arbitrum; lleva 5 meses; 9 millones de $ depositados; se deposita USDC. Anuncia 12 % APY: **4 % lo pagan quienes piden prestado** y **8 % se paga en su propio token, ALMENARA**, que vale un 60 % menos que al salir. Dos auditorías. **Una sola clave** puede cambiar el contrato, sin plazo de espera. Acepta tokens pequeños como garantía. Para retirar hay que esperar 7 días. El enlace que le pasó su compañero sí era el oficial.
**La cuenta de 1.000 $ durante un año** (módulo 6; los demás no la adelantan): anunciado 120 $. Base 40 $. Los tokens valían 60 $ los días en que los cobró y 40 $ el día en que los vendió. Entrar y salir, 6 $. Antes de impuestos: 40 + 40 − 6 = **74 $ (7,4 %)**. Impuesto simplificado al 19 %: cobra 100 $ (40 + 60) y pierde 20 al vender; (100 − 20) × 19 % = 15,20 $. **Queda 58,80 $ (5,9 %)**, si nada falla. Lo mismo en deuda pública de EE. UU. a 13 semanas (4,45 % el 24-12-2026): 44,50 − 8,46 = 36,05 $. En Aave (3,51 % el 28-12-2026): 35,10 − 6 − 6,67 = 22,43 $. **Almenara le da 22,75 $ más al año por arriesgar los 1.000. Aave, menos que la deuda pública.** Las tres son en dólares: falta el cambio a euros. Es una foto de un día, no una regla.
**Resultado:** Marina no entra en Almenara (una sola clave, menos de un año, más de la mitad pagado en su token). Tampoco en Aave ese día: la supera, pero no le compensa. Lo decide en el módulo 6.
**Línea del tiempo.** M1: mira qué es USDC. M2: descubre qué firmaría y quién manda en Almenara. M3: mira un fondo de liquidez que también ofrece Almenara (ether y USDC). M4: descubre que dos tercios del 12 % son tokens ALMENARA. M5: ve los siete días de espera, busca a Almenara en el registro (no está, y qué significa) y mira qué tendría que declarar. M6: la cuenta y la lista. Ningún módulo adelanta el siguiente; Marina no deposita nunca.
Otras personas, con otro nombre, de la lista de tu módulo: M1 Gema, Ignacio, Blanca · M2 Rocío, Damián, Elsa · M3 Teo, Paula, Lorenzo · M4 Sara, Emilio, Nuria · M5 Víctor, Alba, Jacinto · M6 Carmen, Unai, Leire.

## La lista: un solo orden en todo el curso
**1 · ¿Es la página y el contrato auténticos?** · **2 · ¿Quién me paga, y en qué?** · **3 · ¿Con qué moneda, y qué la respalda?** · **4 · ¿Quién manda en el contrato y cuánto tiempo lleva?** · **5 · ¿De qué otras piezas depende?** (puente, oráculo, garantías que acepta, otros protocolos) · **6 · ¿Puedo salir, y cuánto cuesta?** · **7 · ¿Cuánto pondría, y me compensa?** Se aprende en otro orden, porque hay que entender las piezas antes; se dice en la 1.1 y en la 6.2.

**Señales que paran (una basta; no se deposita).** Son reglas de este curso, no de la industria:
1. Has llegado por un enlace, un anuncio o un mensaje y no has comprobado la dirección en la documentación oficial del protocolo.
2. No sabes decir **quién** paga, te lo garantizan, o más de la mitad se paga en el token del propio protocolo.
3. La stablecoin no tiene reservas ni garantías que puedas mirar, o ninguna plataforma autorizada en la UE te la cambia por euros.
4. Una sola persona o clave puede cambiar el contrato sin plazo de espera, o lleva menos de un año funcionando con dinero de verdad.
5. No puedes salir cuando quieras (más de unos días de espera), o tu depósito pasa del 1 % de lo que hay disponible para retirar.
6. Es dinero de emergencia, prestado o con una fecha.
**Señales que piden explicación** (se escribe por qué; con dos sin explicar, hoy no): acepta tokens pequeños como garantía · lo depositado cae más de la mitad en tres meses · depende de un puente · el rendimiento supera el doble del de la deuda pública en la misma moneda · sin auditoría, o con una sola.
**Tamaño:** máximo en DeFi = lo que podrías perder ENTERO (Marina, 2.000 €). Tope por protocolo, la mitad (1.000 €). **Lo que comparte la misma stablecoin cuenta como un solo riesgo**, con el mismo tope. Antes, el recorrido completo de ida y vuelta con unos 50 €. Se fija antes de mirar el rendimiento.
**Salida, decidida antes:** se sale si aparece una señal de las que paran; si la stablecoin baja de 0,98 $ y sigue ahí 24 horas, se decide según lo escrito, no según el miedo; al salir se retira el permiso.

## Otras reglas comunes
- **Stablecoins en la UE:** quien reside en el EEE puede canjear USDC a la par con su emisor europeo (reembolso en MiCA, art. 49), con registro y plazos; con USDT, no. Opinión de la ESMA del 8-10-2026: los proveedores autorizados dejan de dar servicio con stablecoins no conformes, resuelto antes del 8-1-2027. Es una opinión dirigida a supervisores, no una ley. En un desvío hay tres salidas: vender, aguantar o pedir el canje.
- **Bloqueo:** el emisor de USDC o USDT puede congelar una dirección. No se dice «nadie puede bloquear tus fondos».
- **Firmas:** conectar enseña tu dirección; no mueve fondos. Cuatro cosas distintas: transacción, permiso (aprobación), firma de mensaje (que puede valer como permiso) y delegación de la cuenta (EIP-7702). Se aprueba el importe exacto. Debe cuadrar con `scripts/cursos/seguridad-cripto/lecciones/04-03-permisos-de-tokens.html`: léela. A la herramienta para retirar permisos se llega escribiendo la dirección, nunca por un buscador ni un mensaje.
- **Fondo de liquidez:** comprar el 1 % del fondo cuesta de media un 1 % de más y mueve el precio un 2 %; el 10 %, un 11,1 % y un 23,5 %. Partir la orden en el mismo fondo cuesta lo mismo más gas, salvo que el precio se recupere entre medias.
- **Pérdida impermanente** frente a guardar las dos monedas: +50 %, 2,0 %; −50 %, 5,7 %; ×2, 5,7 %; ×4, 20 %; −90 %, 42,5 %. Es simétrica entre doblar y caer a la mitad, no entre +50 % y −50 %. Sale además de lo que caiga la moneda.
- **Tolerancia:** es el máximo que te pueden quitar; bajarla lo limita, no lo impide. En una caída, una muy baja hace fallar la orden.
- **Préstamo:** factor de salud = garantía × umbral ÷ deuda. 10.000 $ al 80 % y 6.000 de deuda: 1,33; se liquida con una caída del 25 %. **En los préstamos pequeños (garantía o deuda por debajo de 2.000 $ en Aave V3) o con factor de 0,95 o menos, se liquida entero, no la mitad.** Marina no pide prestado. Un factor de 2 aguanta una caída del 50 %, no más.
- **Impuestos** (iguales que en `scripts/cursos/fiscalidad-cripto-espana/lecciones/03-03-defi-pools-y-tokens-envueltos.html`: léela): se dice qué ha contestado Hacienda y qué no. Nada contradice ese curso.
- **Gas:** en Ethereum costaba céntimos a 28-12-2026; ha costado decenas de dólares en momentos de tensión. Las cuentas usan 6 $ para entrar y salir, contando la plataforma.
- El curso no pide conectar una wallet ni gastar. Nadie legítimo pide la frase semilla.

## Los cuadernos (todos se releen en la 6.2, y antes donde se indica)
| Clave | Lección | Parte | Se relee también en |
|---|---|---|---|
| `mi-dolar-digital` | 1.4 | 1 · qué stablecoin aceptaría y qué haría si baja de 0,98 $ | 6.1 |
| `mis-reglas-al-firmar` | 2.3 | 2 · cómo llego a la página, qué permiso doy y cuándo lo retiro | 5.1 |
| `mi-regla-de-los-fondos` | 3.4 | 3 · si aportaría a un fondo, y con qué caída dejaría de compensar | 4.3 |
| `quien-me-paga` | 4.3 | 4 · quién paga el rendimiento que miro, en una frase con sujeto | 6.1 |
| `lo-que-me-hace-parar` | 5.3 | 5 · qué señales me paran, con mis palabras, y qué apuntaría para Hacienda | 6.2 |
| `mi-maximo-y-mi-salida` | 6.1 | 6 · cómo decido mi máximo y qué me haría salir (la regla, no el importe) | 6.2 |
| `mi-decision` | 6.2 | 7 · entro, no entro o espero, y por qué | — |
Copia la `clave` tal cual. `titulo`: la pregunta, que se entienda fuera de la lección. `uso`: «Es la parte N de tu lista. La releerás en la … y en la última lección», según la tabla; la lección nombrada lo pide de verdad. `ejemplo`: la respuesta de Marina, que cuadre con esta ficha y con su línea del tiempo. Ninguna caja pide importes, claves ni direcciones propias.
La pieza se llama siempre **«tu lista»** (completa, «tu lista antes de depositar»). El ejercicio dice «Tu lista, parte N de 7».

## Diagnóstico (1.1, y repetido idéntico en 6.2)
Cinco afirmaciones, sin punto final: «Una stablecoin vale siempre un dólar» (falsa); «Si un protocolo ha pasado una auditoría, no pueden robarlo» (falsa); «Un permiso que diste hace un año puede servir hoy para llevarse tus tokens» (verdadera); «Pedir un préstamo en DeFi exige dejar en garantía más de lo que te prestan» (verdadera); «Un 12 % en dólares digitales es mejor negocio que un 4 %» (falsa).

## Lo que más se incumple
- Cada lección: de 900 a 1.400 palabras sin bloques; de 4 a 7 `<h2>`; empieza por `<div class="prose-resumen">` (40-90 palabras) y acaba con «Quédate con esto»; nunca más de 220 palabras seguidas sin pieza ni bloque; párrafos de menos de 100; frases de menos de 40; como mucho 8 negritas en párrafos; tablas de 4 columnas como mucho; gráficos solo con cifras reales.
- **Repaso**: toda lección menos la 1.1 abre, antes del primer `<h2>`, con un bloque que pregunte y lleve `"repasa": "<slug de la lección anterior del curso>"`.
- Se empieza por el problema de una persona, no por la definición. El error habitual, con lo que cuesta en euros.
- Al menos dos bloques que pregunten, de 2 a 5 en total sin contar cuadernos. En las `pregunta`, la correcta **no es la más larga** ni va siempre en el mismo sitio, y ninguna opción es una broma. **Ninguna explicación nombra una opción por su posición**: cita su texto.
- **Ejercicio** en todas, en `<div class="prose-ejercicio">` (h2 «Ejercicio: …», tiempo y qué se necesita, pasos y «Lo que te llevas:»), sin bloques dentro. De 5 a 15 minutos, **se hace hoy**, también quien no tiene criptomonedas: con los datos de Marina o de Almenara de esta ficha, que van en la lección. Dice cómo saber si ha salido bien, con el resultado de Marina.
- Tipo `cuenta`: `prose-pasos` fuera del ejercicio y, justo después de él, una `pregunta` que lo corrige (salvo si cierra módulo). Tipo `caso`: `prose-hitos` con hechos REALES (quién, cuándo, cuánto). Tipo `idea`: `prose-vs` o tabla.
- **Última lección del módulo**: el ejercicio de la parte N, justo después su `cuaderno`, y antes de «Quédate con esto», `<h2>Antes del examen</h2>` con las ideas del módulo en `prose-pasos` y un bloque que pregunte por todas sus lecciones.
- Nada se usa antes de explicarse: «token», «ether», «contrato inteligente», «pool», «arbitraje», «garantía», «oráculo», «letras del Tesoro», «margen», «agregador» se explican la primera vez o se cambian por una palabra normal. Sin emojis, enlaces externos, `style` (salvo el `width` de las barras) ni comentarios HTML. Términos enlazados al diccionario en su primera aparición (`<a href="/glosario/slug">`), solo a slugs con ficha ampliada en `src/lib/glosario.ts`.

## El banco (`preguntas/modulo-M.json`)
Reescríbelo entero: **20 preguntas**, formato de `CURSOS.md` § 6, claves `df2-mM-01` a `-20`, cada una con `leccion`, `tipo` (`recordar`, `aplicar`, `caso`), 4 opciones, `correcta` y `explicacion`. Al menos 4 por lección (3 si el módulo tiene cinco; en un módulo de dos, unas 10 por lección). **Al menos 13 de `aplicar` o `caso`.** La correcta, 5 en cada posición; **la única más larga en 6 como mucho, y la única más corta en 6 como mucho**. Sin bromas, negativos ni «todas las anteriores». No repite bloques ni cifras de las lecciones ni de Marina: personas y números nuevos.

## Comprueba y entrega
Rehaz cada cuenta con un script. `node scripts/revisar-curso.mjs defi-y-stablecoins`: mira tus lecciones y tu «Examen M»: ningún ✗ y, a ser posible, ningún `!` (los minutos no son tuyos). Devuelve, en 30 líneas como mucho: por lección, palabras y qué has cambiado; cada hecho que no estuviera en DEFI-DATOS, con su URL y cita; lo que no hayas podido confirmar; y la salida del control.
