# Hoja de datos · guía «Qué es Algorand (ALGO)»

Todo leído el 27-12-2026. Lo que caduca está apuntado también en la cabecera de `src/app/guias/algorand/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,0988 € (0,1060 $); 66.º; 898 M€ | CoinGecko API |
| Máximo y mínimo | 3,15 € el 20-6-2019 (−96,9 %); 0,0635 € el 21-11-2026 | CoinGecko |
| Serie diaria en euros | 21-11: 0,0667 · 27-11: 0,0746 · 3-12: 0,0732 · 6-12: 0,1211 · 10-12: 0,0865 · 27-12: 0,0990. Hace un año: 0,1019 | CoinGecko, `market_chart` |
| Oferta | Circulan 9.088,2 M; máximo 10.000 M | CoinGecko |
| Los 10.000 M existen desde el arranque | El reparto inicial suma 10.000.000.000 ALGO exactos | Archivo de génesis, GitHub de Algorand |
| Segundos por bloque | 2,818 (muestra de unas 200.000 rondas hasta la 68.277.277); 2,807 en un millón | Nodo público (algonode) |
| Operaciones por segundo | 10,4, con las internas de contratos | Contador de la red |
| Comisión mínima | 0,001 ALGO | Parámetros de la red |
| Tamaño de los comités | 20 propuestas esperadas; comité final de 1.500 votos con umbral de 1.112 (74 %) | `config/consensus.go`, GitHub |
| Bono por bloque | 8,016298 ALGO; un millón de bloques antes, 8,097271. Empezó en 10; baja un 1 % cada millón | Cabecera de los bloques; `consensus.go` |
| Comisiones para quien propone | 50 %; media de 0,0164 ALGO por bloque | Muestra de 1.456 bloques; `consensus.go` |
| Pago medio | 8,033 ALGO. Cobra el 80,7 % de los bloques; el resto los propone una cuenta no apuntada | Misma muestra |
| ALGO en el consenso | 1.861,3 M; 1.493 cuentas; las 20 mayores, 51,7 % | Nodo e indexador públicos |
| Requisitos para cobrar | De 30.000 a 70 M de ALGO; alta de 2 ALGO | `consensus.go` y documentación |
| Equipo recomendado | 16 GB de RAM, 100 GB SSD, 8 vCPU | Documentación de Algorand |
| Bono «insostenible» a propósito | Texto literal de la especificación | specs.algorand.co |
| Fondo de recompensas | 15,99 M ALGO; gasto de unos 198.800 al día: unos 80 días | Cuenta `Y76M3MSY…` |
| Reti | 598,9 M ALGO; comisión mediana 5 %, de 0 a 100 %; entrada desde 1 ALGO | App 2714516089 |
| Folks y Tinyman | 10 % (xALGO) y 8 % (tALGO) | Documentación y contratos |
| Recompensas hasta enero de 2028; tope y comisión mínima intactos; consejos cerrados; ayudas (xGov) en pausa desde el 6-12 | Nota del 6-11-2026 | algorand.co |
| Cuentas Falcon | Nativas desde agosto de 2026; 0,003 ALGO por envío | Blog de Algorand; `consensus.go` |
| Votos y sorteo | Previstos para 2027 | Boletín de diciembre de 2026 |
| Dinero en aplicaciones | Algorand 30,6 M$; máximo 319 M$ el 10-2-2024. NEAR 106, Cardano 35,1, Hedera 17,8, Solana 4.106. Lofty, aparte, 101,5 | API de DefiLlama |
| Stablecoins | 72,6 M$; 137,5 M$ el 28-11 | API de DefiLlama |
| Reservas de la fundación | 1.134,5 M (31-12-2025); 24 M vendidos en el primer trimestre de 2026 | Informe de transparencia |
| SEC, marzo de 2026 | ALGO, materia prima digital (interpretación) | Registro Federal, 2026-05635, leído en govinfo |
| España | ALGO con euros en Kraken, Bitvavo y Bit2Me; retirar en Bitvavo, 3,2 ALGO | API de cada plataforma; registro CASPS de la ESMA |

## Cálculos propios

- Rendimiento: 11,2 M de bloques × 8,033 / 1.861,3 M = 4,83 % al año, al ritmo de hoy. El bono baja cerca de un 11 % en doce meses.
- 30.000 ALGO = 2.964 €: unos 1.450 ALGO (143 €) y 180 bloques al año. Solo con comisiones, unos 3 ALGO.
- 5 % de comisión sobre eso: 7 €. Un nodo de 60 € al año (cifra de ejemplo) iguala esa comisión con unos 250.000 ALGO.
- Caída que borra el año: 4,83 / 104,83 = 4,6 %.
- Reservas: 98,5 M menos en medio año; 1.036 / 197 al año = algo más de 5 años.
- Volver a 3,15 €: multiplicar por 32; 3,15 × 9.088 M = 28.600 M€.

## Capturas en la guía

`bloque-recompensa` (explorador Lora), `hoja-ruta-poscuantica`, `bono-insostenible`, `recompensas-hasta-2028`. Pera Explorer, DefiLlama y el Registro Federal piden verificación: no se forzaron.

## Solo por prensa o sin comprobar: dicho con cautela

- **Causa de la subida de diciembre**: las fechas encajan con la ola de noticias sobre cuántica (30-11, 2-12 y 1/3-12), pero nadie puede probarla.
- **Reservas a 30-6-2026** (1.036 M), recompensas y comisiones del tercer trimestre (20,06 M y 98.000 ALGO) y operaciones (−13,8 %): Blockworks.
- **Despido del 25 %**: The Block, 18-3-2026. **FIFA y El Salvador**: The Block. De El Salvador no se encontró ningún resultado; no es prueba de que no exista.
- **HesabPay** (35 M$ y 625.000 personas): lo publica Algorand.
- **MyAlgo**: unas 25 cuentas y 9,2 M$; otras cuentas dan 8,6 y 9,6. Solo prensa.
- **NSA, 2-12-2026**: The Block. **Respuesta de los 21 criptógrafos**: comunicado del grupo; Peikert trabaja para Algorand.
- **Historial de recargas del fondo de recompensas**: el indexador gratuito no lo sirve.
- **Que la red no se haya parado nunca**: solo lo afirman webs promocionales. No se dice en la guía.
- **Si las cuentas Falcon pueden hacer staking**: sin comprobar. No se dice en la guía.
