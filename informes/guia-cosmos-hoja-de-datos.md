# Hoja de datos · guía «Qué es Cosmos (ATOM)»

Todo leído el 27 de diciembre de 2026, salvo que se diga otra cosa. «Cadena» = API pública de Cosmos Hub (`https://cosmos-rest.publicnode.com`), altura 34.527.500, 15:35 UTC.

## Precio

| Dato | Valor | Fuente |
|---|---|---|
| Precio | 0,8775 € | CoinGecko |
| Puesto y capitalización | 94 · 482 M€ (el puesto baila entre 94 y 95) | CoinGecko |
| Máximo histórico | 38,15 €, 16-1-2022 (−97,7 %) | CoinGecko |
| Mínimo histórico | 0,8256 €, 4-12-2026 | CoinGecko |
| Un año | −50,4 % en euros | CoinGecko |
| 30 días | ATOM −21,7 % · bitcoin −14,8 %, los dos en euros | CoinGecko |

## Emisión y staking

| Dato | Valor | Fuente |
|---|---|---|
| ATOM existentes | 549.302.034 | Cadena, `/bank/supply` |
| Inflación | 10,00 % (mín. 7, máx. 10, objetivo 67 % en staking) | Cadena, `/mint` |
| Emisión anual | 54.930.202 ATOM, unos 48,2 M€ | Cadena × precio |
| En staking | 349.059.451 ATOM, 63,55 % | Cadena, `/staking/pool` |
| Bote común | 2 % de la emisión | Cadena, `/distribution/params` |
| Rendimiento bruto | 54,93 × 0,98 ÷ 349,06 = 15,42 % | Cálculo. Mintscan da 15,44 % |
| Con comisión del 5 % | 14,65 %, sin reinvertir | Cálculo |
| Aumento de tu parte | 1,1465 ÷ 1,10 − 1 = 4,2 % | Cálculo |
| Sin staking | 1 ÷ 1,10 − 1 = −9,1 % | Cálculo |
| Punto de equilibrio | 1 ÷ 1,1465 − 1 = −12,8 % de precio | Cálculo |
| Tiempo por bloque | 5,63 s, entre los bloques 34.300.000 y 34.527.500 (≈ 5,61 M al año) | Cadena. Confirma por otra vía la emisión del 10 % |
| Espera para salir | 21 días | Cadena, `/staking/params` |
| Comisión mínima | 5 %; 108 de 180 validadores cobran eso | Cadena |
| Castigos | 5 % por doble firma y expulsión; 0,01 % por caída | Cadena, `/slashing/params` |
| Expulsados para siempre | 9 desde 2019 | Cadena, `signing_infos` |
| Reparto | Coinbase 19,23 · Kiln 7,46 · Upbit 7,42 · Kraken 5,16 · Everstake 4,22 · Figment 3,66 · Binance 2,94 → 50,1 % | Cadena y Mintscan |

## Votaciones (resultado leído en la cadena)

| Propuesta | Resultado |
|---|---|
| 82, ATOM 2.0 (nov. 2022) | Rechazada: sí 47,5 %, no 1,8 %, veto 37,4 %, abstención 13,3 % |
| 848, tope al 10 % (25-11-2023) | Aprobada: sí 41,1 %, no 31,9 %, veto 6,6 %, abstención 20,4 % |
| 1007, contratos abiertos (20-8-2025) | Aprobada |
| 1029, fusión con Osmosis (16-4-2026) | Rechazada: sí 57,1 M, no 69,1 M |
| 1063, cálculo de la emisión (11-12-2026) | Aprobada. De 4,36 a 5,6 M de bloques al año; la emisión real era ≈ 12,8 % |
| 1065, contratos restringidos (21-12-2026) | Aprobada |
| Akash 346, mudanza a Solana (2-11-2026) | Aprobada, leída en la cadena de Akash |

Hoja de ruta: foro de Cosmos Hub, hilo 17617 (26-11-2026). Pasos 2, 3 y 4 sin aprobar.

## Uso

| Dato | Valor | Fuente |
|---|---|---|
| Envíos por IBC | nov-2024 1.304 M$ · nov-2025 397,5 M$ · nov-2026 294,9 M$ · 1 a 26 dic-2026 51,4 M$ | API de DefiLlama, `summary/bridges/ibc`. Excluye envíos de 1 M$ o más y una cuenta que movía USDC en círculo |
| Dinero depositado | Cosmos Hub 83.192 $ · Provenance 211,6 M$ | DefiLlama |
| Moneda de staking | adydx, inj, utia, basecro, uosmo, uatom | `/staking/params` de cada cadena |

## Paradas y fallos

| Dato | Valor | Fuente |
|---|---|---|
| Parada de septiembre | Bloque 33.086.741, 22-9 11:18 UTC → 33.086.742, 23-9 12:06: 24 h 48 min | Cadena |
| Neutron | Salieron 1.723.180 ATOM; recuperados 1.227.121 | Propuesta 1058 |
| Parada de noviembre | Desde el 30-11 a las 22:51 UTC, 12 h 14 min | Cadena y propuesta 1065 |
| Fallo de creación ilimitada | CWA-2026-006, septiembre; no explotado | Propuesta 1065 |
| Cosmos EVM | 20 a 25-8-2026, seis cadenas, ≈ 5,7 M$ | The Block, 29-8-2026 |

## España

Kraken: par en euros activo, mínimo 4 ATOM. Bitvavo: retirada 0,32 ATOM. Bit2Me: disponible. La autorización MiCA de las tres viene de la guía de Avalanche (19-12-2026).

## Capturas

`propuesta-inflacion` y `validadores` (Mintscan), `hoja-de-ruta` (foro oficial), `sin-cadenas` (documentación oficial). DefiLlama pidió verificación contra robots: no se forzó y se borró.

## Solo por prensa o por el propio proyecto

- Cierre de Evmos, salida de Noble, cierre de Leap y cancelación de la EVM: prensa (The Block, Blockworks).
- Más de 200 cadenas: cifra de cosmos.network.
- Módulo de staking líquido y Corea del Norte: declaraciones de las partes, vía The Block. No se nombra a los señalados.
- Reembolso de USDC de Noble: Circle, y CryptoSlate para lo que está en fondos y contratos.

## No comprobado

- Causa propia de la caída de diciembre: no se ha encontrado.
- Consulta de Hacienda sobre envíos por IBC: no se conoce ninguna.

## Qué caduca

- 12-1-2027: pausa de USDC en Noble (apartado 7).
- Finales de enero, febrero y finales de febrero de 2027: votaciones (apartado 5 y pregunta 5 del quiz).
- La pausa de IBC con Ethereum, desde el 10-12-2026 (apartado 2).
- Precio, rendimiento e inflación: respuesta de arriba, apartados 4, 5, 6 y 9, constantes de `GuideCosmosStaking.tsx` y pregunta 2 del quiz.
