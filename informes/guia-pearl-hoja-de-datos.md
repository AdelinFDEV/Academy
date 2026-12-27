# Hoja de datos · Guía «Qué es Pearl crypto (PEARL)»

Todo leído el **27-12-2026** salvo que se diga otra cosa. «En cadena» = lectura propia con el explorador oficial (blockbook.pearlnetwork.net). «Cálculo» = cuenta propia con datos de esta hoja.

## 1 · Precio (CoinGecko, `pearl-2`, 16:04 UTC, en euros)

| Dato | Valor | Fuente |
|---|---|---|
| Precio | 1,29 € (1,38 $) | CoinGecko |
| Capitalización y puesto | 537,6 M€ · 86 | CoinGecko |
| Máximo | 2,28 € (23-11-2026) | CoinGecko |
| Mínimo | 0,1226 € (23-7-2026) | CoinGecko |
| 30 días, en euros | 1,554 → 1,291 = −16,9 % | `market_chart` en eur |
| Primer dato | 22-6-2026: no hay variación a un año | `market_chart` en eur |
| Volumen 24 h | 4,31 M€ | CoinGecko |
| Volumen, media de 30 días | 13,16 M€ al día | `market_chart` en eur |
| En circulación / creadas / máximo | 416,6 M / 420,4 M / 2.100 M | CoinGecko |

## 2 · Quién

| Dato | Valor | Fuente |
|---|---|---|
| Empresa | Pearl Research Labs, Israel | web propia; CoinStats cita el registro |
| Dirección | Omri Weinstein, cofundador y consejero delegado | web propia; Together AI |
| Artículo de origen | Komargodski y Weinstein, abril de 2025 | arXiv 2504.09971 |
| Dinero | ~130 M$ (55 en acciones y 75 para tarjetas); Lightspeed, Ribbit, Square Peg | TheMarker, 25-10-2026, **leído a través de Coingabbar y Caplight**. Sin confirmar por la empresa |
| Encendido | 27-4-2026; bloque 1 a las 09:00:01 UTC | En cadena; documento técnico |

## 3 · Monedas

- Fórmula (código, `CalcBlockSubsidy`): creadas = 2.100 M × bloque / (bloque + 650.226). Un bloque cada 194 s. Sin halving.
- Bloque 162.779 (16:06 UTC): **420,46 M** (20,02 %). Recompensa 2.065,84. Coincide con PearlTrack (420,46 M) y con los pagos leídos en cadena.
- Al día: 445,36 bloques → **920.548 PEARL** = 1,19 M€. Es el 27,5 % del volumen del día y el 9,0 % del medio de 30 días.
- Cálculo a futuro: 6 meses 573,1 M · 1 año 700,3 M (+66,6 %) · 2 años 900,2 M · 4 años 1.167,1 M.
- Lanzamiento (en cadena): bloque 20.000 el 28-4 a las 15:24 UTC; bloque 40.000 el 3-5 a las 06:31 UTC (5 días y 21 h). 121,7 M = 28,9 % de lo que hay hoy. A 194 s habrían sido 89,8 días.
- Dificultad inicial baja a propósito: «(i) give early miners a fair opportunity… (ii) ensure the core team has minimal resources» (documento técnico INT).

### Reserva del equipo (preguntas frecuentes de pearlresearch.ai/network)
- «Team and Shareholders» tenían ~98 M a 9-11-2026, «about 4.6% of total supply»: ~72 M la empresa y ~26 M sus socios. Minados o comprados. No ha vendido ninguno.
- Bloqueo: la empresa y su equipo, al menos el 50 %, seis meses desde el 9-11-2026.
- **Cálculo:** el bloque 140.000 es del 8-11 a las 03:29 UTC y el 145.000 del 18-11. El 9-11 a mediodía, bloque ≈140.656 = 373,5 M creados. 98 / 373,5 = **26,2 %**. Sobre 2.100 M, 4,67 %.

## 4 · Uso

| Dato | Valor | Fuente |
|---|---|---|
| Estudio | «zero useful AI computation»; 24 EH/s ≈ 320.000 RTX 3090; 112 MW; 8.012 equipos (~21 % de la red); 44 envíos con números al azar aceptados | arXiv 2606.04819v2, A. Basu, 5-6-2026. Sin revisar por pares. Su análisis de textos del programa «no es concluyente», dice él mismo |
| Equipo, blog | «Every PRL in existence was mined through… matrix multiplications that served a real inference request» | pearlresearch.ai, blog PoUW |
| Equipo, documento técnico | «Pearl attracts compute that does not necessarily have useful work» | pearlresearch.ai/research/int-whitepaper |
| Together AI | Anuncio 15-5-2026, >25 % de rebaja | together.ai/blog |
| Together AI, hoy | «This model is not available on Together's Serverless API» | ficha del modelo |
| Pearl, hoy | Su web dice que «is live as a serverless endpoint» | pearlresearch.ai/network |
| Venta propia | 10 modelos | pearlresearch.ai/pricing |

## 5 · Minería

- Potencia: 97,16 EH/s (PearlTrack; 96,6-97,2 durante la tarde).
- Direcciones de cobro, 1.270 de los 1.336 bloques hasta el 162.779 (66 lecturas fallaron): Kryptex (`uv0gqv…`) 556 = 43,8 % · `j7zvvfag5…`, sin identificar, 224 = 17,6 % · PearlHash 95 = 7,5 % · resto 31,1 %. En total 29 direcciones. PearlTrack da a Kryptex 45,6-45,9 % en 24 h.
- Kryptex: 33.354 mineros conectados, comisión del 3 % en PPS+.

| Tarjeta (Kryptex) | TH/s | W | PEARL/día | Cobro neto del 3 % | Luz | Queda |
|---|---|---|---|---|---|---|
| RTX 3090 | 141,14 | 320 | 1,34 | 1,67 € | 1,93 € | −0,25 € |
| RTX 4090 | 343,41 | 450 | 3,25 | 4,07 € | 2,71 € | 1,36 € |
| RTX 5090 | 400,00 | 525 | 3,79 | 4,74 € | 3,16 € | 1,58 € |
| RTX 4090 ajustada (hashrate.no) | 308,21 | 280 | 2,92 | 3,65 € | 1,69 € | 1,97 € |

- Segunda vía: hashrate.no da 2,99 PRL/día a 308 TH/s; Kryptex, 1.082,97 al año (2,97 al día) a 343 TH/s. Nuestra cuenta queda entre las dos.
- Luz: 0,2509 €/kWh, hogares de España, 2.500-4.999 kWh, impuestos incluidos, primer semestre de 2026 (Eurostat nrg_pc_204).
- RTX 5090: 5.698 $ (Kryptex) = 5.328 € → 9,2 años a 1,58 €/día.
- Consumo de toda la red (estimación): 97,16 EH/s × 1,31 J/TH = 127 MW; × 2,27 = 221 MW.

### PIP-3
- Borrador del equipo, 30-7-2026: «Hardware is therefore whitelisted - this proposal supports the Hopper and Blackwell architectures».
- Código, 10-12-2026: «Mainnet activation stays unscheduled». Activo en las dos redes de pruebas.
- Kryptex (18-11-2026): plazo de 4 a 8 semanas; los fundadores dijeron que la RTX 5090 seguirá. GitHub, incidencia 465: mineros piden no quedar fuera; sin respuesta del equipo en el hilo.

### Cambios de reglas (params.go y fecha del bloque en cadena)
71.935 → 12-6 · 91.630 → 23-7 · 96.251 → 6-8 · 99.000 → 11-8. Versión 1.5.0 (13-10): «All node operators should upgrade as soon as possible». Versión 1.6.3 (16-12): seguridad.

## 6 · Mercados (API pública, hacia las 17:00 UTC, domingo)

| Plataforma | Compras hasta un −2 % | En euros (0,93502) |
|---|---|---|
| Kraken PEARL/USD | 17.783 $ | 16.627 € |
| Gate PEARL/USDT | 36.872 $ | 34.476 € |
| Coinbase PEARL-USD | 52.397 $ | 48.992 € |

- Kraken: abierto el 13-11-2026 (blog); solo par en dólares; página de compra para España; «Geographic restrictions may apply».
- Coinbase: primera sesión 13-11-2026; 60 confirmaciones (3,2 h). Su `PRL` es **Perle**, token de Solana.
- Bitvavo: no la lista (API). Bit2Me: su página da 404.

## 7 · Hacienda
Minar: actividad económica en el IAE, epígrafe 831.9 provisional, y no sujeta al IVA (DGT V3625-16). En el IRPF no hay consulta publicada: declararlo como ingreso de actividad es lectura prudente (corregido el 27-12-2026). Venta: FIFO. Cambio: permuta.

## 8 · Capturas
`estudio-trabajo-util` (arXiv) · `together-modelo-no-disponible` (Together AI) · `pip3-tarjetas-admitidas` (propuestas de Pearl) · `cooperativas-mineria-pearl` (PearlTrack).

## 9 · Lo que se quitó
- «Menos del 1 % de los bloques usa modelos reales» (Blockworks): el texto no se pudo leer y era una estimación.
- El pirateo de una cooperativa en agosto y la caída de la web en septiembre: solo una fuente secundaria.
- La captura de la reserva del equipo: la respuesta sale plegada.

## 10 · Sin comprobar
- La ronda de TheMarker en su original. Que Kraken enseñe PEARL en todas las cuentas españolas. La disponibilidad en Coinbase desde España (la web bloquea la lectura). La comisión de retirada. Cuánto trabajo útil hay hoy. Que el bloqueo del equipo exista en la cadena.

## 11 · Qué caduca
Precio, volumen, órdenes y tarjetas: cada pocas semanas. PIP-3: en cualquier momento. Bloqueo del equipo: 9-5-2027.
