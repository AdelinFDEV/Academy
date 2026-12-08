# Hoja de datos · guía «Qué es Monero»

Revisión a fondo del borrador del 13-11-2026, hecha el 08-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/monero/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de XMR | 340,32 $ · 313,25 € | CoinGecko API, 08-12-2026 21:10 UTC |
| Puesto por capitalización | 15.º (unos 6.400 M$) | CoinGecko |
| Máximo histórico | 797,73 $ el 14-01-2026 (intradía); hoy −57,3 % | CoinGecko |
| XMR en circulación | 18.841.334; sin máximo | CoinGecko; Blockchair |
| Versión de la red principal | v16 (agosto de 2022) | Nodo público: xmrchain.net/api/networkinfo, 08-12-2026 |
| Altura y potencia | Bloque 3.823.662; 5,79 GH/s; bloque cada 120 s | xmrchain.net; Blockchair |
| Emisión de cola | 0,6 XMR por bloque desde el bloque 2.641.623 (09-06-2022 00:28 UTC). 720 bloques al día = 432 XMR; 157.680 al año = 0,84 % | xmrchain.net/api/block/2641623; la cuenta es nuestra |
| Comisión típica | ≈ 0,00003 XMR (20.000 piconero por byte × ~1.535 bytes), en torno a 1 céntimo | Nodo público; estimación sobre dos bloques |
| Operaciones al día | 29.913 el 07-12; media de 30 días, 30.401 | Coin Metrics; xmrlist.com |
| Anillo de 16 | Desde v15, bloque 2.688.888, 13-08-2022 | README del repositorio monero-project/monero |
| Cantidades cifradas (RingCT) | Desde enero de 2017; obligatorias desde el 16-09-2017 | README |
| RandomX | v12, bloque 1.978.433, 30-11-2019 | README |
| FCMP++ | No activo. Red de pruebas: alfa 03-10-2025, beta 1 06-05-2026, beta 3 05-10-2026 (3.1 el 26-10). Sin fecha oficial; un desarrollador (jeffro256) habla el 02-12-2026 de «activación en junio» y lo da por optimista | xmrchain.net; publicaciones del repositorio de pruebas; registros del Monero Research Lab |
| De 16 a toda la cadena | «unos 100.000.000 de salidas» | getmonero.org, 27-04-2024 |
| Origen | Abril de 2014; sin premine; el fundador firmaba «thankful_for_today» | getmonero.org/resources/about |
| Reorganización de 18 bloques | 14-09-2025, desde el bloque 3.499.659; unas 117 operaciones | Incidencia 10064 del repositorio de Monero |
| Estudio sobre Qubic | Entre el 23 % y el 34 % de la potencia; sin mayoría sostenida | arXiv 2512.01437 (v1, 01-12-2025) |
| Defensas tras Qubic | Puntos de control por DNS, «Publish or Perish» y «Share or Perish»: propuestas, sin activar | Repositorio y research-lab de Monero |
| Reparto entre pools | SupportXMR 28,6-28,9 %, Nanopool 19,7-19,9 %, Kryptex 15,0 %, HashVault 11,0-11,3 %, C3Pool 9,0-9,1 %, P2Pool 7,9-8,0 % | xmrstats.com y xmrlist.com, 08-12-2026 |
| Fallo de 2017 | Hallado el 19-02-2017, corregido el 22, público el 17-05; permitía crear monedas; no se usó en Monero | getmonero.org |
| Carteras | GUI y CLI 0.18.5.5 (07-12-2026). Cake Wallet, Feather, Monerujo, Stack. Ledger y Trezor | getmonero.org/downloads |
| Binance | Anuncio el 06-02-2024; fin de la negociación el 20-02-2024, en todo el mundo | Aviso de Binance |
| Caída del 06-02-2024 | Cierre del 5: 165,44 $; cierre del 6: 104,80 $ (−36 %) | Velas diarias de Bitfinex |
| Kraken en el EEE | Negociación y depósitos hasta el 31-10-2024; retiradas hasta el 31-12-2024 | Ayuda de Kraken |
| MEXC | Anuncio el 11-11-2026; fin del mercado al contado el 17-11-2026 | Aviso de MEXC |
| KuCoin | Anuncio el 26-11-2026; fin el 30-11-2026; retiradas hasta el 31-12-2026 | Aviso de KuCoin |
| Plataformas sin XMR | Coinbase, Bitstamp, OKX Europa, Bitvavo, Bitpanda, Bit2Me Pro, Bybit, Crypto.com, KuCoin, Gate: ningún mercado de XMR | API públicas de cada una, 08-12-2026; registro de ESMA |
| Dónde se negocia | HTX 25 %, Kraken 25 % (no para el EEE), Poloniex 23 %, Bitfinex 14 %. Total ≈ 40 M$ en 24 h; Zcash, 642 M$ | CoinGecko, 08-12-2026 |
| Caída de 30 días | XMR −43,7 %; BTC −37,4 % | CoinGecko |
| Dinero ilícito | El 84 % del volumen ilícito de 2025 se movió en stablecoins | Chainalysis, 08-01-2026 |
| Norma europea | Arts. 2.1.25, 79 y 90 del Reglamento (UE) 2024/1624 | Texto del DOUE |
| Hacienda | Permuta: V0999-18 | DGT |

## Lo que se quitó o se corrigió del borrador

- **«Comprarla en Europa es cada vez más difícil»** pasa a lo que hay: ninguna plataforma autorizada la vende. Se añade cómo se consigue hoy, paso a paso.
- **FCMP++:** de «en octubre de 2026 seguía en pruebas» a su estado del 08-12, con la estimación de junio de 2027. Se avisa de que hay webs que lo dan por activado.
- **Qubic:** se añade que un estudio midió entre el 23 % y el 34 %, y que dejó de minar Monero en abril de 2026. La afirmación «nadie puede atacar su red» se cambia por la de Qubic, con veredicto «a medias».
- **«Imposible de rastrear»** deja de ser una afirmación suelta y pasa a sección propia, con los cuatro casos.
- **Cifras:** de «unos 18,5 millones» a 18,84; se añaden el precio, la emisión diaria en euros y el reparto entre pools.
- **Hacienda:** se añade que cambiar otra criptomoneda por XMR ya es una permuta, con ejemplo.
- **Retiradas:** se añaden MEXC y KuCoin, de noviembre de 2026.

## Solo por prensa o sin comprobar: dicho con cautela o fuera de la guía

- **Los cuatro casos de rastreo** (Finlandia, Chainalysis, Japón y Noruega): prensa especializada. La guía lo dice en su fuente y repite que ningún método es público.
- **La inundación de marzo de 2024** y el cálculo de «unas cinco salidas»: borrador de un investigador del proyecto, leído por resumen. Va en condicional.
- **Kraken pausó los depósitos** en agosto de 2025: prensa.
- **Qubic «dejó de minar Monero en abril de 2026»:** prensa que cita su anuncio; hoy no aparece en ningún listado de pools.
- **TRM Labs, 48 % de los mercados abiertos en 2025:** prensa que cita el informe.
- **Costes de cada vía y ataques a Haveno** (unos 7.000 XMR en mayo y 1.500 en junio de 2026): webs especializadas. La guía los da como orientativos.
- **El bloqueo de diez bloques** de lo recibido y que el día del lanzamiento fue el 18 de abril: conocimiento general; la guía dice «abril de 2014».
- **Hoja de ruta poscuántica:** propuesta de un investigador (research-lab, incidencia 167, 05-12-2026), sin fechas.
- **Fuera:** el artículo 76.3 de MiCA (no releído), los límites de Kraken a XMR, el robo de la cartera de donaciones de 2023, las cifras de Bytecoin de 2017 (las fuentes no coinciden) y el motivo del máximo de enero de 2026 (solo hipótesis de prensa).
