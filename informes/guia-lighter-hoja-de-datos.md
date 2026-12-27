# Hoja de datos · guía «Qué es Lighter (LIT)»

Todo leído el 27-12-2026. Lo que caduca está apuntado también en la cabecera de `src/app/guias/lighter/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 2,46 €; 80.º; 616 M€ | CoinGecko (`lighter`) |
| Máximo | 6,68 € (7,86 $) el 30-12-2025, −63 % | CoinGecko |
| Circulan / existen / tope | 250,1 M / 981,9 M / 1.000 M | CoinGecko; el total cuadra con las quemas en cadena |
| «Un año» | No se usa: la serie de precios empieza el 30-12-2025 | CoinGecko, `market_chart` |
| Contrato en Ethereum | `0x232CE3bd40fCd6f80f3d55A522d03f25Df784Ee2` | CoinGecko, Etherscan |
| Apertura al público | 01-10-2025, tras 8 meses de pruebas | X, @Lighter_xyz, 1973508660061180363 |
| Cuenta Standard | 0 / 0; 0,01 % en TWAP, avanzadas y RFQ; espera 300 ms al ejecutar y al cancelar | docs.lighter.xyz, Trading Fees; API `orderBookDetails` |
| Cuenta Advanced | 0,004 % / 0,028 %; espera 140 ms; hasta −30 % con 500.000 LIT en staking | docs, Trading Fees |
| Robinhood Wallet | 0,05 % en los dos lados, en Robinhood Chain | docs, Trading Fees |
| Financiación | Cada hora; positiva: pagan los que van al alza; Lighter no cobra | docs, Funding |
| Márgenes (inicial / mantenimiento) | BTC y ETH 2 % / 1,2 %; SOL 4 % / 2,4 %; LIT 20 % / 12 % | API `orderBookDetails` |
| Liquidación | Hasta un 1 % de comisión, para el LLP; si el LLP no cubre, cierre de ganadoras (ADL) | docs, Liquidations |
| Volumen 24 h | 1.708 M$ (incluye contado) | API `exchangeStats` |
| Interés abierto | Lighter 379 M$; Hyperliquid 5.603; Aster 829 | DefiLlama. La serie de Lighter da 740 M$: cuenta los dos lados |
| Comisiones, 30 días | Lighter 8,41 M$; Hyperliquid 108,4; Aster 5,35 | DefiLlama |
| Ingresos | 14,03 M$ en nov-25; 4,71 en nov-26 | DefiLlama |
| Tarifas de los rivales | Hyperliquid 0,045 %; Aster 0,04 % | API `userFees` de Hyperliquid; hoja de datos de Aster |
| Volumen, 24 h, rivales | Hyperliquid 2.358 M$; Aster 747 M$ (la guía de Aster, a otra hora, da 2.545 y 713) | API de cada una |
| Contrato | Etapa 0; 890,41 M$ guardados; espera de 21 días que una multifirma 4 de 7 puede anular; «every upgrade so far has been fast-tracked» | ETHBEAT. Avisa de que parte puede estar anticuada |
| Salida | Retirada forzosa: 14 días y se puede activar el «desert mode» | ETHBEAT |
| Sin verificar en cadena | Firmas del oráculo; el operador puede adelantarse | ETHBEAT |
| Reparto | 25 % airdrop inmediato; 25 % reserva; 26 % equipo; 24 % inversores; «1-year unlock and 3-year linear vesting after» | X, 2005862687331303804, 30-12-2025 |
| Recompras y staking | ~15,5 M de LIT recomprados hasta junio; se queman; staking al 6 %, ajustable, desde la reserva | X, 2072004429717307732, 30-06-2026 |
| Quemas | 15.638.702 (10-07-2026), 2.452.017 (09-10-2026) y 1 de prueba: 18.090.720 | Transferencias a `0x…dEaD`, Etherscan |
| LIT en staking | 101,9 M (41 % de lo que circula); salida, 3 días | API, cuenta 281474976624800; docs, LIT Utility |
| LLP | 115,9 M$; solo con LIT en staking, 10 USDC por LIT | API, cuenta 281474976710654; docs |
| Parada | 10-10-2025 22:30 a 11-10 03:00, hora este de EE. UU.: 4,5 h | X, 1977252708533911614 |
| Clave filtrada | 16-11-2026: retiradas en pausa, ~5 M USDC devueltos, código de firma ajeno | X, 2122284181422284986, 2122311006604984497 y 2122394446343946717 |
| Términos | 21-12-2026: Elliot Technologies, Inc.; ley de Florida, arbitraje en Miami, sin demandas colectivas; España no está vetada | lighter.xyz/terms |
| ESMA | 24-02-2026: los perpetuos probablemente entran en las medidas sobre CFD | esma.europa.eu |
| CNMV | Garantía mínima del 50 % en CFD sobre criptomonedas (2:1) | Resolución de 27-06-2019, BOE-A-2019-9737 |
| Comprar en España | Bitvavo `LIGHTER-EUR`, retirar 0,39 LIGHTER por Ethereum; Kraken solo `LIGHTER/USD` | API de cada una |
| El otro LIT | Kraken `LIT/EUR`, 0,0346 € = Litentry (0,0344 € en CoinGecko) | API de Kraken y CoinGecko |
| Staking y Hacienda | Rendimiento del capital mobiliario, por analogía | DGT V1766-22 |

## Cálculos propios

- **Financiación**, media de 720 horas, en % de la posición: BTC 0,633 al mes (0,0211 al día); ETH 0,613 (0,0204); SOL 0,527 (0,0176); LIT 0,513 (0,0171). Pagó el lado al alza. Contraste BTC: suma en dólares 313,87 por 1 BTC, sobre ~50.000 = 0,63 %.
- **Comprar y vender al momento**, en % para 1.000 / 10.000 / 100.000 $, contra el libro: BTC 0,0065 / 0,0074 / 0,0103; ETH 0,0038 / 0,0040 / 0,0138; SOL 0,0049 / 0,0145 / 0,0283; LIT 0,0324 / 0,1406 / 0,5328.
- **Liquidación al alza**: (1/L − m) / (1 − m); a la baja, entre 1 + m. BTC: 2x 49,4 %; 5x 19,0; 10x 8,9; 20x 3,8; 50x 0,8. Sin contar la financiación.
- **BTC el 10-12-2026**: −7,4 % de la apertura al mínimo, −7,0 % al cierre (velas de Lighter, UTC).
- **Volumen medio al día, M$**: jun-25 2.030; ago 4.824; oct 8.817; nov 9.763; dic 6.511; ene-26 3.883; feb 2.767; mar 1.914; abr 1.398; may 1.291; jun 1.574; jul 1.194; ago 1.274; sep 1.444; oct 1.735; nov 2.213; dic 2.125 (26 días). De nov-25 a dic-26, −78 %.
- **Cuentas activas al día**: dic-25 152.233; ene-26 32.971; ago 11.582; dic 24.791. Pico: 483.116 el 30-12-2025.
- **Ingreso por comisiones**, 30 días: 3,66 M$ sobre 62.045 M$ = 0,59 $ por 10.000.
- **Desbloqueo**: 500 M / 36 = 13,9 M al mes; / 250,1 = 5,6 %; × 2,46 € = 34 M€. Al trimestre 41,7 M, 17 veces lo quemado en el tercero (2,45 M).
- **Valor de la participación del LLP**: +13,1 % del 30-12-2025 al 26-12-2026; −5,35 % el 11-10-2025, recuperado el 05-02-2026; −6,7 % el 03-03-2025 y −6,3 % el 26-02-2025.
- **Premio y precio**: LIT, 4,67 € el 24-09-2026 y 2,46 €: −47 %. 1,06 × 0,527 = 0,56.

## Solo por prensa o sin comprobar

- Ronda de 68 M$ a 1.500 M$ y pasado del fundador: Fortune, 11-11-2025.
- Pérdidas de octubre de 2025: ~25 M$ (TechFlow) y ~50 M$ (The Defiant). Compensación de 250.000 puntos: prensa.
- Robo de noviembre de 2026: 10,39 M$, Bitquery y Unchained. Lighter no dio el total.
- Acusación de enero de 2026 (cinco carteras, ~10 M de LIT) y respuesta del director: BeInCrypto. Sin verificación independiente.
- **Primera entrega del desbloqueo**: Tokenomist, 27-12-2026; DefiLlama, 28-01-2027. Sin fecha exacta de Lighter.
- Bit2Me: su API da precio de LIT, pero no se pudo confirmar que se compre. No se nombra.
- Que LIT dé voto: lo dicen varias guías; no aparece en la documentación.
- Si la aplicación se abre desde España: no se probó.

## Qué caduca antes

El desbloqueo (febrero de 2027), la quema de enero de 2027, la financiación y el libro de la calculadora, la etapa de ETHBEAT y las tarifas.
