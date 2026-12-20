# Guía «Qué es Bittensor» — hoja de datos (20-12-2026)

Consulta objetivo: **qué es bittensor**. Datos leídos el 20 de diciembre de 2026.

## La cadena (RPC pública entrypoint-finney.opentensor.ai)

Lectura con `state_getStorage` y claves twox128 (script en el scratchpad de la sesión):

| Almacenamiento | Valor |
|---|---|
| `SubtensorModule.TotalIssuance` | 11.852.204,06 TAO |
| `SubtensorModule.TotalStake` | 7.549.445,59 TAO (63,7 %) |
| `SubtensorModule.TotalNetworks` | 142 (raíz incluida) |
| `SubtensorModule.SubnetLimit` | 160 |
| Bloque / versión | 9.766.548 / spec 600 |

Del 14-11 (11.727.000) al 20-12: +125.204 TAO en 36 días = 3.478 al día. CoinGecko da 11.733.079 de oferta circulante: va retrasado. Al segundo umbral (15,75 M) faltan 3,898 M → ~1.120 días.

La RPC pública no guarda estado antiguo, así que no se pudo medir día a día el efecto de la quema.

## Mercado

CoinGecko: 159,82 € (170,73 $) · capitalización 1.875 M€ (2.003 M$), puesto 39 · máximo 757,60 $ (marzo de 2024; −77 %). Kraken TAO/EUR: 159,68 €.

Emisión anual a precio de hoy: 3.600 × 365 × 160 = 210 M€. Ingresos por comisiones: >17 M$ anualizados (Artemis vía FalconX, mayo de 2026) ≈ 15 M€ → unas 14 veces.

## Novedades de diciembre

- **Versión 508 (16-12-2026)**: tasa sobre la liquidez de los fondos de las subredes que retira TAO y alfa en la misma proporción y los quema. La Opentensor Foundation estima ~1.000 TAO al día (oferta neta de ~3.600 a ~2.600). En modo quema no reduce `TotalIssuance`, así que no adelanta los halvings. Fuentes: anuncio en X recogido por RootData, Coingabbar y Blockchain.News.
- **Firmas poscuánticas (17-12-2026, 22:00 UTC)**: claves de producción y finalidad de bloques pasan a criptografía poscuántica; interruptor de emergencia en menos de cinco minutos; los titulares no tienen que hacer nada. The Block, 18-12-2026.

## Capturas

| Archivo | Fuente |
|---|---|
| `documentacion-oficial-bittensor.webp` | docs.learnbittensor.org (portada de la documentación) |
| `theblock-firmas-poscuanticas.webp` | theblock.co, 18-12-2026 |
| `falconx-estado-bittensor.webp` | falconx.io, «State of Bittensor», 13-05-2026 |

No se pudo: taostats.io (verificación de Cloudflare).
