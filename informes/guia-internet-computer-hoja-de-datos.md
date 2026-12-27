# Hoja de datos · guía «Qué es Internet Computer (ICP)»

Todo leído el 27-12-2026. Lo que caduca está apuntado también en la cabecera de `src/app/guias/internet-computer/page.tsx`.

APIs: panel oficial = `ic-api.internetcomputer.org/api/v3`; libro de cuentas = `ledger-api.internetcomputer.org`; documentación = `docs.internetcomputer.org`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 1,33 € · 69.º · 747 M€ | CoinGecko |
| Máximo y mínimo | 575,73 € el 10-05-2021 (−99,8 %) · 1,23 € el 16-12-2026 | CoinGecko |
| Un año | −49,1 % | CoinGecko |
| Caída de 2021, en euros | Cierres: 345 € (10-05), 48,18 € (11-06, primero por debajo de 50) | Coinbase, velas diarias ICP-EUR |
| Oferta | 560.077.051 hoy · 545.931.679 el 27-12-2025 · 527.848.977 un año antes. Sin máximo | Libro de cuentas |
| Un año | +14,15 M (+2,59 %); el anterior, +18,08 M (+3,43 %). Quemados: 723.800 | Libro de cuentas |
| Red principal | 41 subredes, 611 máquinas, 63 proveedores, 81 centros de datos, 31 países. Registradas en total, 1.172 máquinas de 64 proveedores | Panel, `/network` y API |
| Tamaño de las subredes | 35 de 13 · 3 de 34 · 2 de 7 · 1 de 40 (la que gobierna) | Panel |
| España | 13 máquinas (Barcelona y Madrid), 10 asignadas | Panel, lista de nodos |
| Nubes privadas | 118, con 475 máquinas en uso y 14 proveedores | Panel, «Cloud engines» |
| Canisters en marcha | 1.184.639 | Panel |
| Uso, media del 1 al 26-12-2026 | 3.217 inicios de sesión de Internet Identity al día · 3.105 cuentas distintas que mueven ICP · 5.025 mensajes por segundo, 1.630 de escritura | Panel, `daily-stats` |
| Identidades | 3,40 M | Panel |
| ckBTC | 254,46 hoy · 404,7 el 22-11-2025 | Libro de cuentas de ckBTC |
| ckBTC: retirada | Mínimo 50.000 satoshis; 1-2 horas | Documentación |
| Finalidad y lectura | 1-2 s; lectura en menos de 100 ms y gratis | Documentación |
| Ciclos | 1 billón = 1 XDR = 1,36643 $. Crear un canister, 0,5 billones. 1 GiB al año en 13 nodos, 13,68 $. Mensaje de escritura, desde 5 M de ciclos | Documentación, «Cycle costs» |
| Subida del almacenamiento | De 127.000 a 317.500 ciclos por GiB y segundo: ×2,5 | Propuesta 140538 y documento Mission 70 |
| Neuronas | Mínimo 1 ICP; de 2 semanas a 2 años; bono de plazo 1 + 2·(años/2)²; votar o confirmar cada 6 meses; conversión en 7 días | Documentación, gobernanza |
| Rendimiento (26-12-2026) | 2 semanas 2,21 % · 3 meses 2,28 % · 6 meses 2,49 % · 1 año 3,31 % · 18 meses 4,69 % · 2 años 6,63 % | Panel, `/governance` |
| Ajuste al convertir | Entre −10 % y +2 %; hoy −10 %. En octubre llegó a estar en positivo | Panel. La documentación se contradice y en un apartado dice ±5 % |
| Reparto diario a votantes | 86.608 → 54.802 ICP el 20-04-2026; 52.797 el 26-12 | Panel |
| Recompensas sin cobrar | 97,3 M de ICP equivalentes (17,4 % de la oferta), más 17,5 M en staking | Panel, métricas de gobernanza |
| Mission 70 | Meta: del 9,72 % al 2,92 %; quema necesaria, 0,77 XDR por segundo | Documento de Williams y Assmann, v1.1.1 (06-02-2026) |
| Quema de ciclos | Media del 1 al 26-12: 0,108 XDR por segundo. El 26-12, 0,036 | Panel, `daily-stats` |
| Propuesta 140888 | 126,31 M a favor, 121,17 M en contra; 46,9 % sin votar; ejecutada el 24-03-2026 | Panel |
| Tope al pago de proveedores | Suelo de 2 XDR por ICP al calcularlo | Propuesta 142681, julio de 2026 |
| Prueba de respuesta | Dos avisos; varios sin contestar en 24 h; menos de los necesarios para recuperar el NNS. Recorte del 50 % tres meses | Propuesta 142724, 10-07-2026 |
| ckDOGE | Retirada aprobada; 1.496 ckDOGE, unos 150 $ | Propuesta 144151 |
| Parones de 2026 | 13-01, 28-02 (9 h 22 min), 25-07 (4 h), 29-10 (1 h 7 min). ckBTC: 01-09, 21 h 50 min | status.internetcomputer.org |
| Dinero en aplicaciones | ICP 5,67 M$ (10,65 hace un año; máximo 101,9 el 16-01-2024) · Ethereum 33.831 · Solana 4.106 · NEAR 106,3 | DefiLlama |
| Caffeine | Pago por uso con 7,50 $ de bienvenida; Studio, 20 $/mes en pago anual | caffeine.ai/pricing |
| Informe de Arkham | 28-06-2021: 18,9 M de ICP, ~3.600 M$, enviados a exchanges desde direcciones que atribuye a la tesorería y a personas cercanas. Dice no tener confirmación de quién son ni de que se vendieran | Informe, copia del Archivo de Internet |
| Pleito de DFINITY | Demanda 28-06-2022; desestimada en noviembre de 2023; confirmado el 29-07-2024 (n.º 23-7838, sin valor de precedente) por no alegar de forma plausible malicia real | Texto de la orden (CourtListener, vía hallapproved.com) |
| España | ICP con euros en Kraken, Bitvavo y Bit2Me. Retirar en Bitvavo: 0,21 ICP (0,28 €) | API de cada plataforma |
| MiCA | Bitvavo (AFM), Kraken (Banco Central de Irlanda), Bit2Me (CNMV) | Registro de la ESMA |

## Cálculos propios

- Creados en el año: 14,15 + 0,72 = 14,87 M; entre los quemados, 20,5 veces.
- Inflación a finales de 2026: votantes 52.797 × 365,25 = 3,44 % de la oferta, más proveedores (634.986 de diciembre × 12) 1,36 %, menos quema 0,13 % ≈ 4,7 %.
- Calculadora: tasa base 52.797 × 365,25 / 872,84 M = 2,209 %. Cuadra con el panel en todos los plazos.
- 1.000 ICP a 2 años con −10 %: 59,6 ICP = 79 €; la parte de la red, +3,3 %. A 6 meses: 22,4 ICP y −0,3 %. Se empata hacia los 9,3 meses.
- Fallos que aguanta una subred de n máquinas: (n − 1) / 3, sin decimales.

## Solo por prensa o sin comprobar

- Demanda colectiva de California, desestimada en marzo de 2025: Decrypt, 27-03-2025.
- Respuesta de DFINITY al informe: Trending Topics (en alemán).
- Subred suiza y Pakistán: Tech.eu, 27-07-2026.
- 15.000 personas en la fase de pruebas de Caffeine: VentureBeat, citando a DFINITY. No hay cifra reciente de uso.
- Las costas que reclamó el New York Times en enero de 2025: no se encontró el resultado. No sale en la guía.
- Cuándo tributa en España la madurez: no se encontró consulta de la DGT.
