# Hoja de datos · guía «Qué es PancakeSwap»

Guía nueva, investigada y escrita el 27-12-2026. Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/pancakeswap/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto y capitalización | 1,43 €; 91.º; 496 M€ | CoinGecko API |
| Máximo | 36,36 € el 30-4-2021: −96,1 % (1.000 € → 39 €) | CoinGecko API |
| Oferta según CoinGecko | 348,3 M en circulación; 359,5 M total; tope 400 M | CoinGecko API |
| Cambio de nombre | «Pancake» y pancake.xyz desde el 18-11-2026; sin token nuevo ni migración; la web antigua redirige | blog.pancake.xyz/articles/pancake; redirección comprobada |
| Equipo | «The Kitchen»: unos 33 «Chefs» con apodo | Documentación, página del equipo |
| Inversión de Binance Labs | Compra de CAKE anunciada el 6-6-2022, sin importe | Blog de Binance |
| Volumen de 30 días | 17.560 M$: BNB Chain 85,8 %, Base 11,1, Solana 1,8, Arbitrum 0,8, Ethereum 0,4 | DefiLlama API |
| Comparación | Uniswap 51.370 M$; Aero 24.160 M$; Kalshi 20.210 (predicciones, se aparta). En BNB Chain, el 64,4 % del volumen | DefiLlama API |
| Volumen por mes (miles de M$) | 4-2025: 13,9 · 6-2025: 73,7 · 7-2025: 72,8 · 10-2025: 110,2 · 6-2026: 23,8 · 11-2026: 23,9. Récord de la serie, mayo de 2021: 136,8 | DefiLlama API |
| Fondos (TVL) | 1.550 M$; máximo 7.795 M$ el 3-5-2021 | DefiLlama API |
| Cifras propias que no cuadran | «208 M+» de usuarios (18-11-2026) y «101 M+» (16-12-2026); 492.000 M$ en octubre de 2025 frente a 110.200 de DefiLlama | Blog de Pancake |
| Comisiones | v2 0,25 % (68 % a quien aporta). v3 0,01/0,05/0,25/1 % (67/66/68/68 %). Infinity, la que fije el creador | Documentación; `slot0` en BNB Chain: 3300/3400/3200/3200 |
| «The Flip» | 88/12 en nueve redes; BNB Chain, la última. Base y Ethereum: `feeProtocol` 1200 | Blog y contratos |
| Votación «The Flip» | 21 a 24-10-2026: 3.037.344 a favor, 1.245.165 en contra, 43 votos; una cartera, 3.010.423 (70,3 %) | Snapshot, cakevote.eth |
| Reglas de voto | 100.000 CAKE para proponer, sin participación mínima, veto del equipo; un CAKE, un voto | Documentación |
| Fin de veCAKE | Votación del 15 al 18-4-2025, una cartera 59,7 %; retirado el 23-4-2025; CAKE libre 1:1 | Snapshot y documentación |
| CAKE aún en el contrato de veCAKE | 4.906.731 | Contrato en BNB Chain |
| Tope de oferta | De 450 a 400 M, votado del 16 al 19-1-2026 | Snapshot y documentación |
| Octubre de 2026 | Creados 674.316; quemados 1.790.527; neto −1.116.211 (−0,339 %) | Informe oficial |
| Noviembre de 2026 | Neto −725.487; oferta −16,2 % desde el pico de 391,56 M | Informe oficial |
| Oferta en BNB Chain | 355.515.035 (22-12-2025) → 333.691.610 (21-12-2026): −6,1 % | `totalSupply` menos dirección de quema, justo tras la quema semanal |
| Fondo de staking | Uno abierto: 2.162.520 CAKE, 2,27 %, paga MAG7Xon, tope de 500 CAKE por cartera, acaba el 11-2-2027 | pancake.xyz/pools y contrato 0x179c…1b88 |
| Perpetuos | Hasta 200×; Aster 0,04 % (taker) y Pancake 0,03 %; España no está entre los países vetados | Documentación |
| Predicciones | 5 minutos, 3 % de comisión, empate para la casa; CAKE, Arbitrum y zkSync en pausa | Documentación |
| Lotería | Boleto de unos 5 $. Ronda 2.213 (22 a 23-12-2026): 10 boletos y 157,5 CAKE. No había ronda posterior | Contrato 0x5aF6…2d2c |
| Acciones tokenizadas | bStocks y rStocks vetan España | Documentación |
| Llaves | Tres multifirmas de 3 de 7 con las mismas siete direcciones | Contratos 0xecc9…, 0x2183… y 0xfa20… |
| Poderes leídos | v3: parte del proyecto entre el 10 y el 40 % (`setFeeProtocol`). Infinity: pausa de cambios e ingresos, no de retiradas | Código publicado (v3-core e infinity-core) |
| CAKE con euros | Kraken y Bitvavo. Retirada en Bitvavo: 0,28 CAKE (≈ 0,40 €), solo BNB Chain. No está en los 277 mercados de Bit2Me | API de cada plataforma |
| Contratos de CAKE | BNB Chain 0x0E09…cE82. El publicado en el anuncio (0x1526…c898) es el de Ethereum y no tiene código en BNB Chain | BNB Chain y CoinGecko |

## Un año en dos fondos v2 (28-12-2025 a 27-12-2026)

Bloques 73.170.510 y 141.692.636. Comisiones = crecimiento de √(x·y) por participación. Precio de CAKE en euros, de CoinGecko (1,5746 → 1,4172 €); el de la otra moneda, del propio fondo.

| | CAKE/BNB (0x0eD7…4fD0) | CAKE/USDT (0xA39A…755b) |
|---|---|---|
| Cambio de cada moneda en euros | −10,0 % y −39,5 % | −10,0 % y +9,9 % |
| Comisiones | +1,57 % | +4,22 % |
| Pérdida impermanente | −1,94 % | −0,50 % |
| 1.000 €: guardar → fondo | 752,6 → 749,6 € | 999,6 → 1.036,6 € |

La guía parte de los porcentajes redondeados, los mismos de la calculadora: 752,5 → 749,5 y 999,5 → 1.036,5 €. Segunda vía: CoinGecko da −39,3 % para BNB, dos décimas de diferencia.

## Otros cálculos

- Moneda ×4 frente a otra quieta: 2·√4/(1+4) − 1 = −20 %; 2.500 → 2.000 €.
- Perpetuo: 5.000 × 0,07 % × 2 = 7 €.
- Staking: 500 × 1,43 = 715 €; al 2,27 %, 16,2 € al año.

## Por prensa o por terceros: dicho con cautela

- **Origen en Binance**: The Wall Street Journal, agosto de 2025, leído en la edición de InvestNews (Brasil). Exempleados sin nombrar; ninguna parte respondió.
- **Binance Alpha**: Galaxy Research, 30-6-2025. «Parecía haber premiado» el wash trading; nadie da un porcentaje.
- **Cakepie y Magpie**: prensa; votación MIP 74, 98,2 %, en Goverland.
- **DNS de 2021**: The Record. **Cuenta de X**: Decrypt, 8-10-2025.
- **OLPC/LABUBU**, 1,1 M$, junio de 2026: prensa con datos de PeckShield. Que los contratos no estaban afectados lo dijo PancakeSwap, según la prensa.
- **Cartera decisiva**: la acusación es de un usuario del foro (23-10-2026). Se comprobaron saltos de fondos, no de quién son.

## Lo que no se pudo comprobar

- Quién es dueño de PancakeSwap y cuánto CAKE compró Binance Labs.
- Qué parte del volumen de 2025 era artificial.
- Las pérdidas del ataque de 2021 (el resumen oficial, en Medium, bloquea la lectura).
- Si Cakepie cobró la compensación.
- Todos los poderes de las multifirmas en cada contrato.
- Por qué la cifra de volumen del proyecto cuadruplica la de DefiLlama.
