# Hoja de datos · guía «Qué es Venice (VVV)»

Todo leído el 27-12-2026. Lo que caduca está apuntado también en la cabecera de `src/app/guias/venice/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio | 30,04 € · 32,21 $ (cambio 1,072) | CoinGecko API |
| Puesto y capitalización | 48.º; 1.497 M€ | CoinGecko |
| Circulan / existen / tope | 49,84 M / 81,40 M / no hay | CoinGecko; cuadra con la cadena |
| Máximo | En euros, 32,25 € el 24-12-2026; en dólares, 34,53 $ el 21-09-2026 | CoinGecko |
| Lanzamiento | 28-01-2025: máximo 23,51 $. Mínimo de la serie, 0,92 $ el 21-11-2025 (−96 %) | Coinbase, velas diarias VVV-USD |
| Caídas de 2026 | 3,67 → 1,55 $ (11-01 a 06-02, −57,7 %); 21,44 → 9,79 $ (03-06 a 17-07, −54,3 %); 34,60 → 16,75 $ (21-09 a 14-11, −51,6 %) | Coinbase, máximos y mínimos intradía |
| 26-11-2026 | 30,65 $ a las 01 h UTC → 25,76 $ a las 03 h UTC | Coinbase, velas de una hora |
| Contratos en Base | VVV `0xacfE6019Ed1A7Dc6f7B508C02d1b04ec88cC21bf`; staking `0x321b7ff75154472B18EDb199033fF4D116F340Ff`; DIEM `0xF4d97F2da56e8c3098f3a8D538DB630A2606a024`; multifirma `0x2D8CB8DC596daD0e1E34E2042E7ae6Df93B11524` | venice.ai y lectura propia |
| Creados y quemados en total | 115.443.750 y 34.040.234 (dirección cero): quedan 81.403.516 | Contrato de VVV |
| Un año (27-12-25 a 27-12-26) | Creados 4.262.436; quemados 442.792: 9,6 veces | Contrato de VVV, bloques localizados por fecha |
| 30 días (27-11 a 27-12) | Creados 164.382; quemados 63.544: 2,6 veces. Quema llevada a un año: 773.000 | Igual |
| Emisión | 2.000.000 al año. Antes: 14 M (lanzamiento), 10 M (ago-2025), 8 M (oct-2025), 6 M (feb-2026), 5 M (may), 4 M (jun), 3 M (jul), 2,5 M (sep), 2 M (1-oct) | `emissionRatePerSecond()` por fecha |
| Staking | 32.321.632 sVVV; 8.760.168 bloqueados por DIEM. Reparto: 2 / 32,32 = 6,2 %; con DIEM, el 80 % (4,95 %). El panel de Venice enseña 5,84-5,86 %, que es la media de los dos | Contrato de staking; venice.ai/token |
| DIEM | 37.563 emitidos, 29.619 en staking; 500 sVVV por DIEM. Precio 2.343 $; mínimo 80,54 $, máximo 2.565,77 $ | Contratos; CoinGecko |
| Quema de marzo de 2025 | 33.539.740 VVV (airdrop sin reclamar y un 1 % recomprado) | Contrato y blog de Venice, 12-03-2025 |
| Permisos | Solo el contrato de staking crea VVV, sin tope. Es actualizable; lo controla una multifirma de 4 de 6, que cambia la emisión sin tope ni espera | Código verificado en Sourcify; `getOwners`/`getThreshold` |
| Concentración | Multifirma: 20.618.597 VVV más 1.197.748 en staking = 21,8 M, el 26,8 % | Contratos |
| Reparto inicial | 50 % airdrop, 35 % Venice (10 % equipo), 10 % incentivos, 5 % liquidez | Blog y ficha del token |
| Planes | Gratis: 10 textos y 15 imágenes al día. Pro 18 $/mes o 180 $/año. Pro Plus 68 $. Max 200 $. 100 créditos = 1 $ | venice.ai/pricing |
| Modos de privacidad | Anónimo, Privado, TEE y E2EE | venice.ai/privacy y documentación |
| Proveedores | 26: 13 con retención cero y 13 anónimos (lista del 23-12-2026) | venice.ai/subprocessors |
| Prueba de noviembre | 21-11-2026: de 18 modelos, 14 acabaron en Baseten, DeepInfra, Fireworks o Parasail; los otros 4, sin empresa identificada (2), en OpenRouter (1) y con error (1) | GitHub, KTibow/venetian-recursion |
| SEC 2014 | 15.843,98 $ más 35.000 $, sin admitir ni negar | SEC, nota 2014-111 |
| SEC 2024 (ShapeShift) | 275.000 $, sin admitir ni negar | SEC, 34-99676 |
| Ronda | 65 M$ a 1.000 M$, Dragonfly; 3,5 M de usuarios | Blog de Venice, 01-07-2026 |
| España | VVV con euros en Kraken, Bitvavo y Bit2Me. Retirar en Bitvavo: 0,009 VVV (0,27 €), solo Base | API de cada plataforma |
| MiCA | Bitvavo (AFM), Kraken (Banco Central de Irlanda), Bit2Me (CNMV) | Registro de la ESMA (CASPS.csv) |

## Cálculos propios

- 100 VVV = 3.004 €. Cuota de 180 $ = 167,9 €: 17,9 años de Pro.
- Un año con 100 VVV: 167,9 € de cuota y 6,19 VVV (185,9 €) = 353,8 €. Se borra con una caída del 11,1 %.
- 500 VVV = 15.020 € por 1 DIEM. DIEM comprado: 2.343 $ / 365 = 6,4 años.

## Capturas en la guía

`privacidad-cuatro-modos`, `sonda-ktibow`, `proveedores-venice`, `recorte-emision-oficial`, `quemas-venice`. El contador de quema de Venice marca 34.052.693, unos 12.000 más que la dirección cero en la cadena; no se sabe por qué. La nota de la SEC no deja capturarse de forma automática y BaseScan pide verificación: no se forzaron.

## Solo por prensa o sin comprobar: dicho con cautela

- **Ingresos**: más de 100 M$ anualizados, palabra de Voorhees en agosto de 2026. Sin cuentas auditadas.
- **Recortes a 1,8, 1,5 y 1 M** (5 de enero, 5 de febrero y 5 de marzo de 2027): X y prensa. No están aplicados.
- **Reparto de los inversores** (1,5 M de VVV y derechos sobre otros 5 M; Venice, más de 30 M): Voorhees en X, por The Block.
- **Respuesta de Voorhees a la prueba** y posición corta del autor: prensa. El resto de acusaciones de noviembre, sin confirmar.
- **Auditoría de Trust Security**: la declara la ficha del token de Venice. El informe no se pudo abrir (404).
- **Si los VVV bloqueados por DIEM cuentan para el plan Pro**: Venice no lo aclara en lo leído.
- **Si los precios llevan IVA**: la página no lo dice.
