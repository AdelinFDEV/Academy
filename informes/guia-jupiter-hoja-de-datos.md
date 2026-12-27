# Hoja de datos · Qué es Jupiter (JUP)

Todo leído el **27-12-2026** salvo que se diga. Caduca lo marcado con ⏳.

## Mercado
| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización ⏳ | 0,184223 € · 79 · 627 M€ | CoinGecko |
| Máximo histórico | 1,84 € el 31-1-2024 (−90,0 %) | CoinGecko |
| Variación, en euros ⏳ | 30 días −18,9 %; un año +7,1 % | CoinGecko, `market_chart` en EUR |
| Circulan / existen / máximo inicial ⏳ | 3.401,8 M / 6.861,5 M / 10.000 M | CoinGecko; oferta también por RPC (6.861.485.270) |
| JLP, un año, en dólares ⏳ | 4,516 → 3,361 (−25,6 %); SOL, −51,3 % | CoinGecko, `market_chart` en USD |

## Cotizaciones ⏳ (API pública `lite-api.jup.ag`; ninguna ejecutada)
Ruta del ejemplo: `swap/v1/quote`, 100.000 USDC → 502.833,43 JUP. 65 % BisonFi (USDC→SOL), y ese SOL 66 % Meteora DLMM y 34 % Whirlpool (Orca); 35 % Scorch (USDC→JUP).

Calculadora: «Ultra» = `ultra/v1/order`; «un fondo» = `swap/v1/quote` con `onlyDirectRoutes=true` y solo Whirlpool, Raydium, Raydium CLMM y Meteora DLMM. Precio base: orden de 10 USDC sin comisión.

| USDC | SOL Ultra / un fondo | JUP Ultra / un fondo | KMNO Ultra / un fondo |
|---|---|---|---|
| 100 | 1,647076 / 1,647059 | 506,62 / 506,00 | 5.755,64 / 5.757,92 |
| 1.000 | 16,466949 / 16,471477 | 5.066,08 / 5.050,79 | 57.550,32 / 57.203,54 |
| 10.000 | 164,716906 / 164,689806 | 50.626,74 / 49.272,39 | 574.464,33 / 568.731,73 |
| 100.000 | 1.647,331075 / 1.645,606390 | 504.345,83 / 386.543,79 | 2.085.422,17 / sin ruta |
| Base, $ por unidad | 60,67724 | 0,197368 | 0,0173431 |
| Comisión Ultra | 0,02 % | 0 % | 0,1 % |

## Comisiones ⏳ (docs.jup.ag)
- Ultra: SOL/estable→JUP 0 %; estable↔estable 0 %; SOL↔estable 0,02 %; resto 0,1 %; tokens de menos de 24 h, 0,5 %. Manual, 0 %. Móvil: SOL↔estable 0,1 %, la mayoría 0,2 %.
- Perpetuos JLP (SOL, ETH, BTC): 0,06 % al abrir y al cerrar + impacto (mínimo 0,01 %) + préstamo por hora; hasta 250x; al liquidar se pierde toda la garantía restante.
- Tabla de liquidación: fórmula oficial, `(garantía − cierre − tamaño/500) / tamaño`, con 100 $ menos el 0,07 % de apertura y 0,07 % de cierre, sin préstamo por hora: 5x 19,66 %; 10x 9,66 %; 50x 1,66 %; 100x 0,66 %; 250x 0,06 %.
- JLP: 75 % de las comisiones para el fondo, 25 % para Jupiter.
- 1000x: 0,1–0,2 % en contra puede borrar la posición; cola de pagos sin plazo (página de riesgos).

## Uso ⏳ (DefiLlama)
| Dato | Valor |
|---|---|
| Agregadores de Solana, 30 días | 13.033 M$: Jupiter 8.250 (63,3 %), DFlow 2.980 (22,9 %), OKX 766 (5,9 %), Titan 659 (5,1 %) |
| Lend | 911,1 M$ depositados (netos) + 828,1 M$ prestados |
| JLP / JupSOL / JupUSD | 557,8 / 294,4 / 38,6 M$ (JupUSD: máximo 82,7 el 30-3-2026) |
| Comisiones de un año | 255,3 M$; perpetuos, 136,4 (53 %) |
| Destinado a recompras (`dailyHoldersRevenue`) | total 107,3 M$; un año 35,9; 30 días 2,16; enero 2026, 5,78; diciembre hasta el 27, 1,97 |

## Token y votaciones
| Dato | Valor | Fuente |
|---|---|---|
| Reparto inicial, 4 multifirmas de 4 sobre 7, sin voto | 10.000 M, 50/50 | Foro oficial, 30-1-2024 |
| Quema | 3.000 M el 26-1-2025, de reservas | Foro, auditoría de febrero de 2025 |
| Repartos | 1.000 M (2024); 700 M reservados (2025) | Foro |
| Carteras ⏳ | Comunidad fría 1.700,0 M; equipo fría 1.682,7; Litterbox 205,65; comunidad caliente 173,4; equipo caliente 126,4. Suma 3.888,1 M = 56,7 % | Cadena (RPC), direcciones del foro |
| Quema de la Litterbox | votación cerrada el 4-11-2025: 419,3 M a favor, 67,7 en contra. ~134 M quemados | Programa Gov; documentación |
| Emisión neta cero | cerrada el 22-2-2026: 361,3 M frente a 118,7 (75,3 %) | Programa Gov, propuesta `C5XRDvjH…` |
| Staking 2027 | cerrada el 27-12-2026 a las 14:30 UTC: prorrogar 373,4 M, terminar 77,3 (82,8 %). 25 M por trimestre, ~8,8 % con 1.168 M bloqueados | Programa Gov, propuesta `FutRaq3g…`; foro, hilo 40242 |

Las opciones se identificaron en la cuenta `OptionProposalMeta` («Extend ASR Through 2027» / «End ASR»).

## Programas ⏳ (cadena)
Actualizables. Autoridad de Swap v6: `CvQZZ23q…` (última modificación, 21-12-2026); de Perps: `5myNNmEm…` (5-12-2026). Ambas son cuentas derivadas de programa (fuera de la curva), no llaves sueltas.

## Historia
- Cofundadores comunes con Meteora, cuentas separadas: docs de Jupiter. Mercurial: foro, propuesta de emisión neta cero.
- LIBRA, dimisión y declaración de Meow: The Block, 18-2-2025; Cointelegraph, 19-2-2025.
- Caso 1:25-cv-03891 (S.D.N.Y.): demandados en la orden 138 del tribunal (19-8-2025); Jupiter no está. Desestimación del 29-9-2026, con carácter definitivo: **solo prensa**.
- «100 % correcto»: The Block, 6-12-2025. Cuenta de X: The Block, 5-2-2025. Drift: Elliptic (286 M$; JLP, ~155 M$).

## España
JUP con euros: Kraken (`JUPEUR`) y Bitvavo (`JUP-EUR`; retirar, 3 JUP, red SOL) por API; Bit2Me, su web. Los tres, en el registro MiCA de la ESMA (CSV); Jupiter no aparece. CFD sobre criptomonedas: 2:1, resolución CNMV de 27-6-2019 (BOE-A-2019-9737). ESMA, aviso del 24-2-2026. Staking: V1766-22, por analogía.

## Sin comprobar
- Cuántas firmas exige la autoridad de cada programa.
- El texto de la desestimación y si hubo apelación.
- Si la investigación externa sobre LIBRA llegó a publicarse: no se encontró.
- Las recompras reales: DefiLlama las calcula como la mitad de los ingresos.
- Pérdidas por el hackeo de X: las cifras de prensa varían; la guía no da ninguna.
