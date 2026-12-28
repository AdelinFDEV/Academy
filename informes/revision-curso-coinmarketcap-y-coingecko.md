# Revisión · Curso «Cómo leer CoinMarketCap y CoinGecko»

**Fecha:** 28-12-2026 · **Slug:** `coinmarketcap-y-coingecko` · **Investigación de partida:** `informes/curso-coinmarketcap-y-coingecko.md` · **Patrón:** 1 → 2
**Estado:** reescrito en el repo, sin subir y sin commit. No se sube sin el «sí» del admin.

## 1 · Nota de calidad (CURSOS.md § 9)

**De partida: 10 de 20. Segunda revisión, 28-12-2026: 15 de 20. Tercera, el mismo día: 17 de 20.** Los 17, por criterio: 2, 1, 1, 2, 2, 1, 2, 2, 2 y 2. La tercera dejó tres errores graves, los tres sobre LEO. Están corregidos (punto 3), y nadie ha vuelto a leer el curso después. El control automático sale limpio, pero cuenta y no lee.

| Criterio | De partida | Qué fallaba | Qué hay ahora |
|---|---|---|---|
| 1 · Promesa y objetivos | 1 | Objetivos claros, pero no comprobables | Seis objetivos que se practican; el resultado es la revisión del alumno |
| 2 · Temario | 1 | El módulo 4 ensayaba la revisión en otro orden | Un solo orden de siete pasos, y una lección propia para las señales |
| 3 · Explicación | 1 | «El precio sube porque la capitalización sube» | Corregido; cada palabra técnica se explica donde aparece |
| 4 · Ejemplos y casos | 1 | Ninguna moneda real | UNI y LEO con cifras fechadas; casos de Arbitrum, Gotbit y BitConnect |
| 5 · Práctica | 1 | Ejercicios sin corrección ni pieza por partes | Revisión en siete partes, en el cuaderno, con ejemplo resuelto |
| 6 · Fuentes y cifras | 1 | Reglas sin base («el resultado más rentable») | Hoja de datos del punto 4; las reglas propias se dicen propias |
| 7 · Piezas visuales | 1 | El mismo molde en todas | Tablas, hitos, comparaciones y gráficos según el tipo de lección |
| 8 · Exámenes | 1 | La más larga acertaba 37 de 40 | 150 preguntas nuevas (punto 3) |
| 9 · Redacción | 1 | Frases de más de 40 palabras y remates absolutos | Frases cortas, sin remates |
| 10 · Ficha pública | 1 | Sin entrada en `cursos-seo.ts` | Con «para quién es», lo que está al día y siete preguntas |

## 2 · Qué fallaba

- **Instrucciones equivocadas:** contar dos veces el spread, leer el puesto como confianza, dos órdenes distintos para la misma revisión.
- **Nada real:** todos los ejemplos eran inventados.
- **Exámenes adivinables:** bastaba con elegir la respuesta más larga.
- **Nada que llevarse:** ejercicios sueltos, sin cuaderno.

## 3 · Qué se ha hecho

El curso lo han escrito cinco personas a la vez. Al leerlo seguido chocaban estas cosas:

| Dónde | Qué chocaba | Cómo queda |
|---|---|---|
| 2.2 y 5.3 | Decían que UNI lleva en CoinMarketCap la etiqueta «auto reportado». Su ficha no la lleva | En la 2.2, el ejemplo es el token antiguo de MANTRA. En la 5.3, UNI no deja ninguna señal por explicar |
| 5.3 | 8.900 ÷ 5 no son 1.790 | 1.780 € |
| 5.3 | El 98 % de LEO en una dirección no se comentaba, y parecía saltarse la señal de concentración | Se explica: tiene etiqueta, así que no salta, pero se depende de una empresa |
| 3.3 | La profundidad de LEO parecía la de todo el mercado | Se dice que es la de Bitfinex y que ese día en GroveX había 56.800 $ |
| 4.3 | Aurora abría el enlace sospechoso | No lo pulsa: copia la dirección del mensaje |
| 4.3 | El 70 % bloqueado era «lo que falta por salir» | 70 % bloqueado + 15 % de tesorería = 85 % |
| 4.4 | Usaba la regla de las dos señales antes de la 5.3 | La enuncia en una frase y remite a la 5.3 |
| 2.4 | Un 72 % en la cuenta y un 73 % en la tabla | Se explica la diferencia: otros 5 millones |
| 2.4 | «Dar liquidez» y «ecosistema», sin explicar todavía | Dichos con palabras corrientes |
| 1.3, 2.1, 2.4, 3.4, 4.1, 4.4, 5.3 | Lo escrito solo se releía en la última lección | Cada cuaderno dice en qué lección intermedia se abre, y los ejercicios lo piden |
| 3.3 y `curso.json` | «Casi nadie la abre», «casi todo el mundo se la salta», sin fuente | Quitado |
| `cursos-seo.ts` | Ocho preguntas | Siete |

### Lo que corrigió la segunda revisión

| Qué señaló | Cómo queda |
|---|---|
| Las señales no reconocían a BitConnect | Cinco paran y siete piden explicación. La quinta que para es la ganancia prometida, y BitConnect para en ella |
| «Casi cero», «varias veces» y «pequeño», sin número | Volumen: menos del 0,1 % o más del 100 % de la capitalización, varios días. Oferta: más de un 10 % en tres meses, ya salida o por salir. Pequeño: menos de 100 M€ o solo en un DEX |
| La revisión no quedaba entera en «Tu plan» | Cuadernos nuevos `mi-lectura-del-mercado` (5.1) y `mi-revision-completa` (5.4). Siete partes, ocho cajas, y todas piden el dato y la fecha |
| Los mismos datos con dos fechas | UNI, LEO y la dominancia, del 27-12-2026 en todo el curso |
| Oferta máxima y quemadas | Cada web con su definición y su ejemplo (HYPE y UNI) |
| Frase al revés sobre el libro de órdenes (3.4) | Son compradores que esperan 85.000 unidades |
| El pool: la mitad en 3.3, entero en 3.4 | Entero en las dos, y el 1 % de ese tamaño |
| 4.1 repetía 1.1 | Fuera la tabla y el bloque; bloque nuevo sobre las siete casillas |
| La venta simulada no se practicaba | Ejercicio guiado con UNI en la 4.3 |
| La escala logarítmica, solo contada | Gráfico con las dos escalas en la 4.2 |
| 5.1 y 5.2 metían teoría en el módulo del plan | Abren diciendo para qué sirven en la revisión; fuera lo que no se usa en ella |
| La revisión de Brisa olvidaba las unidades por salir | El paso 2 lleva las dos cuentas: 150 M€ hoy y 1.000 M€ con todo fuera |
| Exámenes: repeticiones, descartes y división entre cinco | 19 preguntas nuevas y 11 retocadas, y la división entre cinco solo en tres (m3-18, m5-13, f-47) |

Ningún señalamiento era falso. Un matiz: los dos precios de bitcoin de la 1.1 se tomaron el 28, y por eso la lección dice «a finales de diciembre».

### Lo que corrigió la tercera revisión

| Qué señaló | Cómo queda |
|---|---|
| «Lo que no se mueve no hace volumen» no explica nada | Fuera. Aurora escribe «no lo sé», y cuenta como sin explicar |
| No se decía que LEO es del grupo de Bitfinex, ni dónde se negocia | Dicho en 1.3, 3.2, 4.4 y 5.3, con su reparto de volumen |
| Dos resultados distintos para LEO | Uno: no para, deja dos señales sin explicar, hoy no se compra |
| «Plataforma que no conoces», sin criterio | Dos preguntas en la 3.2: qué empresa la lleva y en qué país está autorizada. La señal pasa a ser «una o dos plataformas que no conoces, o la del propio proyecto» |
| Los dos «2 %» del pool | Explicado en la 3.4: cuánto baja el precio y cuánto cobras de menos |
| «Volumen apagándose», sin número ni pregunta | La mitad o menos que hace tres meses. En 3.1, 4.2 y 5.3, y en la pregunta m5-17 |
| Crear unidades: a quién y cómo | Solo a los tokens pequeños, con «Token Security» de GoPlus. Se practica en la 4.3 |
| Datos que faltaban en 3.1, 3.3 y 3.4 | Un mes de cocientes, los spreads y dónde se negocia cada moneda |
| 2.4: 3.328 M$ y «nueve días antes» | 3.327 M$, +38,5 %, y «al día siguiente» del desbloqueo |
| Preguntas flojas | Seis nuevas (m1-08, m1-16, m2-20, m3-06, m3-20 y m5-17) y ocho retocadas |

No se ha movido el módulo 5: dominancia, índice y listas siguen ahí, por decisión anterior.

**Lección 5.4**, nueva entera: la revisión de Brisa en los siete pasos, la del alumno, los cuadernos `mi-revision-completa` y `mi-proxima-revision`, lo que la revisión no ve, el repaso y el diagnóstico del primer día.

**Bancos.** Así miden los seis:

| Banco | Preguntas | Posición de la correcta (A/B/C/D) | Única más larga | Única más corta | Aplicar o caso |
|---|---|---|---|---|---|
| Módulo 1 | 20 | 5/5/5/5 | 3 | 5 | 16 |
| Módulo 2 | 20 | 5/5/5/5 | 1 | 2 | 16 |
| Módulo 3 | 20 | 5/5/5/5 | 4 | 2 | 17 |
| Módulo 4 | 20 | 5/5/5/5 | 1 | 5 | 16 |
| Módulo 5 | 20 | 5/5/5/5 | 3 | 4 | 17 |
| Final | 50 | 13/13/12/12 | 11 | 6 | 41 |

El final reparte 8, 11, 11, 10 y 10 preguntas por módulo, con las 19 lecciones, y cinco juntan dos módulos o más (cm2-f-19, 45, 46, 47 y 48).

## 4 · Hoja de datos

### Hechos nuevos de las lecciones

«Copia guardada» quiere decir que se ha comprobado sobre la descarga del 28-12-2026, no abriendo la página otra vez.

| Dato | Lección | Fuente | ¿Visto al cerrar? | Caduca |
|---|---|---|---|---|
| Gotbit creó volumen artificial entre 2018 y 2024; su fundador lo contó en 2019 y dijo que era para entrar en CoinMarketCap | 3.2 | https://www.justice.gov/usao-ma/pr/cryptocurrency-financial-services-firm-gotbit-and-founder-sentenced-market-manipulation | sí | no caduca |
| Cargos públicos el 9-10-2024 contra 18 personas y empresas; token NexFundAI del FBI | 3.2 | https://www.justice.gov/usao-ma/pr/eighteen-individuals-and-entities-charged-international-operation-targeting-widespread | responde; el contenido lo leyó quien escribió la lección | no caduca |
| Gotbit y su fundador se declaran culpables el 21-3-2025 y admiten inflar precio y volumen de Saitama y Robo Inu | 3.2 | https://www.justice.gov/usao-ma/pr/cryptocurrency-financial-services-firm-gotbit-and-founder-plead-guilty-market | sí | no caduca |
| Sentencia del 12-6-2025: ocho meses de prisión y unos 23 M$ decomisados; la empresa cierra | 3.2 | https://www.justice.gov/usao-ma/pr/cryptocurrency-financial-services-firm-gotbit-and-founder-sentenced-market-manipulation | sí | no caduca |
| MyTrade: su fundador, condenado en agosto de 2026 a una multa de 10.000 $ | 3.2 (la condena no se cuenta) | https://www.justice.gov/usao-ma/pr/founder-cryptocurrency-financial-services-firm-mytrade-sentenced-market-manipulation-and | sí | no caduca |
| Arbitrum: 1.111,75 M desbloqueados el 16-3-2024 (673,5 equipo + 438,25 inversores) | 2.4 | https://docs.arbitrum.foundation/token-supply | copia guardada | no caduca |
| Arbitrum: 1.537 M en circulación el 7-3-2024 y 2.654 M el 17-3-2024 | 2.4 | https://docs.arbitrum.foundation/token-supply | copia guardada | no caduca |
| ARB: cierres de 2,16 $ y 1,74 $ en Binance | 2.4 | Datos públicos de velas diarias de Binance (ARB/USDT) | lo leyó quien escribió la lección | no caduca |
| Keyrock: más de 16.000 desbloqueos, 90 % con presión a la baja, +1,18 % los de ecosistema | 2.4 | https://keyrock.com/from-locked-to-liquidity-what-16000-token-unlocks-teach-us/ | copia guardada | no caduca (estudio de parte) |
| BitConnect: puesto 20, 418,96 $ y 2.593 M$ el 31-12-2017 | 4.4 | https://coinmarketcap.com/historical/20171231/ | sí | no caduca |
| BitConnect: puesto 16 y 312 $ el 3-12-2017; puesto 133 y 17,86 $ el 21-1-2018 | 4.4 | https://coinmarketcap.com/historical/20171203/ · https://coinmarketcap.com/historical/20180121/ | copia guardada | no caduca |
| BitConnect: ficha abierta, sin precio ni puesto | 4.4 | https://coinmarketcap.com/currencies/bitconnect/ | copia guardada | al revisar |
| Texas ordena parar a BitConnect el 4-1-2018; anunciaba hasta un 40 % al mes | 4.4 | https://www.ssb.texas.gov/news-publications/4-billion-crypto-promoter-ordered-halt-fraudulent-sales | sí | no caduca |
| BitConnect cierra el 16-1-2018: de más de 200 $ a unos 37 en horas | 4.4 | https://techcrunch.com/2018/01/16/bitconnect-which-has-been-accused-of-running-a-ponzi-scheme-shuts-down/ | copia guardada (hoy responde 403) | no caduca |
| UNI: el 26 % del total, en el contrato «Timelock»; 116,4 M quemados | 2.2, 4.3 | https://etherscan.io/token/0x1f9840a85d5af5bf1d1762f925bdaddc4201f984 | copia guardada de la lista de titulares de CoinMarketCap: 26,23 % y 11,64 % | al revisar |
| LEO: el 98 % de lo que hay en Ethereum, en una dirección con etiqueta de Bitfinex | 4.4, 5.3 | https://etherscan.io/token/0x2af5d2ad76741191d15dfe7bf6ac92d4bd912ca3 | la cifra, en la copia de CoinMarketCap (98,18 %); la etiqueta la leyó quien escribió la lección | al revisar |
| honeypot.is: gratis; Ethereum, BNB Chain y Base; avisa de que no es infalible | 4.3 | https://honeypot.is/ | copia guardada | meses |
| UNI en honeypot.is: la simulación pasa, 0 % de impuesto al comprar y al vender, código abierto | 4.3 | https://api.honeypot.is/v2/IsHoneypot?address=0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984 | sí (API, 28-12-2026) | al revisar |
| UNI: se pueden crear unidades, con un tope del 2 % una vez al año | 4.3 | Contrato de UNI verificado en Sourcify (`mintCap = 2`) · API de GoPlus Token Security (`is_mintable`) | sí | no caduca |
| UNI y LEO: circula lo mismo que hace tres meses | 2.4, 5.3 | API pública de CoinGecko, capitalización ÷ precio | sí (28-12-2026) | al revisar |
| LEO: el volumen no pasó del 0,025 % de su capitalización en los últimos 30 días | 5.3 | https://api.coingecko.com/api/v3/coins/leo-token/market_chart | sí (28-12-2026) | al revisar |
| UNI: direcciones en 16 redes | 4.3 | API pública de CoinGecko, foto del 27-12-2026 | sí | fechada |
| BitConnect: volumen de 21,28 M$ el 31-12-2017, un 0,8 % de su capitalización | 4.4 | https://coinmarketcap.com/historical/20171231/ | sí | no caduca |
| LEO: 48,9 % del volumen en CoinUp.io, 37,2 % en GroveX y 13,7 % en Bitfinex, sobre la suma de los diez pares de la lista (1,44 M$). La ficha enseñaba 0,74 M$: casi lo mismo que la suma sin CoinUp.io | 3.2, 3.4, 5.3, 5.4 | `informes/en-curso/cmc-foto/leo-token-t.json` y `leo-token.json` (CoinGecko, 27-12-2026) | sí, cuenta rehecha | fechada |
| UNI: las dos plataformas mayores, Websea y Binance, suman un 22 % de los cien pares de la lista | 3.4 | `informes/en-curso/cmc-foto/uniswap-t.json` | sí | fechada |
| LEO lo emitió una filial de iFinex, la empresa de Bitfinex | 1.3, 3.2, 4.4, 5.3 | https://www.bitfinex.com/wp-2019-05.pdf · https://coinmarketcap.com/currencies/unus-sed-leo/ | sí, las dos | no caduca |
| CoinUp.io (Singapur) y GroveX (Australia): el país que pone su ficha. Ninguna está en la lista de empresas autorizadas de la ESMA | 3.2 | API de CoinGecko, `exchanges/coinup` y `exchanges/grovex` · https://www.esma.europa.eu/sites/default/files/2024-12/CASPS.csv | sí (28-12-2026; la ESMA la actualizó el 22-12) | cada tres meses |
| Cociente de volumen en 30 días: UNI, del 4,9 al 31,6 %; LEO, del 0,005 al 0,025 % | 3.1 | API pública de CoinGecko, `market_chart` | sí (28-12-2026) | fechada |
| UNI: volumen medio semanal de 529 M€ al día a principios de octubre y de 182 a finales de diciembre, un tercio | 5.3 | API pública de CoinGecko, `market_chart` | sí (28-12-2026) | fechada |
| La etiqueta «Suministro circulante auto reportado» la lleva MANTRA (old). UNI no | 2.2, 4.1, 5.3 | https://coinmarketcap.com/es/currencies/mantra/ · https://coinmarketcap.com/es/currencies/uniswap/ | copias guardadas del 28-12-2026 | al revisar |
| Profundidad a −2 %: UNI, 640.883 $ en Binance y 62.458 $ en Websea; LEO, 9.558 $ en Bitfinex (par en dólares) y 56.782 $ en GroveX | 3.3, 3.4, 5.3 | https://api.coingecko.com/api/v3/coins/leo-token/tickers?depth=true | foto guardada en `informes/en-curso/cmc-foto/` | fechada: 27-12-2026 |

### Datos comprobados al empezar

Vienen de `informes/en-curso/CMC-DATOS.md`, leídos el 28-12-2026. La numeración es la del curso antiguo: su 5.3 es hoy la 5.3 y la 5.4. «Corregir» se refiere a la frase vieja; la fuente es la que vale. No se han vuelto a abrir al cerrar.

| Qué se comprobaba | Qué dice la fuente | Lección | Fuente | Veredicto | Caduca |
|---|---|---|---|---|---|
| CMC consulta a las plataformas cada minuto | «Every minute, the various exchanges are queried» | 1.1 | https://support.coinmarketcap.com/hc/en-us/articles/360043395752 | Correcto | años |
| CMC nació en 2013 | «Founded in 2013»; «May 2013 CMC goes live» | 1.1 | https://coinmarketcap.com/about/ | Correcto | no caduca |
| Binance anunció la compra el 2-04-2020 | «officially announced the acquisition to Cointelegraph on April 2»; The Block: cerrada el 31 de marzo | 1.1 · m1-03 | https://cointelegraph.com/news/binance-announces-coinmarketcap-acquisition-cz-gives-the-scoop | Correcto | no caduca |
| CMC seguiría siendo independiente y Binance no influiría | «Binance has no bearing on CoinMarketCap rankings» (CZ) | 1.1 | https://cointelegraph.com/news/binance-announces-coinmarketcap-acquisition-cz-gives-the-scoop | Correcto | no caduca |
| Binance es el mayor exchange por volumen | API de CoinGecko, 24 h: Binance 63.556 BTC; Bybit 20.465; Gate 18.197 (entre los 20 primeros por Trust Score) | 1.1 | https://api.coingecko.com/api/v3/exchanges | Correcto, escribir «al contado» y con fecha | meses |
| Liquidity Score de CMC, de 0 a 1.200 | Metodología: «0 - 1,200». Texto de ayuda en la ficha: «between 0 to 1,000 (in most cases)» | 1.1 · 3.3 · f-27 | https://support.coinmarketcap.com/hc/en-us/articles/360043836931 | Correcto según la metodología; las dos páginas de CMC no coinciden | meses |
| Trust Score de CoinGecko en verde, amarillo o rojo | «Effective March 3, 2026 — the trust_score field (previously green, yellow, or red) now returns null» | 1.1 · 3.2 · 3.3 | https://docs.coingecko.com/changelog.md | CORREGIR: retirado para los pares en los datos; solo queda la nota 1-10 de los exchanges | ya caducó |
| Web hermana DexScan | «CMC launches on-chain data tool — DexScan» (ago. 2022) | 1.1 | https://coinmarketcap.com/about/ | Correcto | año |
| Web hermana GeckoTerminal | La documentación habla de «GeckoTerminal» como su lista de redes y DEX | 1.1 | https://docs.coingecko.com/reference/dexes-list.md | Correcto | año |
| No venden criptomonedas; no son «tienda» | «You can buy and sell Solana-based and BNB Smart Chain-based on-chain tokens directly on CoinMarketCap by using DEX Mode»; «NOT an exchange itself, nor is it a wallet» | 1.1 · m1-01 | https://support.coinmarketcap.com/hc/en-us/articles/360013803852 | CORREGIR | ya caducó |
| Los botones «Comprar» son publicidad o afiliación | CMC: «This page may contain affiliate links»; pero el botón Trade/DEX Mode opera desde la propia ficha | 1.1 · m1-05 | https://coinmarketcap.com/legal/affiliate-disclosure/ | CORREGIR: ya no todos son un anuncio | ya caducó |
| Viven de publicidad, afiliación, patrocinio y API | Aviso de afiliados + planes de API + CMC Priority + Boost. La FAQ dice que cerró su antiguo «Affiliate Program» con exchanges | 1.1 | https://coinmarketcap.com/faq/ | Correcto en CMC, incompleto | año |
| Etiqueta «Sponsored» o «Ad» | Cadenas «Sponsored» en la página de CMC | 1.1 | https://coinmarketcap.com/ | Correcto en CMC; No confirmado en CoinGecko | meses |
| Los textos los suele mandar el proyecto | Panel de auto-declaración para «self-reported circulating supply and tags»; «Update Token Info» | 1.1 · m1-06 | https://support.coinmarketcap.com/hc/en-us/articles/360043396252 | Correcto en CMC, con matiz: revisa los cambios no automáticos | año |
| Datos de las plataformas | «CMC only accepts price data from integrated exchanges» | 1.1 · f-01 | https://support.coinmarketcap.com/hc/en-us/articles/360043395752 | Correcto | años |
| Estar en la lista es cumplir unos requisitos de datos | «the majority of assets are now listed automatically»; «Verification does not guarantee project quality» | 1.1 · f-02 · m1-02 | https://support.coinmarketcap.com/hc/en-us/articles/360043659351 | CORREGIR: hay niveles (Unverified, Verified, Preview/Untracked, Tracked, Inactive) y la mayoría entra sola | ya caducó |
| Las dos webs usan una media ponderada por volumen | CMC, dos páginas distintas: «volume-weighted average» (Market Data, ago. 2026) y «algorithm that factors the trustability» (Price, jul. 2026) | 1.2 · m1-08 | https://support.coinmarketcap.com/hc/en-us/articles/360034116491 | Correcto en CMC | año |
| Un asterisco: precio excluido por no ser de libre mercado | «does not seem indicative of a free market price» | 1.2 · m1-10 · f-05 | https://support.coinmarketcap.com/hc/en-us/articles/360043395752 | Correcto | año |
| Dos asteriscos: excluido por no cobrar comisión o pagar por operar | Price: así. Volume (ago. 2026): «Pairs are excluded only when they trigger clear statistical anomalies» | 1.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043395912 | CORREGIR: su página más reciente ha cambiado el criterio | ya caducó |
| Tres asteriscos: valor atípico | «significant outlier» | 1.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043395752 | Correcto | año |
| Solo precios con mercado detrás, para que nadie infle el ranking | «allows projects to manipulate market cap (and rank) by hardcoding artificial prices» | 1.2 · m1-11 | https://support.coinmarketcap.com/hc/en-us/articles/360043395752 | Correcto | año |
| Las dos calculan en dólares y convierten a euros | «Any conversion into other fiat currencies (for example, EUR) is converted from the USD price» | 1.2 | https://support.coinmarketcap.com/hc/en-us/articles/360034116491 | Correcto en CMC; No confirmado en CoinGecko | años |
| Las dos webs no dan el mismo precio de bitcoin | 28-12, mismo rato: CMC 49.190 $; CoinGecko 49.195 $ | 1.2 | https://api.coingecko.com/api/v3/coins/bitcoin | Correcto: 0,01 % en BTC | instantáneo |
| La portada ordena por capitalización | «coins are ranked by their Circulating Market Cap» | 1.3 · m1-13 | https://support.coinmarketcap.com/hc/en-us/articles/360043396252 | Correcto | años |
| Columnas: #, precio, 1 h, 24 h, 7 d, capitalización, volumen, circulante, 7 días | Portada de CMC: además «Sentiment»; tarjetas de Fear & Greed, CMC20, Altcoin Season, ETF Flows, Trending | 1.3 | https://coinmarketcap.com/ | CORREGIR: falta la columna «Sentiment» («Sentimiento») | meses |
| Botón de «personalizar» columnas | Hoy se llama «Columns» / «Columnas», junto a «Filters» / «Filtros» | 1.3 | https://coinmarketcap.com/es/ | CORREGIR el nombre | meses |
| Tres niveles de puesto en CMC | «rank eligibility falls into four distinct tiers»: Top 200, 201+, Unranked, Rehypothecated | 1.3 | https://support.coinmarketcap.com/hc/en-us/articles/360043836851 | CORREGIR: son cuatro | año |
| Sin puesto = sin capitalización verificada, ordenadas por volumen | «Unranked: Cryptoassets without verified market capitalization, sorted by 24-hour trading volume» | 1.3 · f-08 | https://support.coinmarketcap.com/hc/en-us/articles/360043836851 | CORREGIR para CoinGecko: ahí los tokens envueltos o en staking tampoco llevan puesto desde el 4-02-2026 | año |
| 24 h es una ventana móvil | «It is a rolling 24 hour period» | 1.3 · m1-14 | https://coinmarketcap.com/faq/ | Correcto | años |
| El FDV no aparece en la portada | Columnas por defecto de CMC sin FDV | 1.3 | https://coinmarketcap.com/ | Correcto en CMC; No confirmado en CoinGecko | meses |
| FDV o «Fully Diluted Market Cap» | La ficha de CMC lo llama «FDV» | 1.3 | https://coinmarketcap.com/currencies/bitcoin/ | Correcto; poner FDV primero | meses |
| El símbolo no es único | CMC avisa: «ticker match… could be a false positive»; usa UCID como identificador | 1.3 | https://support.coinmarketcap.com/hc/en-us/articles/360043659351 | Correcto | no caduca |
| Capitalización = precio × oferta circulante | «Market Cap = Price X Circulating Supply» | 2.1 · m2-02 | https://coinmarketcap.com/faq/ | Correcto | no caduca |
| Beta a 1 € se colocaría «entre las mayores monedas del mundo» | 400.000 M€ hoy: solo bitcoin sería mayor (ETH: 192.700 M$) | 2.1 | https://api.coingecko.com/api/v3/coins/markets | Correcto y se queda corto: sería la segunda | semanas |
| «bitcoin a decenas de miles de euros» | 49.195 $ ≈ 46.000 € | 2.1 | https://api.coingecko.com/api/v3/coins/bitcoin | Correcto | meses |
| 5 billones de euros, «del orden de todo el mercado cripto junto» | Total: 1,785 billones $ ≈ 1,67 billones €. Son 3,0 veces el mercado | f-11 | https://api.coingecko.com/api/v3/global | CORREGIR | ya caducó |
| Definición de circulante | «best approximation of the number of assets that are circulating in the market and in the general public's hands» | 2.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043396252 | Correcto | años |
| Definición de total | «total amount of coins in existence right now, minus any coins that have been verifiably burned» | 2.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043396252 | Correcto | años |
| Definición de máxima | Metodología actual añade «minus any coins that have been verifiably burned» | 2.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043396252 | CORREGIR: añadir que descuenta lo quemado | año |
| Circulante ≤ total ≤ máxima, «siempre» | CMC da UNI con máxima «--»; ETH «∞» | 2.2 · f-12 | https://coinmarketcap.com/currencies/uniswap/ | Correcto cuando las tres existen | no caduca |
| Circulante no es desbloqueado | «Circulating Supply is not Unlocked Supply» | 2.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043396252 | Correcto. Añadir «Unlocked Mkt Cap»: TRUMP 271,6 M$ frente a 608,2 M$ desbloqueada | año |
| Lo de equipo e inversores «no suele» contar aunque esté desbloqueado | «generally not regarded as circulating, regardless of whether they are unlocked» | 2.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043396252 | Correcto | año |
| CoinGecko resta a la total lo bloqueado | Desglose de oferta: total − carteras no circulantes (UNI: Timelock, 30,4 %) | 2.2 | https://docs.coingecko.com/reference/coins-id-supply-breakdown.md | Correcto | año |
| Las dos webs dan circulantes distintas | UNI: CMC 621,3 M; CoinGecko 605,3 M. HYPE: 249,8 M frente a 235,0 M | 2.2 | https://api.coingecko.com/api/v3/coins/uniswap | Correcto con dos ejemplos reales | semanas |
| Bitcoin: 95 % circula | CMC: 20,13 M de 21 M = 95,86 % | 2.2 | https://coinmarketcap.com/currencies/bitcoin/ | Correcto | años (sube despacio) |
| Sin máxima: vacío o infinito | ETH «∞»; UNI «--» en CMC y 1.000 M en CoinGecko | 2.2 | https://coinmarketcap.com/currencies/ethereum/ | Correcto | año |
| Interrogante en CMC = oferta no verificada | «we have not sufficiently verified the circulating supply» | 2.2 · m2-08 | https://coinmarketcap.com/faq/ | Correcto; no vi el icono pintado | meses |
| «En las dos» hay etiqueta «declarada por el proyecto» | CMC: «Self-reported circulating supply»; en español «Suministro circulante auto reportado» (MANTRA old, 28-12) | 2.2 · f-14 | https://coinmarketcap.com/currencies/mantra/ | CORREGIR: solo consta en CMC, y con ese nombre | meses |
| CMC no publica cifra verificada sin que volumen y liquidez cuadren | «commensurate with the notional market cap/rank»; mínimo orientativo de 3 exchanges | 2.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043396252 | Correcto | año |
| CMC: FDV = oferta máxima × precio | «price x max supply. If max supply is null, FDMC = price x total supply» | 2.3 · f-17 | https://coinmarketcap.com/currencies/bitcoin/ | Correcto; ya se puede decir cuál es la «otra cifra»: la total | año |
| CoinGecko: FDV = precio × oferta total | BTC: FDV 990.010 M$ = su capitalización, con máxima de 21 M | 2.3 · f-17 | https://api.coingecko.com/api/v3/coins/bitcoin | Correcto. Ejemplo real: BTC da 1,03 billones $ en CMC y 0,99 en CoinGecko | año |
| Cuatro formas de capitalización, de mayor a menor | FDV, Minted, Unlocked, Circulating | 2.3 | https://support.coinmarketcap.com/hc/en-us/articles/360043836811 | Correcto | año |
| CoinGecko muestra capitalización ÷ FDV | Campo market_cap_fdv_ratio (UNI 0,69; BTC 1) | 2.3 | https://docs.coingecko.com/reference/coins-id.md | Correcto en los datos; no vi la ficha | meses |
| Tokens de 2024 con el cociente más bajo de los últimos años | «the lowest in the past three years»; 12,3 % | 2.3 | https://public.bnbstatic.com/static/files/research/low-float-and-high-fdv-how-did-we-get-here.pdf | Correcto: decir «tres años» y «12,3 %» | no caduca |
| 155.000 M$ por desbloquear entre 2024 y 2030 | «approximately US$155B worth of tokens will be unlocked from 2024 to 2030» (datos de Token Unlocks) | 2.3 | https://public.bnbstatic.com/static/files/research/low-float-and-high-fdv-how-did-we-get-here.pdf | Correcto; citar ya el PDF, no la prensa | cifra fechada |
| Keyrock: más de 16.000 desbloqueos; 90 % presiona a la baja | «90% of unlocks create negative price pressure, regardless of size or type» | 2.4 · m2-15 | https://keyrock.com/from-locked-to-liquidity-what-16000-token-unlocks-teach-us/ | Correcto | no caduca |
| Los del equipo son los peores | «Team unlocks trigger the worst crashes (-25%)» | 2.4 | https://keyrock.com/from-locked-to-liquidity-what-16000-token-unlocks-teach-us/ | Correcto. El −25 % SÍ está en el original (el informe decía que solo en prensa) | no caduca |
| «la oferta nueva pesa» en general | «Ecosystem development unlocks… positive effects (+1.18% on average)»; la caída empieza ~30 días antes | 2.4 | https://keyrock.com/from-locked-to-liquidity-what-16000-token-unlocks-teach-us/ | CORREGIR por omisión: añadir la excepción y los 30 días | no caduca |
| «Lo que importa de un desbloqueo es su tamaño respecto a lo que se negocia» | El estudio no lo mide: ve poca relación con el tamaño más allá de 7 días y mucho con la frecuencia | 2.4 | https://keyrock.com/from-locked-to-liquidity-what-16000-token-unlocks-teach-us/ | Discutible: presentarlo como criterio del curso | no caduca |
| Las dos webs muestran calendario y reparto | CMC: página «Token Unlocks» / «Desbloqueos de tokens» con Unlock Progress, Next Unlock y fecha; bloque en cada ficha | 2.4 | https://coinmarketcap.com/token-unlocks/ | Correcto en CMC, con cobertura mínima (~600 activos según CMC); No confirmado en CoinGecko | meses |
| CMC: volumen total al contado declarado en 24 h | «total spot trading volume reported by all exchanges over the last 24 hours» | 3.1 | https://support.coinmarketcap.com/hc/en-us/articles/360043395752 | Correcto | año |
| El volumen cuenta cada compraventa una vez | En el total del mercado: «any market pairs with a cryptoasset on both sides… are essentially double-counted» | 3.1 · f-21 | https://support.coinmarketcap.com/hc/en-us/articles/360034116491 | Correcto por moneda; añadir el matiz del total | año |
| «Vol/Mkt Cap (24h)» | Etiqueta actual; en español «Vol./Cap. de mercado (24 h)» | 3.1 | https://coinmarketcap.com/currencies/bitcoin/ | Correcto | meses |
| Grandes: pocos puntos al día; stablecoins, mucho más | BTC 1,5 %; ETH 2,9 %; USDT 13,6-16 %; mediana de las 250 primeras 1,7 % | 3.1 | https://api.coingecko.com/api/v3/coins/markets | Correcto | meses |
| «Grande y dormida», 0,05 % | Ejemplo real: LEO, puesto 11, 8.230 M$ y 0,69 M$ de volumen = 0,008 % | 3.1 | https://coinmarketcap.com/currencies/unus-sed-leo/ | Correcto, ahora con caso real | meses |
| Bitwise: 81 plataformas, ~95 % falso, 273 M$ reales | «We've collected data from 81 exchanges»; «Actual Volume: $273M» | 3.2 · m3-06 | https://www.sec.gov/comments/sr-nysearca-2019-01/srnysearca201901-5164833-183434.pdf | Correcto como afirmación de Bitwise | no caduca |
| (lo que el curso calla de Bitwise) | La SEC lo rechazó: «has not established that it has in fact identified the real bitcoin market» | 3.2 | https://www.sec.gov/files/rules/sro/nysearca/2019/34-87267.pdf | CORREGIR por omisión | no caduca |
| Cobraban de 1 a 3 millones por listar | «$1 million for a reasonably regarded token, to $3 million»: cita de Autonomous Next, abril de 2018 | 3.2 | https://www.sec.gov/comments/sr-nysearca-2019-01/srnysearca201901-5164833-183434.pdf | Discutible: es una cita de terceros sobre 2018, no un dato medido | no caduca |
| El 5 % restante funcionaba de forma ordenada | «significantly smaller, more orderly, and more regulated» | 3.2 | https://www.sec.gov/comments/sr-nysearca-2019-01/srnysearca201901-5164833-183434.pdf | Correcto (lo dice el solicitante del fondo) | no caduca |
| Cong et al.: 29 exchanges, más del 70 % en no regulados | «averaged over 70% of the reported volume»; 77,5 % de media | 3.2 · m3-07 | https://arxiv.org/pdf/2108.10984 | Correcto | no caduca |
| Management Science, 2023 | Vol. 69(11), 6427-6454, noviembre de 2023 | 3.2 | https://doi.org/10.1287/mnsc.2021.02709 | Correcto | no caduca |
| Datos «de 2018 a 2019» | Cong: desde el 9 de julio de 2019. Bitwise: marzo de 2019 | 3.2 | https://arxiv.org/pdf/2108.10984 | CORREGIR: los dos son de 2019 | no caduca |
| «Regulados» | Definición del estudio: licencia del estado de Nueva York | 3.2 | https://arxiv.org/pdf/2108.10984 | Discutible: decirlo | no caduca |
| Chainalysis: 2.570 M$ en 2024, «entre el 0,035 % y el 0,046 % del volumen de los DEX» | 704 M$ (0,035 %) + 1.870 M$ (0,046 %); los porcentajes son «in November 2024», de dos métodos, y solo Ethereum, BNB y Base; la suma es «upper bound» | 3.2 | https://www.chainalysis.com/blog/crypto-market-manipulation-wash-trading-pump-and-dump-2025/ | CORREGIR: el curso copia el resumen equivocado de CMC | no caduca |
| El wash trading está prohibido en los mercados regulados (y en cripto «era corriente») | MiCA, art. 91: «Ninguna persona podrá manipular o intentar manipular el mercado»; aplicable desde el 30-12-2024 | 3.2 | https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32023R1114 | CORREGIR por omisión: en la UE ya está prohibido también en cripto | años |
| CMC excluye (**) los pares sin comisión | Ver 1.2: dos páginas de CMC se contradicen | 3.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043395912 | CORREGIR | ya caducó |
| Indicador de confianza: alta > 75, moderada 50-75, baja < 50 | «High >75% · Moderate 50% - 75% · Low <50%» | 3.2 · m3-09 | https://support.coinmarketcap.com/hc/en-us/articles/360044481772 | Correcto | año |
| El indicador aparece par por par | Es el COLOR de la cifra de volumen: «The color represents the Confidence Indicator» | 3.2 | https://coinmarketcap.com/currencies/bitcoin/ | CORREGIR: no es una columna | meses |
| Volumen ajustado de CMC | «excluding markets with no fees and transaction mining»; lo excluido de la moneda sí cuenta en el total del exchange | 3.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043395912 | Correcto | año |
| La liquidez es mucho más difícil de fingir | Argumento de diseño de las webs | 3.2 | https://support.coinmarketcap.com/hc/en-us/articles/360043836931 | Discutible: más cara, no imposible (órdenes que se cancelan, art. 91.3 b MiCA) | — |
| Señal: casi todo en una plataforma desconocida | En CoinGecko el par con más volumen de BTC hoy es CoinUp.io (2.475 M$); Binance es el 6.º (699 M$). BloFin: 1.329 M$ de volumen y 0,26 M$ a −2 % | 3.2 | https://api.coingecko.com/api/v3/coins/bitcoin/tickers?depth=true | Correcto, con caso real; enlaza con la retirada del Trust Score | días |
| Profundidad ±2 % | «Capital required to reduce the price by 2%»; en CMC es UNA columna: «+2% / -2% Depth» («Profundidad de +2% / -2%») | 3.3 · m3-11 | https://coinmarketcap.com/es/currencies/uniswap/ | Correcto; ajustar a una columna | meses |
| Spread como columna | CoinGecko lo da por par en la API; en CMC no lo encontré en los textos de la tabla | 3.3 | https://docs.coingecko.com/reference/coins-id-tickers.md | CORREGIR: no prometerlo en las dos | meses |
| Liquidity Score: 100-10.000 $; hasta 200.000 $; 0 si < 100 $ | «prioritizing the slippage of orders in the range of $100 to $10,000» | 3.3 | https://support.coinmarketcap.com/hc/en-us/articles/360043836931 | Correcto | año |
| La frase de los 50 bitcoins | «an average crypto investor will not be trading in 50 BTC orders» | 3.3 | https://support.coinmarketcap.com/hc/en-us/articles/360043836931 | Correcto | año |
| El Trust Score del exchange, de 1 a 10 | API: Coinbase 10, Kraken 10, OKX 10, Binance 10… Bybit 9 | 3.3 | https://api.coingecko.com/api/v3/exchanges | Correcto | año |
| «Confianza alta o Trust Score en verde» | Ver retirada | 3.3 · 3.2 | https://docs.coingecko.com/changelog.md | CORREGIR en columnas, comprobación 4, ejercicio y 5.3 | ya caducó |
| Tabla de slippage por fracción de profundidad | Sin fuente | 3.4 | https://support.coinmarketcap.com/hc/en-us/articles/360043836931 | Discutible: presentarla como regla propia aproximada | — |
| La profundidad es una foto | «refresh the Liquidity Scores every 2 hours»; otra página: muestreo aleatorio en 24 h | 3.4 | https://support.coinmarketcap.com/hc/en-us/articles/360043836931 | Correcto | año |
| La categoría la asigna la web, a menudo a propuesta del proyecto | CMC: etiquetas «self-reported» y «verified»; solo las verificadas salen en las páginas de categoría | 4.1 | https://support.coinmarketcap.com/hc/en-us/articles/360045595471 | CORREGIR: distinguir las dos | año |
| Avisos arriba (migración, hackeo) | MANTRA (old): «has rebranded… undergone a 1:4 swap»; WLD: aviso sobre los titulares | 4.1 | https://coinmarketcap.com/currencies/mantra/ | Correcto con ejemplo real | meses |
| Panel de estadísticas | CMC añade: Unlocked Mkt Cap, Liq/Mkt Cap, Holders, TVL, Market Cap/TVL, Treasury Holdings, Rating (CertiK), UCID, Profile Score, CMC AI | 4.1 | https://coinmarketcap.com/currencies/official-trump/ | CORREGIR: incompleto | meses |
| TVL y capitalización ÷ TVL | UNI: TVL 2.670 M$, cociente 1,05 (CMC) y 1,02 (CoinGecko) | 4.1 | https://coinmarketcap.com/currencies/uniswap/ | Correcto | meses |
| Las estrellas son la media simple de varias empresas | En las ocho fichas vistas: «Rating (CertiK)». Texto: «provided by CertiK Skynet… does not represent the opinion of CoinMarketCap». La página «Aggregate Rating» sigue publicada | 4.1 · m4-02 | https://coinmarketcap.com/currencies/bitcoin/ | CORREGIR: hoy es la nota de una sola empresa | ya caducó |
| 80, 70, 60 → 70 → 3,5 estrellas | «70/100 = 3.5 stars out of 5» | 4.1 | https://support.coinmarketcap.com/hc/en-us/articles/13822353418139 | Correcto en la metodología, pero ya no se ve así | ya caducó |
| Repositorio de código en la ficha | CoinGecko dejó de actualizar los datos de comunidad y desarrollo (28-08-2026) | 4.1 | https://docs.coingecko.com/changelog.md | Correcto si se abre el enlace; no fiarse de contadores de la web | año |
| Usar los enlaces de la ficha es más seguro | El 20-06-2025 la portada de CMC mostró una ventana maliciosa: «triggered malicious code through an API call, resulting in an unexpected pop-up» | 4.1 | https://coinmarketcap.com/community/post/362517490 | CORREGIR por omisión | no caduca |
| Fórmula del ATH de CoinGecko | UNI: (44,92 − 4,53) ÷ 44,92 = 89,9 %; la API da −89,92 % | 4.2 | https://api.coingecko.com/api/v3/coins/uniswap | Correcto | no caduca |
| Máximo y mínimo con fecha y distancia | BTC: CMC 126.198,07 $ (−60,89 %); CoinGecko 126.080 $. Mínimo: CMC 0,04865 $ (2010); CoinGecko 67,81 $ (2013) | 4.2 | https://coinmarketcap.com/currencies/bitcoin/ | Correcto; añadir que los mínimos no coinciden porque el histórico empieza en fechas distintas | hasta nuevo máximo |
| «Muchas no vuelven nunca» | 28-12: 90 de las 250 primeras están más de un 90 % bajo su máximo; 67, más de un 95 % | 4.2 | https://api.coingecko.com/api/v3/coins/markets | Discutible: dar el dato fechado | semanas |
| La dirección de contrato identifica | «unique contract addresses» como base del recuento de CMC | 4.3 · m4-09 | https://support.coinmarketcap.com/hc/en-us/articles/360043659351 | Correcto | no caduca |
| Apartado «Contratos» o «Contract» | CMC: «Contracts» / «Contratos» | 4.3 | https://coinmarketcap.com/es/currencies/uniswap/ | Correcto en CMC | meses |
| Una moneda en varias redes | UNI: 16 redes en CoinGecko | 4.3 | https://api.coingecko.com/api/v3/coins/uniswap | Correcto | meses |
| Las dos tratan aparte los envueltos | CMC: nivel «Rehypothecated crypto». CoinGecko: «market_cap_rank returns null for rehypothecated tokens» desde el 4-02-2026 | 4.3 · m4-12 | https://docs.coingecko.com/changelog.md | Correcto; dar el nombre que usan | año |
| El reparto entre direcciones se mira en el explorador | Hoy la propia ficha de CMC trae «Holders» y «Top Holders» («Titulares») | 4.3 | https://coinmarketcap.com/currencies/official-trump/ | CORREGIR: también está en la ficha, con redes que faltan (aviso en WLD) | meses |
| Herramientas que avisan de honeypots | CMC: «suspected honeypots, rug pulls, or fakes — are automatically screened» | 4.3 | https://support.coinmarketcap.com/hc/en-us/articles/360013803852 | Correcto | año |
| El ranking no enseña muertas | CMC tiene «Inactive Listing»; «will automatically be delisted after the grace period» | 4.4 | https://support.coinmarketcap.com/hc/en-us/articles/360043659351 | Correcto; añadir que la ficha inactiva puede seguir en línea | año |
| «miles de monedas» en el ranking | CMC anuncia 69,6 M de criptos; CoinGecko, 20.530 activas | 4.4 | https://api.coingecko.com/api/v3/global | Discutible: explicar que CMC cuenta direcciones de contrato de DEX | semanas |
| Capitalización total = suma | «sum of all individual cryptoasset market capitalizations that meet the requirements» | 5.1 | https://support.coinmarketcap.com/hc/en-us/articles/360043836811 | Correcto | año |
| Los totales de las dos no coinciden | CMC 1,79; CoinGecko 1,785 billones $: hoy casi iguales | 5.1 | https://api.coingecko.com/api/v3/global | Correcto pero la diferencia es mínima | diario |
| Dominancia e inclusión de stablecoins | «it includes tokens and stablecoins» | 5.1 · m5-03 | https://coinmarketcap.com/charts/bitcoin-dominance/ | Correcto. Hoy 55,5 % (CMC) y 55,4 % (CoinGecko) | diario |
| Temporada de altcoins: 75 % de 100, 90 días; 25 % o menos | «If only 25% or fewer outperform Bitcoin, it is Bitcoin Season… scaled from 1 to 100 and refreshed on a daily basis» | 5.1 · m5-05 | https://coinmarketcap.com/charts/altcoin-season-index/ | Correcto. Hoy 38 (hace un mes, 62) | diario |
| «franja superior» con todos los datos | Sigue en la página (criptos, exchanges, cap., volumen, dominancia, gas, F&G); la portada enseña además tarjetas | 5.1 | https://coinmarketcap.com/ | Correcto | meses |
| Gas de Ethereum en la franja | «ETH Gas: 0.05 Gwei» | 5.1 | https://coinmarketcap.com/faq/ | Correcto | meses |
| Cinco componentes del índice de CMC | Precio (10 mayores), BVIV/EVIV a 30 días, put/call, SSR, datos propios | 5.2 · m5-08 | https://coinmarketcap.com/charts/fear-and-greed-index/ | Correcto | año |
| «Un sistema de ponderación complejo»; no publica los pesos | «Our index uses multiple data sets and a complex weighting system» | 5.2 · m5-08 | https://coinmarketcap.com/charts/fear-and-greed-index/ | Correcto | meses |
| Solo CMC publica índice de miedo y codicia | CoinGecko: «Introducing Crypto Fear & Greed Index» (28-10-2026) | 5.2 | https://docs.coingecko.com/changelog.md | CORREGIR: hoy lo tienen las dos y no coinciden (13 y 18) | ya caducó |
| El miedo extremo puede durar meses | CMC: 30 días seguidos en 13 o menos, con mínimo de 2 el 5-12-2026 | 5.2 · m5-09 | https://coinmarketcap.com/charts/fear-and-greed-index/ | Correcto con caso real | cifra fechada |
| Tendencias = lo más buscado y visitado | CMC: «Boosts can be purchased to raise a token's trending score»; pesan operaciones, precio, búsquedas y redes | 5.2 · m5-10 | https://coinmarketcap.com/currencies/bitcoin/ | CORREGIR: en CMC se puede pagar por subir | ya caducó |
| Tendencias en CoinGecko | «Top 15 trending coins (by most popular searches)… in the last 24 hours» | 5.2 · m5-10 | https://docs.coingecko.com/reference/trending-search.md | Correcto en CoinGecko | año |
| Volumen mínimo «bajo» en mayores subidas | CMC: «about $50,000». CoinGecko: «at least $50,000» | 5.2 | https://support.coinmarketcap.com/hc/en-us/articles/360016330912 | Correcto; ya se puede dar la cifra. CMC filtra además por Top 100 al abrir | año |
| Top gainers favorece a las menos líquidas | Con el filtro de hoy en CMC (Top 100) la primera sube un 8,6 % | 5.2 | https://coinmarketcap.com/gainers-losers/ | CORREGIR: explicar el filtro «Coins: Top 100» | meses |
| Recién listadas | CMC: «New» / «Añadidos recientemente» | 5.2 | https://coinmarketcap.com/new/ | Correcto | meses |
| Lista de seguimiento | «Watchlist» / «Lista de seguimiento»; sin cuenta se guarda en cookies del dispositivo | 5.3/5.4 | https://support.coinmarketcap.com/hc/en-us/articles/360016193951 | Correcto en CMC; añadir lo de las cookies | año |
| Cartera | «adding transaction details directly, by specifying on-chain addresses… or by logging in with support Exchanges» | 5.3/5.4 | https://support.coinmarketcap.com/hc/en-us/articles/27634136792859 | Correcto en CMC | año |
| No hace falta conectar wallet | Para mirar precios no; DEX Mode sí la pide: «Connect a supported wallet» | 5.3/5.4 | https://support.coinmarketcap.com/hc/en-us/articles/360013803852 | CORREGIR: avisar de que la web ahora ofrece conectarla | ya caducó |
| Cociente por debajo de 0,2 como alerta | 28-12: solo 8 de las 250 primeras con FDV | 5.3/5.4 | https://api.coingecko.com/api/v3/coins/markets | Discutible: umbral propio; es exigente y útil, decirlo | semanas |
| (no está) En español CMC escribe «990,51B $» y «$1.79T» | B = miles de millones; T = billones españoles | Falta | https://coinmarketcap.com/es/ | AÑADIR | meses |
| (no está) Pagar para acelerar la ficha | CMC Priority: servicio de pago; «we do not accept payment for rank-related updates» | Falta | https://support.coinmarketcap.com/hc/en-us/articles/16945563933723 | AÑADIR | año |
| (no está) Interés abierto a un solo lado | CMC desde el 29-05-2026; CoinGecko desde el 10-11-2026 | Falta | https://docs.coingecko.com/changelog.md | AÑADIR solo si se tocan derivados | no caduca |

## 5 · Aurora y sus tres monedas

Aurora y Brisa son inventadas. No se añaden datos suyos sin pasar por aquí.

| | UNI | LEO | Brisa (inventada) |
|---|---|---|---|
| Precio | 4,23 € | 8,36 € | 0,08 € |
| Capitalización | 2.561 M€ | 7.691 M€ | 12 M€ |
| Circulante | 605,3 M | 919,9 M | 150 de 1.000 M |
| Capitalización ÷ FDV | 0,69 | 0,93 | 0,15 |
| Volumen ÷ capitalización | 7,7 % | 0,009 % | 30 % (82 % en una plataforma) |
| Profundidad a −2 % | 640.900 $, Binance | 9.560 $, Bitfinex | 900 € |
| Bajo su máximo | 88,7 % | 13,6 % | 87,5 % |
| Dónde se negocia | Las dos mayores, 22 % | CoinUp.io y GroveX, 86 % | Plataforma Z, 82 % |
| Con 600 € | Pasa, 0 señales | Hoy no: no para, 2 señales sin explicar | Para en el paso 5, 4 señales |

La Brisa del enlace del grupo es otro contrato y para en el paso 1. El 8-2-2027 salen 60 millones para el equipo.

## 6 · Qué revisar y cuándo

| Cuándo | Qué | Dónde |
|---|---|---|
| Cada tres meses | Nombres de campos, filtros, listas y notas de las dos webs; que honeypot.is siga siendo gratis | 1.3, 2.2, 3.3, 4.1, 4.3, 5.1, 5.2 |
| Abril de 2027 | Nueva edición del estudio de CoinGecko sobre monedas fallidas | 4.4 |
| Junio de 2027 | Fotos de UNI y LEO, y «Al día» en la ficha pública | 1.3 a 5.3, `cursos-seo.ts` |
| Cada año | Metodologías de CoinMarketCap y CoinGecko: FDV, oferta circulante, temporada de altcoins, índice de miedo | 1.2, 2.2, 2.3, 5.1, 5.2 |
| Nunca | Los exámenes: no llevan cifras vivas | — |

El 8-2-2027 no hay nada que revisar: el desbloqueo es de Brisa.

## 7 · No confirmado

- **Todo lo que solo está en la web de CoinGecko.** Pide verificación antibots y no se ha abierto. Afecta a su metodología y a sus preguntas frecuentes. Lo que usa el curso sale de su API y de su documentación.
- **El estudio de monedas fallidas (4.4):** 25,2 y 13,4 millones, 53,2 % y 86,3 %. Se leyó el 12-11-2026 para el informe del curso; hoy no se ha podido abrir. Las cuentas entre sus cifras cuadran.
- **Los botones del gráfico (4.2):** precio o capitalización, lineal o logarítmica. No se cargan sin navegador.
- **La etiqueta de Bitfinex** en la dirección de LEO y los cierres de ARB en Binance: los leyó quien escribió esas lecciones.
- **Quién autoriza a CoinUp.io y a GroveX.** Se ha mirado la lista europea, no la de Singapur ni la de Australia.
- **Por qué la ficha de LEO enseña la mitad de lo que suman sus pares.** Coincide con quitar CoinUp.io, pero CoinGecko no lo dice.
- **El emisor de LEO puede crear unidades en Ethereum sin tope en el código** (`issueTokens`, contrato `0xf17e…5672`), aunque GoPlus lo marca como no ampliable. El curso no lo cuenta, porque esa comprobación solo se pide en tokens pequeños. No cambia el resultado: LEO ya queda en «hoy no».
- **El texto exacto de la página de GoPlus.** Carga con programa y no se ha visto; su API sí responde.
- **Ninguna captura** de las dos webs en el curso. La revisión de partida ya lo señalaba.

## 8 · Lo aprendido para otros cursos

Propuesto para `CURSOS.md`, sin aplicar:

1. **Un ejemplo real se comprueba en la página, no en otro dato que se le parece.** Que dos webs den cifras distintas de UNI no quería decir que la suya fuera auto reportada.
2. **El `uso` de cada cuaderno nombra la lección intermedia donde se reabre**, y esa lección lo pide en su ejercicio.
3. **Una regla que se usa antes de su lección se enuncia en una frase**, con el número de la lección que la desarrolla.
4. **Un dato de mercado va siempre con su plataforma y su fecha.**
5. **Un ejemplo no enseña de paso una mala práctica.** Nuestro personaje no pulsa el enlace sospechoso.
6. **Con varias manos, se reparten también los nombres y las situaciones de los bancos**, no solo los de las lecciones.
7. **Una señal sin número no es una señal**, y la lista se prueba con el caso estrella del curso antes de darla por buena.
8. **Lo que un ejercicio pide y otra lección usa va a un cuaderno**, con su dato y su fecha.
9. **Una explicación modelo se comprueba como un dato.** La de LEO sonaba bien y era falsa.
10. **Si una moneda real es ejemplo, se dice quién la emite y dónde se negocia** antes de aplicarle las reglas.
11. **«Casi nadie» y «casi todo el mundo» son cifras sin fuente.**
