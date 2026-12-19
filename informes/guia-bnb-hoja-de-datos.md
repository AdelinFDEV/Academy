# Hoja de datos · guía «Qué es BNB»

Revisión a fondo del borrador del 13-11-2026, hecha el 19-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/bnb/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de BNB | 454,55 $ · 426,07 € | CoinGecko API, 19-12-2026 |
| Puesto y capitalización | 5.º; 56.011 M€ | CoinGecko |
| Máximo histórico | 1.369,99 $ el 13-10-2025 (hoy −66,8 %); un año, −47,1 %; 30 días, −21,7 % | CoinGecko |
| Volumen de 24 h | 368 M€ | CoinGecko |
| BNB que existen | 131.508.219 (todos en circulación; máximo inicial 200 M) | CoinGecko |
| Quemas de 2026 | 34.ª, 15-01: 1.371.803,77 (quedan 136.361.374,34). 35.ª, 15-04: 1.569.307,34 (134.786.916,53). 36.ª, 15-07: 1.615.827,795 (133.166.127,91). 37.ª, 19-10: 1.646.196,44 (131.512.085) | Avisos oficiales en bnbchain.org/en/blog/<n>th-bnb-burn |
| Quemado en 2026 | 6.203.135 BNB, el 4,5 % de los 137,73 M de principios de año | Suma propia de los avisos |
| Fórmula de la quema trimestral | B = N × 1000 / (P + K). N, bloques del trimestre convertidos a la base de 3 s (a 0,45 s, N = ⌊R × 3/20⌋); P, precio mediano del trimestre; K = 1000 | bnbburn.info (NodeReal) y aviso de la 37.ª |
| Comprobación de la fórmula | Trimestre medio de 91,25 días a 0,45 s: R = 17.520.000, N = 2.628.000. Con P ≈ 610 $ sale 1,63 M, en línea con la 37.ª (1,65 M) | Cálculo propio |
| Quema continua (BEP-95) | 302.611,93 BNB en total; 444,52 en los últimos 7 días | bnbburn.info, 19-12-2026 |
| Hueco entre los avisos 36.ª y 37.ª | 133.166.128 − 1.646.196 = 131.519.932 frente a 131.512.085: 7.847 BNB de quema continua en el trimestre, el 0,5 % de la trimestral | Cálculo propio |
| Tiempo de bloque | 0,450 s de media en los últimos 200.000 bloques | RPC pública bsc-dataseed.bnbchain.org, bloque 140.327.608 |
| Precio del gas | 0,05 gwei; límite de gas por bloque, 80 M | RPC pública |
| Coste de un envío de BNB | 21.000 × 0,05 gwei = 0,00000105 BNB ≈ 0,00045 € | Cálculo propio |
| Operaciones al día | ≈ 15 millones (77 por bloque de media en una muestra de 400 bloques del último día) | Cálculo propio sobre la RPC pública |
| Validadores | 45 activos de 56; 23.995.405 BNB en staking (18 % de los que existen); rendimiento «hasta 1,63 %» | bnbchain.org/en/bnb-staking, 19-12-2026 |
| Conjunto de consenso | 45 direcciones en el contrato de sistema ValidatorSet (0x…1000) | Llamada getValidators() por la RPC |
| Retirar el staking | 7 días de espera; cambiar de validador, sin espera y con un 0,002 % de comisión | docs.bnbchain.org, guía de staking |
| DefiLlama | Valor en aplicaciones: BSC 5.ª, 3.580 M$. Stablecoins: BSC 3.ª, 12.980 M$ (Ethereum 129.440, Tron 90.330) | API de DefiLlama, 19-12-2026 |
| BNB con euros en plataformas con licencia | Kraken (BNBEUR), Bitvavo (BNB-EUR), Bitstamp (bnbeur), Bit2Me (BNB/EUR). Coinbase solo en dólares | API públicas, 19-12-2026 |
| Retirada en Bitvavo | 0,00094 BNB (≈ 0,40 €), solo por la red BSC, 35 confirmaciones para ingresar | API de Bitvavo |
| Binance y España | Retiró la solicitud MiCA en Grecia el 24-06-2026; desde el 01-07-2026 sin servicio normal; cierre de las cuentas afectadas el 31-12-2026; desde el 29-11 cobra el 0,025 % mensual del saldo, mínimo 10 USDC; quien tenga menos, lo pierde entero; retiradas abiertas | CoinDesk, 07-11-2026, con declaraciones de un portavoz de Binance y los correos a clientes |
| Robo a Binance | 29-10-2026: unos 6.340 M$ sacados del servicio interno que firma las retiradas; Binance lo cubre con fondos propios y congela unos 3.000 M$; el 12-11 dice haberlo repuesto todo. Autoría sin confirmar | CoinDesk, 30-10-2026; TRM y Elliptic dan 6.360 y 6.430 M$ |
| Indulto de Changpeng Zhao | 23-10-2025 (firmado el 22) | AP, The Block |

## Capturas en la guía

- `aviso-37-quema-bnb`: las cifras del aviso oficial de la 37.ª quema (bnbchain.org).
- `bnbburn-contador-quemas`: la quema continua y la fórmula trimestral (bnbburn.info).
- `bnb-staking-validadores`: 45 de 56 validadores, BNB en staking y rendimiento (bnbchain.org).
- `coindesk-robo-binance-6340-millones`: titular de CoinDesk del 30-10-2026 sobre el robo.
- `coindesk-binance-cierra-cuentas-espana`: titular y entradilla de CoinDesk del 07-11-2026.
- **No se pudieron capturar**: BscScan y DefiLlama (control antibots de Cloudflare). Sus datos se dan en texto.

## Lo que se quitó o se corrigió del borrador

- **La calculadora** usaba un ritmo inventado por el lector. Ahora aplica la fórmula oficial al precio: es lo que decide cuánto se quema.
- **La 35.ª quema** decía «≈ 1.570.000»: son 1.569.307,34.
- **«Decenas de validadores»** pasa a la cifra: 45 activos de 56, y 21 producen bloques en cada turno.
- **El coste de una operación** («menos de un céntimo») pasa a su cifra medida: unas cinco centésimas de céntimo.
- **Staking**: el borrador no decía cuánto rinde ni de dónde sale. Sección nueva: hasta un 1,63 %, pagado con comisiones y no con emisión.
- **Binance en España**: la comisión mensual con su mínimo de 10 USDC y la cuenta de lo que supone en un saldo pequeño; qué hacer antes del 31-12, paso a paso; dónde se compra BNB con euros.
- **Hacienda**: tabla nueva, con el caso de que Binance convierta el saldo tras el cierre.
- **Precio**: del máximo de octubre de 2025 a −67 %.
- **El robo a Binance del 29-10-2026** no aparecía (se vio el 19-12 al preparar TRON). Entra en la historia y en los riesgos, con su captura.

## Solo por prensa o sin comprobar: dicho con cautela

- **Los correos de Binance y la comisión** los conocemos por CoinDesk, que cita a un portavoz y los correos que publicaron clientes. No hay comunicado público de Binance para España.
- **Qué hará Binance con los saldos que queden** tras el 31-12: «inactivos», con posible conversión o traspaso. No detallado.
- **Validadores en el entorno de Binance**: no se puede atribuir cada validador a su dueño con fuentes primarias; la guía habla de concentración por número, no de propietarios.
- **Rivales**: Plisio (DNS) y DiarioBitcoin (503) no cargaron. Leídos: CriptoNoticias, Finst, CoinEx y Cryptomus.
- **Heredado del borrador y no releído hoy**: la venta de 2017 (100 de 200 millones), el robo del puente de 2022 (2 millones de BNB, ≈ 570 M$) y la multa de 4.300 M$ de 2023.
