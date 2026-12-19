# Hoja de datos · guía «Qué es Avalanche»

Revisión a fondo del borrador del 14-11-2026, hecha el 19-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/avalanche/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de AVAX | 5,74 € · 6,12 $ | CoinGecko API, 19-12-2026 |
| Puesto y capitalización | 28.º; 2.566 M€ | CoinGecko |
| Máximo histórico | 144,96 $ (128,43 €) el 21-11-2021: hoy −95,5 %; un año, −50 %; 30 días, −11,7 % | CoinGecko |
| AVAX emitidos | 477,26 M (P-Chain, `platform.getCurrentSupply`); oferta total neta de quema en CoinGecko, 472,03 M | P-Chain y CoinGecko |
| Por emitir | 720 − 477,26 = 242,7 M | Cálculo propio |
| Validadores | 610; peso propio 187,6 M y delegado 39,5 M (227,1 M en total, el 47,6 % de lo emitido); 45.690 delegaciones; comisión mediana, 5 %; los 15 mayores, el 22,7 % del peso | P-Chain, `platform.getCurrentValidators` |
| Explorador oficial | 226,4 M en staking (48,1 % de lo que circula); 5,2 M quemados en todas las cadenas; 419,3 M$ en 485 aplicaciones; 20,1 operaciones por segundo (13,3 de media en 30 días); Dexalot y Gunzilla entre las cadenas con más bloques | build.avax.network/explorer/mainnet |
| Helicon | Activada el 22-09-2026: staking renovable (ACP-236), 90 % de tiempo activo (ACP-267), validar desde 48 h (ACP-273), gas mínimo dinámico en la C-Chain (ACP-283), tasa mínima del 10 % al 7,5 % en 90 días (ACP-285) | Documentación oficial, «Helicon Upgrade» |
| Tasas de emisión por plazo | 48 h, 7,525 %; 2 semanas, 7,673 %; 1 año, 12 % (antes de Helicon: 10,011 %, 10,077 % y 12 %) | Documentación oficial, «AVAX Token» |
| Rendimiento | 1 año: (720 − 477,26) / 477,26 × 12 % = 6,1 % bruto; con un 5 % de comisión, 5,8 % (58 AVAX por 1.000). 2 semanas: 1,42 AVAX por 1.000 | Cálculo propio con la fórmula oficial |
| AVAX con euros | Kraken, Bitvavo y Bit2Me. Retirada en Bitvavo, 0,055 AVAX (≈ 0,32 €), solo por la C-Chain | API de cada plataforma |

## Capturas en la guía

- `explorador-avalanche`: las cifras del explorador oficial.
- `documentacion-helicon`: la tabla de cambios de Helicon.
- `documentacion-token-avax`: la tabla de tasas de emisión por plazo.
- **No se pudieron capturar**: el antiguo explorador de subredes (sus páginas ya no existen).

## Lo que se quitó o se corrigió del borrador

- **Precio y caída**: de 7,22 € y −94,5 % a 5,74 € y −95,5 %; puesto 28.
- **Staking**: de 216,1 M y 603 validadores a 227,1 M y 610; los 15 mayores, del «más de una quinta parte» al 22,7 %.
- **Emitidos**: de 476,56 M a 477,26 M; la calculadora, con la oferta nueva.
- **Helicon**: el ajuste al 7,5 % termina el 21-12-2026; se cita la tabla oficial.
- **Quemado**: 5,2 M en total, según el explorador.
- **España**: dónde comprar con euros y lo que cuesta retirar.

## Solo por prensa o sin comprobar: dicho con cautela

- **Actividad de las L1, tokenización, stablecoins, DEX y direcciones activas**: informe de Blockworks Advisory del tercer trimestre de 2026, heredado del borrador. No hay uno del cuarto trimestre todavía.
- **Etna y la cuota de las L1**: blog de Avalanche, diciembre de 2024, heredado.
