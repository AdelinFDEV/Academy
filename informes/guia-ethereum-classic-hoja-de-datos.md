# Hoja de datos · guía «Qué es Ethereum Classic (ETC)»

Todo leído el 27-12-2026. Lo que caduca está apuntado también en la cabecera de `src/app/guias/ethereum-classic/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 4,58 €; 70.º; 730 M€. Un año, −55,8 %; 30 días, −15,2 % | CoinGecko |
| Máximo | 138,61 € el 6-5-2021 (−96,7 %) | CoinGecko |
| Circulan / tope | 159.407.042 / 210,7 M | CoinGecko; el tope, ECIP-1017 (entre 198,5 y 210,7 M, según los bloques tío) |
| ETH, para comparar | 1.485,99 €; 181.798 M€; 122,34 M de monedas. No tiene tope | CoinGecko |
| Cadena | 13,45 s por bloque; 6.425 bloques al día; 154 TH/s (30 días: 164; diciembre de 2025: 235) | Nodo público de ETC; muestra de 6.472 bloques del 20 al 27-12 |
| Operaciones | 1,15 por bloque: unas 7.370 al día. Bloques llenos al 0,41 % | Igual. En una muestra de 30 días, 8.200 ± 2.300 |
| Cooperativas | 2Miners 42,9 % (0,2 en modo individual), F2Pool 39,1 %, K1Pool 12,7 %, GTPool 3,0 %, Kryptex 1,3 %, AntPool 0,5 % | Dirección y firma de cada bloque |
| Potencia al ser atacada | 5,3 TH/s el 31-7-2020 (muestra de 20 bloques): hoy, 29 veces más | Cadena |
| Recompensa | 1,6384 ETC desde el bloque 25.000.001 (22-7-2026). Antes: 5; 4 (11-12-2017); 3,2 (17-3-2020); 2,56 (25-4-2022); 2,048 (31-5-2024) | ECIP-1017 y fecha de cada bloque |
| Próxima bajada | Bloque 30.000.001: 1,31072 ETC. Estimación: septiembre de 2028 | Cálculo: 3,99 M de bloques a 13,45 s |
| The DAO | 1.150 M de tokens por unos 12 M de ETH (unos 150 M$). El 17-6-2016 se desviaron unos 3,6 M de ETH; 27 días sin poder moverlos | Informe de la SEC 34-81207 |
| Bifurcación | Bloque 1.920.000, 20-7-2016, 13:20 UTC. En torno al 85 % de los mineros. Más del 85 % de los votos | Blog de la Fundación Ethereum; ethereum.org |
| Participación en el voto | 5,5 % de los ETH (este libro da un 80 % a favor, no 85) | «Mastering Ethereum», apéndice de bifurcaciones |
| ETC de The DAO sin reclamar | 1.276.777 ETC, unos 5,8 M€. Contrato `0x9f5304DA62A5408416Ea58A17a92611019bD5ce3` | Saldo en la cadena |
| Ataques de 1 y 6-8-2020 | 3.693 bloques, 807.260 ETC (5,6 M$), 17,5 BTC de alquiler (unos 192.000 $); 4.236 bloques, unos 238.000 ETC (1,68 M$) | Bitquery |
| MESS | Activo en el bloque 11.380.000 (11-10-2020); retirado con Spiral, bloque 19.250.000 (5-2-2024 UTC) | ECBP-1100, ECIP-1110 y cadena |
| Etchash | Bloque 11.700.000, 28-11-2020 | ECIP-1099 y cadena |
| Coste teórico de un ataque | 1.963 $ la hora, 0 % alquilable | crypto51.app |
| Potencia en alquiler | 0,052 + 0,093 TH/s: en torno al 0,1 % de la red | API de NiceHash |
| Confirmaciones | Kraken 2.880 (unos 720 min; bitcoin, 3 y 45 min); Bitvavo 2.880; Coinbase 3.000; Binance 70 | Ayuda de Kraken y API de cada una |
| Dinero en aplicaciones | 78.775 $ (Ethereum: 33.831 M$); DEX, 1.668 $ en 30 días | DefiLlama |
| Antminer E11 | 0,90 $ de ingresos y 5,62 $ de luz al día, a 0,10 $/kWh | asicminervalue.com |
| ETC Cooperative | Anuncia su cierre el 11-11-2026 | etccooperative.org |
| Olympia | ECIP-1111 y 1112, borradores del 4-7-2025. La comisión base va a una tesorería: **no se quema**. Sin bloque de activación | Repositorio de ECIP |
| Alternativas | ECIP-1131, 1132 (Wasp) y 1133 (Stinger): borradores del 19-12-2026 | Igual |
| Petición contra Olympia | 35 firmas; entre ellas, 2Miners, F2Pool y AntPool | nolympia.dev |
| Fondo de Grayscale (ETCG) | 10.782.004 ETC a 30-9-2026 (6,8 % de los que circulan); 2,5 % al año; sin reembolsos | Informe 10-Q, SEC |
| España | ETC con euros en Kraken, Bitvavo y Bit2Me. Retirar en Bitvavo: 0,07 ETC (0,32 €) | API de cada plataforma |
| MiCA | Bitvavo (AFM), Kraken (Banco Central de Irlanda), Bit2Me (CNMV) | Registro de la ESMA |
| ETC enviado a una dirección de ETH | Recuperable si controlas la cuenta | Preguntas frecuentes de ethereumclassic.org |

## Cálculos propios

- Ethereum vale 249 veces más (181.798 / 730). ETC al precio de ETH: 159,4 M × 1.486 = 236.877 M€.
- 1.000 € en el máximo son hoy 33 €. Para volver, multiplicar por 30,3.
- Emisión: 6.425 × 1,6384 = 10.527 ETC al día (48.212 €); 2,4 % al año.
- Rehacer 2.880 bloques: 2.880 × 1,6384 × 4,58 = 21.611 €; 70, 525 €; 3.000, 22.512 €.

## Capturas en la guía

`ethereum-org-bifurcacion-dao`, `coste-ataque-crypto51`, `anuncio-cierre-etc-cooperative` (sin la imagen de cabecera), `peticion-nolympia`. DefiLlama pide verificación y la tabla de Kraken no se dejó recortar: no se forzaron.

## Solo por prensa o sin comprobar: dicho con cautela

- **Enero de 2019** (15 reescrituras, 219.500 ETC, 1,1 M$): es de Coinbase, leído a través de la prensa; su blog no se pudo abrir.
- **29 de agosto de 2020** (más de 7.000 bloques): prensa.
- **Relevo de Classix, un año de mantenimiento y 94 % de nodos con Core-Geth**: resúmenes de las reuniones de la comunidad (llamada 63 y siguientes).
- **F2Pool**: la dirección se le atribuye por la firma de sus bloques.
- **Hacienda y las divisiones**: no se ha encontrado una consulta vinculante; puede existir y no haber aparecido.
- **ETF de ETC al contado y productos europeos**: no se encontró ninguno. No equivale a probar que no exista.
