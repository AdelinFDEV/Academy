# Hoja de datos · guía «Qué es Pyth Network»

Guía nueva, montada el 27-12-2026. Cada cifra se leyó ese día en su fuente, salvo que se diga otra cosa.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio | 0,03743 € · 0,04013 $; puesto 115; 294,75 M€ | CoinGecko API |
| Variación, en euros | 30 días, −15,5 %; un año, −28,2 % | CoinGecko, `market_chart` |
| Máximo y mínimo | 1,099 € el 15-3-2024 (−96,6 %) · 0,02563 € el 6-6-2026 | CoinGecko |
| Oferta | 7.874.957.671 en circulación de 10.000 M | CoinGecko; total leído también en Solana |
| Precio e intervalo | BTC 49.975,66 ± 29,93 $; ETH 1.600,81 ± 0,73 $; SOL 60,74 ± 0,038 $ (17:48 UTC) | Contrato de Pyth en Arbitrum, `0xff1a0f4744e8582DF1aE09D5611b887B6a12925C`, `getPriceUnsafe` |
| Último BTC escrito en Ethereum | 23-7-2026 | Contrato `0x4305FB66…69C6` |
| Publicadores | Más de 138; «114 blockchains» (cifras de la web, de septiembre de 2026) | pyth.network |
| Método | Mediana de los publicadores; intervalo = distancia mayor a los percentiles 25 y 75; campo experimental | docs.pyth.network |
| Redes | 24 EVM + Solana, Fogo, Sui, IOTA, Cardano y Stellar = 30. Sin soporte desde el 26-8-2026: 62 EVM + Aptos, CosmWasm, Fuel, Movement, NEAR, Stacks, Starknet y TON = 70 | docs.pyth.network, recuento propio |
| Firmas | De 19 guardianes de Wormhole a 5 claves de Pyth con umbral 3 | OP-PIP-132 y 133 |
| Planes | Empresas: 500, 2.500 y 10.000 $/mes. Particulares: gratis con 15 min de retraso, desde 20 $/mes | Web de Pyth |
| Ingresos de noviembre | 1.214.866 $: DAO 734.980, Douro Labs 479.886. Abril, 361.387 $. Desde sept. de 2025: 6.377.314 $, DAO 3.862.927 $. Unas 345 cuentas de pago | Informe de Douro Labs, foro; cuentas, informe de noviembre del blog de Pyth |
| Compras de la reserva | Dic-25 2,157 M; ene 2,190; feb 2,205; mar 2,752; abr 2,474; may 2,570; jun 1,804; jul 1,145; ago 0,670; sep 2,582; oct 15,110; nov 10,786; dic 19,185. **Suma: 65,63 M** (0,83 % de lo que circula) por 3,436 M USDC, más 970 SOL y 8.610 INJ | Informes mensuales del foro; suma propia |
| Tesorería | 81,42 M de PYTH (≈ 3,06 M€), cartera `Gx4MBPb1vqZLJajZmsKLg8fGw9ErhoKsR8LeKcCKFyak` | Lectura en Solana |
| Reparto y desbloqueos | 52/22/10/10/6 %. 1.500 M iniciales; 8.500 M a los 6, 18, 30 y 42 meses del 20-11-2023 | docs.pyth.network |
| Último desbloqueo | ≈ 20-5-2027: 2.125 M (ecosistema 1.125; publicadores 537,5; ventas privadas 250; desarrollo 212,5) = 27 % de lo que circula, ≈ 80 M€ | Documentación y foro; porcentaje y euros, cálculo propio |
| Staking | Recompensa 0 desde el 22-4-2026 (OP-PIP-103); penalización de hasta el 5 % activa; 667 M en OIS y 932 M en gobierno | staking.pyth.network y foro |
| Fallo de 2021 | 20-9-2021, 12:21-12:23 UTC: BTC a 5.402 $; dos publicadores, error de decimales; hubo liquidaciones | Informe de Pyth |
| Paradas | 22-5-2026, 06:58-13:04 UTC (sistema gratuito); 3-12-2026, 18:14:38-18:17:00 UTC (Pyth Pro) | Página de estado de Pyth |
| Morpho, 2-3-2025 | Tres posiciones cbETH/WETH, ≈ 14 ETH; desfase entre dos precios | Re7 Labs, foro de Morpho |
| España | Kraken y Bitvavo (PYTH/EUR) y Bit2Me. Bitvavo: 15 PYTH de retirada, mínimo 27, por Solana | API y web de cada una |

## Cálculo propio, dicho como tal

- **Dinero que depende**: `api.llama.fi/protocols`, campo `oraclesBreakdown`, tipos Primary y Aggregator, solo en las cadenas que cita cada uno, sin exchanges ni cadenas. Chainlink 30.637 M$, Chronicle 8.049, RedStone 4.450, Pyth 2.350 (274 proyectos; Jupiter Lend 917, Kamino Lend 865), de un total de 55.487. DefiLlama reserva su tabla de oráculos a clientes de pago. Pyth da 8.500 M$ (abril).

## Por prensa o con cautela

- **PIB**: la web del Departamento de Comercio no se deja leer por programas; el contenido de la nota sale de buscadores, de The Block y del blog de Pyth. Subida de PYTH ese día: 69 % (The Block).
- **Origen en Jump**: prensa de 2021. Douro Labs: Business Wire, 29-8-2023.
- **Precio alrededor del desbloqueo de mayo de 2026**: 0,0434 € el día 15; mínimo el 6 de junio. No se atribuye solo al desbloqueo.

## Sin comprobar

- Los mayores dueños de PYTH: los nodos públicos de Solana rechazan esa consulta.
- Por qué la tesorería (81,4 M) no cuadra con compras (65,6), pagos de Douro en PYTH (24,2) y sobrante del staking (0,85), que suman 90,7 M. La guía solo dice que se mezclan compras y pagos.
- La comisión de retirada de Kraken.
- Un informe público sobre la parada del 22-5-2026.
- Si las cifras de staking para votar y para respaldar se solapan.

## Capturas

`intervalo-de-confianza`, `redes-sin-soporte`, `ingresos-noviembre`, `informe-reserva-diciembre`, `calendario-desbloqueos`, `staking-total`, `fallo-bitcoin-2021`.

## Qué caduca

Precio y lecturas, a diario · ingresos y reserva, cada mes · redes y planes, al cambiar la documentación · **la guía entera, en mayo de 2027**, con el último desbloqueo (constantes en `GuidePythDesbloqueo.tsx`).
