# Hoja de datos · guía «Qué es JUST (JST)»

Cada cifra se leyó el 27-12-2026 en su fuente, salvo que se diga otra fecha. Consulta objetivo: «qué es just jst».

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,1584 € · 0,1699 $; 59.º; 1.057 M€ | CoinGecko API |
| Máximo | 0,164286 € el 4-4-2021: −3,6 % en euros (en dólares, 0,193254 $: −12,1 %) | CoinGecko |
| Variación en euros | 30 días, +17,9 %; un año, +384 %. Hace un año: 0,1584 / 4,84 = 0,0327 €, un 80 % bajo el máximo | CoinGecko; cálculo propio |
| Movimiento diario | Más de un 2,7 % en 17 de los últimos 90 días; mediana, 1,2 % | CoinGecko, serie diaria en euros |
| Creados | 9.900.000.000 | Documentación oficial, «Tokenomics» |
| Suministro del contrato | 9.793.336.268 (faltan 106.663.732, destruidos en el propio contrato en julio de 2026) | Contrato TCFLL5dx5ZJdKnWuesXxi1VPwjLVmWZZy9 |
| Agujero negro | 1.775.315.565 JST en T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuWwb | Red TRON |
| Total | 9.793.336.268 − 1.775.315.565 = 8.018.020.703 | Coincide con CoinGecko |
| Circulante | 6.671.020.022 = total − 1.346.999.851 de tres carteras: TPyjyZfs… (660.882.469), TT2T17KZ… (386.117.387) y la tesorería TZJVQuU3… (299.999.995) | CoinGecko y saldos en la red |
| Contrato WJST | 900.015.896 JST bloqueados para votar, que CoinGecko sí cuenta como circulantes | Tronscan |

### Las cinco quemas

| Ronda | Fecha en la cadena | JST | Dinero (anuncio oficial) |
|---|---|---|---|
| 1 | 19-10-2025 | 559.890.753 | 17.726.141 $ (30 % de los 59.087.137 acumulados) |
| 2 | 14/15-01-2026 | 525.000.000 | 10.192.875 de ingreso + 10.340.249 de ahorro |
| 3 | 15-04-2026 | 271.337.579 | 10.972.770 + 10.340.249 |
| 4 | 17-07-2026 | 248.357.799 + 106.663.732 de comisiones de USDJ | 10.281.441 + 10.340.249 |
| 5 | 16-10-2026 | 170.723.144 | 9.280.216 + 10.340.249 |

- Total: 1.881.973.007 JST, 19,01 % de lo creado.
- Dinero (suma propia): 99,8 M$; ahorros, 59,1 M$ (59 %); ingresos nuevos, 40,7 M$. No incluye los JST de USDJ.
- Precio medio de la primera ronda: 17,73 M$ / 559,9 M = 0,0317 $.
- Plan nuevo (anuncio del 23-10-2026): colchón de 50 M$; ingresos de JustLend y GasFree; USDD por encima de 10 M$ y con condiciones; 20,34 M$ de excedente en cuatro plazos desde el cuarto trimestre de 2026.
- Calculadora: 9.280.216 × 4 / 0,17 = 218,4 M de JST, 2,72 % del total; la parte crece 1 / (1 − 0,0272) − 1 = 2,80 %.

### Votos (contrato de gobierno TEqiF5JbhDPD77yjEfnEMncGRZNDt2uogD)

- Reglas: más de 200 M de WJST para proponer; 600 M a favor; 3 días y 48 horas de espera.
- Propuestas 14 (16-10-2022) a 44 (15-12-2026): 31, todas ejecutadas. TPyjyZfs… y TT2T17KZ… suman entre el 99,874 % (n.º 36) y el 100 % de los votos. Máximo de votantes en una: 6. Máximo de votos del resto: 883.360.
- TPyj, de la 14 a la 21 (18-11-2023); TT2T, desde la 22 (29-12-2023), con TPyj a su lado en la 24, la 26 y la 28.
- Propuesta 44: 600.000.001 a favor, 2,2 en contra.

### JustLend

| Dato | Valor | Fuente |
|---|---|---|
| Valor depositado | 5.481 M$ (préstamos netos 2.638, sTRX 2.850, V2 2,1); 9.271 el 4-12-2024; 3.716 el 30-08-2026 | DefiLlama |
| Mercado de préstamos | 2.899 M$ depositados, 183 prestados (6,3 %) | API oficial |
| Mercados | ETH 765, sTRX 678, TRX 501, USDD 397, BTC 315, USDT 208 (M$) | API oficial |
| Interés de depósito / préstamo / factor | USDT 2,26 / 3,96 / 75 %; TRX 0,38 / 4,61 / 75 %; USDD 0,00 / 7,00 / 85 %; JST 0,30 / 4,91 / 60 % | API oficial |
| Concentración | ETH 99,96 % (1 cartera); BTC 96,3 % (2); sTRX 95,7 % (2); TRX 94,6 % (2); USDD, la mayor 18,4 %. Siete carteras: 2.190 M$, 75,6 % | Titulares de jTokens en Tronscan; cálculo propio |
| sTRX | 9.879 M de TRX; 2,74 % base; comisión del 20 %; 14 días para salir | API oficial y documentación |
| Ingresos | Un año: 37,53 M$ de sTRX y 1,27 de préstamos (97 % / 3 %). 30 días: 2,46 M$ | DefiLlama |
| Liquidación | Se paga hasta el 50 % de la deuda y se cobra un 8 % de premio | Contrato y documentación |
| Deuda incobrable | 626.872,62 USDCOLD cubiertos en marzo de 2026 | Anuncio oficial, 14-04-2026 |
| Seguridad | Dos auditorías citadas; recompensa máxima de 50.000 $ | Documentación e Immunefi |

### Ecosistema y personas

- USDJ apagado el 17-11-2025; canje fijo, 1 USDJ = 1,5532 TRX. Anuncios oficiales.
- 23-10-2026: JustLend (producto) y JUST DAO (gobierno). Anuncio oficial.
- USDDOLD: factor de garantía del 85 % al 0 % el 20-12-2026. USDD: 1.480 M$ en circulación (CoinGecko).
- Tron Inc.: 677.596.800 TRX en sTRX; Weike Sun, presidente del consejo y padre de Justin Sun. Formulario S-3/A, 13-03-2026.
- SEC, LR-26496 (5-03-2026): sentencia **propuesta**; Rainberry, 10 M$ sin admitir ni negar; se retiran las acusaciones contra Sun y las dos fundaciones. No menciona JST ni JustLend.

### España

- Kraken: JST/EUR activo; 9.690 JST en 24 h y 6 operaciones. Bit2Me: JST/EUR activo. Bitvavo: sin mercado, con depósitos y retiradas en mantenimiento. API de cada una.
- Intereses de préstamos: consulta V0648-24, como en la guía de Aave.

## Solo por prensa o sin comprobar

- Compra de Poloniex por un grupo con Sun, y venta de JST en LaunchBase (mayo de 2020): CoinDesk y otros medios; leído en resúmenes de búsqueda, no en el artículo completo.
- De quién son las carteras que votan y las que depositan: sin etiqueta pública. No se atribuyen.
- Propuestas 1 a 13: sin registro legible.
- Sentencia firmada del caso de la SEC: no encontrada.
- Respaldo de USDD: según el proyecto.
- Contenido de los PDF de auditoría: no leído.
- Lo que ingresa GasFree por trimestre: solo hay un acumulado (12,027 M$ desde marzo de 2025).
- Comisión de retirada de JST en Kraken y Bit2Me: no se publica en su API.

## Capturas

- `reglas-votacion-jst`, `propuesta-recompra-jst` y `liquidacion-justlend`.
- No se pudieron capturar los anuncios de soporte, DefiLlama ni Tronscan: verificación contra robots o límite de peticiones. No se forzó.
