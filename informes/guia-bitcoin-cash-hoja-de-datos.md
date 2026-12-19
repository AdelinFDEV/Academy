# Hoja de datos · guía «Qué es Bitcoin Cash»

Revisión a fondo del borrador del 14-11-2026, hecha el 19-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/bitcoin-cash/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precios | BTC 44.224 €; BCH 172,09 €; BSV 13,11 €; XEC 0,00000429 € | CoinGecko API, 19-12-2026 |
| Lo recibido por 1 BTC | 172,09 + 13,11 + 4,29 = 189,49 €: el 0,43 % de 44.224 € | Cálculo propio |
| Puesto y capitalización de BCH | 22.º; 3.465 M€. Bitcoin, 890.074 M€ | CoinGecko |
| Máximo histórico de BCH | 3.187,12 € el 19-12-2017 (hoy −94,6 %); un año, −70,5 % | CoinGecko |
| BCH emitidos | 20.132.712 (95,9 %) | CoinGecko y Blockchair |
| Operaciones en 24 h | BCH 10.976; BTC 511.263: unas 47 veces menos | API de Blockchair |
| Comisión mediana y media | BCH 0,00084 $ y 0,0045 $; BTC 0,0146 $ y 0,229 $ (1 € = 1,067 $) | API de Blockchair |
| Potencia | BCH 4,30 EH/s; BTC 877,7 EH/s: el 0,49 % | API de Blockchair |
| Tamaño medio de bloque | BCH 84,3 KB (últimos 100; máx. 474 KB), el 0,26 % de 32 MB; BTC 1,64 MB (últimos 15, mempool.space) | API de Blockchair y mempool.space |
| Lightning | 3.793,8 BTC de capacidad, 32.674 canales, 16.232 nodos (último recuento de mempool.space, 30-08-2026) | API de mempool.space |
| Mejora del 15-05-2026 | P2S, bucles acotados, funciones y operaciones con bits | Especificación oficial de Bitcoin Cash Node |
| Sentencia COPA contra Wright | Fallo oral el 14-03-2024; sentencia escrita el 20-05-2024: Wright no es Satoshi | Web oficial de la judicatura de Inglaterra y Gales |
| BCH con euros | Kraken, Bitvavo, Bit2Me y Coinbase. Retirada en Bitvavo, 0,006 BCH (≈ 1 €); ingresos con 6 confirmaciones | API de cada plataforma |
| Hacienda | Sin consulta vinculante de la DGT sobre divisiones a 19-12-2026 | Búsqueda en prensa especializada y despachos; la base de la DGT no se consultó directamente |

## Capturas en la guía

- `especificacion-mejora-2026`: la especificación oficial de la actualización del 15-05-2026.
- `sentencia-copa-wright`: la página oficial de la sentencia.
- `mempool-lightning-capacidad`: las estadísticas de Lightning en mempool.space.
- **No se pudieron capturar**: Blockchair (403), CoinGecko y el explorador de Bitcoin Unlimited (control antibots).

## Lo que se quitó o se corrigió del borrador

- **La calculadora y su texto**: con BTC a 44.224 €, 1 BTC dio 189,49 € en las tres divisiones, el 0,43 %.
- **Uso de la red**: de 34 a unas 47 veces menos operaciones que Bitcoin; bloques de 84 KB frente a 1,64 MB.
- **Precio**: de −94 % a −94,6 %, con −70,5 % en el último año. Puesto 22.
- **Potencia**: el 0,49 % de la de Bitcoin.
- **COPA contra Wright**: se precisa el fallo de marzo y la sentencia escrita de mayo de 2024, con captura.
- **España**: dónde comprar con euros y el coste de retirar.

## Solo por prensa o sin comprobar: dicho con cautela

- **Las tres lecturas fiscales de una división**: interpretaciones de asesores, sin consulta de la DGT.
- **Comisión media de 2017 por encima de 50 $**: BitInfoCharts, heredado del borrador.
- **Phishing de Bitcoin Gold de 2017**: heredado del borrador.
- **Lightning**: mempool.space no actualiza su recuento desde el 30-08-2026.
