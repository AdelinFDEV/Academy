# Revisión · Curso «Bitcoin y DCA a largo plazo»

**Fecha:** 28-12-2026 · **Slug:** `bitcoin-y-dca` · **Patrón:** 1 → 2
**Estado:** reescrito en el repo, sin subir y sin commit. No se sube sin el «sí» del admin.

## 1 · Nota de calidad (CURSOS.md § 9)

**Partida: 10 de 20, con un 0 en fuentes que impedía publicar.** La nota nueva no se pone aquí: le toca a un revisor que no haya escrito el curso.

| Criterio | Antes | Qué fallaba | Qué se ha hecho |
|---|---|---|---|
| 1 · Promesa y objetivos | 1 | «Entender», «saber»: no se podían comprobar | Objetivos con un verbo que se puede comprobar |
| 2 · Temario | 1 | Se diseñaba el DCA antes de saber qué dinero usar | El diseño pasa al módulo 4, tras el dinero y el tope |
| 3 · Explicación | 1 | Percentil, mediana o dilución, sin explicar | Palabras corrientes y 37 términos enlazados a su ficha |
| 4 · Ejemplos y casos | 1 | Seis compras inventadas; ningún caso contado | Candela y Rubén, a precios reales; Mt. Gox y FTX con fechas |
| 5 · Práctica | 1 | Sin cuadernos; líneas del plan que nadie pedía | Ocho cuadernos que forman el plan |
| 6 · Fuentes y cifras | 0 | Ignoraba la caída que empezó en octubre de 2025 | Contada con precios de Bitstamp hasta el 27-12-2026 |
| 7 · Piezas visuales | 1 | Casi siempre las mismas | Gráficos, hitos, tablas y comparaciones |
| 8 · Exámenes | 1 | La correcta, la más larga en 32 de 40 | 170 preguntas nuevas, repartidas y con su tipo |
| 9 · Redacción | 2 | — | Se mantiene |
| 10 · Ficha pública | 1 | No había | Hecha en `cursos-seo.ts` |

## 2 · Qué fallaba

- **No nombraba la caída en curso,** la que está viviendo el alumno.
- **«Limita la pérdida a una cifra que elegiste»:** falso. Lo máximo que se pierde es todo lo puesto.
- **El tope no estaba definido:** unas veces era dinero puesto y otras, valor. El plan de ejemplo lo incumplía.
- **Daba por seguro lo que no lo es:** la vuelta de cada máximo, el fin del ciclo, quién perdió las claves.
- **Sin repaso, sin cuadernos y sin «Antes del examen»,** y con bancos de 15 y 40 preguntas.

## 3 · Qué se ha hecho

- 18 lecciones con el patrón 2: persona con un problema, error habitual con su coste, ejercicio y repaso.
- **La pieza final, «Tu plan de DCA»,** en ocho partes. La 2 se relee en 4.2; la 1 y la 2, en 6.1; todas, en 6.3.
- **Una sola versión de cada regla:** el tope son euros puestos; plan de 36 meses o más; el dinero con una fecha que no puede moverse no entra nunca; para un objetivo flexible, ocho años para empezar, contados desde la primera compra, y cinco o más por delante para seguir comprando; con el tope pasado se deja de comprar, y solo se empieza a vender si ese dinero no se puede perder; coste por debajo del 2 %; el peso solo sirve para vender; un cambio por miedo o por el precio espera un mes y lo que reduce un riesgo real se hace el mismo día.
- **Bancos nuevos:** 20 preguntas por módulo y 50 en el final, con claves `bd2-`.

**La lectura de un tirón**, con los módulos escritos por separado, encontró esto:

| Dónde | Qué chocaba | Cómo queda |
|---|---|---|
| 5.1, 5.3 y bd2-m5-01 | Que FTX pagara al valor de noviembre de 2022 solo estaba en prensa | Leída la resolución del juzgado: valora las deudas en dólares y a la fecha en que pidió la quiebra, el 11-11-2022. Se dice así |
| 5.1 | El uso del dinero de FTX, sin decir quién lo afirma | «Según la justicia de Estados Unidos» |
| 6.1 | El −41 % de Rubén parecía su peor momento | Dice que el 18-6-2022 perdía un 54 % |
| 6.1 | Volvía a cero «en abril de 2023» | En marzo: el primer cierre es el 17-3-2023 |
| 6.1 | La cuenta ajena se arreglaba solo sacando los bitcoins | Primero contraseñas y bloqueo, como en Seguridad cripto 6.1 |
| 6.1 | «Lo urgente se hace hoy», pero abrir otra cuenta tarda días | Se decide antes adónde irían |
| 6.1 y 3.3 | El mismo dato del Banco de Pagos Internacionales, dos veces en grande | Queda en 3.3; la 6.1 remite a él |
| 6.1 | La pregunta de repaso repetía bd2-m5-15 | Otra, sobre quién puede restar la pérdida |
| 6.2 | No cumplía lo que prometen 4.1 y 4.3: «sin fecha» y tope ya pasado | Apartado nuevo con las dos salidas |
| 6.2 | La misma pregunta del aviso falso, tres veces en dos lecciones | Cambiada por la de la autorización |
| 4.3 | Prometía la salida «en el módulo 6» y decía «casi siempre» | Cita la 6.2 y dice «más de ocho de cada diez» |
| 4.1 | «Casi todo este curso trata de cosas que no dependen de ti» | «El precio no depende de ti. Esto sí» |
| 2.2 | 68 % y 62,5 % para la misma caída, sin explicación | Una es en dólares y dentro del día; la otra, en euros y a cierre |
| 3.1 y 5.1 | La misma escena, Candela abre la aplicación, en cuatro lecciones | Queda en 2.1 y 6.1 |
| 5.3 | El ejemplo del cuaderno empezaba por «Candela:» | En primera persona, como los demás |

## 3 bis · La revisión de fuera (14 de 20) y qué se ha hecho

Un revisor que no había escrito el curso le dio **14 de 20**, sin ningún 0. La nota después de estos arreglos no se pone aquí: la da otro revisor nuevo.

| Lo que señaló | Cómo queda |
|---|---|
| La pregunta del piso (6.2) daba por buena una respuesta que el curso prohíbe | La correcta es sacarlo ya. Una sola regla del plazo en 4.1, 4.3, 6.2, 6.3 y los bancos |
| 36 meses más cinco años son ocho, y no se decía | La cuenta completa en 4.1 y 4.3, y qué hace quien tiene menos: no comprar con ese dinero |
| El fallo grave de bitcoin «espera un mes» (6.1) | Se deja de comprar el mismo día; el mes es solo para el miedo y el precio |
| El ejercicio del registro no se podía hacer sin plataforma | 5.1 lee una fila real, la de Bitstamp Europe S.A., como ejemplo y no como recomendación |
| Módulo 5 con dos lecciones; cartera, dirección y red sin definir | Lección nueva 5.2, «Pasar bitcoin a tu cartera». Los impuestos pasan a 5.3 |
| Lo escrito solo se releía el último día | La parte 2, en 4.2 y 6.1; la parte 1, en 6.1 |
| La regla por objetivo, sin cuenta ni examen | Cinco pasos en 6.2 y dos preguntas (bd2-m6-13 y bd2-f-46) |
| Teoría nueva en el módulo 6 | Fuera la tabla de la escala, que ya está resumida en 5.3 |
| Preguntas calcadas, por descarte o con dos respuestas | Cambiadas o rehechas en los bancos 1, 2, 4, 5, 6 y final |
| El plan de 6.3 repetía los ocho ejemplos; el Portfolio Adelin confundía | Solo lo que cambia o se junta; el aviso del Portfolio se ha quitado |
| Unos veinte nombres inventados | Cinco en las lecciones y dos en los exámenes |
| Fuentes sin nombrar, ciclos contados como cinco, redondeos | Corregidos en 1.1, 1.3, 2.1, 2.2, 2.3, 3.3, 4.2 y 5.1 |
| La ficha prometía de más y tenía ocho preguntas | Promesa ajustada y siete preguntas |

**No se ha cambiado tal cual una cosa:** los «cinco años antes» de la última compra siguen, pero explicados como tres de margen y dos de venta.

## 3 ter · La tercera revisión (17 de 20) y qué se ha hecho

| Lo que señaló | Cómo queda |
|---|---|
| El precio del 27-12-2026 no era el cierre: se tomó con el día abierto | 46.043,68 €. Comparada la serie entera, en euros y en dólares: solo cambiaba ese día. Recalculadas las lecciones, los gráficos, la ficha de los personajes y esta hoja |
| FTX: «menos de una quinta parte» y dos grupos de clientes mezclados | Sin fracción: cobraron según el valor de 2022, no su bitcoin. Separados el 120 % de las cantidades pequeñas y el 96 % de los demás clientes internacionales |
| Ocho años contra cinco para quien ya compra | Ocho para empezar, cinco o más para seguir: 4.1, 4.3, 6.3, bd2-m4-03 y bd2-f-26 |
| «No vendas hoy» (4.3) contra «empiezas este mes» (6.2) | Una pregunta: ¿puedes perder todo lo puesto? Igual en las dos y en bd2-m4-19 |
| Nadia pasaba de su tope | Tope de 2.250 €: 15 compras de 150 € |
| El margen de tres años no cubre 2013 | 4.1 lo dice: casi 39 meses |
| Falsas flojas, preguntas sobre algo no explicado y casi repetidas | Cambiadas en los bancos 1 a 6 y final; el repaso de 3.1, nuevo |
| Sin señales en 6.1, sin ejemplo en 2.1, sin el cómo en 5.2 | Añadidos |
| 4.3, 5.3 y 6.2, cargadas | Fuera la comparación por semanas, el gráfico del precio medio y varios avisos repetidos |

**Se deja como estaba:** los tipos de lección, la hoja aparte con los importes (por privacidad) y los porcentajes de 12 y 24 compras, que varían una o dos décimas según cómo se traten los días 29 a 31.

## 4 · Hoja de datos

Los que usa el curso. «Leído» es si se abrió el original; «cálculo», que sale de la serie de precios o de una cuenta propia. Leído todo entre el 27 y el 28-12-2026.

| Dato | Lección | Fuente | Leído | Caduca |
|---|---|---|---|---|
| Documento de bitcoin publicado el 31-10-2008 | 1.1 | https://www.metzdowd.com/pipermail/cryptography/2008-October/014810.html | Sí | no caduca |
| Tiene nueve páginas | 1.1 | https://bitcoin.org/bitcoin.pdf | Sí | no caduca |
| La red arranca en enero de 2009 | 1.1 | https://mempool.space/api/block-height/0 | Sí | no caduca |
| Dos fallos graves, en 2010 y 2013, corregidos en horas | 1.1, 1.2 | https://raw.githubusercontent.com/bitcoin/bips/master/bip-0050.mediawiki · https://en.bitcoin.it/wiki/Value_overflow_incident | Sí | no caduca |
| Miles de ordenadores guardan la lista | 1.1, 1.3 | https://bitnodes.io/api/v1/snapshots/latest/ | Sí | cada día |
| Un bloque cada diez minutos | 1.1, 1.2 | https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/kernel/chainparams.cpp | Sí | no caduca |
| Tope de 21 millones | 1.2 | https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/consensus/amount.h | Sí | cambio de consenso |
| Halving cada 210.000 bloques | 1.2 | https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/validation.cpp | Sí | cambio de consenso |
| Halving del 28-11-2012 | 1.2, 2.3 | https://mempool.space/api/block-height/210000 | Sí | no caduca |
| Halving del 9-7-2016 | 1.2, 2.3 | https://mempool.space/api/block-height/420000 | Sí | no caduca |
| Halving del 11-5-2020 | 1.2, 2.3 | https://mempool.space/api/block-height/630000 | Sí | no caduca |
| Halving del 20-4-2024, 3,125 por bloque | 1.2, 2.3 | https://mempool.space/api/block-height/840000 | Sí | no caduca |
| Próximo halving, bloque 1.050.000 | 1.2 | https://mempool.space/api/blocks/tip/height | Sí | revisar cada seis meses |
| 20,13 millones creados (95,9 %), quedan menos de 900.000 | 1.2 | https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/validation.cpp | Sí | cada mes |
| Aviso europeo del 17-3-2022 | 1.3 | https://www.esma.europa.eu/press-news/esma-news/eu-financial-regulators-warn-consumers-risks-crypto-assets | Sí | no caduca |
| Aviso europeo del 6-10-2025 | 1.3 | https://www.eiopa.europa.eu/eu-supervisory-authorities-warn-consumers-risks-and-limited-protection-certain-crypto-assets-and-2025-10-06_en | Sí | no caduca |
| La SEC aprueba once ETF el 10-1-2024 | 1.3, 2.3, 5.1 | https://www.govinfo.gov/content/pkg/FR-2024-01-17/pdf/2024-00743.pdf | Sí | no caduca |
| Riesgo cuántico: cálculo de Google de marzo de 2026 | 1.3 | https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/ · https://raw.githubusercontent.com/bitcoin/bips/master/bip-0361.mediawiki | Sí | cada mes |
| Perder duele cerca del doble | 2.1, 6.1 | https://www.aeaweb.org/articles?id=10.1257/jel.20221698 | Resumen oficial | no caduca |
| Caída de 2011: 93 % | 2.2 | https://community-api.coinmetrics.io/v4/timeseries/asset-metrics (PriceUSD) | Cálculo | no caduca |
| Caída de 2013-15: 87 % en Bitstamp | 2.2 | https://www.bitstamp.net/api/v2/ohlc/btcusd/ | Cálculo | no caduca |
| Caída de 2017-18: 84 % | 2.2 | https://www.bitstamp.net/api/v2/ohlc/btcusd/ | Cálculo | no caduca |
| Caída de 2021-22: 78 % en dólares, de máximo a mínimo del día | 2.2 | https://www.bitstamp.net/api/v2/ohlc/btcusd/ | Cálculo | no caduca |
| Caída en marcha: de 126.272 $ a 40.782 $, 68 %; en euros, 62,5 % con cierres | 2.1, 2.2, 2.3 | https://www.bitstamp.net/api/v2/ohlc/btcusd/ · https://www.bitstamp.net/api/v2/ohlc/btceur/ | Cálculo | cada semana |
| Recuperar un máximo tardó de veinte meses a algo más de tres años | 2.2, 4.1, 4.3 | https://www.bitstamp.net/api/v2/ohlc/btcusd/ · https://community-api.coinmetrics.io/v4/timeseries/asset-metrics (PriceUSD) | Cálculo | no caduca |
| Un 10 % o más, varias veces al año; un 30 % o más, una o dos | 2.1 | https://community-api.coinmetrics.io/v4/timeseries/asset-metrics (PriceUSD) | Cálculo | cada año |
| El 73 % se descargó la aplicación con bitcoin por encima de 20.000 $ | 3.1 | https://www.bis.org/publ/work1049.pdf | Sí | no caduca |
| Vanguard: de golpe gana el 68 % | 3.2 | https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf | Sí | no caduca |
| Vanguard, mitad de los casos: 111.940 y 109.580 | 3.2 | https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf | Sí | no caduca |
| Vanguard, 5 % mejor: 139.453 y 131.012 | 3.2 | https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf | Sí | no caduca |
| Vanguard, 5 % peor: 82.947 y 85.906 o menos | 3.2 | https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf | Sí | no caduca |
| Banco de Pagos Internacionales: más de cuatro de cada cinco perdían comprando cada mes (simulación, 95 países) | 2.1, 3.3, 6.1 | https://www.bis.org/publications/bulletin-69-crypto-shocks-and-retail-losses.pdf | Sí | no caduca |
| Cada semana o cada mes: menos del 3 % de diferencia en ocho de cada diez periodos | 4.3 | https://www.bitstamp.net/api/v2/ohlc/btceur/ | Cálculo | no caduca |
| Fondo de 3 a 6 meses de gastos | 4.1 | https://clientebancario.bde.es/f/webcb/RCL/ActualidadEducacionFinanciera/EducacionFinanciera/QueSeHace/Actividades/02_Ahorro_y_objetivos.pdf | Sí | no caduca |
| Mt. Gox: quiebra de febrero de 2014 | 5.1 | https://www.mtgox.com/img/pdf/20140228-announcement_eng.pdf · https://www.mtgox.com/img/pdf/20140320-btc-announce.pdf | Sí | no caduca |
| FTX: 96 % (clientes internacionales) y 120 % (cantidades pequeñas) de lo reconocido, hasta marzo de 2026 | 5.1 | https://www.prnewswire.com/news-releases/ftx-recovery-trust-to-distribute-approximately-2-2-billion-to-creditors-in-fourth-distribution-on-march-31--2026--302717707.html | Sí | cada reparto |
| MiCA obliga a separar los activos de los clientes | 5.1 | https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32023R1114 | Sí | reforma de MiCA |
| No hay fondo que indemnice | 5.1 | https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32023R1114 | Sí | reforma de MiCA |
| Desde el 1-7-2026 solo prestan servicio las autorizadas | 5.1 | https://www.esma.europa.eu/sites/default/files/2026-12/ESMA74-1505669079-10896_Statement_warning_consumers_of_risks_of_using_unauthorised_crypto_providers.pdf | Sí | reforma de MiCA |
| Aviso de ESMA del 15-12-2026: comprobar el nombre legal | 5.1 | https://www.esma.europa.eu/sites/default/files/2026-12/ESMA74-1505669079-10896_Statement_warning_consumers_of_risks_of_using_unauthorised_crypto_providers.pdf | Sí | no caduca |
| Productos cotizados en Europa desde 2015 | 5.1 | https://coinshares.com/en/d/etp/factsheet/xbt-bitcoin-tracker-one | Sí | no caduca |
| Un producto europeo cobra un 0,15 % al año | 5.1 | https://www.ishares.com/uk/individual/en/products/337088/ishares-bitcoin-etp-ib1t | Sí | 1-1-2028 |
| Comprar y guardar no tributa | 5.3 | https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a33 | Sí | nueva ley |
| Pasar a tu cartera no tributa | 5.3 | https://petete.tributos.hacienda.gob.es/consultas/?num_consulta=V0648-24 | Sí | cambio de criterio |
| Cambiar por otra criptomoneda tributa | 5.3 | https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/monedas-virtuales/compra-venta-monedas-virtuales-tributacion-inversor.html | Sí | Manual 2026 |
| FIFO | 5.3, 6.2 | https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/monedas-virtuales/compra-venta-monedas-virtuales-tributacion-inversor.html | Sí | cambio de criterio |
| FIFO único entre plataformas | 5.3 | https://petete.tributos.hacienda.gob.es/consultas/?num_consulta=V1604-18 | Sí | cambio de criterio |
| Escala del 19 al 30 % | 5.3, 6.2 | https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a66 | Sí | nueva ley |
| La pérdida que sobra sirve cuatro años | 5.3 | https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a49 | Sí | nueva ley |
| País Vasco y Navarra tienen norma propia | 5.3, 6.2 | FIS-DATOS.md | Sesión de Fiscalidad | no caduca |
| FTX: deudas valoradas en dólares a 11-11-2022 | 5.1, 5.3 | http://www.deb.uscourts.gov/sites/deb/files/opinions/FTX%20Opinion%20and%20Order%20Digital%20Asset%20Estimation.pdf | Sí (resolución del 26-6-2024) | no caduca |
| Fundador de FTX, 25 años de cárcel; dinero de clientes desviado a Alameda | 5.1 | https://www.justice.gov/opa/pr/samuel-bankman-fried-sentenced-25-years-his-orchestration-multiple-fraudulent-schemes | No: la página no cargó; leído en el resumen del buscador | no caduca |
| Grayscale: el ciclo «resultará ser incorrecta» y posibles máximos en 2026 | 2.3 | https://www.theblock.co/news/markets/2025-12-02-grayscale-predicts-new-bitcoin-highs-381028 | La noticia, sí; el informe de Grayscale, no | no caduca |
| Recompra con criptomonedas: sin consulta publicada a 30-11-2026 | 5.3 | https://petete.tributos.hacienda.gob.es/consultas/ | En la revisión de Fiscalidad | si contesta la DGT |
| Registro europeo de empresas autorizadas: 441 filas; fila de Bitstamp Europe S.A. | 5.1 | https://www.esma.europa.eu/sites/default/files/2024-12/CASPS.csv (se llega desde la página de la ESMA sobre MiCA) | Sí, descargado el 28-12-2026 | cada semana |
| Aversión a la pérdida: 607 mediciones, media 1,955 (Brown, Imai, Vieider y Camerer, 2024) | 2.1 | https://www.aeaweb.org/articles?id=10.1257/jel.20221698 | El resumen, sí | no caduca |
| Todos los precios en euros | todas | https://www.bitstamp.net/api/v2/ohlc/btceur/ | Serie diaria, bajada otra vez el 28-12-2026, cierre a las 24:00 UTC, hasta el 27-12-2026 | cada día |

## 5 · Ficha de Candela y Rubén

Inventados los dos; los precios son reales. Cierre diario de Bitstamp en euros y un 1 % de comisión: cada compra de 75 € da 74,25 ÷ precio, a ocho decimales.

| | Candela | Rubén |
|---|---|---|
| Compras | 15 de 75 €, el día 2, desde el 2-10-2025 | 36 de 75 €, del 2-11-2021 al 2-10-2024 |
| Puesto | 1.125 € | 2.700 € |
| Bitcoin | 0,01674590 | 0,08812067 |
| Precio medio | 67.181 € | 30.640 € |
| Vale el 27-12-2026 (46.043,68 €) | 771,04 € (−31,5 %) | 4.057,40 € (+50,3 %) |
| Peor cierre | 5-12-2026: 668,19 € (−40,6 %) | 18-6-2022: −54,2 % |
| Otras fechas | 2-10-2026: 1.074,34 € | 2-12-2022: 620,36 € (−41 %); a cero el 17-3-2023; 6-10-2025: 9.367,84 € |
| De golpe el primer día | 498,65 € (−55,7 %) | 2.252,83 € (−16,6 %) |

- **El plan de Candela:** gasta 1.400 € al mes, fondo de 5.600 €, ahorro de 30.000 €. Tope de 3.000 € (10 %), 40 compras, la última el 2-1-2029. Quiere usarlo desde 2035 y puede esperar; 24 ventas, de enero de 2033 a diciembre de 2034. Aparato de 80 €, límite de 800 €.
- **Los demás, en las lecciones:** Lidia (2.3), Nadia (3.2, 4.2 y 4.3) y Celia (4.1). En los exámenes, solo Elena y Marcos. Rubén sin las compras de julio a diciembre de 2022 habría puesto 2.250 € y tendría 3.574 € el 2-10-2024 (6.1). La salida de 0,12 bitcoins (6.2) vende 0,005 bitcoins al mes durante 24 meses: 3.421 € desde noviembre de 2021 y 5.028 € desde enero de 2023.
- **Para recalcular:** baja la serie de Bitstamp en euros, suma las compras del día 2 y multiplica por el cierre de la fecha nueva. Si añades compras a Candela, cambian su precio medio, las compras pendientes (25 hoy) y las partes 3 y 4 de su plan.
- **Al cambiar un `ejemplo` de un cuaderno, mira la tabla de la 6.3:** cita algunos.

## 6 · Qué revisar, y cuándo

**Este curso lleva precios de diciembre de 2026 en casi todas las lecciones.** Todos llevan su fecha, así que no pasan a ser falsos, pero envejecen.

| Cuándo | Qué | Dónde |
|---|---|---|
| Bitcoin cierra por debajo de 39.901 €, o baja de 40.782 $ | La caída en marcha y el peor momento de Candela | 1.3, 2.1, 2.2, 2.3, 3.3, 4.1 |
| La caída pasa del 75 % desde el máximo (menos de unos 31.570 $) | «Cuatro veces» pasa a «cinco» | 1.1 y 6.3 (diagnóstico), 2.2, bd2-m2-06, bd2-m2-08 |
| Bitcoin supera 126.272 $ | La caída ha terminado: duración, tabla, gráfico y el ciclo | 2.1, 2.2, 2.3, 4.1, 6.1 |
| Cada tres meses | FTX, Mt. Gox (plazo: octubre de 2027), registro de la ESMA, comisión del producto cotizado | 5.1, bd2-m5-01 |
| Cada enero | Candela y Rubén a fecha nueva, recuento de caídas, bloque y bitcoins creados, planes de 12, 24 y 36 meses | Tabla de abajo |
| Antes de cada Renta | Escala del ahorro, FIFO y recompra | 5.3, 6.2, bancos 5, 6 y final |
| Hacia abril de 2028 | Halving | 1.2, 2.3, bancos 1, 2 y final |

Qué hay que tocar en cada lección al cambiar la fecha:

| Lección | Qué lleva |
|---|---|
| 1.1 | Tabla de Candela y Rubén; los 46 € de 0,001 bitcoins; los 771,04 € en juego |
| 1.2 | Bloque 981.900, 20,13 millones, 473 días; tabla entre el halving y hoy; los 33,24 € |
| 1.3 | Precio frente al día del halving; los 4.600 € de 0,1 bitcoins; avisos de los supervisores; párrafo cuántico |
| 2.1 | Apertura en diciembre de 2026, recuento de caídas y ejercicio con 39.901 € |
| 2.2 | **La primera que hay que tocar.** Fila de la quinta caída, los 323 $ de cada 1.000, línea del tiempo, gráfico de meses cayendo y volviendo, y el «por ahora» |
| 2.3 | Tabla de máximos tras cada halving, «no hubo nuevo máximo», pérdida de Lidia y el cuaderno de Candela |
| 3.1 | Precio medio de 67.181 €, −31,5 % y la compra dieciséis |
| 3.2 | Tabla de cada mes y de golpe, y las cuentas propias con bitcoin hasta diciembre de 2026 |
| 3.3 | −31,5 %, los 668 € y el porcentaje de planes que acabaron perdiendo |
| 4.1 | La venta del 5-12-2026 y «quien empezó en octubre de 2025 no lo ha hecho» |
| 4.2 | Lo puesto y lo que vale lo de Candela |
| 4.3 | Compras hechas y pendientes, gráfico de planes de 12, 24 y 36 meses y el peor plan (−38,7 %) |
| 5.1 | FTX, Mt. Gox, comisión del producto cotizado, la fila del registro y sus 441 filas |
| 5.2 | 771 € frente a su límite de 800 € |
| 5.3 | Las dos ventas al precio del 27-12-2026 y la recompra |
| 6.1 | Apertura, tabla de los dos, «no ha vuelto» y los 115 € |
| 6.2 | El peso del 2,6 % y el 19 % del ahorro |
| 6.3 | La tabla de lo que cambia Candela (cita sus cuadernos) y la explicación del diagnóstico |

En los bancos: bd2-m2-08 y las explicaciones de bd2-m2-12, bd2-m2-19 y bd2-m4-18. En el final, las que citan cuatro halvings y «diciembre de 2026».

## 7 · Lo que no está confirmado

- **La recompra con criptomonedas:** no hay consulta publicada. El curso da la lectura prudente y lo dice.
- **El informe original de Grayscale:** la web no dejó abrirlo. Se cita a The Block.
- **La nota del Departamento de Justicia sobre FTX:** no se pudo abrir el original. Conviene leerla a mano.
- **Fuera del curso por no estar confirmado:** los 3,7 millones de bitcoins perdidos, la frase de Gensler, que Mt. Gox moviera la mayor parte del mercado en 2014 y que casi todos los perdidos fueran de quien guardaba sus claves.
- **No se ha recorrido el aula en el navegador.**

## 8 · Lo aprendido para otros cursos

- **Un precio de cierre se toma con el día cerrado,** a partir de las 00:00 UTC del día siguiente.
- **El peor momento se calcula, no se supone.** Una fecha redonda (el −41 %) acaba pasando por «lo peor».
- **Un porcentaje de caída lleva moneda y medida:** dólares o euros, dentro del día o a cierre.
- **Si una lección remite a otra («lo verás en la 6.2»), se comprueba al final.** Dos promesas no las cumplía nadie.
- **La regla urgente se prueba en el peor día:** «sácalo hoy» no sirve si abrir otra cuenta tarda días.
- **El plan relleno no copia los ejemplos ya leídos:** enseña solo lo que cambia al juntarlos.
- **Dos reglas que se cumplen a la vez se suman antes de escribirlas** (36 meses y cinco años eran ocho, y nadie lo decía).
- **Un ejercicio que pide «la tuya» lleva siempre un dato de ejemplo** para quien no la tiene.
- **En los bancos, la correcta se escribe primero y un script la reparte** y mide si se delata por larga o por corta.
- **Un curso con precios necesita su lista de «qué tocar»** desde el primer día, lección por lección.
