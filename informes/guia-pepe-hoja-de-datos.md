# Guía «Qué es Pepe coin (PEPE)» · hoja de datos

Todo leído el 27 de diciembre de 2026, salvo que se diga otra cosa. «Cadena» es una lectura propia de Ethereum (nodo público con archivo y Etherscan). Un billón es un millón de millones.

## 1 · Precio y tamaño

| Dato | Valor | Fuente |
|---|---|---|
| Precio | 0,00000354 € (0,0000038 $) | CoinGecko |
| Puesto y capitalización | 49 · 1.491 M€ | CoinGecko |
| Máximo histórico | 0,00002649 € (0,00002803 $), 9-12-2024; hoy −86,6 % | CoinGecko |
| Variación en euros | 30 días +9,8 % · un año −0,4 % | CoinGecko, dada en el encargo |
| Suministro | 420.689.899.644.005 PEPE | Cadena, `totalSupply` |
| Todo el mercado · Bitcoin | 1.681.804 M€ · 933.914 M€ | CoinGecko |

**La cuenta de 1 céntimo**: 420,69 billones × 0,01 € = 4,2069 billones €. Entre 0,00000354 € son 2.825 veces el precio; 4,5 veces Bitcoin; 2,5 veces todo el mercado.

**100 € en el récord**: 100 × (1 − 0,866) = 13,4 €. **500 €**: 67 €, pérdida de 433 €.

## 2 · El contrato

Dirección: `0x6982508145454Ce325dDbE47a25d4ec3d2311933`. Código verificado (Sourcify): `PepeToken is Ownable, ERC20`.

- Sin impuesto, sin reparto y sin quema automática. `burn()` solo quema los propios. No hay función para crear más.
- `blacklist()` y `setRule()` solo las puede usar el dueño. `owner()` es hoy la dirección cero y `limited` es falso.

## 3 · El lanzamiento, 14-4-2023 (cadena; Madrid es UTC + 2)

| Madrid | UTC | Qué | Detalle |
|---|---|---|---|
| 16:51 | 14:51 | Se crea el contrato, bloque 17.046.105 | creador `0xfbfEaF0D…C9A` |
| 18:20 | 16:20 | 29.027.610.000.000 PEPE (6,9 %) a la cartera del equipo | `0x92fb5b4f…` |
| 19:21 | 17:21 | Fondo de Uniswap: 391.662.390.000.000 PEPE (93,1 %) y 2 ETH | ETH a unos 2.075 $: 4.150 $ |
| 19:34 | 17:34 | El creador compra 195.146.420.924 PEPE por 0,001 ETH | unos 2 $; el código solo dejaba operar al dueño |
| 21:46 | 19:46 | Se abre (`setRule`), con tope del 0,6 % por cartera | |
| 21:46:59 | 19:46:59 | Primera compra del público: 2.519.324.010.963 PEPE por 0,013 ETH | unos 27 $; `0xAf2358e9…4534` |
| 21:54 | 19:54 | Esa cartera entra en la lista negra; única llamada a `blacklist` | tx `0xb162f87a…7e21`, bloque 17.047.581 |
| 22:37 | 20:37 | Los recibos de liquidez van al propio contrato de PEPE | tx `0x4b950490…3c86`; 99,4 % del fondo |
| 23:08 | 21:08 | Renuncia a la propiedad, bloque 17.047.934 | tx `0x91c9a6ca…f252` |

- La cartera bloqueada sigue en la lista (`blacklists()` = 1) con los mismos PEPE: 8,9 M€ a precio de hoy.
- Los 195.146 millones del creador pasaron a `0x4481d113…` el 17-4 y se vendieron el 21-4 por 22,935 ETH (unos 44.600 $), tx `0x1d0ed93a…ed1d`.
- La solicitud de Canary a la SEC dice que ya no hay función de lista negra. La cadena muestra que el bloqueo ya hecho sigue vigente.

## 4 · Agosto de 2023

| Fecha (Madrid) | Qué | PEPE |
|---|---|---|
| 4-5-2023 | La multifirma `0x5bdea820…e9ba` recibe la reserva | 26,74 billones |
| 24-8-2023, 22:34 | Salen hacia exchanges, tx `0x97902522…d19d` | 16.045.176.486.729 |
| 26-8-2023 | El resto pasa a `0x9f5e46e4…` | 10.696.784.282.417 |
| 24-10-2023 (23 en UTC) | Quema, tx `0x1adde386…2c51` | 6,9 billones |
| 22-12-2023 | Pasan a `0x310039f6…CbDD` | 3,2086 billones |
| Hoy | Lo que guarda esa cartera | 2.124.739.408.495 (7,5 M€) |

- Firmas según la cadena: 5 de 8 en ese momento y 2 de 8 después. El comunicado dice 3 de 4.
- Precio (Binance, por horas): la hora de 20:00 a 21:00 UTC abrió en 0,00000105 $ y cerró en 0,00000095 $, un 9,5 % menos.
- Comunicado de @pepecoineth, 26-8-2023, tuit 1695267128428114005; texto citado también por Cointelegraph. Es la versión del equipo.

## 5 · El fondo de Uniswap y el simulador

Fondo v2 `0xA43fe16908251ee70EF74718545e4FE6C5cCEc9f`, bloque 26.722.464: **3.093.471.125.500 PEPE y 7.370,69 ETH**. ETH a **1.493,29 €** (Bitvavo). Comisión del 0,3 %. Total, unos 23,5 M$.

Fórmula: entra = PEPE × 0,997; sale = entra × ETH ÷ (PEPE del fondo + entra).

| Se vende | En pantalla | Se cobra | El precio cae |
|---|---|---|---|
| 100 M | 356 € | 355 € | casi nada |
| 10.000 M | 35.580 € | 35.359 € | 0,6 % |
| 100.000 M | 355.800 € | 343.657 € | 6,2 % |
| 16,045 billones | 57,1 M€ | 9,22 M€ | 97,4 % |

Libro de Binance PEPE/USDT, una sola instantánea: 1,81 M$ de compras hasta un 10 % por debajo del precio.

## 6 · Historia del precio en Binance (PEPE/USDT, 1.332 días cerrados desde el 5-5-2023)

- Mínimo 0,00000060 $ (17-9-2023); máximo 0,00002836 $ (9-12-2024); mínimo de 2026, 0,00000223 $ (1-7). Del máximo a ese mínimo, −92 %.
- Entre apertura y cierre, 138 días se movió más de un 10 % y 18 más de un 25 %.
- De 228.680 M$ negociados, el 91,7 % fue en días con precio medio superior al de hoy, y el 73,5 % a más del doble.

## 7 · Reparto (Etherscan)

- 583.453 carteras. Las 10 mayores, 38,25 %; las 25 mayores, 53,7 %. El 59,7 % guarda menos de 10 $; el 4,05 %, más de 1.000 $.
- Exchanges con etiqueta entre las 25 mayores: Binance 11,92 + 4,69 + 1,30 + 0,77 = 18,7 %; OKX 2,85; Bybit 2,13; Poloniex 1,73; Bithumb 1,62; Crypto.com 1,40 + 0,79; Robinhood 1,20; Kraken 1,10. Suma: 31,5 %.
- Once carteras sin identificar: 19,8 %. La mayor, `0x1d48963D…0270`, 6,48 %.
- Dirección sin salida: 1,64 %. Fondo de Uniswap: 0,74 %.

## 8 · Lo demás

| Dato | Fuente |
|---|---|
| «No intrinsic value… no formal team or roadmap… completely useless»; sin relación con Matt Furie | pepe.vip |
| Matt Furie, 8-5-2023: «What is Pepecoin?» | Protos, 9-5-2023. El medio duda de si bromeaba |
| Homónimas: Pepecoin (PEP) puesto 1.264; PepeCoin (PEPECOIN) puesto 1.085; 25 resultados al buscar «pepe» | CoinGecko |
| ETF de Canary: S-1 del 8-4-2026 y S-1/A del 2-10-2026, no efectivo | SEC, EDGAR |
| Valour Pepe SEK: Spotlight, 24-9-2025, 1,9 %, 672.880 $ | valour.com |
| Ataque a la web, 4-12-2025, Inferno Drainer | Blockaid (tuit 1996586483394777088) y Cointelegraph |
| 30 % del suministro inicial en carteras conectadas | Bubblemaps, 10-12-2025. Es su análisis |
| 2.184 $ que dieron 10,3 M$; llegó a valer 43 M$ | Lookonchain, 29-3-2025, vía prensa |
| PEPE con euros en Kraken, Bitvavo y Bit2Me; retirada en Bitvavo, 270.000 PEPE por Ethereum | API de Kraken y Bitvavo; web de Bit2Me |
| Autorización MiCA de las tres | Registro de la ESMA, ya usado en otras guías |
| Gas: 140.000 unidades. A 0,05 gwei, 1 céntimo; a 104 gwei (4-5-2023), 0,0146 ETH, 22 € | Cadena |

## 9 · Lo que no se pudo comprobar

- Quién creó el token. Se señaló a una persona en redes; sin prueba, no se la nombra.
- Si las cinco firmas de agosto eran de personas distintas.
- Por qué se bloqueó la primera cartera.
- El 30 % de Bubblemaps, y las ganancias de Lookonchain.
- Cuándo quedó limpia la web tras el ataque.
- Cuánta gente está en pérdidas: las estimaciones se contradicen y no se usan.

## 10 · Qué revisar

Precio y tabla de cifras, reservas del fondo (también en `GuidePepeVenta.tsx` y en el quiz), reparto, gas, retirada de Bitvavo, y si la SEC decide sobre el fondo de Canary.
