# Hoja de datos · Guía «Qué es Beldex (BDX)»

Todo leído el **27-12-2026** (domingo) salvo que se diga otra fecha. «Propia» = lectura o cálculo nuestro sobre datos públicos.

## Mercado (CoinGecko, id `beldex`, en euros)

| Dato | Valor |
|---|---|
| Precio · puesto · capitalización | 0,061904 € · 93 · 487 M€ |
| Máximo histórico | 0,398713 € el 16-12-2018 (−84,5 %). CoinMarketCap da otro: 0,1716 $ el 17-11-2019 |
| 30 días · 1 año | +8,3 % · −26,4 % (0,0841 € el 28-12-2025) |
| Circulan · total · tope | 7.872,7 M · 9.939,7 M · sin tope |
| 12-6-2026, 03:00 (hora de Madrid) | 0,04727 €, frente a 0,06851 € un día antes (−31 %) |
| USDT en euros | 0,9343 (Kraken) |

## Origen, código y empresa

- Web de 2018 (archive.org, 2-6-2018): «hybrid decentralized exchange», tarjetas de débito; preventa a 0,10-0,13 $, ICO de junio a agosto de 2018 a 0,18-0,25 $.
- Web de 2021 (archive.org, 22-1-2021): exchange «World's First Islamic Compliant Exchange». En agosto de 2021 seguía en exchange.beldex.io; última copia en archive.org, 9-12-2022; hoy no responde. No hemos encontrado aviso oficial del cierre.
- Primer bloque: 31-1-2019 (UTC). El repositorio `Beldex-Coin/beldex` es una bifurcación de `monero-project/monero` (API de GitHub). README: «Portions Copyright … The Monero Project» y «… The Oxen Project». El código conserva comentarios de Oxen/Chainflip (`beldex_economy.h`).
- BChat para Android: README, «Portions Copyright 2018-2021 Session». BelNet: README, «Portions Copyright 2018-2021 Lokinet»; la auditoría dice «derived from Lokinet».
- App Store España: vendedor Beldex International Limited OÜ. Registro mercantil de Estonia, código 14742834: inscrita el 12-6-2019, capital 2.500 €, ninguna cuenta anual presentada (2019-2025), multas impagadas. No se nombra a la persona del registro en la guía.
- Google Play: desarrollador BELDEX GLOBAL SOFTWARE DESIGN L.L.C (Dubái). Web: Beldex International Inc.
- Presidente y, desde el 5-10-2026, consejero delegado: Afanddy Bin Hushni; sustituye a «Kim», sin apellido público (blog oficial).
- Inversión: DWF Labs, 25 M$ por 697 M de BDX a cobrar en dos años desde marzo de 2023 (blog oficial). Ronda de 8 M$ cerrada el 15-8-2026, liderada por Sigma Capital (blog, 20-8-2026).

## Privacidad

- Propia, por RPC público: 262 operaciones de los últimos 150 bloques, 641 entradas, **todas con anillo de 10** (9 señuelos y la buena). El whitepaper v3.2.2 (16-12-2026) dice 11. Monero: 16 (guía de Monero).
- Importes cifrados (RingCT), direcciones de un solo uso, Bulletproofs+ desde el bloque 4.939.540 (7-12-2025, «Obscura»).
- El whitepaper dice «completely unidentifiable»: exageración, se trata de probabilidad.

## Red y masternodes

| Dato | Valor | Fuente |
|---|---|---|
| Masternodes activos | 3.821-3.822 | Explorador y RPC |
| Depósito | 10.000 BDX (~619 €) | Código y explorador |
| Total bloqueado | 38,23 M BDX (0,49 % de lo que circula; ~2,37 M€) | Propia |
| Direcciones de operador | 743; la mayor 96 nodos (2,5 %); las 10 mayores 13,9 %; las 20, 21,8 % | Propia, `get_master_nodes` |
| Alojamiento (IP aproximada) | OVH 52,8 %, Hetzner 26,9 %, GlobalTeleHost 15,2 % = 94,9 % | Explorador, /distribution |
| Recompensa | 10 BDX por bloque, bloque cada 30 s: 28.800 al día, 10,51 M al año (0,13 %). 6,25 a masternodes, 3,75 a gobernanza | `beldex_economy.h`, 24 h comprobadas |
| Ingreso por nodo | 18.000 / 3.821 = 4,71 BDX al día = 1.719 al año = 17,2 % (~106 €) sin contar servidor | Propia |
| Salida | 15 días; si el nodo es expulsado, 30 días bloqueado | Documentación |
| Comisiones de 24 h | 77,5 BDX (4,80 €) para validadores | Propia |
| Comisión habitual | 0,027 BDX (0,0091 para el validador y 0,0182 que se destruye): 0,17 céntimos | Propia, 262 operaciones |
| Operaciones al día | media de 7 días ~5.030 (3.131-6.686); hace un año 4.473; muestra máxima 10.130 (28-10-2026) | Propia, sin contar las de recompensa |

Noviembre de 2026: aviso #240 (GitHub, 7-11-2026, abierto): 1.308 de 5.241 nodos registrados en un día por una dirección, con IP que no existen en internet. Actualización del 10-11: 2.887 expulsiones. Propia: 1.087 bloques el 8-11 en vez de 2.880 (−62 %). Hoy esa dirección no tiene nodos.

## Oferta (propia, bloque a bloque)

- Bloque 1 (31-1-2019): 1.400 M. Hasta el 10-12-2021: 1.401,6 M.
- **Bloque 742.425 (11-12-2021, 06:55 UTC): 8.500 M de una vez** (85,5 % del total de hoy). Explorador oficial y RPC.
- Explicación oficial: «Beldex Tokenomics», Medium, 12-1-2022 (archive.org): «we would have lacked the funding».
- 1-10-2022: circulaban 4.005,5 M (blog). Hoy 7.872,7 M: +96,5 %.
- 30-6-2026: 1.607,76 M (ecosistema) + 214,5 M (inversores) = 1.822,26 M (~113 M€). Salida trimestral de 130,68 M suspendida del 30-9-2026 al 30-9-2028 (blog, 16-10-2026): «not multisignature… commitment rather than a protocol-enforced… lock».
- Destruidos: 12,8 M (0,13 % del total) en toda la historia. Es algo más que lo que se crea en un año (10,5 M).

## Incidentes de 2026

1. **Puente, 10 a 12 de junio** (blog, 16-6): ~38,2 M de BDX-BSC sin respaldo; una parte pasó a BDX nativo y se vendió. Contrato nuevo 0x9d10a1ec41Fe7878429BB457e31F9b050D38c633, canje 1:1.
2. **900 M, 26 de junio** (blog, 27-6): bloque 5.518.800, 900.018.906,34 BDX; 1.327 bloques deshechos; bifurcación de emergencia (21).
3. Aviso #188 (10-4-2026) sobre esa misma comprobación; arreglo #189 aceptado el 17-4; publicado en la v7.0.2, el 26-6. No se afirma que sea la misma causa.
4. Auditoría de Dakara Research (septiembre de 2026, PDF en beldex.io): 64 hallazgos, 5 críticos, resueltos; dos arreglos graves pendientes de versión. La encarga Beldex.

## Aplicaciones

Google Play: BChat 1.116.728 descargas; Beldex Wallet 74.385; BelNet 67.735; Beldex Browser 43.087. App Store España: BChat y Wallet, 0 valoraciones. BNS: 6.525 nombres.

## Dónde se negocia

- Volumen de 24 h (CoinGecko, $): KuCoin 3,05 M (USDT) + 2,08 M (BTC); BingX 1,04 M; BloFin 0,80 M; Pionex 1,28 M; resto menor. Total 8,33 M€. KuCoin + BingX ≈ 5,8 M€ (69 %).
- Órdenes de compra (propia, API públicas de KuCoin —100 primeros niveles— y BingX; ocho lecturas de 18:10 a 18:25): hasta un −2 %, 21.300 €; −5 %, 33.400 €; −10 %, **38.300 €** (medianas). Última lectura: 763.729 BDX y 44.163 € hasta la mitad del precio.
- KuCoin, BDX/USDT: 100 operaciones cada 50-90 segundos, mediana de unos 130 BDX (8 €), casi ninguna mayor de 260.
- KuCoin retiró el contrato perpetuo de BDX el 25-12-2026 (aviso oficial).

- Aviso de web falsa del puente: cuenta @BeldexCoin en X, 21-12-2026, leído a través de CoinMarketCap.

## España y Europa

- Kraken: a la venta desde el 22-1-2026; aviso oficial: retirada; salidas cerradas el 25-9-2026; saldos liquidados del 2 al 9-10-2026.
- Bit2Me: su lista pública de activos marca BDX como retirado el 30-11-2026 (`removedAt`).
- Bitvavo y KuCoin EU (kucoin.eu, 82 mercados): sin BDX.
- Reglamento (UE) 2024/1624: definición en el art. 2.1.25 («systematically or optionally»), prohibición en el 79, aplicación desde el 10-7-2027 (art. 90). Contrastado en la hoja de Zcash con el DOUE. No lleva lista de monedas: que Beldex encaja es lectura nuestra.
- Hacienda: V1766-22 (rendimiento del capital mobiliario), permuta, FIFO: guía de fiscalidad.

## No comprobado

- Quién abrió los 1.308 nodos ni quién atacó el puente. Si la misma causa del aviso #188 provocó lo de junio.
- Cuánta gente usa las aplicaciones. Quién tiene los BDX: la cadena oculta los saldos.
- Los 244,7 M que CoinGecko descuenta además de las dos carteras.
