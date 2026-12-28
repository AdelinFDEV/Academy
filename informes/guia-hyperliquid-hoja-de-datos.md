# Guía «Qué es Hyperliquid»: hoja de datos

Todo leído el 28-12-2026. Cambio usado cuando hace falta: 1 $ = 0,936 € (CoinGecko, BTC en las dos monedas).

| Dato | Cifra | Fuente | Caduca |
|---|---|---|---|
| Precio, capitalización, puesto de HYPE | 63,30 € · 14.877 M€ · 10 | CoinGecko, https://www.coingecko.com/es/monedas/hyperliquid | A diario |
| Máximo en euros; variación en un año | 86,64 € (29-10-2026), −26,9 %; +163 % | CoinGecko | A diario |
| En circulación; máximo; valor con todas | 234,98 M; 1.000 M; 60.014 M€ (FDV) | CoinGecko. La API de la red da 300,38 M en circulación | Mensual |
| Capitalización de Aster y Lighter | 925,5 M€ · 590 M€ | CoinGecko | A diario |
| Mercados de perpetuos propios | 177 activos; máx. 40x (BTC); 87 con máx. 3x | API, https://api.hyperliquid.xyz/info (`meta`) | Mensual |
| Validadores activos | 27 (35 registrados) | API (`validatorSummaries`) | Mensual |
| HYPE delegado; parte de Hyper Foundation | 438,3 M; 47,55 % en 5 validadores | API, cálculo propio | Mensual |
| Rendimiento del staking | 2,13-2,24 % según comisión | API y https://app.hyperliquid.xyz/staking | Mensual |
| Plazos del staking | 1 día tras delegar; 7 días para sacar | Documentación, https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/staking | Si cambia la norma |
| Comisiones | Perpetuos 0,045 / 0,015 %; contado 0,070 / 0,040 % | Documentación (trading/fees) y API (`userFees`) | Si cambia la norma |
| Descuentos | >5 M$ en 14 días; staking de 5 % (>10 HYPE) a 40 % (>500.000) | Documentación | Si cambia la norma |
| Funding | Cada hora, tope 0,5 %/hora | Documentación | Si cambia la norma |
| Liquidación | Garantía de mantenimiento = mitad de la inicial al máximo apalancamiento (1,25 % a 40x) | Documentación | Si cambia la norma |
| Caídas que liquidan (3x a 40x) | 32,5 · 19,0 · 8,9 · 3,8 · 1,3 % | Cálculo propio: 1 − (1 − 1/x)/(1 − 0,0125) | No |
| Depósito y retirada; mínimo de 5 USDC en el puente antiguo | — | Documentación (onboarding y bridge) | Si cambia la norma |
| Fondo HLP | 140,07 M$; ganancia 142,0 M$; +0,81 M$ en 30 días; 4 días de espera; máximo de unos 604 M$ | API (`vaultDetails`) y https://app.hyperliquid.xyz/vaults | Semanal |
| Fondo de recompra | 50,59 M HYPE, coste de unos 1.545 M$ | API (cuenta 0xfefe…fefe) | Semanal |
| Comisiones cobradas en un año | 932,5 M$ | DefiLlama, https://defillama.com/protocol/hyperliquid (API) | Mensual |
| Contratos abiertos | HL 5.603 M$ · Aster 813 M$ · Lighter 374 M$ | DefiLlama (API) | A diario |
| Reparto de HYPE | 38,888 · 31 · 23,8 · 6 · 0,3 · 0,012 % | Hyper Foundation, 29-11-2024, recogido por The Block y Cointelegraph | No |
| Condiciones de uso | Versión del 15-06-2026; puntos 1.3, 1.6, 1.9, 3.1.5 y 11 | https://app.hyperliquid.xyz/terms | Si cambian |
| ESMA sobre perpetuos | 24-02-2026, ESMA35-243228190-8024 | esma.europa.eu | Si cambia la norma |
| CNMV sobre CFD | 27-06-2019 (2:1, cierre al 50 %) y 11-07-2023 (publicidad) | BOE; la segunda, BOE-A-2023-16394 | Si cambia la norma |
| Alerta de Hong Kong | 18-11-2026 | https://www.sfc.hk/en/alert-list/3563 | — |
| Alerta de Singapur | 26-06-2026 | https://www.mas.gov.sg/investor-alert-list?q=hyperliquid | — |
| Aviso del Reino Unido | 21-05-2026 | Prensa (Decrypt, CryptoSlate). La página de la FCA daba «Page not found» | Comprobar |
| CNMV, avisos sobre Hyperliquid | Ninguno en las páginas de la lista revisadas (no es una búsqueda completa) | cnmv.es | Comprobar |
| JELLY | 26-03-2025; unos 12 M$ en rojo; el HLP acabó con +0,7 M$ | https://www.theblock.co/post/348314/ | No |
| Caída del servicio | 29-07-2025; 1,99 M$ devueltos | Cointelegraph | No |
| POPCAT | 12-11-2025; unos 4,9 M$ | The Defiant y otra prensa | No |
| Mercado de HYPE en euros | Kraken y Bitvavo, activos | API de cada plataforma | Mensual |
