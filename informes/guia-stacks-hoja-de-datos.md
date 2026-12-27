# Hoja de datos · guía «Qué es Stacks»

Todo leído el 27-12-2026, salvo que se diga otra cosa. «API de Hiro» es `api.hiro.so`, que sirve los datos de la cadena y permite llamar a los contratos en modo lectura.

## Precio

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,1676 € (0,1797 $; 360 satoshis) · 112 · 317,25 M€ | CoinGecko (`blockstack`), 17:44 UTC |
| Máximo | 3,59 € (3,86 $), 1-4-2024; hoy, −95,3 % | CoinGecko |
| 30 días y un año, en euros | −31,0 % y −25,5 % | CoinGecko, `market_chart` en euros |
| Caída de diciembre | Del 3 al 6: STX, de 0,2384 a 0,1740 € (−27 %); BTC, de 54.309 a 39.751 € (−27 %). Sin causa propia demostrable | CoinGecko |
| Bitcoin | 46.670 €; 30 días, −14,7 % | CoinGecko |

## La red

| Dato | Valor | Fuente |
|---|---|---|
| Ciclo | 150, desde el bloque de Bitcoin 981.050; 2.100 bloques, los 100 últimos sin altas ni bajas | API de Hiro, `/v2/pox` |
| Firmantes | 37; los dos mayores, 17,95 % y 14,63 % (32,6 %); siete llegan al 71,7 % | API de Hiro, `/pox/cycles/150/signers` |
| Umbral | 70 % del peso | Documentación, «Signing» |
| STX bloqueados | 503,3 M, el 26,6 % de la oferta | API de Hiro |
| Operaciones al día | Media de 21.727 en los once días completos del 16 al 26-12, con las técnicas | API de Hiro, suma por bloque de Bitcoin |
| Usuarios activos al día | 1.010 de media, tercer trimestre | Informe Q3 2026 de Stacks |
| Dinero en aplicaciones | 42,0 M$; máximo, 194,2 M$ (9-4-2024). Zest V2 32,9; Granite 5,8; Bitflow 1,7; StackingDAO 49,4 (aparte). Intercambios, 30 días: 12,6 M$ | API de DefiLlama |

## Bloquear STX (contrato pox-5)

| Dato | Valor | Fuente |
|---|---|---|
| Satoshis por STX y ciclo | 141: 0,7586 · 142: 0,9095 · 143: 0,9036 · 144: 1,4403 · 145: 1,6177 · 146: 1,4092 · 147: 1,1670 · 148: 1,2058 · 149: 1,0444 | `get-rewards-per-token-for-cycle` |
| BTC para quien solo bloquea STX, ciclo 149 | 4,96 | El mismo contrato |
| Rendimiento bruto | 1,0444 × 25,03 ciclos / 360 = 7,3 % anual al precio de hoy; al precio de cada ciclo, entre 5,9 % y 9,8 % | Cálculo |
| Reglas | Sin mínimo por persona; gestor, 50.000 STX; de 1 a 96 ciclos; salida al ciclo siguiente; sin castigo; cobro en sBTC por defecto; techo de comisión de hasta el 99,99 % en algunos | Documentación, «Stake to an Existing Signer-Manager» |
| Reparto | Bonos primero (objetivo, 3 %); del resto, 85 % y 15 % | Documentación, «Rewards and tranches» |
| Bonos | 220,05 + 504,10 + 1.005,10 + 1.045,00 = 2.774 BTC. El blog dice 2.780 | Contrato pox-5 · blog, 15-12-2026 |
| Lo que piden los bonos | 2.774 × 3 % / 25,03 = 3,3 BTC por ciclo | Cálculo |
| Pausa de pagos | Sin vuelta atrás salvo cambio de red; la controla la Dotación | Documentación y código |
| Ejemplo de la calculadora | 1.000 STX, 25 ciclos, 5 % de comisión: 24.805 sats, 11,58 €; tapa un 6,9 %; con −25 %, −30,32 € | Cálculo, el mismo de `GuideStacksCalc` |

## sBTC

| Dato | Valor | Fuente |
|---|---|---|
| En circulación | 1.129,67 (27-12) · 1.139,0 (10-12) · 2.491,4 (29-11) · 2.799,2 (30-7) · 4.101,3 (14-4) · 4.527,7 (2-3) | Contrato sbtc-token por altura; diciembre, también DefiLlama por días |
| La gran salida | 1.339,17 BTC (51 + 51 + 479,53 + 757,64) a `bc1pddqg…hnpg5y`, bloques 978.794 y 978.813 (4 y 5-12) | mempool.space |
| Bitcoins que lo respaldan | 1.129,67142929 en `bc1prteug…qjxy0sm`, hallada siguiendo los traspasos desde la dirección de la documentación, ya vacía | mempool.space |
| Firmantes | 15; umbral, 11 | Contrato sbtc-registry, `get-current-signer-data` |
| Relevo de diciembre | Meria, Republic, Four Pillars, Blueprint, Validation Cloud | Blog de Stacks, 22-12-2026 |
| Topes | 51 BTC por retirada; 151 cada 150 bloques | `sbtc-emily.com/limits` |
| Mínimo de entrada | 0,001 BTC en la documentación; el servicio ya admite 0,0001. Se cita la documentación | Las dos |
| Salida | Seis bloques; en cambio, a «dos turnos más cuatro bloques» | Documentación · foro oficial |
| WBTC | 117.485 en circulación | CoinGecko |

## La moneda

| Dato | Valor | Fuente |
|---|---|---|
| Circulación | 1.893,29 M; 1.817,49 M el 17-12-2025: +4,2 % | API de Hiro, `stx_supply` |
| Mineros | 1.000 STX por bloque; fue de 500 desde abril de 2026 hasta el 30-7-2026 | SIP-029 y SIP-045 |
| Dotación | 1.140 STX por bloque desde el 960.300 | SIP-031 |
| Emisión por regla | 2.140 × 144 × 365 = 112,5 M, el 5,9 % | Cálculo |
| Emisión medida | 1.890,857 M (bloque 980.500, 17-12) → 1.893,286 M (981.873): 1.769 por bloque, 93 M al año, el 4,9 %. De mayo a diciembre sale la misma proporción, un 85 % de la regla | API de Hiro y cálculo |
| Bloques de Bitcoin con turno de Stacks | 900 de 1.344 (67 %), del 980.530 al 981.873. Cuadra: 1.000 + 67 % de 1.140 = 1.764 | API de Hiro, `burn-blocks`; cálculo |
| Votación de julio | 181.488.504 STX, 87 votantes; 2 STX en contra | Resultado publicado el 21-7-2026 |
| Direcciones | 1.498.946; la mayor, 345,87 M (18,3 %), sin identificar | API de Hiro |

## Historia e incidentes

| Dato | Valor | Fuente |
|---|---|---|
| Fundación | 2013, Muneeb Ali y Ryan Shea, estudiantes en Princeton | The Block, 12-7-2024 |
| Venta de 2019 | Aprobada el 10-7-2019; 15,5 M$; de 0,12 a 0,30 $ | The Block, 10-9-2019; notas de despachos (Goodwin, Proskauer) |
| Cierre de la SEC | Comunicado el 9-7-2024; formulario 1-U del 12-7-2024 | The Block |
| Muneeb Ali, al frente de Stacks Labs | 15-10-2026 | Informe Q3 2026 |
| Paradas | 14-6-2024, unas 9 h; 19-5-2025, 4 h 59 min; 23-5-2025, 7 h 41 min; 8-7-2025, unas 5 h | Decrypt la primera; foro oficial las demás |
| ALEX | 5-2024, unos 4,3 M$ por claves robadas; 6-6-2025, 8,3 M$ por un fallo de contrato. Rekt y Protos dan más (16,2 y 14 M$) | The Block, CoinDesk y comunicado de ALEX |
| Zest | 11-4-2024, unos 324.000 STX, cerca de 1 M$ | Prensa |
| Fallo de abril de 2023 | Infló el saldo apuntado como bloqueado; **no creó STX** | Foro oficial, 14867 |

## España

| Dato | Valor | Fuente |
|---|---|---|
| Mercados en euros | Kraken y Bitvavo, activos; Bit2Me, página de compra | API de Kraken y Bitvavo · web de Bit2Me |
| Retirada en Bitvavo | 1,9 STX (0,32 €), mínimo 6 | API de Bitvavo |
| Licencia MiCA de las tres | Comprobada el 19-12-2026 para la guía de Avalanche | Registro de la ESMA |
| Impuestos | V1766-22, sobre staking en general; no trata cobros en otra moneda | Dirección General de Tributos |

## Capturas

`es-capa-2` (GitHub), `firmantes-sbtc` (blog), `respaldo-sbtc` (mempool.space), `elegir-gestor` (documentación), `parada-mayo` (foro).

## Sin comprobar

- **La web de la SEC** bloquea a los programas (403): lo de 2019 y 2024 va por prensa.
- **La causa de la caída de diciembre.** Coincide con la de bitcoin; no hay prueba de otra propia.
- **De quién es la mayor dirección** y qué parte de los STX tienen fundadores e inversores: los repartos publicados no coinciden.
- **De quién son los 1.339 BTC que salieron de sBTC en diciembre**, ni el motivo.
- **La página de DefiLlama** pidió verificación humana: se usó su API y no hay captura.
- **Paradas en 2026**: no encontramos ninguna; Hiro registró una incidencia de su servicio el 7-2-2026, sin causa publicada que hayamos visto.
