# Hoja de datos · guía «Qué es Pi Network»

Guía nueva, investigada y escrita el 27-12-2026. Cada cifra se leyó ese día en su fuente (entre las 05:24 y las 05:45 UTC lo que se mueve). Lo que caduca está apuntado también en la cabecera de `src/app/guias/pi-network/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio | 0,052823 € · 0,05664 $ (05:27 UTC); en el texto, 0,0528 € | CoinGecko API |
| Puesto y capitalización | 81.º; 609,7 M€ | CoinGecko |
| Máximo histórico | 2,84 € (2,99 $) el 26-2-2025: −98,1 % | CoinGecko |
| Mínimo histórico | 0,040206 € (0,0435 $) el 4-12-2026, 23:09 UTC | CoinGecko |
| Un año / 30 días | −72,3 % / +5,3 % | CoinGecko |
| PI migrados | 11.543.191.430; bloqueados, 5.983.352.276 (51,8 %); libres, 5.559.839.154 | blockexplorer.minepi.com/mainnet, «Mainnet metrics» |
| Oferta «en circulación» de CoinGecko | 11.543.191.430: es la misma cifra, así que **incluye lo bloqueado** | CoinGecko y explorador oficial |
| Reparto del máximo | 65 % minado, 20 % equipo, 10 % fundación, 5 % liquidez; todos creados al arrancar | Documento técnico, diciembre de 2021; blog, 17-4-2025 |
| Direcciones del proyecto | Minado, 48.648,9 M; fundación, 9.500 M; liquidez, 4.000 M: 62.149 M en total | Direcciones publicadas en el documento técnico; saldos en api.mainnet.minepi.com |
| Tope del equipo hoy | 20 % de 17.758,8 M (oferta total efectiva) = 3.552 M | Explorador oficial y blog, 17-4-2025 (regla); cálculo propio |
| Protocolo, comisión, bloque | Versión 28; 0,01 PI; 17.280 bloques en 24 h (uno cada 5 s) | API de la cadena; stellar-core 28.0.1 en el archivo histórico |
| Operaciones | Unas 100.000 al día (5,79 por bloque, 24 muestras de 200 bloques) | API de la cadena, muestreo propio |
| **Validadores** | 7 claves firman cada bloque; umbral, 4 de 7; el mismo conjunto en 14 muestras, del 27-10-2025 al 27-12-2026 | Archivo histórico (`history.mainnet.minepi.com/scp/…`), lectura propia de los mensajes de consenso |
| Saldo de la app | «points calculation indicator», «no cash value», «not your property» | Condiciones de uso, § 18 (socialchain.app/tos) |
| 14 días de reversión | Primeros 14 días tras migrar | Condiciones de uso, § 18; documentación para desarrolladores |
| Plazos | 1-7-2024 a 14-3-2025, 08:00 UTC; ventana de 6 meses; cuentas nuevas, 3 meses para pedir KYC y 6 para migrar | Blog, 11-7-2024 y 28-2-2025; condiciones, § 19 (siguen en vigor) |
| Red abierta | 20-2-2025 | Blog, 19-2-2025 y 20-2-2026 |
| Desbloqueo de atascados | 417.000 (duplicados) y 497.000 (sin saldo para la comisión) | Blog, 17-9-2026 |
| Verificación en dos pasos, paso 3 | Obligatoria antes de migrar | Blog, 26-3-2026 |
| Bloqueos | 2 semanas, 6 meses, 1 y 3 años; irreversibles | Documento técnico; documentación |
| Tarifa básica | 0,0504179 PI por validación = 21 veces la tarifa básica → 0,0024 PI/h; 0,0576 al día; 21 al año (1,11 €); con círculo completo (×2), 42 (2,22 €) | Blog, 3-4-2026; cálculo propio. El mismo aviso dice «22 veces» en otra frase: se usa el 21, que está junto a la cuenta |
| Datos personales | Documento, vídeo de la cara, palma; ChatGPT; traslado a EE. UU. | Política de privacidad, 28-6-2026 |
| Lista de empresas (KYB) | 12, con Kraken y OKX; sin Bit2Me, Binance ni Bitvavo | minepi.com/kyb-list |
| Kraken PI/EUR | En línea; pedido mínimo 100 PI; depósito mínimo 20 PI; compra 0,05212 y venta 0,0536 (2,8 %); 4.465 PI en 24 h (3 operaciones); venta instantánea, 1 % o hasta 2 $ | API y páginas de comisiones de Kraken |
| OKX PI-EUR | En línea; pedido mínimo 10 PI; 0,05294 y 0,0532 (0,5 %); 132.563 PI, 7.015 € en 24 h | API de OKX |
| Vender 1.000 PI a mercado | Kraken 52,11 €; OKX 52,94 € | Libros de órdenes de ese momento |
| Sin PI al contado | Binance, Coinbase, Bybit, Bitvavo | API pública de cada una |
| Licencias | OKX Europe (Malta, 27-1-2025) y Payward Europe (Irlanda, 25-6-2025), las dos con España | Registro provisional de la ESMA, CASPS.csv |
| Documento MiCA | PiBit Ltd (Islas Vírgenes Británicas); estado de origen, Malta; en el registro, con fecha 11-12-2025; «has not been approved by any competent authority»; auditoría: «False»; sin derechos | ESMA, OTHER.csv; PDF en minepi.com |
| Fiscalidad | App con anuncio diario: no es actividad económica; ganancia patrimonial (art. 37.1.l) a la base general si se puede valorar; ese valor es el de adquisición. La moneda del caso no cotizaba | Consulta V5017-26, 5-6-2026, leída entera en el buscador de la DGT |
| Pleito Moen contra SocialChain | 15-1-2026: rechazadas sin posible corrección las de valores (no invirtió dinero) y la de represalias; las de fraude, con opción a corregir. Terminado el 13-5-2026, con recurso | Auto judicial (CourtListener) y ficha del caso (PACER Monitor) |

## De un tercero, y dicho así en la guía

- **Calendario de desbloqueos** (Peekzero, antes PiPeek): diciembre, 129,3 M; enero, 163,1 M; febrero, 197,6 M; 30 días, 152 M; un año, 2.385,7 M; sin reclamar, 2.242,8 M (38,2 %). PiScan estaba cerrado por mantenimiento ese día.
- **Cuentas migradas**: 17.072.359 en primera migración (Peekzero, estimación suya). Media: 11.543,2 / 17,07 = 676 PI, 35,7 €. El último dato oficial es de marzo de 2026: 16,57 millones.
- **Bybit**: Cointelegraph, febrero de 2025. **Vietnam**: VietNamNet (policía de Hanói, 2025) y VnExpress (2023). **Votación de Binance**: 86 %, CoinMarketCap Academy. **GCV desmentido**: BTC-Echo cita la cuenta oficial de X.

## Solo lo dice Pi, sin verificación externa

- 60 millones de usuarios activos, 420.000 nodos, más de 300 apps.

## No se pudo comprobar, o quedó fuera

- **Quién maneja los siete validadores.** Peekzero enseña solo tres, con nombre «validator1» a «validator3»; la prensa sigue repitiendo ese 3, de 2025. El archivo de la cadena enseña siete.
- **La tarifa de minado de diciembre de 2026**: no hay fuente oficial en la web; se usa la de abril y se dice.
- **Depósito mínimo de PI en OKX** y si **Bit2Me** acepta depósitos de PI: sin dato público. Bit2Me muestra una página de compra.
- **CNMV**: su buscador bloquea las peticiones automáticas. En la lista de la ESMA de entidades que incumplen no aparece Pi.
- **Dónde están los PI del equipo**: 9.961 carteras de entre 1 y 10 M suman 19.901 M, que cuadra con su 20 %, pero es una deducción y no está en la guía.
- **Robo de 4,4 M de PI con solicitudes de pago** (Yellow, diciembre de 2025): solo prensa; fuera.
- **Fuga de datos de 2021 en Vietnam**: Pi la negó y no hay fuente firme; fuera.

## Capturas en la guía

- `explorador-bloqueados`, `calendario-desbloqueos`, `condiciones-saldo-movil`, `empresas-verificadas-kyb`.

## Corrección del 27-12-2026 (variaciones de precio)

En euros, con el histórico diario de CoinGecko (`market_chart`): −69,6 % a un año, +12,8 % a 30 días. Las variaciones de `coins/markets` salen en dólares aunque se pida `vs_currency=eur`; si más arriba hay otra cifra, manda esta.
