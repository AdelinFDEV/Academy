# Hoja de datos · guía «Qué es Aptos»

Todo leído el **27-12-2026**, salvo donde se diga otra cosa. «Cadena» es la API REST pública de un nodo de Aptos (`api.mainnet.aptoslabs.com/v1`).

## Precio y oferta

| Dato | Valor | Fuente |
|---|---|---|
| Precio | 0,3200 € (0,3431 $) | CoinGecko |
| Puesto y capitalización | 116 · 286,6 M€ | CoinGecko |
| Máximo | 18,26 € (19,92 $), 26-1-2023 · −98,2 % | CoinGecko |
| Mínimo | 0,2695 € (0,2918 $), 5-12-2026 | CoinGecko |
| Un año, en euros | −78,5 %; BTC −37,4 %, SOL −46,4 %, SUI −56,5 % | CoinGecko, market_chart, mismo periodo |
| 30 días, en euros | −10,8 % (ficha) · −10,6 % (serie) | CoinGecko |
| Oferta total | 1.213,60 M APT | Cadena, `0x1::coin::supply`; coincide con CoinGecko |
| En circulación | 895,6 M (73,8 % del total); quedan 318 M | CoinGecko |
| Circulación hace un año | 749,7 M → +19,5 % | CoinGecko, capitalización entre precio |
| Ritmo de salida | Unos 12,7 M al mes hasta octubre de 2026; 883,4 M (24-10) → 895,3 M (23-12): unos 6 M al mes, 8 % anual proyectado | Cálculo propio, misma serie |

## El tope de 2.100 millones

- Propuesta de gobernanza 183, creada el 26-2-2026 y resuelta el 9-3-2026: 335,18 M a favor, 0 en contra. Su texto: «Code implementation will follow upon approval».
- **No está en el código**: `0x1::fungible_asset::maximum(0xa)` devuelve vacío; el límite de `CoinInfo` es el máximo de u128; `distribute_rewards` (stake.move, AptosFramework publicado en cadena) acuña sin comparar con ningún tope.

## Cambios de 2026

| Cambio | Estado | Fuente |
|---|---|---|
| Rendimiento del 5,19 % al 2,6 % | Activo. Propuesta 184, resuelta 16-3-2026 (325,11 M sí, 2,10 M no) | Cadena |
| Comisiones ×10 | Activo. Propuesta 185, resuelta 19-3-2026 (AIP-141) | Cadena y GitHub de la fundación |
| Tope de 2.100 M | Aprobado, sin programar | Cadena |
| Bloquear 210 M APT de la fundación | Anunciado el 8-10-2026, sin direcciones ni prueba en cadena publicadas | AIP-140; AMBCrypto |
| Recompra de APT | «En exploración» | AIP-140 |
| Firmas poscuánticas SLH-DSA (AIP-137) | Propuesta 208, aprobada y ejecutada el 21-12-2026 (309,91 M sí, 0 no) | Cadena |
| Shelby | Beta privada desde el 1-10-2026 | shelby.xyz |

AIP-140 (creada el 18-2-2026, estado «Accepted»): 1.000 M al lanzar + 196 M en staking; el ciclo de cuatro años de inversores y equipo acaba en octubre de 2026 y reduce los desbloqueos anuales un 60 %.

## Staking

- `rewards_rate` 109501220528869 / 2^64 por época de 7.200 s → **2,60 % anual simple**, 2,63 % compuesto. El mínimo (`min_rewards_rate`) es la misma cifra.
- Creación máxima: 715,0 M × 2,6 % = 18,6 M APT al año (1,5 % de la oferta total), unos 50.900 al día.
- Comisiones de usuarios: 6.348 APT al día de media (30 días hasta el 26-12), unos 2.030 €. Se crea unas 8 veces más.
- Bloqueo: `recurring_lockup` 1.209.600 s = 14 días, se renueva solo. Mínimo del contrato de delegación: 10 APT (`MIN_COINS_ON_SHARES_POOL`); en la práctica 11, por la pequeña comisión de entrada (`get_add_stake_fee`).
- La documentación (aptos.dev) dice: «Currently, slashing is not implemented».
- Validador: mínimo 1 M APT, máximo 50 M.
- Comisión del operador (`operator_commission_percentage`, los 77 activos): 46 admiten delegación (427 M APT). Uno cobra el 100 %; los demás, del 2 al 12 %; mediana 7,5 %. Subida máxima, 10 puntos por ciclo de bloqueo (contrato).

## Validadores

77 activos; 715.008.553 APT en staking (58,9 % de la oferta total). Mayor: 25,83 M (3,6 %). Los 13 mayores pasan de un tercio (34,1 %); 25 suman el 54,2 %. El explorador sitúa los nodos en 12 países y 25 ciudades.

## Uso

- Explorador oficial, 27-11 a 26-12-2026: 9,50 M de operaciones al día (mín. 6,84 M, el 26-12; máx. 14,48 M), unas 110 por segundo; pico de 2.434 por segundo (15 bloques, 4-12); 27.224 direcciones activas al día; 3.442 cuentas nuevas al día.
- 9,50 M / 27.224 = 349 operaciones por dirección y día.
- Coste medio: 6.348 APT / 9,50 M = 0,00067 APT, unos 0,0002 €.
- Velocidad en laboratorio: artículo de Block-STM (arXiv 2203.06871), hasta 170.000 por segundo; 80.000 con mucho choque; 32 hilos.
- **Muestra propia**: 150 lecturas al azar de 100 transacciones entre las versiones 8.585.007.084 y 8.675.815.190 (20 a 27-12-2026), en `aptos-rest.publicnode.com`; 9.497 operaciones de usuario. El 96,9 % llama al contrato `0x50ead22a…fdb06`, que es el de Decibel según el adaptador público de DefiLlama; la documentación de Decibel que pudimos leer no lo publica. El 41,6 % solo actualiza precios (`update_mark_…`, `update_secondary_asset_oracle`). Tres direcciones emiten el 87,7 %; fallan el 2,4 %. Comisión media 0,00068 APT (cuadra con el explorador); envío simple, 0,00015 APT, unos 0,00005 €.
- DefiLlama: 26,5 M$ (puesto 43); máximo 1.305 M$ el 17-12-2024; 448 M$ en enero de 2026. Sui 392,2 M$ (17), Solana 4.121 M$ (3). Mayor aplicación, Decibel (derivados): 19,3 M$.
- Stablecoins (DefiLlama): 686,6 M$ (USDT 459,6; USDC 192,2); 1.023 M$ el 3-12. rwa.xyz da 566,4 M$.
- Activos del mundo real (rwa.xyz): 82,11 M$ transferibles, 402 titulares, 14 activos; otros 583,75 M$ solo anotados. BUIDL en Aptos: 48,7 M$.

## Reparto de 2022

1.000 M: comunidad 51,02 %, equipo 19 %, fundación 16,5 %, inversores 13,48 %. Publicado el 18-10-2022, un día antes de cotizar. El 82 % estaba ya en staking y los APT bloqueados cobraban recompensas vendibles. Fuente: Aptos Foundation, a través de The Block, FXStreet y Finst (la web oficial devuelve 429).

## Equipo y dinero

- Avery Ching y Mo Shaikh, ex de Meta (Diem). 200 M$ en marzo de 2022 (a16z) y 150 M$ el 25-7-2022, ronda liderada por FTX Ventures y Jump Crypto (The Block). Shaikh dejó el cargo el 19-12-2024; Ching es consejero delegado (The Block).

## Incidentes

- 18-10-2023: parada de unas cinco horas (The Block, 19-10-2023). Causa: un cambio de código que hacía que los nodos llegaran a resultados distintos.
- 15-11-2024: Thala, 25,5 M$ robados y devueltos; recompensa de 300.000 $ (The Block). Es el único robo en Aptos que recoge DefiLlama.
- 25-2-2026: Hexens avisa de un fallo crítico en la máquina virtual; corregido en horas, público en julio, sin robo. Hexens habla de 70.000 M$ de exposición teórica; Aptos ve su explotación «extremely low».
- Mayo de 2026: Echo, clave de administrador robada en Monad, no en Aptos.

## Productos y compra

- Bitwise pidió un ETF de APT el 5-3-2025 y **lo retiró el 19-11-2026** (EDGAR, CIK 0002059135, formulario RW).
- ETP en Europa: Bitwise Aptos Staking ETP, 1,94 M$; 21Shares, 0,32 M$ y 2,5 % de comisión.
- APT/EUR en Kraken, Bitvavo y Bit2Me. Retirada en Bitvavo: 0,99 APT, unos 0,32 €; mínimo 3,2 APT.

## Sin comprobar

- **La causa de la caída**: hay hechos que coinciden (desbloqueos, salida de dinero, mercado a la baja), pero ninguno demuestra el porqué.
- aptosfoundation.org y aptosnetwork.com devuelven 429 a los programas automáticos: el reparto de 2022 y el informe de la parada se leyeron por prensa y buscador.
- Las capturas de DefiLlama y de la SEC salieron con un muro contra robots y se borraron.
- La comisión de retirada de APT en Kraken y Bit2Me.
- El rendimiento neto que anuncia el ETP de Bitwise (3,53 %) supera el 2,6 % de la red: puede ser antiguo y no se cita.
