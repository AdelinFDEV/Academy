# Hoja de datos · guía «Qué es Sky (SKY), antes Maker»

Guía nueva, investigada y escrita el 27-12-2026. Cada cifra se leyó ese día en su fuente, salvo donde se indica. Lo que caduca está apuntado también en la cabecera de `src/app/guias/sky/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Cambio y penalización | `rate` = 24.000; `fee` = 6 %: 22.560 SKY por MKR | Contrato MkrSky 0xA1Ea1bA18E88C381C724a75F23a130420C403f9a, bloque 26.722.381, tres RPC públicas |
| Solo va de MKR a SKY | El código no tiene función de vuelta | Código verificado en Sourcify |
| Escalones | 1 %, 22-9-2025 · 2 %, 15-12-2025 · 3 %, 14-3-2026 · 4 %, 8-6-2026 · 5 %, 13-9-2026 · 6 %, 9-12-2026 | Portal de votaciones y cadena |
| Votación del 6 % | Propuesta el 3-12, aprobada el 7 y ejecutada el 9 a las 19:05 UTC | vote.sky.money (captura) |
| Plan | Un punto cada tres meses, hasta el 100 % en 25 años; cada subida se vota | upgrademkrtosky.sky.money (captura) y foro |
| MKR sin convertir | 79.621,9 | Suministro de MKR en Ethereum |
| Precio de SKY | 0,0413 € (0,04127398), puesto 63, 953 M€ | CoinGecko |
| Máximo | 0,095716 € el 4-12-2024: −56,9 % | CoinGecko |
| Variación en euros | 30 días, −13,0 %; un año, −21,8 % | CoinGecko, `market_chart` en euros (dadas en el encargo) |
| Oferta | Circulan 23.092,3 M; total 23.309,8 M; máximo 23.462,7 M. Emisión desactivada | CoinGecko; sky.money |
| Precio y volumen de MKR | 934,61 € y 14.647 € en 24 h; SKY, 6,07 M€ | CoinGecko, una sola lectura (SKY a 0,0414 €: 22.560 SKY = 934 €) |
| USDS y DAI en circulación | 7.640 M$ | Panel financiero (financial.skyeco.com) |
| Respaldo | Stablecoins 4.690 M$ (60 %) · préstamos en cadena 1.340 (17 %) · préstamos privados 613 (8 %) · deuda de empresas AAA 503 (6 %) · otros 620 (8 %) | Panel financiero |
| Reservas | 102 M$: 102 / 7.640 = 1,3 %. Objetivo, 150 M$ | Panel financiero; informe del 3T 2026 |
| USDC en el PSM | 3.756,8 M | Saldo en Ethereum |
| Comisión del PSM | Cero en los dos sentidos | Contrato y sky.money |
| Deuda por empresa | Spark 2.220 M$ (54 %), Grove 1.630 (40 %), Obex 228,7 (6 %), Osero 50,1 (1 %) | Panel financiero, coincide con la contabilidad del contrato |
| Deuda nueva con ether | Límites a cero desde noviembre de 2026 | Contratos en Ethereum |
| Rendimientos | sUSDS 3,8 % (3.370 M$ dentro); ahorro de DAI 1,25 %; stUSDS 14,7 % | Contratos y panel |
| Congelar USDS | El código actual (0x1923dfee706a8e78157416c29cbccfde7cdf4102) no tiene bloqueo ni pausa; es actualizable por votación | Código verificado |
| Staking | 17.300 M de SKY; 8,99 % en USDS y 6,75 % en SKY; sin comisión de salida | Panel y sky.money |
| Reparto del ingreso neto | Ciclo 15: 20,28 M$. 20 % seguridad, 40 % reservas, 40 % recompras (45 % SKY y 45 % USDS a stakers, 10 % a quemar) | Panel financiero |
| Quema | 134,89 M de SKY el 25-12-2026 (0,58 % del total) | Votación ejecutada |
| Voto delegado | 10.200 M. 0x11a1…10b5, 54,7 %; Tango, 24,5 %; Cloaky, 9,6 %; 57 delegados con SKY. El primero sumó los 5.580 M en 30 días | Panel financiero |
| Moody’s y S&P | B3 estable (7-10-2026) y B− (agosto de 2025, confirmada después) | Comunicado de Sky Frontier Foundation |
| Galaxy | ~3.227 M de SKY por ~103 M$; bloqueados hasta el 31-8-2027 y después seis entregas mensuales | Comunicado del 30-11-2026 (captura) |
| Día de los 2.000 M | 19-11-2026; uno a uno mantenido y nunca menos de 800 M de USDC | Comunicado del 20-11-2026 |
| SKY con euros | Kraken (SKYEUR), Bitvavo (SKY-EUR; retirar, 23 SKY por Ethereum) y Bit2Me | API de las dos primeras; web de Bit2Me |
| DAI y USDS en Bitvavo | No figuran | API de Bitvavo |
| DAI en Kraken (EEE) | Retirado; saldos a USDC desde el 22-5-2025 | Ayuda de Kraken |
| España y app.sky.money | España no figura entre los países excluidos | Condiciones de uso de Sky.money |
| Gas | 0,065 gwei: céntimos por operación | RPC pública |
| DAI en marzo de 2023 | Mínimo horario de 0,886 $ el 11-3-2023 | DefiLlama, precios históricos |

## Cálculos propios

- 2 MKR hoy: 48.000 − 2.880 = 45.120 SKY × 0,0413 = 1.863 €. Penalización: 119 €. Con el 10 %: 1.920 SKY menos, 79 €.
- 1 MKR: 22.560 × 0,0413 = 932 €. Ejemplo fiscal: 932 − 1.500 = −568 €.
- 1.000 $ al 3,8 % con el dólar un 5 % más bajo: 1.038 × 0,95 = 986: unos −14. Es un supuesto.
- Las fechas futuras del conversor suponen un punto cada tres meses.

## Solo por prensa o por terceros: dicho con cautela

- **Marzo de 2020**: ether −43 % y 4,5 M$ sin respaldo, Glassnode; 1.462 subastas a cero y 8,325 M$, Whiterabbit a través de ForkLog; 4 M$ de agujero, ForkLog. Cointelegraph da 6,65 M$ de pérdidas: las fuentes no coinciden. No compensar, Decrypt.
- **Votación de la marca (noviembre de 2024)**: casi 80 %, cuatro entidades, The Block.
- **518 M$ ligados a actividad ilícita**: CoinDesk con datos de Inca Digital. Lo discuten Sky y Block Analitica, que trabaja para Sky.
- **stUSDS y la dimisión de Christensen**: 99Bitcoins, a través de CoinStats.
- **Coinbase**: Unchained y ForkLog. La página de ayuda no se pudo leer.
- **V2513-25**: heredada de la guía de Polygon. **V1766-22**: heredada de la de Avalanche; habla de otro tipo de staking.

## Lo que no se pudo comprobar

- Quién está detrás del delegado 0x11a1…10b5.
- Qué son las cuatro partidas de «otros» del respaldo.
- Una consulta de Hacienda sobre MKR a SKY, DAI a USDS o sUSDS.
- Si el exchange concreto del lector convierte MKR: solo se leyeron los avisos de Kraken y CoinJar.
- El panel y DefiLlama cuentan distinto la circulación (7.640 y unos 8.400 M$). La guía usa el panel, para que respaldo y circulación salgan del mismo sitio.
