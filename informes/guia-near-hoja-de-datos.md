# Hoja de datos · guía «Qué es NEAR Protocol»

Revisión a fondo del borrador del 14-11-2026, hecha el 19-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/near/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de NEAR | 2,43 $ · 2,27 € | CoinGecko API, 19-12-2026 |
| Puesto y capitalización | 24.º; 2.990 M€ | CoinGecko |
| Máximo histórico | 20,44 $ el 16-01-2022 (hoy −88 %); un año, +56 %; 30 días, −25 % | CoinGecko |
| NEAR que existen | 1.314,8 M (el 14-11-2026, 1.311,7 M: +3,1 M en 35 días, al ritmo del 2,5 % anual) | RPC de la red principal, bloque 229.793.343 |
| Protocolo e inflación | Versión 89; inflación máxima 1/40 (2,5 %); recompensa por gas quemado 0 (desde la 2.14.0, 26-10-2026) | `EXPERIMENTAL_protocol_config` |
| Fragmentos | 10 (10 trozos por bloque) | Bloque final por RPC |
| Tiempo de bloque | 0,633 s de media en los últimos 100.000 bloques | RPC, cálculo propio |
| Época | 43.200 bloques ≈ 7,6 h al ritmo actual; retirar staking, 4 épocas: unas 30-38 h | Configuración y cálculo propio |
| Validadores | 324 activos; 606,0 M de NEAR en staking (46,1 %) | RPC `validators` |
| Rendimiento del staking | Bruto ≈ 0,9 × 2,5 % / 46,1 % = 4,9 %; con un 10 % de comisión, 4,4 %; ganancia real de peso ≈ +1,8 % | Cálculo propio (el reparto 90/10, heredado del borrador, comprobado allí en treasury.near) |
| Almacenamiento | 1 NEAR por 100.000 bytes; alta en wNEAR y USDT, 0,00125 NEAR; wrap.near ocupa 170.528.769 bytes = 1.705 NEAR (≈ 3.870 €) | RPC (`storage_amount_per_byte`, `storage_balance_bounds`, `view_account`) |
| HSP-029 | Ratificada el 16-11-2026 (inflación máxima del 2,5 % al 1,6 % en 24 meses); ninguna versión de nearcore la aplica aún; activación no antes de mediados de febrero de 2027 | Blog oficial de NEAR; incidencia en GitHub del 18-11-2026 |
| NEAR Intents | 45.229 M$ movidos en total; 5.164 M$ en 30 días; 121 M$ en 24 h | Explorador oficial de NEAR Intents (DefiLlama da 43.632 M$ en total) |
| NEAR con euros | Kraken, Bitvavo y Bit2Me. Retirada en Bitvavo, 0,12 NEAR (≈ 0,27 €) | API de cada plataforma |

## Capturas en la guía

- `blog-near-inflacion-1-6`: el artículo oficial de la rebaja al 1,6 %.
- `nearcore-version-2-14`: las notas de la versión 2.14.0, con el 30 % a cero.
- `explorador-near-intents`: el volumen total de NEAR Intents.
- **No se pudo capturar**: Nearblocks (control antibots de Cloudflare).

## Lo que se quitó o se corrigió del borrador

- **Precio, puesto y caída**: de 3,02 € y −84 % a 2,27 € y −88 %; puesto 24.
- **Bloque**: de 0,57 a 0,63 s; validadores, de 345 a 324; staking, del 44,9 % al 46,1 %.
- **HSP-029**: de «aprobada a principios de noviembre» a ratificada el 16-11 y sin activar hasta febrero de 2027 como pronto.
- **Intents**: de «más de 20.000 millones en junio» a 45.229 M$, con captura.
- **Staking**: cuentas rehechas con el 46,1 %.
- **wNEAR**: 1.705 NEAR bloqueados, unos 3.870 €.
- **España**: dónde se compra con euros.

## Solo por prensa o sin comprobar: dicho con cautela

- **El reparto 90/10 con el tesoro**: comprobado en el borrador del 14-11-2026; no releído hoy.
- **NEAR AI Cloud y el chat privado**: anuncio propio de diciembre de 2025.
- **El artículo de 2017 y la historia de los fundadores**: heredado del borrador.
