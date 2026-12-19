# Hoja de datos · guía «Qué es TRON»

Revisión a fondo del borrador del 13-11-2026, hecha el 19-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/tron/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de TRX | 0,283 $ · 0,2653 € | CoinGecko API, 19-12-2026 |
| Puesto y capitalización | 9.º; 25.225 M€; volumen de 24 h, 163 M€ | CoinGecko |
| Máximo histórico | 0,4313 $ el 03-12-2024 (hoy −34 %); un año, +1,2 %; 30 días, −8,7 % | CoinGecko |
| TRX que existen | 95.096 M | CoinGecko y Tronscan |
| Historia del suministro | Génesis, 100.000 M; quemados el «Independence Day» de 2018, 1.000 M; creados desde entonces, 13.206 M (1.524 a productores y 11.682 a votantes); quemados por comisiones, 17.108 M | API de Tronscan (`/api/funds`), 19-12-2026 |
| Último año | 94.684 M (18-12-2025) → 95.095 M (18-12-2026): +411 M, +0,43 %. El 18-12-2026 se crearon 3,92 M y se quemaron 2,21 M; un año antes se quemaban 3,56 M al día | API de Tronscan (`/api/turnover`) |
| Emisión | 8 TRX por bloque al productor y 128 TRX al reparto entre votantes; 28.800 bloques al día = 3,92 M TRX | Parámetros de la red (`getchainparameters`) |
| TRX bloqueados | 27.190 M (28,6 %) | API de Tronscan |
| Rendimiento por votar | 3,1-3,3 % al año según el superrepresentante | API de Tronscan (`annualizedRate`) |
| Precio de la energía | 100 sun = 0,0001 TRX por unidad (desde agosto de 2025; antes, 210 sun) | Parámetros de la red |
| Ancho de banda | 1.000 sun por byte; 600 bytes gratis al día por cuenta | Parámetros de la red |
| Desbloquear TRX | 14 días | Parámetros de la red (`getUnfreezeDelayDays`) |
| Recargo del contrato del USDT | `energy_factor` 34.000, el máximo: gasta 4,4 veces la energía base | `getcontractinfo` del contrato TR7NHq…Lj6t |
| Energía de un envío de USDT | 64.285 a una dirección con USDT; 130.285 a una que nunca tuvo | Recibos de 21 envíos reales, por TronGrid |
| Lo que se quema si no tienes recursos | 6,4285 TRX de energía + 0,345 TRX de ancho de banda = 6,7735 TRX ≈ 1,80 €; a dirección nueva, 13,37 TRX ≈ 3,55 € | Recibos reales y cálculo propio |
| Quién paga así | En la muestra, 19 de 21 envíos no quemaron TRX: usaron energía bloqueada o cedida | Recibos reales |
| Superrepresentantes | 27 producen bloques; una propuesta sale con 18 votos; los 7 más votados suman el 48 %; Poloniex, 11,1 %; Tron Inc., 8,5 %; entre los 27 están Binance Staking, OKX Earn y Kraken | API de Tronscan; documentación de TRON (comité y propuestas) |
| USDT por red | TRON, 88.993 M$ (52,3 %); Ethereum, 64.920 M$ (38,2 %); BNB Chain, 9.180 M$; Solana, 1.960 M$. Total, 170.096 M$ | Transparencia de Tether y API de DefiLlama |
| USDT con euros en plataformas autorizadas | Bitvavo y Bit2Me no tienen mercado USDT-EUR | Sus API, 19-12-2026 |
| TRX con euros | Kraken, Bitvavo y Bit2Me. Retirada en Bitvavo: 1,6 TRX, solo por la red TRON | API de cada plataforma |
| Caso de la SEC | Acuerdo presentado el 05-03-2026: Rainberry paga 10 M$ sin admitir ni negar; se retiran para siempre las acusaciones contra Justin Sun, la Fundación TRON y la Fundación BitTorrent | Comunicado LR-26496 de la SEC |
| Unidad T3 | Más de 450 M$ congelados desde 2024 (comunicado de Tether, 14-05-2026); disuelta en agosto de 2026 (Bloomberg, noviembre, confirmado por las tres empresas según la prensa) | tether.io; prensa |

## Capturas en la guía

- `tether-transparencia-usdt-por-red`: la ficha de TRON en la página de transparencia de Tether.
- `tron-documentacion-recursos`: la tabla oficial de los tres recursos.
- `tether-t3-450-millones-congelados`: el titular del comunicado de Tether sobre la unidad T3.
- **No se pudieron capturar**: Tronscan (bloquea los navegadores automáticos) y la SEC (no admite acceso automático). Sus datos se dan en texto.

## Lo que se quitó o se corrigió del borrador

- **«Se destruyen más TRX de los que se crean»: ya no es verdad.** Desde que la energía bajó a menos de la mitad en agosto de 2025, se quema menos: en el último año el suministro creció un 0,43 %. Sección nueva con las cifras.
- **El recibo** pasa de «≈ 65.000» y «≈ 6,9 TRX» a lo medido en envíos reales: 64.285 de energía y 6,7735 TRX.
- **Que casi nadie quema TRX** al enviar USDT (19 de 21 en la muestra) no aparecía.
- **«Cerca de la mitad del USDT»** pasa a «más de la mitad»: el 52,3 %.
- **Superrepresentantes**: «basta con que se pongan de acuerdo 19» era incorrecto: las propuestas salen con 18. Se añade cómo se reparten los votos.
- **El USDT en Europa**: el borrador lo daba retirado «a comienzos de 2025». Fue escalonado y se cerró con el fin del plazo de MiCA, el 01-07-2026; se comprueba en las API de Bitvavo y Bit2Me.
- **T3**: se añade que se disolvió en agosto de 2026.
- **Staking**: de «un dígito» a su cifra, 3,1-3,3 %, y de dónde sale (emisión).
- **Hacienda**: tabla nueva; lo de la comisión quemada, dicho como criterio prudente.

## Solo por prensa o sin comprobar: dicho con cautela

- **La disolución de T3** la publicó Bloomberg; no hay comunicado propio.
- **La entrada en firme del acuerdo de la SEC**: hay comunicado y borrador de sentencia; un aviso de la SEC cita una orden del 09-03-2026.
- **Volumen ilícito en TRON**: informes de empresas de análisis; la guía no da cifra.
- **Rivales leídos por resumen**: BeInCrypto, DiarioBitcoin, CoinEx, Decrypt, CriptoNoticias, Cryptomus. Ninguno mide el coste de un envío ni habla de la emisión neta, de la congelación o de MiCA.
- **Heredado del borrador y no releído hoy**: el arranque de la red en 2018 y la salida formal de Justin Sun de la fundación a finales de 2021.
