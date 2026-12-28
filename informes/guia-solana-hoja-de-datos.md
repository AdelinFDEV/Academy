# Guía «Qué es Solana»: hoja de datos

Todo leído el 28-12-2026. «RPC» es https://api.mainnet-beta.solana.com.

| Dato | Cifra | Fuente | Caduca |
|---|---|---|---|
| Precio, capitalización, puesto | 54,73 € · 32.660 M€ · 7 | CoinGecko, https://www.coingecko.com/es/monedas/solana | A diario |
| Máximo; caída; un año | 285,60 € (19-01-2025); −80,8 %; −52,9 % | CoinGecko | A diario |
| Monedas | 640,0 M; circulan 596,7 M | RPC (`getSupply`) y https://explorer.solana.com | Mensual |
| Tiempo por bloque | 0,216 s (objetivo, 0,2 s desde el 09-10-2026) | RPC y https://solana.com/upgrades/reduced-slot-times | Mensual |
| Operaciones por segundo | 1.550-1.928 | RPC (`getRecentPerformanceSamples`) y explorador | A diario |
| Alpenglow | Activo desde el 21-10-2026; objetivo, 150 ms; antes, 12,8 s. La prueba de historia ya no marca el ritmo | https://solana.com/upgrades/alpenglow | No |
| Bloque definitivo | Un turno por detrás del más reciente, en seis lecturas | RPC (`getSlot` processed y finalized) | Mensual |
| Firedancer en el cambio | No compatible con la migración | https://solana.com/upgrades/alpenglow | Comprobar |
| Depósito de una cuenta de token | 754.475 lamports = 0,00075447 SOL; paso 3 de 5 desde el 09-12-2026 | RPC (`getMinimumBalanceForRentExemption`) y https://solana.com/upgrades/reduced-rent | Quedan dos bajadas |
| Inflación | 3,49 %; baja un 15 % al año hasta el 1,5 % | RPC (`getInflationRate`, `getInflationGovernor`) | Mensual |
| SOL delegado | 416,8 M (65,1 %) | RPC | Mensual |
| Rendimiento del staking | 5,18 % antes de comisión, con propinas | https://solanacompass.com/staking | Mensual |
| Lo que queda tras la inflación | 5,2 − 3,5 = 1,7 % | Cálculo propio | Mensual |
| Validadores activos; mayores | 638 (55 más sin votar); 18 reúnen un tercio | RPC (`getVoteAccounts`), cálculo propio | Mensual |
| Memoria del servidor | 256 GB o más | https://docs.anza.xyz/operations/requirements | Si cambia |
| Paradas | Seis; ninguna después del 06-02-2024 | https://status.solana.com/history (y su API) | Comprobar siempre |
| Dinero depositado (DeFi) | 6,7 %; Ethereum, 55,2 % | https://api.llama.fi/v2/chains | Mensual |
| SOL en euros | Kraken, Bitvavo y Bit2Me | API y web de cada plataforma | Mensual |
