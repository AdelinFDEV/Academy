# Hoja de datos · guía «Qué es Mantle (MNT)»

Guía nueva, hecha el 27-12-2026. Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/mantle/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,178698 € (0,1915 $) · 84.º · 592 M€ (3.312 M × 0,1915 $ = 634 M$) | CoinGecko |
| Máximo y mínimo | 2,45 € el 8-10-2025 (−92,7 %) · 0,155894 € el 18-12-2026 | CoinGecko |
| Cambio en euros | MNT −46,9 % (30 días) y −80,2 % (un año). BTC −15,5 % y −37,5 %. ETH −3,1 % y −40,5 % | CoinGecko; los de BTC y ETH, cálculo propio con las series en euros |
| Noche del 4-12-2026 | De 0,3327 $ (22:00 UTC) a 0,2555 $ (23:00 UTC), −23,2 %; BTC, de 48.011 a 45.979 $, −4,2 %. Volumen de 24 h: de unos 36 M$ a más de 800 M$ el día 5 | CoinGecko, serie horaria en dólares |
| Oferta | Total 6.219,3 M; circulan 3.312,0 M (53,3 %). Emisión máxima, 200/10.000 al año; ajuste actual, 0 | Contrato de MNT en Ethereum (`totalSupply`, `MINT_CAP_MAX_NUMERATOR`, `mintCapNumerator`) y CoinGecko |
| De BIT a MNT | 1 a 1. 3.000 M de BIT sin convertir: de 9.219,3 M a 6.219,3 M | Foro: BIP-21, MIP-22 y MIP-23 |
| Aportación de Bybit | 2.700 M BIT en 48 meses; lo pendiente se adelantó un mes después | Foro: BIP-20 y BIP-21 |
| Tesorería | 1.032.885.198 $: MNT 587.035.692 (56,83 %), ETH 186.869.302, BTC 146.076.994, stablecoins 108.843.634, COOK 2.666.658, otros 1.392.918. Sin MNT, 445,85 M$ | Panel de mantle.xyz, 27-12-2026, 14:52 UTC |
| MNT de la tesorería | 3.057.095.423 | Treasury Monitor |
| Cartera principal | 0x78605Df7…: 2.900.022.409 MNT (46,6 %), firma 3 de 7 | Ethereum |
| Respaldo por MNT | Con su moneda, 0,312 $; sin ella, 0,135 $ (70 % de 0,192 $); entre todos los que existen, 0,072 $ (37 %) | Cálculo propio |
| Carteras públicas de la tesorería | Unos 94 M$ en otras monedas, sin contar MI4; el resto, en custodia y exchanges | Suma propia de las carteras listadas |
| MI4 | De 1.360.330 participaciones a 0 el 4-10-2026 | Treasury Monitor |
| Nivel y riesgos | «Stage 0», 879,19 M$, sin plazo de salida, un proponente autorizado, 6/14 para actualizar, 3/7 para pausar. Paradas: 26 min 48 s el 4-12 y 1 h el 15-10-2026 | ETHBEAT (antes L2BEAT) |
| Salida a Ethereum | 43.200 s (12 h); estado publicado cada 1.800 bloques (1 h) | Contrato 0x31d543e7… |
| Dinero en aplicaciones | Mantle 51,5 M$ (máximo, 700,3 el 16-4-2026); Base 4.197; Arbitrum 1.104; Polygon 598; OP 392; Starknet 37 | DefiLlama |
| Stablecoins e ingresos | 493,8 M$ · 12.181 $ en 30 días | DefiLlama |
| MNT en Bybit | 868,2 M en Ethereum y 217,1 M en Mantle: 1.085,3 M (32,8 % de lo que circula, 17,5 % del total) | DefiLlama, carteras que atribuye a Bybit |
| Bybit en el volumen | 1,93 de 8,31 M$ (23 %) | CoinGecko, un solo día |
| Descuentos en Bybit | 25 % al contado, 10 % en futuros | Ayuda de Bybit, actualizada el 30-3-2026 |
| Votaciones | MIP-36: 95,06 M (sin quórum) y 110,05 M con 78 votos; siete carteras suman 110,03 M. Quórum, 100 M. MIP-35: 40 M$ y 150 M MNT. Noviembre de 2023: 12.145 votos | Snapshot, `bitdao.eth` |
| Préstamo a Halo Prime | 3.000.000 USDC el 3-12-2026 (2.999.990 en esta operación), anotado como «strategic loan» y «MIP-36» | Treasury Monitor y operación 0xf01f7969… en Ethereum |
| Robo a Bybit | 401.347 ETH, 90.375 stETH, 15.000 cmETH y 8.000 mETH; 1.460 M$ | Cronología de Bybit; autoría, aviso del FBI (PSA250226) |
| MNT en España | Kraken, MNT/EUR: 6.668 MNT en 24 h; compra 0,1781 y venta 0,1800; 1.000 € a 0,18554 de media; retirar, 2,1132 MNT; depósito solo por Ethereum. Bybit EU, MNT/USDC: 12.852 $ en 24 h. Bitvavo y Bit2Me: sin mercado | API y ayuda de cada una |

## Capturas en la guía

- `foro-mip23`: los 3.000 millones de BIT sin convertir.
- `l2beat-riesgos`: «Stage 0» y los dos riesgos en rojo.
- `tesoreria-panel`: el total y el reparto.
- `votacion-mip36`: el intento fallido y el segundo.
- **No se pudieron capturar**: DefiLlama y las páginas de Bybit, que bloquean navegadores automáticos.

## Solo por prensa, por terceros o sin comprobar: dicho con cautela

- **Causa de la caída**: no hay comunicado de Mantle ni de Bybit que hayamos encontrado; crypto-news-flash tampoco halló una causa propia.
- **Trimestres, usuarios, comisión habitual, FBTC, activos tokenizados y stablecoins en exchanges**: informe de Blockworks del tercer trimestre de 2026, pagado por Windranger Labs.
- **Recuperación de los 15.000 cmETH**: The Block, 22-2-2025. **48,4 M$ recuperados y 30,5 congelados**: FinanceFeeds citando a Bybit, agosto de 2026.
- **Cierre de cmETH**: comunicado del proyecto recogido por KuCoin.
- **DefiLlama da menos tesorería** que el panel oficial: no ve lo que está en custodia y todavía cuenta los tokens de MI4.
- **Condiciones del préstamo a Halo Prime** y **si los 30.000 ETH de Aave se entregaron**: no encontradas.
- **Lanzamiento de las acciones tokenizadas de Bybit**: anunciado para noviembre de 2026, sin confirmar.

## Qué caduca antes

Precio, tesorería y volumen, a diario. Nivel de ETHBEAT, firmas y plazo de salida, con cada actualización. Presupuesto, en junio de 2027. Las cuatro constantes de `GuideMantleTesoreria.tsx` se cambian a la vez que el texto.
