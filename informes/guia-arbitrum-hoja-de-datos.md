# Hoja de datos · guía «Qué es Arbitrum»

Guía nueva, montada el 27-12-2026. Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/arbitrum/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de ARB | 0,0964 € · 0,1033 $ (05:27 UTC) | CoinGecko API |
| Puesto y capitalización | 72.º; 694,4 M€ (744,6 M$) | CoinGecko |
| Máximo histórico | 2,18 € (2,39 $) el 12-01-2024: hoy −95,6 % en euros; un año, −46,5 % en dólares | CoinGecko |
| Circulación y total | 7.205 M de 10.000 M | CoinGecko; total en la cadena, 9.999,999 M |
| Precio de ETH | 1.472 € (1.578 $) | CoinGecko |
| Valor asegurado | 7.180 M$; el 46,4 %, con supuestos de confianza añadidos | ETHBEAT (L2BEAT hasta el 4-11-2026) |
| Actividad | 10,76 operaciones de usuario por segundo; Base, 109,75 | ETHBEAT, último día |
| Etapa | 1 de 2. Falta: 30 días de salida en cambios normales (hay 10) y limitar el Consejo a fallos probados | ETHBEAT |
| Secuenciador | Único; lo mantiene la Fundación Arbitrum; inclusión forzada en 24 h como mucho | Documentación oficial y ETHBEAT |
| Fianza para publicar un resultado | 3.600 ETH; plazo de denuncia, 6 d 8 h | ETHBEAT |
| Consejo de Seguridad | 12 miembros (personas y empresas), 9 firmas, elegidos por la DAO | Documentación oficial y ETHBEAT |
| Dinero en aplicaciones | 1.103 M$, 7.ª red (Base, 2.ª; Robinhood Chain, 8.ª con 1.021 M$). Hace un año, 2.814 M$ (−61 %); máximo, 4.189 M$ el 7-10-2025 | DefiLlama |
| Aplicaciones, solo en Arbitrum | Aave V3 367,4 · Spark 325,9 · Morpho 155,5 · GMX 142,9 · Fluid 132,3 M$ (sin exchanges ni puentes) | DefiLlama |
| Stablecoins | 3.042 M$ (dato diario); hace un año, 8.348 M$ | DefiLlama |
| Puente de Hyperliquid | 79 M$ hoy; máximo, 6.005 M$ el 22-09-2025. «The legacy bridge is deprecated» | DefiLlama, contrato en Arbitrum (78,9 M USDC) y documentación de Hyperliquid |
| USDC nativo y USDC.e | 1.925,8 M y 46,0 M. Contratos 0xaf88… y 0xff97… | Cadena y documentación oficial |
| Ingresos de la DAO | 6,19 M$ en el primer semestre de 2026 (sin auditar) → 12,4 M$ al año, 1,7 % de la capitalización | Informe de la Fundación; cálculo propio |
| Tesoro de la DAO en ARB | 2.458 M | Saldo de 0xF3FC…9B58 en Arbitrum One |
| Reparto inicial | DAO 3.528 · equipo 2.694 · inversores 1.753 · airdrop 1.162 · Fundación 750 · otras DAO 113 M | Documentación oficial |
| Desbloqueos que quedan | Mensuales hasta marzo de 2027: (2.694 + 1.753) / 48 = 92,6 M al mes; enero, febrero y marzo, 278 M (3,9 % de la circulación) | Documentación oficial; cálculo propio |
| Orden de las operaciones | Timeboost (abril de 2025) sustituido por PGA el 23-09-2026 | Foro oficial, temas 30942 y 31813 |
| Congelación Kelp DAO | 30.765,67 ETH el 21-04-2026; enviados a Aave LLC el 15-06-2026 (55 días) | Foro oficial, temas 30803 y 30825 |
| Congelación Binance | 8.425,998 ETH y 74.559.805,2 ARB el 30-10-2026; los ARB salieron el 21-12-2026, 11:54 UTC (52 días) | Foro oficial, 31625 y 31655; transacción 0xf4428767…af71 |
| Otras urgencias | 24-05-2026 (contrato de votaciones) y 2-10-2026 (pausa de Stylus) | Foro oficial, 30910 y 31530 |
| Nova | Reducida al mínimo desde septiembre de 2026 | Foro oficial, 30880 |
| Robinhood Chain | Abierta el 1-07-2026; devuelve el 10 % del beneficio, como toda red del programa | Blog y documentación oficiales |
| Compra en euros | Kraken, Bitvavo y Bit2Me tienen ARB/EUR activo; las tres, en el registro de la ESMA | API de cada plataforma y ESMA |
| Retiradas | Kraken: 0,2 ARB; ETH por Arbitrum 0,00015; ETH por Ethereum 0,00014. Bitvavo: 3,2 ARB; ETH 0,00048, solo Ethereum | Tabla de Kraken y API de Bitvavo |

## Lecturas propias (lo que sostiene el comparador)

| Medida | Resultado | Cómo |
|---|---|---|
| Comisión en Arbitrum | Envío de ETH, 4,2 × 10⁻⁷ ETH (0,06 cént.); operación mediana, 1,2 × 10⁻⁶ ETH (0,18 cént.) | 60 bloques repartidos en algo más de 24 h; 138 operaciones, 12 de ellas envíos de ETH |
| Espera del puente | 6,376 días de mediana entre publicar y confirmar (6 d 9 h); un resultado nuevo cada 32 min | 39 resultados en el contrato de Ethereum |
| Gas en Ethereum | Depositar, 91.101; reclamar, 166.909 de mediana; depositar en Across, 61.982 | Operaciones reales recientes (9, 24 y 3) |
| Precio del gas en Ethereum | Base, 0,046 gwei de mediana; lo pagado, 0,085-0,124. Se usa 0,1 | 1.024 bloques |
| Iniciar una retirada en Arbitrum | 1,55 × 10⁻⁶ ETH | 3 retiradas de ETH |
| Puente rápido (Across) | Vuelta, 0,0487 % más gas; ida, 0,00805 % más gas; entrega estimada en 6-10 s | Cotización pública para 0,68 ETH |

Ejemplo del texto (1.000 € = 0,679 ETH), vuelta: a 0,1 gwei, 0,0006 € · 0,027 € · 0,505 €; a 30 gwei, 0,0006 € · 7,37 € · 5,13 €.

## Solo por prensa, o con cautela

- **Apertura al público el 31-08-2021 y fundadores**: The Block, TechCrunch y Cointelegraph de ese día.
- **Binance cubrió a sus clientes antes de recuperar los fondos**: prensa de noviembre de 2026 y la propia propuesta de Binance.
- **Staking de ARB**: The Block, 2024 (votación preliminar a favor). No hay ninguna fuente oficial que lo dé por activo; se dice así.

## No se pudo comprobar

- Coste y redes de retirada de Bit2Me: no están publicados sin cuenta.
- Si Bit2Me o Bitvavo abonan depósitos de ETH por Arbitrum One (Bitvavo solo anuncia Ethereum para ETH).
- Lo que el puente rápido repercute por gas al entregar en Ethereum: 105.000 de gas es una estimación a partir de una cotización.
- Una consulta de la DGT sobre puentes rápidos.
- Los ETH de Binance: se comprobó que ya no están en la dirección de congelación, no la transacción exacta.

## Capturas en la guía

`ethbeat-arbitrum-one`, `stylus-en-pausa`, `accion-emergencia-binance`, `devolucion-fondos-kelp`, `documentacion-espera-siete-dias`, `documentacion-usdc`.

**No se pudo capturar**: DefiLlama, que enseña una verificación contra robots. El archivo `defillama-arbitrum.webp` salió con ese muro: no se usa y hay que borrarlo, con su ficha en `capturas.json`.

## Corrección del 27-12-2026 (variaciones de precio)

En euros, con el histórico diario de CoinGecko (`market_chart`): −42,2 % a un año, −8,1 % a 30 días. Las variaciones de `coins/markets` salen en dólares aunque se pida `vs_currency=eur`; si más arriba hay otra cifra, manda esta.
