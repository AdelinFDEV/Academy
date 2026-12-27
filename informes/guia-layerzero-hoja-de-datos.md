# Hoja de datos · guía «Qué es LayerZero (ZRO)»

Guía nueva, hecha el 27-12-2026. Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/layerzero/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,5735 € · 101.º · 376 M€ (0,5735 × 655,4 M) | CoinGecko |
| Máximo y mínimo | 7,06 € el 6-12-2024 (−91,9 %) · 0,5449 € el 15-12-2026 | CoinGecko |
| Cambio en euros | ZRO −42,2 % (30 días) y −46,3 % (un año) | CoinGecko, `market_chart` en euros |
| Caída de diciembre | A las 00:00 UTC del 2 y del 6-12: ZRO 1,0162 → 0,6277 € (−38 %); BTC 54.922 → 39.751 € (−28 %). El 27-12, BTC a 46.639 € | CoinGecko, series en euros |
| Circulante | 655,4 M de 1.000 M. CoinGecko pasó de 400,0 a 655,4 M el 7-12-2026 | CoinGecko, capitalización entre precio |
| Mensajes al día | 1.075 en 28 ventanas de 5 min (una cada 6 h, del 20 al 27-12): 1.075 / 140 min × 1.440 = 11.057. Contraste: 324 mensajes en el contrato de Ethereum y 323 en la API para el mismo tramo | API pública de LayerZero Scan y evento `PacketSent` en Ethereum |
| Verificadores exigidos | 1.073 mensajes con ajustes: tres, 541 (50,4 %); dos, 428 (39,9 %); cuatro, 96, y cinco, 8 (9,7 %); uno, 0 | La misma muestra, `inboundConfig` (obligatorios + umbral de opcionales) |
| LayerZero Labs como verificador obligatorio | 1.020 de 1.073 (95,1 %). Por otra vía: firmó 1.049 de 1.074 (97,7 %) | La muestra, con el nombre de cada dirección **en su red de destino**: la misma dirección es otro verificador en otra red |
| Aplicaciones con más mensajes | TENET (antes USDT0) 231, Stargate 215, o1.exchange 156: 602 (56 %) | La muestra |
| Dinero en contratos OFT | 7.059 M$: USDT 3.053, USDe 2.376 (juntos, 77 %) | DefiLlama, LayerZero V2 |
| Comisiones | 402.282 $ en 30 días; 0 para el protocolo | DefiLlama |
| Stargate | 72,6 M$ guardados | DefiLlama |
| Volumen y cuota | 128.000 M$ de enero a octubre de 2026; 87 % en 12 meses | LayerZero (dato propio del proyecto) |
| Robo de KelpDAO | 18-4-2026: 116.500 rsETH, ≈292 M$; empezó el 6-3; un verificador | Informe de LayerZero Labs, 20-5-2026 |
| Disculpa | 8-5-2026: «we made a mistake by allowing our DVN to act as a 1/1 DVN for high-value transactions»; una aplicación (0,14 %); multifirma de 3/5 a 7/10 | Blog de LayerZero |
| Ajustes por defecto | Mínimo 3 de 3 desde el 10-7-2026, con ~0,5 % de rutas pendientes | Blog de LayerZero |
| Votaciones | Dic. 2024, jun. 2025, dic. 2025 y jun. 2026: «Off». Más del 96 % a favor; la cuarta, menos del 3 % de su quórum | layerzero.foundation/fee-switch y blog, 4-12-2026 |
| Recompras | 2.875.563 ZRO, 4.187.341 $, 0,29 %; diciembre, 153.785 ZRO. Aparte, 50 M de ZRO a inversores en septiembre de 2025 | layerzero.foundation/zro-buybacks |
| Reparto | Inversores 312 M, equipo 255 M, comunidad y Fundación 433 M (con 50 M recomprados) | layerzero.foundation |
| Desbloqueos | Inversores 312/24 = 13 M y equipo 255/24 = 10,625 M: 23,625 M al mes. Quedan 6 pagos (ene.-jun. 2027): 141,75 M (21,6 % del circulante). 23,625 / 0,153785 = 154 | Cálculo propio; coincide con el calendario de DefiLlama. LayerZero da 12,7 M para inversores |
| Inversores | A 31-5-2026: 134,7 M desbloqueados, 85,9 M (63,8 %) conservados | Blog de LayerZero |
| Fundación | 183 M que había vuelto a bloquear, libres con Zero; 100 M en staking, sin votar | Blog, 4-12-2026 |
| Zero | Abierta entre el 30-11 y el 2-12-2026; más de 40 validadores; publicar contratos, con permiso; zona de staking y votaciones, prevista el 31-3-2027 | Documentación y blog |
| Staking | 1 % de emisión anual; comisión fija del 10 %; 3,03 % con un 30 % en staking; sin salida hasta el 31-3-2027 y hasta 7 días después; sin penalización | Blog y simulador oficiales |
| Ejemplo de la calculadora | 6 pagos y 36 %: 51,0 M ZRO; 29,3 M€; precio equivalente 0,5321 € (−7,2 %); 500 € → 464 € | Cálculo propio |
| España | ZRO con euros en Kraken, Bitvavo y Bit2Me; spread 0,35 % y 0,16 %; retirar en Bitvavo, 1,7 ZRO (0,97 €), solo por Ethereum | API de cada una; autorizaciones en el registro de ESMA |
| Rivales | CCIP: 16 operadores; Wormhole: 13 de 19; Axelar: validadores de su cadena | Documentación de cada uno |

## Capturas en la guía

- `informe-ataque-kelpdao`: cantidad, fechas y causa.
- `disculpa-layerzero`: el error que admite.
- `votaciones-comision-zro`: las cuatro votaciones, «Off».
- `recompras-zro`: el contador y la comisión inactiva.
- `staking-base-de-datos`: la base de datos que apunta el staking.
- **No se pudieron capturar**: DefiLlama y LayerZero Scan, que bloquean navegadores automáticos.

## Solo por prensa: dicho con cautela

- **Demanda de Kelp** (Columbia Británica, septiembre de 2026): The Block, 25-9-2026. Sin sentencia.
- **Próxima votación sin quórum y después del 31-3-2027**: Crypto Briefing y PANews, 18 y 19-12-2026. La web oficial no lo dice.
- **Ronda de 120 M$ a 3.000 M$ de valoración**: prensa, abril de 2023.
- **Reparto de 2024** (85 M, 1,28 M de carteras, donación de 0,10 $): The Block.

## No se pudo comprobar

- Por qué ZRO cayó más que Bitcoin en diciembre: no hay comunicado ni dato que lo pruebe.
- El volumen de derivados de ATLAS y la actividad real de Zero.
- Qué incluye el circulante de CoinGecko desde el 7 de diciembre.

## Qué caduca

- Precio y circulante, también en `GuideLayerzeroDesbloqueos.tsx`.
- **20 de cada mes**: un pago menos (cambiar meses y total). **31-3-2027**: staking, votaciones y permisos. **20-6-2027**: fin de los desbloqueos.
- La muestra de mensajes, la votación y la demanda.
