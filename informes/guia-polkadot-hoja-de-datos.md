# Hoja de datos · guía «Qué es Polkadot»

Guía nueva, investigada y escrita el 27-12-2026. Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/polkadot/page.tsx`.

## Leído en la propia red (RPC públicos de Asset Hub y de la Relay Chain, 27-12-2026, 05:30 UTC)

| Dato | Valor | De dónde sale |
|---|---|---|
| DOT creados | 1.718.608.516 en Asset Hub (la Relay Chain guarda 0,24 M más de restos) | `Balances.TotalIssuance`; CoinGecko da 1.718,6 M |
| DOT nuevos en 30,7 días | 4.703.184 (del 26-11 12:23 al 27-12 05:30 UTC): 153.132 al día, 55,93 M al año | Diferencia de `TotalIssuance` entre dos bloques |
| Inflación | 55,93 / 1.718,6 = 3,25 % | Cálculo propio |
| DOT creados el 14-3-2026 | unos 1.674,2 M: (2.100 − 1.674,2) × 13,14 % = 55,95 M | `TotalIssuance` del 13 y el 15-3; confirma la regla |
| DOT en staking | 897.835.695 (52,2 %), era 2396 | `Staking.ErasTotalStake` |
| Premio diario a stakers | 69.215,64 DOT (era 2395, completa); a validadores, 18.528,96 | `Staking.ErasValidatorReward` y `ErasValidatorIncentiveBudget` |
| Rendimiento | 69.215,64 × 365,25 / 897,8 M = 2,82 % | Cálculo propio; 21Shares publica 2,80 % |
| Reparto de la emisión | 45,2 % stakers, 12,1 % validadores, 42,7 % reserva | Referéndum 1909 y foro; 18.529 / 153.132 = 12,1 % en la red |
| Mínimos | Nominar, 250 DOT; grupo, 1 DOT; validador, 10.000 DOT propios | `MinNominatorBond`, `MinJoinBond`, `MinValidatorBond` |
| Comisiones | Validadores, máximo 0 %; grupos, máximo 10 % | `Staking.MaxCommission`, `NominationPools.GlobalMaxCommission` |
| Castigo a nominadores | Desactivado | `Staking.AreNominatorsSlashable` = 0 |
| Retirada | Nominadores, 2 eras (unos 2 días); validadores, 28 | Constantes `NominatorFastUnbondDuration` y `BondingDuration` |
| Premios sin reclamar | Se pierden pasadas 84 eras (días) | Constante `HistoryDepth` y documentación oficial |
| Validadores activos | 320; nominadores, 27.826; en grupos, 32.553 | `ValidatorCount`, `Session.Validators` y contadores |
| Cadenas | 87 registradas; 28 cambiaron de cabecera en 600 bloques (1 h) y las mismas 28 en 24 h. De la red, 6: Asset Hub, Collectives, Bridge Hub, People, Coretime y Bulletin | `Paras.ParaLifecycles` y `Paras.Heads` |
| Moonbeam (id 2004) | Ya no figura en el registro | `Paras.ParaLifecycles` |
| Operaciones en Asset Hub | 124 firmadas en 1.200 bloques repartidos por el último día (y 52 en otra muestra de 500): unas 4.300 al día, con un margen de ±18 %. En la guía, «unas 4.000», dicho como estimación | Muestreo propio. No cuenta las que van por la capa de Ethereum (3 en la muestra) |
| Saldo mínimo de una cuenta | 0,01 DOT | Constante `ExistentialDeposit` |
| Arranque | 26-5-2020, 15:36 UTC | Fecha del bloque 1 |

## Otras fuentes primarias

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto y capitalización | 0,50 € (0,538 $), 67.º, 860 M€ | CoinGecko, 27-12-2026, 05:30 UTC |
| Máximo y mínimo | 47,60 € el 4-11-2021 (−98,9 %); 0,429 € el 5-12-2026 | CoinGecko |
| Variación | 30 días, −21,8 %; un año, −69,5 % | CoinGecko |
| Tope y calendario | 2.100 M; primer recorte el 14-3-2026, de 120 M a unos 55,8 M al año; se reduce cada dos años | Referéndum 1710 (81,1 % a favor), blog de Parity (2-3-2026) y foro oficial |
| Emisión por tramos | 55,9 · 41,2 · 30,4 · 22,4 M al año (2026, 2028, 2030, 2032) | Cálculo propio con la regla del 1710; el foro dice que baja un 26,28 % cada dos años |
| Fin del castigo y de los 28 días | 6-7-2026, referéndum 1910 | Foro oficial y Subsquare (ejecutado) |
| Propuesta de enero | Parte de validadores del 12,1 % al 24,7 %, desde la reserva; «nominator rewards stay as they are» | Foro oficial, «Metanode v0.1», 11-12-2026 |
| Validadores de 600 a 320 | Primer paso el 12-11-2026 (referéndum 1966) | Subsquare y foro |
| Mudanza a Asset Hub | 4-11-2025, 8 h 39 min, 1.633,3 M de DOT, 1.526.324 cuentas | Informe en el foro oficial |
| Contratos en Polkadot Hub | 27-1-2026 | Blog de Parity |
| Coretime | Bloques de 28 días o bajo demanda; sustituye a las subastas | Documentación oficial. Septiembre de 2024, 96 semanas y los 32,5 M de Acala: heredado de nuestra ficha «subred» |
| JAM | Red de pruebas pequeña (acta del 15-12-2026); «due to launch mid 2027» (Parity, 9-12-2026); acabará en un hard fork (Parity, 12-10-2026) | Foro oficial y blog de Parity |
| Recorte en Parity | 29-10-2026, menos puestos; tres prioridades. Sin cifra de personas | Nota de Gavin Wood en el blog de Parity |
| Vuelta de Wood a la dirección | Anunciada el 13-8-2025, efectiva a finales de agosto | Blog de Parity |
| Cuentas poscuánticas | Objetivo: final del primer trimestre de 2027 | Blog de Parity, 9-12-2026 |
| Aplicación | Android, 9-12-2026; iPhone, en revisión | polkadot.com |
| Estrategia de noviembre | 97,3 % de los votos; apoyo de 2,16 M de DOT, el 0,13 % | Referéndum 1954, Subsquare |
| Dinero en aplicaciones | Hydration 30,47 M$ (máximo, 376,5 M$ el 19-9-2025), Bifrost 1,60, Astar 0,73. DefiLlama no publica un total de Polkadot | API de DefiLlama |
| Stablecoins en Polkadot Hub | 66,2 M$ (USDT 37,0; USDC 29,3) | API de DefiLlama |
| Fondo TDOT | 5.462.045 $ al 24-12-2026; comisión 0,30 %; 85 % en staking; recompensas 2,80 % | Ficha de 21Shares |
| Fallo de Asset Hub | 24 a 26-10-2026; 1,381 M$ de la tesorería; arreglo listo en junio sin desplegar | Informe del incidente, foro oficial |
| España | Par DOT/EUR en Kraken y Bitvavo (API) y venta en Bit2Me (web). Retirada en Bitvavo: 0,57 DOT, mínimo 2 | API y web de cada plataforma |

## Solo por prensa: en la guía se dice de dónde sale

- **Moonbeam se muda a Base**: Cointelegraph. Su borrado del registro, comprobado en la red.
- **Acala prevé cerrar el 10-2-2027**: crypto.news, sobre su carta. El 27-12-2026 seguía produciendo bloques. Las fuentes no coinciden en si el referéndum 195 ya se aprobó: la guía dice «prevé».
- **Hyperbridge, unos 2,5 M$**: Decrypt, con la cifra del equipo.
- **Hydration, 2,23 M$ y depositantes sin pérdidas**: crypto.news, sobre el informe del proyecto.
- **Salida de TDOT el 6-3-2026**: The Block. **Voto de JAM en mayo de 2024**: Decrypt.

## Sin comprobar

- **Licencias MiCA** de Kraken, Bitvavo y Bit2Me: heredado de la guía de Avalanche, no releído en el registro europeo.
- **Red exacta** que enseña cada plataforma al retirar. Bitvavo solo la llama «DOT».
- **V1766-22**: criterio heredado de las otras guías.
- **Fecha del segundo y tercer recorte de validadores**: solo se sabe que ya son 320.

## Capturas

- `referendum-tope-dot`, `foro-desvinculacion-dos-dias`, `carta-gavin-wood-parity`, `etf-tdot-21shares`: colocadas en la guía.
- **DefiLlama no se pudo capturar**: pide una verificación contra robots, y no se fuerza.
- **Sobran dos**, sin usar: `defillama-hydration` (salió el muro) y `emision-staking-calendario` (calendario previsto en abril, ya superado).

## Qué caduca antes

1. **Enero de 2027**: reparto de la emisión (Metanode, referéndum 1977 y siguientes).
2. **10 de febrero de 2027**: cierre de Acala; bajará el número de cadenas activas.
3. **Finales de marzo de 2027**: cuentas poscuánticas. **Mediados de 2027**: JAM.
4. Precio, dinero en aplicaciones, premio del staking y fondo TDOT: en cada revisión.

## Corrección del 27-12-2026 (variaciones de precio)

En euros, con el histórico diario de CoinGecko (`market_chart`): −69,1 % a un año, −17,8 % a 30 días. Las variaciones de `coins/markets` salen en dólares aunque se pida `vs_currency=eur`; si más arriba hay otra cifra, manda esta.
