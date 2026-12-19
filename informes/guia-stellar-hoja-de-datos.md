# Hoja de datos · guía «Qué es Stellar»

Revisión a fondo del borrador del 13-11-2026, hecha el 19-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/stellar/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de XLM | 0,1202 $ · 0,1126 € | CoinGecko API, 19-12-2026 |
| Puesto y capitalización | 20.º; 4.017 M€ (≈ 4.290 M$). XRP, 50.591 M$: unas 12 veces más | CoinGecko |
| Máximo histórico | 0,8756 $ el 02-01-2018 (hoy −86 %); un año, −45 %; 30 días, −9,5 % | CoinGecko |
| Reparto de los XLM | Originales, 100.000 M; creados por la inflación de 2014-2019, 5.444 M; quemados, 55.442 M; total, 50.002 M; en circulación, 35.670 M; fuera de circulación, 14.331 M, de ellos 14.061 M de la fundación (28,1 % del total) | API del panel oficial (dashboard.stellar.org/api/v2/lumens) |
| Circulación a mediados de 2026 | ≈ 34.000 M | Informe de Blockworks (heredado del borrador) |
| Registro | Ledger 66.085.067, protocolo 30 (activo en noviembre de 2026); uno cada 5,0 s | API Horizon (horizon.stellar.org) y panel oficial |
| Actividad | 188 operaciones con éxito por registro de media (200 registros): ≈ 3,3 M al día | API Horizon, cálculo propio |
| Comisión | Base 100 stroops = 0,00001 XLM; mediana cobrada 500 stroops = 0,00005 XLM (≈ 0,0000056 €) | API Horizon (`/fee_stats`) |
| Reserva | 0,5 XLM por entrada; una cuenta, 1 XLM (≈ 11 céntimos) | API Horizon (`base_reserve_in_stroops` = 5.000.000) |
| Stablecoins en Stellar | 534 M$ en dólares y 20 M en euros | API de DefiLlama |
| Valor en aplicaciones | 185 M$ | API de DefiLlama |
| Activos reales tokenizados | 5.130 M$ distribuidos según RWA.xyz; fondos tokenizados, 5.040 M$; el mayor, un fondo monetario en euros de Spiko (1.980 M$); BENJI de Franklin Templeton, 1.230 M$; 1.260 M$ movidos en 30 días (+92,9 %) | The Cryptonomist, 19-12-2026, citando RWA.xyz |
| Plan poscuántico | Etapa 1 activa (verificación ML-DSA en contratos, protocolo 30 en noviembre de 2026); etapa 2, firmas seguras para todas las cuentas, prevista para el primer trimestre de 2027; etapa 3, retirar Ed25519, lista en el segundo | Panel oficial |
| Paradas | 20-09-2014 (unas 11 h); 15-05-2019 (en torno a una hora); 06-04-2021 (caen los validadores de la fundación y Horizon; varios exchanges pausan retiradas; arreglo votado el 10-04) | Blog y comunicados de la Stellar Development Foundation; The Block |
| XLM con euros | Kraken, Bitvavo y Bit2Me. Retirada en Bitvavo, 2,9 XLM (≈ 0,33 €); ingresos con 1 confirmación | API de cada plataforma |

## Capturas en la guía

- `panel-suministro-lumens`: el reparto de los XLM en el panel oficial.
- `panel-plan-poscuantico`: las tres etapas del plan poscuántico.
- `cryptonomist-fondos-tokenizados-stellar`: titular del 19-12-2026 sobre los 5.040 M$ en fondos tokenizados.
- **No se pudieron capturar**: RWA.xyz (la dirección no resolvió) y Stellarbeat.

## Lo que se quitó o se corrigió del borrador

- **Circulación**: de «34.000 millones a mediados de 2026» a 35.670 M, y la fundación de «unos 16.000» a 14.061 M (28 %).
- **Activos tokenizados**: de «rondaban los 3.000 millones» a más de 5.000 M$, con un fondo en euros como el mayor.
- **Stablecoins**: «menos de 1.000 millones» pasa a su cifra, 554 M$.
- **La reserva en euros** no aparecía: 1 XLM son 11 céntimos.
- **Plan poscuántico**: nuevo, con captura y enlace a la guía publicada.
- **XRP**: el tamaño relativo pasa a cifra (unas 12 veces).
- **TRON**: «más de 90.000 millones solo en USDT» pasa a 88.993 M$, el dato de Tether.
- **Hacienda**: tabla nueva.

## Solo por prensa o sin comprobar: dicho con cautela

- **Las cifras de activos tokenizados** son de RWA.xyz citado por la prensa: su web no se pudo abrir.
- **Validadores de más peso en menos de una decena de organizaciones**: heredado del borrador; Stellarbeat no se pudo leer.
- **MoneyGram**: heredado del borrador, sin cifra.
- **La reserva de XRP (1 XRP)**: cambio de diciembre de 2024, no releído hoy en el registro de XRP.
- **Rivales leídos por resumen**: CriptoNoticias, DiarioBitcoin, Economipedia, Bitvavo/Blox, Crypto Economy. Ninguno calcula la reserva, da el reparto de la fundación, los fondos tokenizados ni el plan poscuántico.
