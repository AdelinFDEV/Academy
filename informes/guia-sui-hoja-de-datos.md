# Guía «Qué es Sui» — hoja de datos (20-12-2026)

Consulta objetivo: **qué es sui**. Datos leídos el 20 de diciembre de 2026.

## La red (GraphQL, graphql.mainnet.sui.io)

La JSON-RPC pública (`fullnode.mainnet.sui.io`) ya no responde: devuelve «JSON-RPC on public fullnodes has been deprecated». Todo se lee por GraphQL (`epoch { … systemState { json } }`, `protocolConfigs { config(key:…) }`).

| Dato | Valor |
|---|---|
| Época en curso / versión de protocolo | 1346 / 147 |
| Precio de referencia del gas | 100 MIST |
| `storage_gas_price` | 76 MIST (× 100 unidades por byte = 7.600 MIST/byte) |
| `storage_rebate_rate` | 9999 (99,99 %) |
| Validadores activos | 121 (máximo 150) |
| Stake total | 7.008.503.508 SUI |
| Época 1345 (18→19-12-2026) | 13.657.694 operaciones · 3.140,73 SUI de comisiones · 257.327 SUI de recompensas (254.187 de subvención) |
| Fondo de almacenamiento (fin de época 1345) | 2.704.318 SUI |
| Subvención | contador 1326, recorte del 10 % cada 90 → el siguiente en el contador 1350 (época 1370, hacia el 12-01-2027) |

Rendimiento bruto: 257.327 × 365 / 7.008,5 M = **1,34 %**; con un 10 % de comisión del validador, ~1,2 %.

## Mercado

CoinGecko (`coins/markets?ids=sui`): 0,5715 € (0,6103 $) · capitalización 2.377 M€, puesto 31 · FDV 5.715 M€ · volumen 24 h 233 M€ · máximo 5,35 $ el 04-01-2025 (−88,6 %) · −59 % en un año.

Kraken, par SUI/EUR: 0,5717 €.

## Circulación (API oficial, sui-circulation.suiexplorer.com/api/sui_circulation)

| Mes | Millones de SUI | Del total |
|---|---|---|
| Dic. 2026 | 4.159,6 | 41,6 % |
| Dic. 2027 | 4.372,3 | 43,7 % |
| Dic. 2028 | 4.553,3 | 45,5 % |
| May. 2030 (último) | 4.782,8 | 47,8 % |

Dic. 2026 → dic. 2027: +5,1 %. Ritmo mensual actual: ~20,5 M.

## Novedades desde noviembre

- **09-12-2026**: la Sui Foundation anuncia firmas ML-DSA-65 en la red principal (devnet en octubre, testnet en noviembre). Una cuenta puede rotar su clave a ML-DSA-65 sin cambiar de dirección ni mover activos. Fuente: sui.io/blog/post-quantum-signatures-mainnet.
- Fuera de la guía por venir solo de agregadores: Agent Payments (17-12), GCash (08-12), récord de 21,45 M de operaciones (04-12).

## Capturas (src/lib/capturas.json)

| Archivo | Fuente |
|---|---|
| `documentacion-gas-sui.webp` | docs.sui.io, «Gas Fees» |
| `firmas-poscuanticas-sui.webp` | sui.io/blog, aviso del 09-12-2026 |
| `votacion-cetus-sui.webp` | sui.io/blog, aviso del 27-05-2025 |

No sirvió: la portada de sui-circulation.suiexplorer.com (solo botones; sus datos van en texto). El titular de cryptobriefing no se encontró con el selector.
