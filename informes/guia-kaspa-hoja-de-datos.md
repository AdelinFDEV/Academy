# Hoja de datos · guía «Qué es Kaspa»

Investigación del 27-12-2026 (entre las 05:24 y las 06:15 UTC). Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/kaspa/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de KAS | 0,0225 € · 0,0241 $ | CoinGecko API, 05:33 UTC |
| Puesto y capitalización | 78.º; 627 M€ (673 M$) | CoinGecko |
| Máximo histórico | 0,191536 € (0,207411 $), 31-7-2024: hoy −88,2 %; un año, −40,7 % en euros; 30 días, −8,8 % en euros (en dólares caen más: por eso no coinciden con el −46,2 % y el −10,6 % del encargo) | CoinGecko |
| Volumen al contado, 24 h | 3,68 M€ | CoinGecko |
| Emitidos | 27.879,26 M de 28.704,04 M: 97,13 % | api.kaspa.org `/info/coinsupply` |
| Por emitir | 824,8 M | Dos vías: la API, y la suma mes a mes de la tabla de `rusty-kaspa` (`coinbase.rs`): 824,78 M las dos |
| Recompensa | 1,8354048 KAS por bloque (18,354 por segundo, 1.585.790 al día) | `/info/blockreward` y tabla oficial, mes 55 |
| Próxima bajada | 4-1-2027, 11:04 UTC, a 1,73239 KAS | `/info/halving` y tabla |
| Emisión diaria cada enero | 2027: 1.496.786 · 2028: 748.393 · 2029: 374.197 · 2030: 187.098 · 2031: 93.549 KAS | Tabla oficial × 86.400 s |
| Emisión a 12 meses | +1,42 %; el 98 % emitido en julio de 2027, el 99 % en julio de 2028 | Cálculo propio |
| Emitido antes del 8-5-2022 | ≈ 8.090 M, el 28 % | Máximo menos la suma de la tabla: cálculo propio |
| Hash rate | 273,7 PH/s; pico, 1.590 PH/s el 31-1-2025: −82,8 %. Media de diciembre, 243 | `/info/hashrate`, `/max`, `/history`; Kaspalytics y WhatToMine coinciden |
| Operaciones | 86.237 al día de media del 1 al 26 de diciembre; 67.281 el 26-12; 158,3 M el 5-10-2025 | `/transactions/count` (sin las de los mineros) |
| Reparto de la minería | HumPool 37,6 %, F2Pool 21,3 %, ViaBTC 10,3 % | Muestra propia: 789 bloques premiados en 101 puntos repartidos por 24 h, leyendo a quién paga cada bloque. Segunda vía, MiningPoolStats: 35,0 %, 26,9 % y 13,0 % |
| Comisiones | ≈ 2.090 KAS al día (47 €); media, 0,031 KAS por operación | Misma muestra. **Estimación**: con muestras parciales salió entre 1.380 y 2.090 KAS |
| Presupuesto de seguridad | 35.680 € de emisión + 47 € de comisiones al día | Cálculo propio a 0,0225 € |
| Bitcoin, para comparar | 450 BTC al día × 45.923 € = 20,7 M€, sin comisiones | CoinGecko |
| Crescendo | 5-5-2025, de 1 a 10 bloques por segundo | KIP-14 y kaspa.org/next |
| Toccata | 30-6-2026, puntuación DAA 474.165.565 | kaspa.org y versión 2.0.0 de rusty-kaspa |
| Verificadores ZK | Desaconsejados desde el 11-12-2026 | kaspa.org/next |
| PQAI | Propuesta; objetivo, finales de enero de 2027 | kaspa.org/next |
| DAGKnight | En desarrollo; KIP-2 sigue «Proposed» | kaspa.org/next y repositorio de KIP |
| vProgs · 100 bloques por segundo | Prototipo sin fecha · investigación, se hablaba de 2027 | kaspa.org/next |
| Finalidad | 43.200 segundos, unas 12 horas | docs.kaspa.org |
| Aplicaciones | Kaspa 3.864 $ + Igra 261.815 $ + Kasplex 91.993 $ = 357.672 $ | DefiLlama API |
| DAGLabs | 8 M$ de Polychain, Accomplice y Genesis Mining; minó unos 5 meses; < 3 % (≈ 2,5 %) de la oferta máxima | wiki.kaspa.org/en/prehistory |
| Reinicio de noviembre de 2021 | Fallo del 22-11-2021; nuevo bloque inicial con los mismos saldos | Cuaderno `genesis_proof` de sus desarrolladores |
| Fallo de Ledger | App de Kaspa 1.2.2 o posterior (1.0.4 en Nano S); mover los fondos si se envió KAS antes | support.ledger.com, 23-12-2026 |
| KAS trasladados | 1.591 M en la dirección de unlost.money: el 5,7 % | `/addresses/top` y unlost.money |
| KAS con euros | Kraken y Bit2Me (mínimo, 170 KAS), Bitvavo (mínimo, 5 €) | API de cada plataforma |
| Retirada en Bitvavo | 14 KAS (13 una hora antes) | API de Bitvavo |
| Confirmaciones en Bitvavo | KAS 600 · BTC 2 · LTC 10 · BCH 6 | API de Bitvavo |
| Volumen KAS/EUR en Kraken | 2,13 M KAS en 24 h (≈ 49.000 €) | API de Kraken |
| No lo tienen | Binance al contado (solo futuros) ni Coinbase Exchange | API públicas |
| Minar en casa | Antminer KS7, 40 TH/s y 3.080 W: 231,7 KAS (5,21 €) y 73,9 kWh al día; empata a 0,0705 €/kWh | WhatToMine (máquina) y cálculo propio. Los 0,15 €/kWh son un ejemplo |

## Capturas en la guía

- `wiki-daglabs`: la historia de DAGLabs en la wiki oficial.
- `explorador-kaspa`: los bloques en paralelo, en directo (Kaspalytics).
- `hoja-de-ruta-kaspa`: PQAI, DAGKnight y vProgs, en la web oficial en español.
- `hashrate-kaspa` y `comisiones-kaspa`: gráficas históricas de Kaspalytics.
- `aviso-ledger-kaspa`: la tabla oficial de Ledger.
- **No se pudieron capturar**: kaspa.stream (no carga los datos sin ventana) y los artículos de Medium de los desarrolladores (bloquean).

## Solo por prensa o sin comprobar: dicho con cautela

- **Bitpanda**: que los KAS eran suyos, que los saldos están cubiertos y el valor de 33 M€ salen de prensa (Trending Topics, 16-12-2026; CryptoTicker). Su comunicado original no se encontró. No consta que se hayan devuelto.
- **Primeros ASIC, 2023**: fuentes de minería, no oficiales.
- **Historial que falta**: según una web de la comunidad se ha recuperado una parte; no se ha verificado cuánta.
- **Cuántas máquinas apagadas siguen en pie**: no se sabe, y la guía lo dice.
- **El pico del 5-10-2025**: consta en la cadena; no se ha averiguado quién lo causó.
- **Autorización MiCA de Kraken, Bitvavo y Bit2Me**: tomada de las guías ya revisadas de la academia; no se releyó hoy en el registro.

## Caduca

Cada mes, la recompensa (la primera vez, el 4-1-2027). A finales de enero de 2027, PQAI. En semanas, lo de Bitpanda. Precio, hash rate, reparto y comisiones, en cada revisión.
