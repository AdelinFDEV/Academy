# Hoja de datos · guía «Qué es XDC Network (XDC)»

Todo se leyó el 27-12-2026 salvo que se diga otra fecha. Lo que caduca está también en la cabecera de `src/app/guias/xdc/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,022439 €; 89.º; 506 M€; 30 días −3,7 %; un año −46,9 % | CoinGecko (`xdce-crowd-sale`) |
| Máximo histórico | 0,164789 € el 20-08-2021 (−86,4 %) | CoinGecko |
| Existentes y circulantes | 38.114,9 M y 22.570,1 M; sin máximo. Fuera de circulación, 15.544,8 M (40,8 %) | CoinGecko |
| Circulante hace un año | 18.533 M el 28-12-2025 (+21,8 %). Salto de 19.947 a 22.569 M entre el 22 y el 23-12-2026 | CoinGecko, capitalización / precio de cada día |
| Nodos | 108 activos + 4 apartados + 266 en reserva = 378 candidatos | Contrato 0x…88 por RPC |
| Dueños de los 108 activos | 0x7c7a90…4E51, 26; 0x2aF5Ab…29Cb, 16; 0x8FDa66…8529, 16: 58 de 108 (53,7 %); 50 dueños | RPC, época del bloque 110790207 |
| Depósito mínimo y retirada | 10.000.000 XDC (`minCandidateCap`) y 1.296.000 bloques (`candidateWithdrawDelay`) | Lectura del contrato |
| Reparto | 5.000 XDC por época de 900 rondas; 90 % entre los 108 (41,67 cada uno), 10 % fundación; reserva, 0 | Código v2.7.1 y reparto leído en la cadena |
| Épocas | 14.602 en el último año (73,0 M XDC); 1.115 en 30 días; ≈123.100 desde el inicio (615 M) | RPC |
| Rendimiento por nodo | 730.000 XDC teóricos (7,3 %); 608.417 (6,1 %); 565.250 (5,7 %) | Cálculo propio: épocas × 41,67 |
| Un año de masternode | 10 M XDC: 422.580 € hace un año, 224.390 € hoy; recompensa 13.652 €; resultado −184.538 € | Cálculo propio |
| Ritmo de bloques | 2,6 s de media en 30 días; 3,3 s en las últimas 24 h | RPC |
| Quema | No existe en la red principal: en 6 bloques, la comisión entera fue al dueño del nodo. `TIPBaseFeeBurn`, solo red de pruebas, bloque 87065000 | RPC y nota oficial v3.0.0-testnet-3 (24-12-2026) |
| Mayor dirección | 0xd77875dF…Fe03a: 12.446 M (32,65 %). 13.621 M el 8-12-2025; 13.446 M el 25-10-2026; 12.446 M el 8-11-2026 | `eth_getBalance` en bloques pasados; XDCScan, sin etiqueta |
| Reparto inicial | Equipo 15.000 M (40 %); ecosistema 10.000 M (27 %); imprevistos 2.500 M (6,67 %; el libro blanco redondea a 6); primeros inversores 10.000 M (27 %). Salida adicional de hasta el 5 % del total al año | Libro blanco MiCA, D.9 (1-9-2025) |
| Empresa | XinFin Fintech Pte. Ltd., Singapur, 30-06-2017; Atul Khekade y Ritesh Kakkad; red principal, 1-06-2019 | Libro blanco MiCA |
| Operaciones por día | 793.852 el 26-12; media de 30 días, 1.115.586 | XDCScan |
| Parte automática | 240 bloques en 16 tramos de 15, de los últimos 30 días: 6.846 operaciones, 5.945 al contrato de firmas 0x…89 (86,8 %), con gas a precio 0 y 376 firmantes distintos | Muestra propia por RPC |
| Comisiones | 8.541 XDC en 30 días (≈192 €; 6,4 € al día). Incluye un pico de 2.604 XDC el 24-12 | XDCScan |
| Dinero en aplicaciones | 1,566 M$; Prime Staking aparte: 4,90 M$ (6,15 M$ el 28-11) | API de DefiLlama |
| Stablecoins | 103,7 M$. USDC 53,1 M$ y 4.324 titulares; USDf 49,8 M$ y 3 titulares | DefiLlama, Circle y XDCScan |
| Casi parada de 2025 | Del 25-12 a las 16:42 al 26-12 a las 16:04 UTC, 1.719 bloques. Hueco mayor: 06:14 → 12:12 (5,96 h) | Hora de cada bloque, por RPC |
| Lentitud de enero de 2026 | Del 10-01 a las 14:51 al 13-01 a las 05:07: 11,2 s por bloque | RPC |
| Fireblocks | XDC bloqueada del 8-12 a las 19:38 al 9-12 a las 05:49 UTC. En la cadena, 2,8-3,2 s por bloque: no hubo parada | status.fireblocks.com y RPC |
| Arreglo de 2025 | v2.4.2-hotfix, 26-12-2025: más tiempo de espera entre nodos | GitHub, XDPoSChain |
| ETP | 21shares XDCN, CH1464217285: 2,50 %; 8,77 M$; −62,2 % desde el 8-07-2025 (datos del 23-12) | 21shares |
| ETF en EE. UU. | 0 formularios S-1 con «XDC Network» | Buscador de texto completo de la SEC |
| España | Kraken: XDC/EUR, mínimo 200 XDC; Bitvavo: mínimo 5 €, retirada 14 XDC, 683.088 XDC en 24 h (15.482 €); Bit2Me: a la venta | API de Kraken y Bitvavo, web de Bit2Me |
| Prime Staking | Objetivo del 4,5 %; salida inmediata si hay fondos y, si no, cola con unos 35 días de red | docs.primestaking.xyz |

## Capturas en la guía

- `rwa-xdc`: RWA.xyz a cero, incluidas las stablecoins (señal de que no sigue bien la red).
- `circle-usdc`: 53,12 M$ de USDC.
- `nota-quema-pruebas`: la quema, solo en la red de pruebas.
- `recompensas-documentacion`: el cálculo oficial de los 60.000 XDC al mes.
- **Sin captura**: el panel de nodos de XinFin, XDCScan y DefiLlama bloquean los navegadores automáticos.

## Contradicciones encontradas

- El libro blanco dice que las comisiones se queman; la red principal no lo hace.
- La documentación habla de un 10 % para nodos activos y un 8 % para la reserva como sistema «propuesto», y en la misma página calcula 60.000 XDC al mes (7,3 %).
- La red se anuncia con más de 1.000 M$ tokenizados; ningún contador independiente lo confirma.

## Solo por prensa o sin comprobar

- Los 15 M$ de la venta de 2018, y MoneyGram, SBI, Deutsche Telekom y NTT DOCOMO como operadores: notas de prensa. No se ha podido asociar cada nodo a una empresa.
- De quién son las tres direcciones con 58 nodos y la de 12.446 M.
- Que parte del salto del circulante sea un cambio de recuento: lo dice un tercero; la cadena confirma que 1.000 M salieron antes, en otoño.
- ISO 20022: iso20022.org y swift.com rechazan las consultas automáticas (403). Lo de que no hay autoridad que certifique solo se vio en el resumen de un buscador.
- La causa de la casi parada de 2025: no se encontró informe oficial.
- La ficha de transparencia de Blockworks sobre XDC pide verificación antibots: no se usó.
- Una consulta de Hacienda sobre masternodes.
- Primeras lecturas de XDCScan, DefiLlama y el panel de nodos: se hicieron con un lector que se presentaba como navegador corriente. Las de XDCScan y DefiLlama se repitieron por peticiones simples o API; las del panel, contra el contrato.

## Qué caduca

- Quema y nuevas recompensas, si llegan a la red principal: apartados 5 y 6, calculadora y preguntas 3 y 4.
- Salida anual de monedas, hacia febrero de 2027.
- Épocas del último año y del último mes: tabla y calculadora.
- Dueños de los nodos activos: cambian en cada época.
