# Hoja de datos · Guía «Qué es Pump.fun (PUMP)»

Todo leído el 27-12-2026. «CP» = cálculo propio sobre datos de la fila citada. Precio de PUMP en euros; ingresos y venta en dólares, que es como los da la fuente.

## Plataforma y curva
| Dato | Valor | Fuente |
|---|---|---|
| Arranque y responsables | Enero de 2024. Baton Corporation Ltd (Inglaterra) la desarrolla y opera; Bracket Company Ltd (Islas Vírgenes Británicas) es la dueña y cobra las comisiones. Cofundadores: Alon Cohen, Dylan Kerler y Noah Tweedale | Términos oficiales (definición «Pump Entity»); orden judicial de 31-8-2026 |
| Crear una moneda | Sin comisión de plataforma; red de Solana y un pequeño depósito en SOL | pump.fun/docs/fees (7-12-2026) |
| Sin preventa ni reparto al equipo | Texto oficial | pump.fun/docs/create-coin |
| Curva: parámetros | 1.000 M de tokens; 793,1 M a la venta en la curva; reservas virtuales 30 SOL y 1.073 M | Cuenta Global del programa en Solana (`4wTV1YmiEkRvAtNtsSGPtUrqRYQMe5SKy2uB4Jjaxnjf`), leída por RPC |
| SOL para completar la curva | 85 SOL ≈ 4.780 € | CP: 32.190/279,9 − 30; coincide con la mediana de Bitquery (85 SOL) |
| Valor total al empezar y al graduarse | 28 SOL (≈1.570 €) y 411 SOL (≈23.100 €): 14,7 veces | CP |
| Coste de comprar el 10 % / 20 % recién creada | 3,08 SOL (≈173 €) / 6,87 SOL (≈387 €), sin comisiones | CP |
| Comisión en la curva | 1,25 % (0,95 % protocolo + 0,30 % creador) | docs/fees; 95 pb en la cuenta Global |
| Comisión de la web y la app | 0,45 % más por operación (0,40 % con código), desde el 17-10-2026 → 1,70 % en total | docs/fees |
| Block0 | 1 % extra a quien opera en el bloque de creación, salvo la cartera del creador; desde el 4-12-2026 | docs/fees; términos § 4.10; cuenta Global |
| Graduación | Automática e irreversible; 0,015 SOL; la liquidez pasa a PumpSwap y no la puede retirar el creador (LP quemados) | docs/bonding-curve; docs/fees; pump-public-docs |
| PumpSwap (par con SOL) | 1,25 % hasta 420 SOL de valor; baja por tramos a 0,30 % desde 98.240 SOL | docs/fees |
| Mayhem | Opción del creador: un agente automático de Pump.fun recibe otros 1.000 M de tokens y opera 24 h | docs/mayhem-mode |
| Entrada con cartera externa | Desde el 30-11-2026 hace falta un acceso (correo, Google, Apple o GitHub); para conservar la cuenta pide pegar la clave privada; o cuenta nueva y enviar fondos | docs/wallet-login-changes; términos § 30 |
| SOL | 56,27 € | CoinGecko |

## Supervivencia y resultados
| Dato | Valor | Fuente |
|---|---|---|
| Lanzamientos | 1.247.808 del 1 al 25-12-2026 (≈49.900 al día) | Jumpbit, act. 26-12-2026 (vende herramientas de lanzamiento) |
| Graduadas en diciembre | 1,60 % | Jumpbit |
| 1-11-2025 a 7-10-2026 | 8.984.141 tokens (78 % de los nuevos de Solana); 1 de cada 58 graduada; la mitad, última operación en ~3 min; 79 % sin operaciones tras el primer día; 1 de cada 437 con diez operaciones en la quinta semana | Bitquery |
| Graduadas con tres operaciones o menos, sept. 2026 | 33 % | Bitquery |
| Creadores en serie | 1 de cada 200 carteras hizo más de 100 tokens y firmó el 48 % (mediados nov. 2025 – principios jul. 2026) | Bitquery |
| Pools que saltan la curva | 451.402 (30-10-2025 a 5-7-2026); 99 % vaciados; mediana 12 minutos | Bitquery |
| Compras en el bloque de lanzamiento | Sept. 2026: 29,3 % con otra cartera; 11,5 % con ≥10 % de los tokens | Jumpbit, 6-12-2026. No prueba dueño común |
| Resultado de las carteras, marzo 2026 | 50,6 % perdió; ~45,5 % ganó 500 $ o menos; ~4 % más; ~1,4 M de carteras | Panel de Dune (@oladee) vía Protos. El titular «96 % pierde» es una mala lectura |
| Ídem, CoinGecko | Con ganancia: 30,1 % en jun. 2025; 73,3 % en abr. 2026; solo 5,4 % ganó más de 1.000 $. Solo cuenta lo vendido | CoinGecko vía CryptoPotato (la web de CoinGecko da 403) |

DESCARTADO: 10,8 % de graduadas en septiembre (Jumpbit lo corrigió el 23-10 a 3,39 %); 98,6 % «pump and dump» de Solidus (criterio propio de una empresa que vende vigilancia).

## Moneda PUMP
| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, valor | 0,00293434 €; 62; 1.019 M€ | CoinGecko (encargo) |
| Máximo | 0,00753704 € el 14-9-2025 (−61,1 %). 30 días +23,7 %; un año +84,2 % | CoinGecko (encargo, comprobado con la serie en euros) |
| Mínimo | 0,00101524 €, 25-6-2026 | CoinGecko |
| Oferta | Circulan 347.107,6 M; total 814.967,1 M; máxima 1.000.000 M | CoinGecko; total comprobado en Solana |
| Quemados | ≈185.033 M | CP: máxima − total |
| Fuera de circulación | ≈467.860 M | CP: total − circulante |
| Venta | 12-7-2025; 0,004 $; 12 minutos; 15 % en venta pública y 18 % privada | The Block; Blockworks |
| Precio hoy en dólares | 0,00315 $ → 21 % por debajo de la venta | CoinGecko; CP |
| Reparto | 33 % venta, 24 % comunidad, 20 % equipo, 13 % inversores, 3 % retransmisiones, 2,6 % liquidez, 2,4 % fondo del ecosistema, 2 % fundación | DefiLlama (datos de emisión); The Block para los cuatro primeros |
| Liberaciones | 82.500 M en julio de 2026; ≈6.875 M al mes (equipo 4.167 M + inversores 2.708 M) hasta julio de 2029; quedan ≈213.100 M. Próxima, hacia el 12-1-2027 | DefiLlama. No hay calendario publicado por la empresa que hayamos encontrado |
| Derechos | Ninguno sobre ingresos, beneficios ni dividendos | Anuncio oficial 28-4-2026 |
| Quema y recompra | 28-4-2026: quema de lo recomprado (≈370 M$, 36 % del circulante) y 50 % de los ingresos netos durante un año a comprar y quemar | The Block; anuncio oficial («aproximadamente el 50 %») |
| Recompras 30 días | 13,3 M$ ≈ 4.200 M de PUMP al precio de hoy, frente a ≈6.875 M liberados | DefiLlama; CP |
| Ingresos | 32,5 M$ en 30 días; 486,4 M$ en un año; 1.454,7 M$ desde el inicio. Meses: ene-25 149,8; jul-25 20,2; ago-26 55,5; oct-26 62,4; nov-26 39,0 | DefiLlama, «Pump» (grupo entero) |

## Ley, avisos y sucesos
| Dato | Fuente |
|---|---|
| Aguilar y otros contra Baton (S.D.N.Y., 1:25-cv-00880), 30-1-2025. Orden de 31-8-2026: fuera las reclamaciones por valores no registrados y fuera Solana Labs y la Fundación Solana; siguen las de crimen organizado (RICO) de dos demandantes contra Baton y sus tres cofundadores. Los demandantes estiman 4.000-5.500 M$ de pérdidas. Son acusaciones, no hechos probados | Orden, doc. 184 (PDF en CourtListener) |
| FCA, 3-12-2024: no autorizada; evitar tratar con ella | fca.org.uk |
| Reino Unido, jurisdicción prohibida; España no figura en esa lista | Términos oficiales |
| No figura en el registro MiCA (filas actualizadas hasta el 22-12-2026) | ESMA, CASPS.csv |
| Buscador de entidades advertidas de la CNMV: «No hay datos disponibles» para «pump.fun», no autorizadas | cnmv.es |
| Robo de 16-5-2024: exempleado, ≈12.300 SOL (≈1,9 M$); condena de seis años en Londres, dic. 2025 | The Block; Decrypt |
| Retransmisiones: suspendidas el 25-11-2024 por contenido dañino; vuelven en abril de 2025 con normas | The Block |

## España
| Dato | Fuente |
|---|---|
| PUMP con euros en Kraken (PUMPEUR online), Bitvavo (PUMP-EUR trading) y Bit2Me (página de compra) | API de Kraken y Bitvavo; bit2me.com |
| Retirada en Bitvavo: 190 PUMP ≈ 0,56 € | API de Bitvavo; CP |
| Permuta, FIFO y recompra en el año | Guía propia de fiscalidad |

## Simulador (CP, producto constante x·y; 1,70 % por operación; SOL a 56,27 €)
- Comprar 100 € y vender sin que nadie más opere: 96,63 €.
- Creador 300 €, tú 100 €, otros 500 €: en pantalla ≈158 €. Si vendes antes que nadie, 146,03 €; si vende antes el creador, 98,10 € (él saca 467,30 €); si venden antes todos, 69,51 €.

## Rivales en español (Datawallet, Crypto.com, KuCoin, BeInCrypto)
Todos: qué es, curva, graduación, pasos para crear una moneda. Ninguno: cuánto se saca al vender después del creador, lectura correcta de «cuántos pierden», liberaciones frente a recompras, petición de la clave privada explicada como riesgo junto a Hacienda en España.

## No comprobado
Ficha de DefiLlama de liberaciones (403; usados sus datos públicos), informe original de CoinGecko (403), panel de Dune (403) y novedades judiciales posteriores al 31-8-2026.
