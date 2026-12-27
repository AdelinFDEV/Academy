# Hoja de datos · guía «Qué es Midnight (NIGHT)»

Guía nueva, investigada y escrita el 27-12-2026. Cada cifra se leyó ese día en su fuente, salvo donde se indica. Lo que caduca está apuntado también en la cabecera de `src/app/guias/midnight/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto y capitalización | 0,03666103 €, 81.º, 609 M€ | CoinGecko (`midnight-3`), dadas en el encargo |
| Máximo | 0,101775 € el 9-12-2025: −64,0 % | CoinGecko |
| Mínimo | 0,01335309 € el 20-7-2026: hoy ×2,7 | CoinGecko; Kraken marca 0,01331 ese día |
| Variación en euros | 30 días, −20,2 %; un año, −51,4 % | Encargo. Cruce con Kraken NIGHT/EUR: 0,04596 el 27-11-2026 (−20 %) y 0,07496 el 27-12-2025 (−51 %) |
| Oferta | Circulan 16.607,4 M; total y máximo, 24.000 M | CoinGecko; Subscan da 16.607 M (69,19 %) |
| Creación de NIGHT | 25-11-2025, una sola emisión de 24.000 M, sin quemas | Cardano (Koios) y libro blanco |
| Reparto | Fundación 8.400 M (35 %) · Reserva 6.000 (25 %) · reclamado 4.547,4 (18,95 %) · Midnight TGE 3.660 (15,25 %) · Tesorería 1.200 (5 %) · Lost-and-Found 192,6 (0,80 %). Suman 24.000 | Libro blanco de tokenomics 1.81, mayo de 2026, p. 44 |
| Por qué circulan 16.607 M | 8.400 + 3.660 + 4.547,4 = 16.607,4. Fundación y filial: 12.060 / 16.607,4 = 72,6 %; sobre el total, 50,25 % | Cuenta propia con lo anterior; el libro blanco declara el 50,25 % |
| Reserva y tesorería intactas | 6.000.000.000,87 y 1.200.000.000 NIGHT | Direcciones de la configuración de génesis (`addr1w950…9p0`, `addr1wycz…daq`), saldo en Koios |
| Rondas | Glacier Drop: 5-8 a 20-10-2025, 3.547 M, más de 170.000 carteras, ocho redes. Scavenger Mine: hasta el 19-11-2025, 1.000 M | midnight.network/night y blog |
| Deshielo | Desde el 10-12-2025, cuatro partes del 25 % cada 90 días; terminado el 4-12-2026 | Blog «State of the Network», diciembre de 2026 |
| Plazo final | 90 días más: cuenta propia, 4-3-2027. Después, solo por contrato, sin portal | Blog y libro blanco, p. 42 |
| Lost-and-Found | Se reclama hablando con un contrato en Midnight; no se prevé web | Libro blanco, p. 43 |
| Red principal | Primer bloque 17-3-2026; lanzamiento 30-3-2026 | Libro blanco, p. 49 |
| Quién produce bloques | 130 autorizados / 0 registrados, desde el 24-4-2026 (antes 10 / 0). Registro de operadores de Cardano cerrado en todas las redes | explorer.1am.xyz/governance (captura) y documentación, «Consensus» |
| Productores activos | 11-12 | Explorador 1AM |
| Nodos | 13: dos de la Fundación y once que contrata y paga | Libro blanco, p. 45 y 49 |
| Operadores anunciados | Google Cloud, Blockdaemon, Shielded Technologies, AlphaTON, Pairpoint, eToro, MoneyGram (blog, 24-2-2026); Worldpay y Bullish (blog, diciembre de 2026) | Blog de Midnight |
| Comités | 9 técnicos (6 votos) y consejo de 6 (4 votos) | Libro blanco, p. 10 |
| Contratos sin permiso | Desde el 28-9-2026 | Blog |
| Puente oficial | Incluido en Ledger 9 (6-11-2026), apagado hasta que lo active la gobernanza | Documentación, notas de Ledger 9 |
| Parámetros del DUST | Tope de 5 por NIGHT; 8.267 specks por star y segundo → 0,714269 al día; 604.815 s para llenarse | Documentación, «DUST architecture» (captura). Cruce: 500 DUST en 7 días = 71,4 al día |
| Registro | 2,5 ADA (1,58608 bloqueados), unas 12 horas, uno por cartera | Documentación, «Manage DUST» y «Acquire tokens» |
| Comisiones | Habitual (mediana) 0,125 DUST; media 0,163; contrato, 0,20-0,41 | Explorador 1AM, última hora |
| Uso | 3,72 M de operaciones; 39.571 en 24 h; 151 salidas blindadas en 24 h; 9 contratos activos en una hora, uno con el 74 % de las llamadas | Explorador 1AM (captura) |
| Contratos | 2.119 | Subscan (captura) |
| Comisiones de toda la red | 270,2 DUST en una hora → 6.485 al día → 9.079 NIGHT → 333 €. Por la otra vía: 39.571 × 0,163 = 6.450 → 9.030 NIGHT | Explorador 1AM y cuenta propia |
| NIGHT en BNB Chain | 526,46 M emitidos, contrato 0xfe930c2d63aed9b82fc4dbc801920dd2c1a3224f | Lectura propia de `totalSupply` en una RPC pública |
| Kraken | NIGHT/EUR en línea; retirar, 15 NIGHT, mínimo 20 | API y página de comisiones |
| Bit2Me | NIGHT con euros. Su API le asigna la red `binanceSmartChain` | bit2me.com y API pública |
| Bitvavo | No existe el mercado NIGHT-EUR ni la moneda | API pública |
| Norma europea | Reglamento (UE) 2024/1624, arts. 2, 79 y 90, desde el 10-7-2027 | La misma lectura que en la guía de Zcash |

## Solo en prensa, y así se dice

| Dato | Valor | Fuente |
|---|---|---|
| Robo de Wanchain | 20-7-2026, ~515 M de NIGHT, 9-13 M$; reserva de 527 a 12 M | crypto.news, FinanceFeeds, The Currency Analytics; BlockSec, análisis preliminar. El aviso de la Fundación sí es primario (captura) |
| Monument Bank | Lanzado el 16-11-2026, tope de 250 M£ | The Fintech Times, The Paypers y crypto.news; lo confirma el blog de Midnight, sin importe |
| Poco uso antes de septiembre | 128 operaciones el 27-9 frente a 47.714 el 26-10 | Prensa con datos del explorador |
| Webs falsas | Páginas que imitan a Midnight | PhishDestroy y Gridinsoft |

## Qué caduca y cuándo mirar

- **Hacia el 4-3-2027:** se cierra midnight.gd. Cambian el apartado 7, su resumen, dos preguntas frecuentes y la pregunta 5 del quiz.
- **Enero de 2027:** acto «Midnight 2027»; puede traer fechas de producción abierta, recompensas o puente. Afecta a los apartados 4, 6 y 7 y a la pregunta 3 del quiz.
- **Cada revisión:** precio, 130 / 0, uso y comisiones (`COMISIONES` y `PRECIO` de `GuideMidnightDust.tsx`).

## Lo que no se pudo comprobar

- La fecha exacta del cierre del portal: solo está publicado «90 días».
- Si Wanchain ha repuesto los NIGHT que respaldan los de BNB Chain. No hay informe final a la vista.
- El plazo de Lost-and-Found: el libro blanco dice cuatro años y la web, cinco. La guía no da cifra. La web y el blog dicen 252 M; se usa la del libro blanco (192,6 M), que cuadra con la tesorería de 1.200 M vista en la cadena.
- La fecha para abrir la producción de bloques: la prensa habla del primer trimestre de 2027, sin fuente oficial. No se usa.
- En qué red entregan NIGHT Kraken y Bit2Me al retirar. De Bit2Me solo hay el dato de su API, y así se cuenta.
- Si AlphaTON sigue operando un nodo.
- Cuánto dinero hay en los depósitos de Monument.
- Una consulta de Tributos sobre el deshielo o el DUST.
- midnight.network, docs.midnight.network, midnight.gd y Cardanoscan bloquean a los navegadores automáticos: no se forzaron. La captura de la documentación sale de su repositorio público.
