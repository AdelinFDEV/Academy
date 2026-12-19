# Guía «Qué es Canton Network» — hoja de datos (20-12-2026)

Consulta objetivo: **qué es canton network**. Datos leídos el 20 de diciembre de 2026.

## Mercado (CoinGecko API, `coins/markets?ids=canton-network`)

| Dato | Valor |
|---|---|
| Precio | 0,07398 € · 0,078924 $ |
| Capitalización | 2.977,7 M€ · 3.176 M$ · puesto 25 |
| Volumen 24 h | 5,26 M€ (0,18 % de la capitalización) |
| Oferta circulante = total | 40.250.068.710 CC |
| Máximo histórico | 0,194152 $ el 03-02-2026 (−59,3 %) |
| Mínimo histórico | 0,05069 $ el 06-12-2025 |
| Variación 30 días | −2,3 % |

Oferta el 14-11-2026 (revisión anterior): 40.052 M. Diferencia: ~198 M en 36 días → ~2.009 M/año, una quinta parte del techo de 10.000 M/año.

## Kraken (API pública `Ticker?pair=CCEUR`)

Par CC/EUR: último 0,07367 €. Volumen 24 h: ~157.000 CC (~11.600 €). Kraken también lista CC/USD, CC/USDC y CC/USDT.

## Cálculos de la guía

- Del 20-12-2026 al 01-07-2029: 2,53 años × 10.000 M = 25.300 M CC.
- 25.300 / 40.250 = +63 % de oferta. Dilución: 1 − 40.250/65.550 = 39 %.

## Hechos nuevos desde noviembre

- **8-12-2026**: la Canton Foundation anuncia la activación de las firmas poscuánticas ML-DSA en la red principal el 19-12-2026 (DevNet 14-12, TestNet 15-12), con protección completa prevista para julio de 2027. Fuente: canton.foundation, «Accelerating Canton Network's Post-Quantum Roadmap: ML-DSA Activation in December 2026».
- **19-12-2026**: activación en la red principal (Bitcoin.com News, KuCoin News).
- JPM Coin en Canton: anuncio del 07-01-2026 (The Block, Decrypt), integración por fases durante 2026. No se ha encontrado confirmación de que esté ya en funcionamiento: la guía habla del anuncio, no de un lanzamiento.
- DTCC: primeras operaciones tokenizadas reales el 15-07-2026 en su red privada (Besu) y en Canton (dtcc.com); el servicio abrió el 28-10-2026 con unas 20 entidades y 25-34 valores admitidos.
- Sin verificar en fuente primaria y **fuera de la guía**: USDC nativo de Circle en Canton (18-12-2026, solo agregadores) y la integración de CCIL (India).

## Capturas (src/lib/capturas.json)

| Archivo | Fuente |
|---|---|
| `fundacion-firma-poscuantica.webp` | canton.foundation, aviso del 08-12-2026 |
| `theblock-jpm-coin-canton.webp` | theblock.co, titular del 07-01-2026 |
| `dtcc-tokenizacion.webp` | dtcc.com, comunicado del 15-07-2026 |

No se pudieron capturar: la noticia oficial de JPM Coin en canton.network (redirige a una web que bloquea), el comunicado de DTCC en tradeweb.com (verificación de Cloudflare) y la noticia de USDC en coinspectator (salió vacía). La portada de canton.network solo adornaba y se descartó.

## Sin cambios desde la versión del 14-11-2026

Curva de emisión (libro blanco MiCA, 09-09-2025), reparto CIP-0082, gobernanza (super validadores, ~2/3), Canton Foundation (Delaware, 24-06-2024), trámite de validadores (2-4 semanas), DAC8 y modelo 721.
