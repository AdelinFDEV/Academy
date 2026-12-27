# Hoja de datos · guía «Qué es Dogecoin»

Investigación del 27-12-2026. Cada cifra se leyó ese día en su fuente, salvo que se diga otra cosa. Lo que caduca está también en la cabecera de `src/app/guias/dogecoin/page.tsx`.

## Confirmado en fuente primaria o en la red

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto y capitalización | 0,04518533 €; 14.º; 7.103 M€ | CoinGecko, en euros |
| Máximo histórico | 0,601466 € (0,731578 $) el 7-5-2021: −92,5 % en euros. Un año, −57,2 %; 30 días, −14,3 % | CoinGecko |
| Otras capitalizaciones | Bitcoin 933.914 M€ (46.388 €); Litecoin 3.111 M€ (39,88 €); Shiba Inu 1.751 M€, −96 % desde su máximo | CoinGecko |
| DOGE existentes | 157.332.672.857,99 en el bloque 6.516.017 (CoinGecko da 157.204,6 M en circulación) | dogechain.com/supply |
| Emisión | 10.000 DOGE por bloque desde el 600.000 (25-2-2015), sin tope | `dogecoin.cpp`, repositorio dogecoin/dogecoin |
| Ritmo real | Un bloque cada 63,4 s en el último año: 13,6 M al día, 4.980 M al año (la cifra teórica de 5.256 M supone 60 s) | dogechain.com/supply |
| Inflación | 3,16 % los próximos 12 meses; 2,73 % en 5 años; 2,40 % en 10; 1,94 % en 20 | dogechain.com/supply |
| Red | Objetivo de 60 s, Scrypt, prueba de trabajo auxiliar desde el bloque 371.337 (11-9-2014) | `chainparams.cpp` |
| Con quién se mina | 2.017 bloques leídos (6.514.001 a 6.516.017, 26 y 27-12): todos con prueba auxiliar y 2.009 (99,6 %) con un bloque de Litecoin | Lectura propia de las cabeceras, preguntando a nodos públicos |
| Cooperativas, 7 días | F2Pool 37,9 %, AntPool 22,5 %, ViaBTC 15,9 %: 76,3 % juntas. Potencia, 2,20 PH/s | dogechain.com/mining |
| Máquina de 16 GH/s y 3.360 W | 99,14 DOGE al día (≈ 4,48 €); a 0,10 $/kWh, 4,81 $ de ingreso y 8,06 $ de luz | dogechain.com/mining |
| Comisión | Mediana pagada en 1.000 bloques, 0,1362 DOGE (≈ 0,6 céntimos). Mediana mensual de noviembre, 0,307 DOGE | dogechain.com/fees y /charts |
| Operaciones | Noviembre de 2026, 957.959 (un año antes, 1.039.546: −7,8 %). Direcciones activas al día, 39.903 (antes 52.812). Semana del 20-12, 623.092: +146 % en un año, causa sin aclarar | dogechain.com/charts |
| Confirmaciones | 40 en Bitvavo y Kraken (40 × 63,4 s ≈ 42 min) | Bitvavo (API) y Kraken (ayuda) |
| Reparto | 10 mayores, 44,31 %; 11-100, 21,70 %; 101-1.000, 16,99 %; resto, 17,00 %. La primera, 17,27 % | dogechain.com/top |
| Claves públicas a la vista | 71,86 % de los DOGE | dogechain.com/pq |
| Recorte a 1.000 DOGE | Propuesta 3776, abierta el 26-1-2025 y pasada a debate (3777) el 27-1-2025. No está en el código | GitHub |
| Firmas poscuánticas | Ensayos en la red desde abril de 2026; propuesta de opcode en debate (discusión 4123), sin fecha de activación | dogechain.com/pq y GitHub |
| ETF de Grayscale (GDOG) | 144,88 M de DOGE y 13,6 M$ el 30-9-2026 (0,09 % de los existentes) | 10-Q ante la SEC |
| ETF de 21Shares (TDOG) | 1.186.965,58 $ el 24-12-2026 | Página del fondo |
| ETF de Bitwise (BWOW) | Cierre anunciado el 10-9-2026 | 10-Q ante la SEC |
| House of Doge | Licencia de marca terminada el 19-10-2026, nombre a retirar antes del 31-12; suspensión en Nasdaq el 3-11; reclamación de Garrington por 5.823.252,14 $ el 14-12 | 8-K del 23-10 y del 17-12-2026, SEC |
| CleanCore (hoy Zone Frontier) | Vendió casi todos sus DOGE el 20-7-2026 | 10-K del 28-9-2026, SEC |
| Euros y retirada | DOGE con euros en Kraken, Bitvavo y Bit2Me. Bitvavo: 6,3 DOGE por retirar (≈ 0,29 €), mínimo 23 | API de cada plataforma |

## Cálculos propios

- **Paga de los mineros al día**: 86.400 / 63,4 × 10.000 × 0,04518533 € = 615.775 €. Litecoin: 576 × 6,25 × 39,88 € = 143.568 €. Dogecoin pone el 81,1 %. Sin comisiones.
- **1 euro por DOGE**: 157.333 M€, 22 veces la capitalización actual y el 16,8 % de la de Bitcoin. En diez años habría 207.133 M: 29 veces.
- **Volver al récord (0,60 €)**: unas 13 veces lo de hoy.
- **Dilución a diez años**: 157.333 / 207.133 = 76 % de la parte de hoy.
- **100 € en el máximo**: 0,04518533 / 0,601466 × 100 = 7,51 €.
- **Inflación de Bitcoin**: 450 × 365 / 20,13 M = 0,8 %.

## Episodios de Musk (Binance, DOGE/USDT, velas diarias en UTC)

| Día | Apertura | Máximo | Cierre | Después |
|---|---|---|---|---|
| 4-2-2021, tuit | 0,0372 | 0,0598 | 0,0529 (+42 %) | Récord, 7 y 8-5-2021 |
| 8-5-2021, SNL | 0,6898 | 0,7399 | 0,637 | 12-5: 0,3916 |
| 14-12-2021, Tesla | 0,1574 | 0,2204 | 0,1909 | 15-12-2022: 0,085 |
| 3-4-2023, logo | 0,0790 | 0,105 | 0,096 | 7-4: 0,0822 |
| 12-11-2024, departamento | 0,3514 | 0,4386 | 0,3799 | 8-12-2024: 0,4843 |

## Solo por prensa o sin comprobar: dicho con cautela

- **La primera dirección es de Robinhood**: atribución de analistas, sin confirmar.
- **Robo de doge.gay (20-12-2026)**: de 2,9 a 4,9 M$ según el medio.
- **Demanda a Musk**: rechazada el 29-8-2024 y recurso retirado en noviembre; leído en prensa.
- **Final del departamento DOGE (4-7-2026)** y **DogeOS en pruebas (30-9-2026)**: prensa.
- **Palmer**: hilo de julio de 2021, leído en CNBC; la publicación ya no carga. No se halló nada suyo de 2026.
- **Año en que lo dejaron los creadores**: la enciclopedia de dogecoin.com dice 2014; otras fuentes, 2015.

## Fuera de la guía, y por qué

- **Que 21Shares cierre su fondo en enero de 2027**: un solo medio; su página seguía activa.
- **DOJE**, otro fondo estadounidense: no se pudo leer su patrimonio.
- **Pico de potencia de 3,36 PH/s** en Blockchair: dato de un día, contradice la media semanal.

## Capturas

`emision-dogecoin-dogechain`, `reparto-dogecoin-dogechain`, `propuesta-recorte-github` y `tuit-elon-musk-dogecoin`. No se pudo capturar el documento de House of Doge: la SEC bloquea a los navegadores automáticos.
