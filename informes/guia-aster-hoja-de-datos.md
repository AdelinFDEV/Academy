# Hoja de datos · guía «Qué es Aster (ASTER)»

Todo leído el 27-12-2026. Lo que caduca está apuntado también en la cabecera de `src/app/guias/aster/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 0,369 € · 0,3967 $; 64.º; 934 M€ | CoinGecko |
| Máximo | 2,05 € (2,41 $) el 24-09-2025, −82 % | CoinGecko |
| Circulan / existen / tope | 2.530,2 M / 7.727,8 M / 8.000 M | CoinGecko; el total cuadra con las quemas en cadena |
| Contrato en BNB Chain | `0x000Ae314E2A2172a039B26378814C252734f556A`: no actualizable, sin función de crear más | Código verificado |
| Reparto | Airdrop 53,5 %, ecosistema 30 %, tesorería 7 %, equipo 5 %, liquidez 4,5 %; 704 M en el lanzamiento | docs.asterdexcorp.com, Tokenomics |
| Equipo | Bloqueado hasta 17-09-2027 (se amplió 12 meses); luego 10 M al mes, 40 meses | Tokenomics |
| Tesorería | Bloqueada hasta que se use por un mecanismo aprobado por gobernanza | Tokenomics |
| Recompras | 99 % de las comisiones diarias desde el 17-06-2026, para quien tiene ASTER bloqueado; quema igual de la reserva, quincenal, hasta 3.000 M | Tokenomics |
| Quemado en total | 272.168.602 ASTER en `0x…dEaD` (3,4 %) | Saldo leído en BNB Chain |
| Quemas quincenales | 21-09: 4.166.389; 05-10: 3.108.966; 19-10: 2.721.732; 02-11: 2.604.530; 16-11: 3.483.088; 30-11: 4.890.795; 14-12: 7.170.510 | Transferencias desde `0x59d8…3b19` |
| Quema del 08-12-2026 | 24.763.225 + 19.167.395 = 43,93 M. Que venga del airdrop es deducción por fecha; la guía solo dice «días después» | Transferencias |
| Staking | 150.000 ASTER por semana de base y 300.000 de fidelidad; hasta 208 semanas | docs, How staking works |
| Salida anticipada | Entre el 2 y el 60 %, según el tiempo restante entre 4 años | docs, Early exit mechanism |
| Aster Chain | 50 ms, 100.000 operaciones por segundo y gas cero, según Aster. Código central no publicado; fase 1 sin validadores de fuera; retiradas con 2 de 3 firmas; 20 M de ASTER para ser validador activo | docs, Aster Chain |
| Puente en BNB Chain | `0x128463A60784c4D3f46c23Af3f65Ed859Ba87974`: cambios con 24 h de espera; administra una multifirma 4 de 7; pausan dos carteras y otra multifirma 2 de 4; 12 M$ por hora | Lectura del contrato |
| Dinero en el puente | 451,7 M$ | DefiLlama |
| Modo Pro | Comisión 0 / 0,04 %. BTC: 200x hasta 400 $, 150x hasta 300.000 $; mantenimiento 0,25 % y 0,33 % | API `exchangeInfo` y escala de márgenes |
| Shield Mode | De 20x a 1001x; posiciones no públicas; desde el 15-12-2025 | docs |
| Modo 1001x | BNB Chain y Arbitrum, contra el fondo ALP. Abrir gratis desde 500x; cerrar, el mayor entre el 15 % del beneficio y el 0,03 % de la posición. Sin añadir margen. Beneficio máximo ~300 % | docs; confirmado en el contrato `0x1b6F2d3844C6ae7D56ceb3C3643b9060ba28FEb0` |
| Liquidación en 1001x | Al perder el 60 % (docs) o el 65 % (contrato de BNB Chain): 0,060-0,065 % | Las dos. La guía usa el 60 % |
| Interés abierto | Aster 829 M$; Hyperliquid 5.603 M$ (6,8 veces) | DefiLlama; la API de Aster da 831 M$ |
| Comisiones, 30 días | 5,35 M$ y 108,4 M$ (20 veces) | DefiLlama |
| Volumen, 24 h (domingo) | 713 M$ y 2.545 M$ (3,6 veces) | API de cada una |
| Compra de CZ | 02-11-2025; 2.090.598 ASTER, precio 0,913 $. A 0,3967 $, −57 % | Su publicación en X |
| Retirada de DefiLlama | 05-10-2025; proporción con Binance «~1» | Publicación de 0xngmi en X |
| Términos | 25-02-2026: 11 países vetados, España no; ley de Hong Kong y arbitraje HKIAC; ninguna empresa nombrada | Términos de Aster, texto entero |
| ESMA | 24-02-2026: los perpetuos «likely to fall within the scope» de las medidas sobre CFD | esma.europa.eu |
| CNMV | Garantía mínima del 50 % en CFD sobre criptodivisas (2:1) | Resolución de 27-06-2019, BOE-A-2019-9737; complementa BOE-A-2023-16394 |
| España, comprar | ASTER con euros en Kraken, Bitvavo y Bit2Me. Retirar en Bitvavo: 1,1 ASTER, solo BNB Chain | API de cada plataforma |
| Auditorías | AsterVault, AsterEarn, asBNB, USDF y asCAKE; ninguna de Aster Chain | docs, Audit reports |
| Staking y Hacienda | Rendimiento del capital mobiliario | DGT V1766-22 |

## Cálculos propios

- Liquidación al alza: (1/L − 0,0033) / (1 − 0,0033). A la baja: el mismo numerador entre 1 + 0,0033. En 1001x: 0,60 / 1001.
- Frecuencia: velas de un minuto de BTCUSDT en Aster, 27-11 a 26-12-2026; 1.392 entradas, una cada media hora. Precios contrastados con Kraken. Rango del mes: 40.807-62.194 $. No cuenta funding ni usa el precio de marca.

| | 5x | 10x | 20x | 50x | 100x | 150x | 1001x |
|---|---|---|---|---|---|---|---|
| Al alza, 24 h | 1,4 % | 7,3 % | 20,5 % | 66,7 % | 84,5 % | 90,7 % | 98,0 % |
| A la baja, 24 h | 0 | 2,8 % | 20,0 % | 54,5 % | 78,0 % | 87,9 % | 97,8 % |
| Al alza, 1 h | 0 | 0,1 % | 0,5 % | 6,7 % | 27,2 % | 51,8 % | 89,4 % |

- En el 53,6 % de los minutos Bitcoin se movió al menos un 0,06 % desde la apertura del minuto.
- Volumen medio al día (mM$), suma de las velas de 654 pares: sep-25 14,15; oct 24,71; nov 8,48; dic 5,65; ene-26 4,34; feb 3,50; mar 2,52; abr 1,80; may 1,57; jun 2,08; jul 1,41; ago 1,63; sep 2,21; oct 1,58; nov 1,82; dic 1,77 (27 días). De oct-25 a dic-26, −93 %. Faltan los pares ya retirados.
- De 7.728 M a 3.000 M a 7,17 M por quincena: unos 25 años.
- Existen y no circulan: 7.727,8 − 2.530,2 = 5.197,6 M.
- Cobrar un 10 % con una caída del 40 %: 1,10 × 0,60 = 0,66 (−34 %).

## Solo por prensa o sin comprobar

- Fusión y marca: nota de prensa del 31-03-2025. Inversión de YZi Labs, asesoría de CZ y ex empleados de Binance: Crypto.news, 28-09-2025.
- Aster superó a Hyperliquid en volumen diario en septiembre de 2025: DL News.
- Calendario anterior de 78,4 M al mes y cambio a 450.000 por semana: The Block, 30-03-2026.
- XPL, 25-09-2025: The Block. El total devuelto varía según el medio; la guía no lo da.
- 13-11-2026 (4,56 M$, clave comprometida) y 16-11-2026 (0,7124 → 0,4812 $): Crypto.news. No se encontró el informe prometido ni una decisión de reembolso.
- Seis carteras con ~92 %: ficha de riesgos de Kraken, 03-10-2025. No se ha recalculado hoy.
- Leonard Leung como director: prensa de noviembre de 2026.
- Robo a Binance de octubre de 2026: tomado de la guía publicada de BNB.
- Volumen que enseña hoy DefiLlama: su API lo cobra y la web bloquea lectores automáticos. No se ha visto.
- «asterdex» no sale en el buscador de advertencias de la CNMV. No equivale a estar autorizada; no se dice en la guía.
- Tributación de perpetuos en un DEX: sin criterio específico localizado.

## Capturas

`public/capturas/aster/`: `tuit-cz-compra-aster`, `tuit-defillama-retira-aster`, `documentacion-aster-chain`, `documentacion-modo-1001x`, `documentacion-tokenomics`, `esma-perpetuos-cfd`. Las seis se usan.

## Qué caduca

Precio y circulación (a diario); quemas (cada dos semanas); volumen, interés abierto y comisiones (a diario); apertura de la cadena a validadores; bloqueo del equipo (17-09-2027); incidentes de noviembre, si sale el informe.
