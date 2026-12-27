# Hoja de datos · guía «Qué es Bitcoin»

Guía nueva, montada el 27-12-2026. Consulta: «qué es bitcoin». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/bitcoin/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio | 45.870 € · 49.185 $ | CoinGecko API |
| Capitalización y peso | 923.748 M€; 55,3 % del mercado | CoinGecko |
| Máximo en euros | 107.662 €, 6-10-2025: hoy −57,4 %; a un año en euros, −38,4 % | CoinGecko |
| Altura y emitidos | Bloque 981.794; 20.130.609 BTC según las reglas (95,86 %); quedan 869.391 | mempool.space y cálculo propio |
| Próximo halving | Bloque 1.050.000: faltan 68.206, unos 474 días a diez minutos | Cálculo propio |
| Emisión | 3,125 por bloque, unos 450 al día: +0,82 % al año | Cálculo propio |
| Comisión | 1 sat/vB para entrar en el siguiente bloque; envío de 140 vB: 140 sat, 0,064 € | mempool.space, `fees/recommended` |
| Lo que cobra un minero | 3,1439 BTC de media por bloque (últimos 1.008): 144.211 €. Las comisiones son el 0,6 % | mempool.space, `reward-stats/1008` |
| Reparto de la minería | 915 bloques en 7 días: Foundry 25,6 %, AntPool 20,1 %, F2Pool 16,4 % (62,1 % entre los tres) | mempool.space, `pools/1w` |
| Primer bloque | 3-1-2009, 50 BTC; lleva «The Times 03/Jan/2009 Chancellor on brink of second bailout for banks» | La propia red |
| Operaciones al día | 549.404 de media en 31 días | Coin Metrics |
| Energía | 138 TWh al año, 0,5 % de la electricidad mundial; 52,4 % sostenible (con nuclear); encuesta que cubre el 48 % de la actividad | Cambridge, 28-4-2025 |
| Retirada en Bitvavo | 0,000028 BTC (1,28 €) | API de Bitvavo |

## Las caídas (Coin Metrics, precio diario en dólares)

| Máximo | Mínimo | Caída | Días al mínimo | Días hasta volver |
|---|---|---|---|---|
| 8-6-2011 · 29,03 | 18-11-2011 · 2,11 | −92,7 % | 163 | 622 |
| 4-12-2013 · 1.134,93 | 14-1-2015 · 175,64 | −84,5 % | 406 | 1.177 |
| 16-12-2017 · 19.640,51 | 15-12-2018 · 3.185,07 | −83,8 % | 364 | 1.080 |
| 8-11-2021 · 67.541,76 | 9-11-2022 · 15.758,29 | −76,7 % | 366 | 847 |
| 6-10-2025 · 124.824,45 | 5-12-2026 · 42.835,44 | −65,7 % | 425 | abierta |

Más cortas, nombradas al pie: abril a julio de 2013 (−71,2 %) y abril a julio de 2021 (−53,1 %). Es precio de cierre: el mínimo dentro del día fue más bajo (41.334 $ el 5-12-2026).

## Capturas en la guía

`documento-satoshi`, `bloque-genesis`, `reparto-mineria`, `cambridge-energia`, `aviso-esma`.

## Con cautela o fuera

- **Energía en 2026**: la prensa habla de 190 TWh y un 59,4 % bajo en carbono, de una presentación preliminar de Cambridge. No está publicado: se deja la cifra de 2025.
- **Bitcoin perdidos** (unos 3,7 millones, Chainalysis): es una inferencia antigua. Fuera.
- **Número de nodos**: Bitnodes está en reconstrucción y no da la cifra. Se dice «miles».
- **Comisión de retirada en Kraken y Bit2Me**: no se pudo leer sin cuenta. Solo se da la de Bitvavo.
- **Capacidad de Lightning**: el último dato público de mempool.space es de agosto. Fuera.
