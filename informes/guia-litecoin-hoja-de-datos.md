# Hoja de datos · guía «Qué es Litecoin»

Revisión a fondo del borrador del 14-11-2026, hecha el 16-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/litecoin/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de LTC | 40,90 $ · 38,35 € | CoinGecko API, 16-12-2026 |
| Puesto y capitalización | 23.º; 2.988 M€. Bitcoin, 825.385 M€ (276 veces más) | CoinGecko |
| Máximo histórico | 410,26 $ el 09-05-2021 (hoy −90 %); un año, −48,6 % | CoinGecko |
| Volumen de 24 h | 303 M€ | CoinGecko |
| LTC emitidos | 77.939.538 (92,8 %). BTC, 20,126 M (95,8 %) | CoinGecko; Blockchair |
| Operaciones en 24 h | LTC 154.671; BTC 566.503 | Blockchair |
| Comisión mediana | LTC 705 litoshis (0,00029 $); BTC 26 satoshis (0,0114 $). El 14-11-2026, BTC 0,147 $ | Blockchair |
| Comisión para entrar pronto | BTC 6 sat/vB, LTC 1 litoshi/vB. Por 141 vB: 0,35 € y 0,000054 € | mempool.space; litecoinspace.org; la cuenta es nuestra |
| Confirmaciones de ingreso | Coinbase: LTC 6, BTC 2. Bitvavo: 10 y 2. Kraken: 12 y 3 | API de Coinbase y Bitvavo; ayuda de Kraken (artículo 203325283) |
| Espera, 9 de cada 10 veces | LTC 6/10/12 bloques: 23/36/41 min. BTC 2/3 bloques: 39/53 min | Cálculo propio (Erlang) |
| Retirada en Bitvavo | 0,011 LTC y 0,000031 BTC | API de Bitvavo |
| Ingresos por MWEB en Kraken | No se abonan y pueden perderse, también el «peg out» | Ayuda de Kraken |
| Potencia | LTC 2,09 PH/s; DOGE 1,95 PH/s (93 %) | Blockchair |
| Premio de un minero | 6,25 LTC = 240 € frente a 25.000 DOGE = 1.022 € (DOGE a 0,04086 €): 19 % y 81 %. Contraste: emisión de 24 h en Blockchair, 136.084 $ y 598.685 $ (81,5 %) | Cálculo propio |
| Pools, último mes | F2Pool 33,2 %, ViaBTC 22,2 %, AntPool 17,0 %, Kupool 7,8 %, Hash700 4,4 %, Litecoinpool 4,3 % (17.835 bloques). En Bitcoin, los tres primeros, 61,6 % | litecoinspace.org; mempool.space |
| Halvings | 25-08-2015 22:58, 05-08-2019 10:16 y 02-08-2023 15:06 (UTC) | Bloques 840.000, 1.680.000 y 2.520.000 |
| Próximo halving | Bloque 3.360.000. Desde el 3.231.099 faltan 128.901: 28-07-2027 a 150 s; 04-08-2027 al ritmo del último mes (154,5 s); 29-07-2027 al del último medio año (150,7 s) | Bloques de la red |
| Precio en cada halving y un año después | 2,96→3,82 $; 96,59→58,89 $; 87,63→65,10 $ | Velas diarias de Bitfinex (cierre) |
| Saldo de MWEB | 483.135 LTC (0,62 %), con los 85.034 congelados dentro | Salida HogEx del bloque 3.231.000 |
| Ataque de marzo | Bloque 3.073.882 (17-03-2026 18:43 UTC): salen 85.034,47285734 LTC y el saldo baja de 387.440 a 302.406 | Leído en la cadena |
| Devolución | Bloque 3.078.098 (25-03-2026 04:38 UTC): el saldo sube de 300.977 a 386.011, exactamente 85.034,47 | Leído en la cadena |
| Versiones de arreglo | 0.21.5.4 (26-04), 0.21.5.5 (06-05), 0.21.5.6 (02-08) y 0.21.5.8 (12-09). La .7 se repartió solo a los pools | Repositorio oficial |
| Fallo de Electrum | CVE-2026-117601; corregido en Electrum 4.8.3; «algunos servidores lo están explotando» | Base de avisos de GitHub (GHSA-6jp4-8v48-cc5v) |
| ETF LTCC | 14,19 M$ y 214.247 LTC a 30-09-2026; comisión del 0,95 % | Informe 10-Q a la SEC |
| Hacienda | Permuta: V0999-18 | DGT |

## Lo que se quitó o se corrigió del borrador

- **El fallo de MWEB de 2026 no aparecía.** Sección nueva, con los bloques comprobados.
- **«Pagos más rápidos»** se matiza: en los exchanges la espera media es casi la de Bitcoin. Tabla nueva con tres plataformas y calculadora con sus confirmaciones reales.
- **Comisión de Bitcoin:** «13 céntimos» era la mediana de un día de noviembre. Hoy es un céntimo. Se explican las dos medidas.
- **«Parte de los ingresos» de Dogecoin** pasa a su cifra: el 81 %.
- **Pools:** el borrador no hablaba de concentración.
- **Halving:** precio un año después de cada uno, y fecha con los dos ritmos.
- **Lite Strategy:** de «llegó a acumular 929.548 LTC» a los 751.798 que le quedaban.
- **Precio, puesto, emisión y ETF**, al día.
- **Enlace a Bitcoin Cash:** fuera, porque sigue en borrador. Así Litecoin se puede publicar sola.

## Solo por prensa o sin comprobar: dicho con cautela

- **El acuerdo con el autor y los 850 LTC de recompensa:** informe de la Litecoin Foundation citado por la prensa. Su web no nos dejó abrir el original.
- **La reorganización de 13 bloques** (3.095.930 a 3.095.943, 25-04-2026) y la exposición de unos 600.000 $ de NEAR Intents: The Block, que cita a la fundación y al responsable de Aurora Labs.
- **Los 751.798 LTC de Lite Strategy:** suma de dos partidas de su informe a la SEC (687.098 propios y 64.700 entregados como garantía), leída por resumen; coincide con prensa especializada.
- **El aviso de la fundación sobre Electrum-LTC** (1 o 2 de diciembre): prensa. Las fuentes no coinciden en qué versión de Electrum-LTC lo corrige, y la guía no da ninguna.
- **LitVM sin red principal:** no se encontró confirmación del lanzamiento.
- **Norma europea y Litecoin:** no se encontró ninguna aclaración oficial.
- **Comisión del ETP de CoinShares (1,5 %):** fichas de terceros.
- **Heredado del borrador y no releído el 16-12-2026:** la retirada de los exchanges coreanos, la venta de Charlie Lee y los hitos de SegWit y Lightning.
- **Rivales:** solo se pudieron leer enteros Openbank y XTB. Criptonoticias y Bybit no cargaron.
