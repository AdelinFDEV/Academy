# Hoja de datos · guía «Qué es Polygon»

Investigación hecha el 27-12-2026, entre las 05:24 y las 07:30 UTC. Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/polygon/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto y capitalización | 0,052011 €; 86.º; 550,7 M€ | CoinGecko API, 05:29 UTC |
| Máximo de POL | 1,18 € el 13-03-2024: hoy −95,6 %; un año, −46,7 %; 30 días, −28,8 % | CoinGecko |
| Mínimo de POL | 0,0498 € el 22-12-2026 | CoinGecko |
| Máximo de MATIC | 2,58 € el 26-12-2021. De 2,58 a 0,052: −98,0 % (cálculo propio, cambio 1:1) | CoinGecko, ficha `matic-network` |
| POL en circulación | 10.588,8 M. Por la cadena: `totalSupply` 10.774,73 M − 185,93 M en la dirección de quema = 10.588,8 M | CoinGecko y contrato POL en Ethereum |
| Arranque de la red | Bloque 1: 30-05-2020, 16:30 UTC | RPC de Polygon |
| Cambio de nombre a Polygon | 09-02-2021. Ese mismo texto llama a la red «Ethereum sidechain» | Blog de Polygon |
| MATIC a POL | Desde el 04-09-2024, 1:1; automático en Polygon, manual en Ethereum; quien ya delegaba no hace nada | Documentación, «Migrate to POL» |
| Fecha límite | No hay («there are currently no deadlines»); la comunidad podría ponerla. OJO: artículo de soporte de agosto de 2024 | Soporte de Polygon |
| Sigue abierta | 22 cambios por 33.517 MATIC en 7.200 bloques de Ethereum (~24 h); el último, a las 05:00 UTC | Transferencias al contrato `0x29e7…2C4e` |
| MATIC sin cambiar | 359,2 M (POL que queda en el contrato); 9.640,8 M ya cambiados; 28,05 M de MATIC en la dirección de quema | Contrato de cambio |
| Coste del cambio | ~87.600 de gas el cambio + ~46.000 la autorización (estimado), a 0,05 gwei y ETH ~1.470 €: ~0,01 € | RPC de Ethereum; cálculo propio |
| Staking | 3.768,08 M de POL; 99 validadores (tope 105); mínimo para validar en el contrato, 100.000 POL (la documentación aún dice 10.000) | Contrato StakeManager y panel oficial |
| Recompensa | `CHECKPOINT_REWARD` = 35.000 POL; 393.386 POL/día medidos = 3,81 % anual bruto. Base: 25.212,79 → 284.880 POL/día = 2,76 % | StakeManager, eventos del RootChain y PIP-92 |
| Fin del reparto extra | 01-02-2027 | PIP-92 |
| Descuento al que propone | 10 % (`proposerBonus`) | StakeManager y PIP-92 |
| Salida | 80 checkpoints; uno cada ~15,1 min = ~20 h. La documentación calcula 30 min cada uno (~40 h) | StakeManager, RootChain y documentación |
| Comisiones de validadores | 43 al 0 %, 25 al 5 %, 3 al 100 % (Upbit, el mayor con el 12,1 %); mediana, 4 % | API oficial de staking |
| Concentración | 6 validadores suman el 50,1 % | API oficial de staking, cálculo propio |
| Creado y quemado | 2024: 286,1 / 8,2 M; 2025: 233,5 / 11,9 M; 2026: 205,9 / 187,0 M (hasta el 22-12). Oferta de 2026: < +0,2 %. Febrero, 28,18 M; noviembre, 10,99 M | Blog de Polygon, 23-12-2026 |
| Próxima quema | Desde el 22-03-2027 | Blog de Polygon |
| Comisión de un envío | ~0,03 POL ≈ 0,0016 € | Blog de Polygon |
| Bloques | 1,5 s; finalidad, 2-5 s; un productor por turno, de un grupo de 4 | RPC y documentación |
| Valor en aplicaciones | 593,6 M$; hace un año, 1.155,3 M$; Polymarket, 297,1 M$ (50 %) | DefiLlama |
| Comisiones, 30 días | 32,99 M$ en total; Polymarket, 28,57 M$ (86,6 %); Courtyard, 1,59; Aave, 0,98 | DefiLlama |
| Stablecoins en dólares | 2.880 M$; USDC, 1.491; USDT, 630; pUSD, 439 | DefiLlama |
| Clasificación | «Other»; «proof of stake sidechain»; sin validación de estado, sin plazo de salida; entrada de validadores con permiso desde el 13-10-2026 | L2BEAT |
| zkEVM | Apagada el 03-07-2026; reclamaciones hasta el 31-12-2027; no cubre contratos ni multifirmas | Web y soporte de Polygon |
| Agglayer | v1.0 el 23-11-2026; 12 redes en la lista oficial, contando Ethereum; Polygon Chain no figura | Blog y documentación |
| Salvador | Bloque 99.034.200, 14-12-2026, 14:00:18 UTC. 70,49 M de POL en 5 direcciones. Hoy las cinco tienen código y saldo 0 | PIP-95 y RPC |
| Salida de los POL de Binance | 46.626.826 POL en el bloque 99.157.038, 16-12-2026, 17:11 UTC | RPC, evento del contrato |
| Atascos | 30-07-2025, 09:30-11:01 UTC; 10-09-2025, 04:30-15:00; 17-12-2025, nodos parados unas horas; 12-01-2026, ~16:00-17:43 | Página de estado de Polygon (hubo además 20 min de lentitud el 19-09-2026) |
| POL con euros | Kraken y Bitvavo (precio en vivo) y Bit2Me (mercado POL/EUR activo) | API de cada una |
| Retirada | Kraken: 4 POL por Polygon, 9,16845 por Ethereum. Bitvavo: 19 POL, solo Ethereum | Página de comisiones de Kraken; API de Bitvavo |
| Migración y Hacienda | V2513-25: cambio de unas criptomonedas por otras por reestructuración del proyecto, siguiendo al emisor. Los hechos y la pregunta, leídos hoy en el buscador de la DGT; el criterio (permuta, art. 37.1.h), del informe del curso de fiscalidad | DGT e `informes/curso-fiscalidad-cripto-espana.md` |

## La cuenta del staking (1.000 POL, un año)

- Hoy: 393.386 × 365 / 3.768,08 M = 3,81 % → 38,1; −10 % = 34,3; −5 % de comisión = 32,6 POL × 0,052 = 1,69 €.
- Base: 284.880 × 365 / 3.768,08 M = 2,76 % → 27,6; −10 % = 24,8; −5 % = 23,6 POL = 1,23 €.

## Solo por prensa

- Compra de Coinme y Sequence (~250 M$, enero) y cierre de Coinme (14-10-2026, 48 estados): The Block.
- Despidos de enero y del 16-07-2026, y el objetivo de ser rentable en 2027: Cointelegraph y The Block.
- Planes de mudanza de Polymarket (diciembre de 2025 y 24-04-2026): prensa. Que seguía en Polygon en diciembre de 2026: blog de Polygon, 15-12-2026.
- Fundadores y que solo sigue Nailwal: Fortune, junio de 2026.
- Discord de Polygon tomado antes del cambio: The Block, 24-08-2024.
- Bloqueo de Polymarket en España: Ministerio de Consumo, 26-05-2026 (detalle en la guía de Rain).

## Sin comprobar, y cómo se dice

- **Resultado de la votación de la PIP-95**: no se encontró publicado. La guía solo dice que el documento seguía como borrador.
- **Texto íntegro de la V2513-25**: el buscador de la DGT devolvió un 401 al pedir el documento. No se insistió.
- **Retirada en Bit2Me**: no se pudo leer.
- **Que la quema o la inflación vayan a cambiar**: la propuesta de octubre de 2025 sigue abierta en el foro; no se encontró nada aprobado.
- **Slashing**: Polygon avisa de él, pero no se ha encontrado un caso ni las condiciones en vigor.

## Capturas

`l2beat-polygon-pos`, `cierre-zkevm`, `pol-creado-y-quemado`, `documentacion-migrar-a-pol`, `panel-staking-pol` y `pip-95-recuperacion`. DefiLlama pidió verificación contra robots: se descartó, no se forzó.

## Corrección del 27-12-2026 (variaciones de precio)

En euros, con el histórico diario de CoinGecko (`market_chart`): −42,9 % a un año, −26,6 % a 30 días. Las variaciones de `coins/markets` salen en dólares aunque se pida `vs_currency=eur`; si más arriba hay otra cifra, manda esta.
