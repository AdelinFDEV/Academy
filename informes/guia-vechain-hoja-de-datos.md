# Hoja de datos · guía «Qué es VeChain (VET)»

Todo leído el 27-12-2026. Lo que caduca está apuntado también en la cabecera de `src/app/guias/vechain/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,00399397 €; 107.º; 343,5 M€ | CoinGecko API |
| Máximo histórico | 0,234964 € el 18-4-2021 (−98,3 %) | CoinGecko |
| Variación en euros | VET: 30 días −12,3 %, un año −58,8 %. VTHO (0,00035459 €): un año −46,5 %. B3TR (0,00208852 €): un año −87,8 %; de 0,00403 € (10-12) a 0,00152 € (12-12), −62 % | CoinGecko, `market_chart` en euros |
| Oferta | Circulan 85.985.041.177; máximo 86.712.634.466 | CoinGecko; documentación |
| Emisor | VeChain Foundation San Marino S.R.L., Domagnano, constituida el 7-6-2021; Yang (Sunny) Lu, director y CEO; 60 personas; primera venta en 2017 | Documento MiCA de VET, 19-11-2025 (files.vechain.org) |
| Primer bloque | 30-6-2018 00:00:10 UTC | Bloque 1, nodo público `mainnet.vechain.org` |
| Hayabusa | Bloque 23.414.400, 2-12-2025 | `thor/fork_config.go`, GitHub; cabecera del bloque |
| VET parado no genera VTHO | Cuenta bloqueada con 330 M VET (`0x4427be80…`): 309,02 M de VTHO en el bloque 23.300.000; 310.906.840 en el 23.414.399; 310.906.856,5 del 23.480.000 al 26.786.000 | `accounts?revision=`, nodo público. Lo mismo en `0x4dec6d9c…` |
| Regla escrita | «Before Hayabusa, every holder was generating VTHO just by holding VET» | docs.vechain.org, «VeThor (VTHO)» |
| VET en staking | 14.342,6 M (16,7 % de lo que circula) | Contrato Staker, `totalStake()` |
| Validadores | 99 de 101; turnos: 94 de 7 días, 4 de 15, 1 de 30. Peso: los 10 mayores, 36,7 %; una cartera con 5, 15,9 %; otra con 3, 10,4 % | Contrato Staker |
| Requisitos | 25 M VET (99.850 €); reparto 30/70; expulsión a los 7 días sin bloques, con el VET recuperable | Documentación de StarGate |
| Niveles | Dawn 10.000 (×1, 2 días), Lightning 50.000 (×1,15, 5), Flash 200.000 (×1,3, 15), Strength 1 M (×1,5, 30) | Documentación y `getLevel()` |
| Plazas (ocupadas / tope) | Strength 1.454/1.785; Thunder 271/271; Mjolnir 26/26; Flash 3.224/25.000; Lightning 5.266/100.000; Dawn 9.710/500.000. La web da topes antiguos | `StargateNFT.getLevelSupply()` |
| Emisión de VTHO | 2.916,53 por bloque: 25,2 M al día. Cuadra con la fórmula oficial, 1.200 × 64 × √VET | `issuance()` y documentación |
| Quema de VTHO | 2.437.423 en 30 días: 81.200 al día. Emisión / quema = 310 | `totalBurned()` en dos bloques |
| VTHO neto | 106.354 M; hace un año, 97.907 M (+8,6 %) | `totalSupply()` − `totalBurned()` |
| VeBetterDAO | 38 aplicaciones; 2.659.330 B3TR esa semana (5.554 €); votantes: ronda 129, 5.566; ronda 100, 15.537 | Contratos de VeBetterDAO |
| Votación del 8 al 15-1-2027 | Si la fundación concluye su apoyo; lista de lo que paga y permisos que tiene | Foro oficial, tema 930 (17-12-2026) |
| TVL | 134.642 $; máximo 34.677.333 $ el 9-12-2021 (−99,6 %) | API de DefiLlama |
| Lista de bloqueo | 469 direcciones, activa desde el bloque 4.817.300 (10-1-2020). Suman 727.582.189 VET | `thor/blocklist.go`; saldos leídos uno a uno |
| UFC | 2022: «UFC Rankings Powered by VeChain» y lista de socios con LVMH. Hoy: «Meta UFC Rankings» | ufc.com |
| BMW, DNV, Walmart China según VeChain | «BMW tested»; «DNV… leveraged»; «Walmart China uses» | Blog de VeChain, 12-2-2026 |
| España | Kraken y Bitvavo: VET/EUR activo. Bit2Me: ficha de compra. Retirar: Kraken 100 VET (0,40 €), Bitvavo 0,015 VET | API, tabla de Kraken, web de Bit2Me |
| MiCA | Kraken, Bitvavo y Bit2Me, en el registro | ESMA, CASPS.csv |

## Cálculos propios

- **Uso**: 1 bloque de cada 60, del 20 al 27-12-2026: 1.008 bloques, 2.402 operaciones → 20.600 al día. Dos repeticiones de control (240 y 1.200 bloques) dan 24.000 y 23.400 (± 1.600); con las tres, 2.448 bloques, unas 22.000: es la cifra de la guía. Comisiones: 62.400 VTHO al día = 22 €. Envío simple de VET, mediana de 0,315 VTHO = 0,00011 €. Muestras de 300 bloques: 27-12-2024, 68.400 al día; 27-12-2025, 130.400.
- **Peso de VeBetterDAO**: 61,7 % de las operaciones llama a, o deja un registro de, su bolsa de premios, B3TR o VOT3. Segunda vía: recuento de un usuario del foro, 63,5 % (todos los bloques del 10 al 16-12) y 66,3 % (muestra del 1 al 17-12).
- **Rendimiento**: el 70 % de la emisión de los validadores con delegadores entre 18.660 M de VET ponderados = 0,2574 VTHO por VET y año = 2,29 % (validador peor, 1,39 %; mejor, 3,29 %). Segunda vía: lo acumulado por 98 NFT reales, 0,253 ponderado.
- Dawn: 2.574 VTHO = 0,91 €. Caída que lo borra: 2,29 / 102,29 = 2,2 %.
- Calculadora por defecto: 75.000 VET = 299,55 €; 19.949 VTHO × 0,000355 = 7,08 €; −59 % = −176,73 €.
- Volver a 0,234964 €: ×58,8; 20.200 M€.
- El VET bloqueado (727.582.189) coincide casi al VET con la diferencia entre máximo y circulante (727.593.289): se descuenta, no se ha quemado.

## Solo por prensa o por el foro

- Paso de Sunny Lu por Louis Vuitton China; canje 1 VEN = 100 VET; VerifyCar de BMW (18-4-2019, probada en coches internos); Walmart China, 25-6-2019 (The Block); certificado de San Marino (nota en PR Newswire); informe de BCG, 7-3-2023 (Newsfile); robo del 13-12-2019, unos 1.100 M de VET; cuenta de X secuestrada el 18-1-2024.
- Granjas de cuentas (1.611 avisadas, 1.361 activas) y los 700.000 visitantes con más de 2 millones de carteras: foro oficial, tema 734, febrero de 2026. Son versiones de parte.
- 5,3 millones de usuarios y 300.000 apuntes de Rekord: cifras de VeChain.

## Sin comprobar

- Si Walmart China sigue usando la red: ni confirmación reciente suya ni contrato atribuible.
- Si el patrocinio de la UFC terminó de forma oficial. Un acuerdo de LVMH: no se encontró.
- El resultado definitivo de la votación de 2019 sobre quemar el VET bloqueado; en la red sigue ahí.
- Cuánto VET y dinero tiene la fundación hoy, y lo que cuesta VeBetterDAO: no lo publica.
- Si depositar VET a cambio del NFT tributa: no se encontró consulta.
