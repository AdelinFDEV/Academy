# Hoja de datos · guía «Qué es Filecoin»

Todo leído el 27-12-2026, salvo que se diga otra cosa. «Portal» es el Filecoin Data Portal (`filecoindataportal.xyz`, serie diaria; último día publicado, 25-12-2026).

## Precio y monedas

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,411 € (0,4407 $) · 105 · 354,8 M€ | CoinGecko |
| Máximo | 201,43 € (236,84 $), 1-4-2021; hoy, −99,8 % | CoinGecko |
| Mínimo | 0,3407 €, 4-12-2026 | CoinGecko |
| 30 días y un año, en euros | −15,5 % y −63,1 % | CoinGecko, `market_chart` en euros |
| Circulación | 863,2 M. La fórmula de la red da 932,7 M | CoinGecko · portal |
| Total que da CoinGecko | 1.956,6 M: es el máximo menos lo quemado, incluye lo no creado | CoinGecko y cálculo |
| Cambio | 0,9326 € por dólar | FIL en euros entre FIL en dólares, CoinGecko |
| Máximo y reparto | 2.000 M: 55 % proveedores, 15 % Protocol Labs, 15 % reserva, 10 % venta y ecosistema (7,5 % vendido en 2017), 5 % fundación | spec.filecoin.io, «Token Allocation» |
| Creados en 12 meses | 22,57 M (2,6 % de 863,2 M) | Portal, `mined_fil` |
| Creados y quemados en 30 días | 1,676 M y 0,179 M (9,4 veces) | Portal, `mined_fil` y `burnt_fil` |
| Desbloqueo del reparto inicial | 54,76 M en 12 meses; fijo en 599,82 M desde el 14-10-2026; fin oficial, 15-10-2026 | Portal · documentación («Genesis pool: complete») · FilecoinTLDR |
| En garantía | 54,76 M | Portal, `locked_fil` |
| Volver a 201,43 € | 173.900 M€, 490 veces la capitalización de hoy | Cálculo |

## Red y uso

| Dato | Valor | Fuente |
|---|---|---|
| Capacidad bruta (PiB) | 17.302,3 (25-8-2022, máximo de la serie) · 9.041,2 (12-2023) · 4.389,0 (12-2024) · 2.512,5 (12-2025) · 1.065,2 (25-12-2026) | Portal |
| Caída | −93,8 % desde el máximo; −18,8 % desde el 15-10-2026 (1.311,3) | Cálculo |
| Proveedores con poder | 4.068 (25-8-2022) · 3.171 · 1.921 · 1.072 · 417 | Portal |
| Cuentas que pagan almacenamiento caliente | 185; 66 un año antes | Portal, `warm_storage_billing_payers` |
| Pagado con Filecoin Pay | 189.171 $ en total, 90.815 $ en 30 días; ritmo anual, 179.883 $ | Portal |
| Datos distintos en caliente | 924,8 TiB; 41,8 el 14-12-2026; solo el 4,98 % en dos proveedores o más | Portal, `pdp_unique_bytes` |
| Grandes clientes de pago | 0, valor declarado por el portal | Portal |
| Recompensas de 12 meses, en dólares | 19,75 M$, 104 veces lo pagado | Portal, monedas de cada día por su precio |
| Filecoin Plus y Solstice | 10 veces más; «fake client demand»; activada el 19-10-2026 | FIP-0118 · documentación |
| Reparto de la recompensa | Proveedores, del 95 % al 50 % en unos nueve trimestres; servicio, desde el 5 % y por objetivos; el resto se quema, hasta un 40 % | Documentación, «Block rewards» |
| Onchain Cloud | Abierto el 26-3-2026 | Blog de Filecoin |
| IPFS | Shipyard cesó el 30-9-2026 al no renovar Protocol Labs ; en octubre, el proyecto anunció nuevos responsables de los servicios comunes | Cointelegraph, 25-8-2026; blog.ipfs.tech, «New Stewards», 10-2026 |

## Funcionamiento y precios

| Dato | Valor | Fuente |
|---|---|---|
| Copias y pruebas | Dos por defecto; PDP al azar en cada periodo; PoRep y prueba diaria en el archivo | Documentación, «Reliability and proofs» |
| Fallos | Caliente: no cobra ese periodo. Sellado: pierde poder, tasa diaria, fin a los 42 días; se quema | Documentación, «Slashing» |
| Privacidad | Público por defecto; el proveedor puede leerlo; Fil One cifra, pero las claves las tiene su operador | Documentación, «Security, privacy and data location» |
| Precio caliente | 2,50 $/TiB al mes por copia + 0,12 $ por conjunto; con dos copias, 5 $ + 0,24 $ | Documentación, «Pricing» |
| Consola | Correo o Google; tarjeta o USDC; añade 0,05 FIL. En beta | Documentación y aviso de la consola |
| Fil One | 5,99 $/TB, mínimo 5,99 $; no acepta FIL | filone.com |
| iCloud+ en España | 0,99 € (50 GB), 2,99 € (200 GB), 9,99 € (2 TB), 29,99 € (6 TB), 59,99 € (12 TB) | apple.com/es |
| Tabla de coste | 50 GB: 0,44 €; 200 GB: 1,07 €; 1 TB: 4,46 €; 2 TB: 8,71 €. Fil One: 5,59, 5,59, 5,59 y 11,17 € | Cálculo, el mismo de `GuideFilecoinCoste` |
| Ser proveedor | 10 TiB de poder; 32 núcleos y 1 TiB de RAM en la primera fase; 0,20 FIL por 32 GiB (640 por 100 TiB); 25 % al momento y 75 % en unos 180 días | Documentación |

## Historia, préstamos y España

| Dato | Valor | Fuente |
|---|---|---|
| Venta de 2017 | 205,8 M$, más de 2.100 inversores | Blog de Filecoin, 13-9-2017 |
| Precios y arranque | Asesores, 0,075 $; público, desde 1 $ antes de descuentos; red, 15-10-2020 | Demanda SEC c. Binance (23-cv-01599), párrafos 401-407 |
| SEC | FIL citado en las demandas de Binance (5-6-2023) y Coinbase (6-6-2023). Coinbase, retirada por acuerdo el 27-2-2025; Binance, el 29-5-2025 | Documentos en CourtListener; la retirada de Binance, prensa |
| GLIF | 25,1 M FIL, 5,46 % anual; 10 % de los intereses para GLIF | DefiLlama · documentación de GLIF |
| STFIL | Equipo detenido en abril de 2024 y unos 23 M$ movidos | Solo prensa |
| Ejemplo de 1.000 FIL | 411 € → 1.054,6 FIL → 160 € si se repite el −63,1 % | Cálculo |
| FIL con euros | Kraken, Bitvavo y Bit2Me; retirada en Bitvavo, 0,8 FIL (0,33 €), mínimo 2,5 | API de cada plataforma |

## Sin comprobar

- Quién está detrás del salto de datos calientes de diciembre (de 42 a 925 TiB en once días).
- Lo que se cobra fuera de la cadena, como las facturas de Fil One.
- Si los precios de Filecoin y Fil One llevan impuestos aparte para un cliente español.
- Cómo trata Hacienda la entrega de FIL a cambio de iFIL: no hay consulta localizada.
- La finalidad rápida (F3), activada el 29-4-2025: dos nodos públicos daban como último certificado uno del 9-3-2026 y no hay explicación oficial localizada. Por eso la guía no la menciona.
