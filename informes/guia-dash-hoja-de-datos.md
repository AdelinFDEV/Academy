# Hoja de datos · guía «Qué es Dash (DASH)»

Todo leído el 27-12-2026. Lo que caduca está apuntado también en la cabecera de `src/app/guias/dash/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto, capitalización | 28,13 €; 102.º; 362,1 M€ | CoinGecko |
| Máximo | 1.257,39 € en diciembre de 2017 (−97,8 %) | CoinGecko |
| Circulan / tope | 12.875.247 / 18.920.000 | CoinGecko; la documentación da entre 17,74 y 18,92 M |
| Serie del año, en euros | 28-12-2025 37,86; 9-1 33,22; 17-1 73,40 (máximo del año); 19-8 25,75; 6-9 56,35; 16-12 24,59 (mínimo); 27-12 28,18 en la serie. Un año, −25,5 % | CoinGecko, `market_chart` en euros |
| Arranque | Bloque 1: 19-1-2014, 03:54 UTC. 1,57 M de monedas en 8 h; 1,99 M en unas 34 h (bloque 4.501, 20-1, 12:44 UTC) | Aclaración de Dash Core Group (dashpay.atlassian.net); horas, en el explorador |
| Fallo del premio | 469 bloques desde el 4.033: 500 por bloque en vez de 56; 208.236 de más. Pago leído: 277 en el 4.032, 500 en el 4.033, 56 en el 4.600 | Igual |
| Reparto del bloque 2.595.823 | Minero 0,41100594 (con comisiones); Dash Platform 0,46231323; masternode 0,77070457. Más 0,41094 que se aparta para el fondo: 2,0547 | Explorador de Dash; coincide con 5 × (13/14)^12 y con la documentación |
| Bajada | 7,14 % (1/14) cada 210.240 bloques. Última, bloque 2.522.880, 16-8-2026 | Documentación y cadena |
| Bloques | 546 en 24 h; 2,6 min | Blockchair |
| Operaciones | 9.247 en 24 h. Diciembre de 2025, 813.700 en 31 días; diciembre de 2026, 282.119 hasta el 27. Pico: 331.770 el 5-2-2026 | Blockchair |
| Comisión mediana en 24 h | Dash 0,00034 $; Litecoin 0,00034 $; Bitcoin 0,0105 $ | Blockchair |
| Bitcoin y Litecoin en 24 h | 970.880 operaciones y 160 bloques; 148.443 y 609 | Blockchair |
| Mineros, 20 a 27-12 | 4.233 bloques: F2Pool 1.812, ViaBTC 1.316, AntPool 710, sin identificar 395. Los tres, el 90,7 % | Blockchair (un muestreo del explorador de Dash da el mismo orden) |
| InstantSend | Confirmado en unos dos segundos | Documentación. En dos bloques aún sin ChainLock (2.595.823 y 2.595.825), las 10 operaciones miradas ya iban firmadas |
| ChainLocks | 60 % de las firmas (240 de 400) | Documentación |
| Masternodes | 2.182; con peso de voto, 3.265. De ahí salen 361 evonodos y 1.821 normales. Depósito: 3.265.000 DASH, el 25,4 % | DashCentral |
| Turno | Unos 2.130 bloques entre dos cobros de la misma dirección | Explorador. Los evonodos cobran igual que uno normal en la cadena principal (documentación) |
| Fondo común | Cada 16.616 bloques (30,3 días); tope de 6.828 DASH al mes. Diez por ciento neto de votos. Presentar cuesta 1 DASH. Lo que no se gasta no se crea | Documentación y DashCentral |
| Pagado en 2026 | Unos 82.100 DASH en doce pagos; al destinatario mayor, 5.196 al mes de enero a julio y 4.832 de agosto a diciembre: unos 60.532 (74 %) | Cadena; la cantidad es la de las propuestas de Dash Core Group |
| Mezclas | 643 de 2.550 operaciones ordinarias (25,2 %) en 170 bloques al azar entre el 2.592.079 y el 2.595.809 | Muestra propia. Criterio: tres o más entradas y salidas, todas de las cantidades fijas de CoinJoin, sin comisión |
| Fondo blindado | 7.905.581.579.555.500 créditos = 79.056 DASH (0,61 %; 2,2 M€); 9.775 notas | Tres nodos de Dash Platform, misma respuesta. 1 DASH = 100.000 millones de créditos |
| Ingreso grande | 44.000 DASH a Dash Platform, bloque 2.576.767, 22-11-2026 | Cadena. No se sabe de quién es |
| Uso de Dash Platform | Época 92 (15 a 24-12): 3.183 operaciones. Época 60 (26-2 a 7-3): 386. Identidades: 5.644 | Platform Explorer |
| Pagos blindados | Activos desde julio de 2026 (anuncio, 4-8-2026) | dash.org |
| Norma europea | «monedas de mejora del anonimato»: «ya sea de forma sistemática u optativa». Art. 79.1; se aplica el 10-7-2027 | Reglamento (UE) 2024/1624, arts. 2, 79 y 90, texto en español |
| Kraken | DASH/EUR abierto para España; 1.150 DASH en 24 h (32.275 €). Lo retiró en India (abril-mayo de 2026) y Emiratos (junio-septiembre) | API y avisos de Kraken |
| OKX Europa | DASH-EUR abierto; 649 € en 24 h | API de eea.okx.com |
| Bitvavo | DASH no aparece en activos ni en mercados | API |
| Bit2Me | `removedAt` 21-4-2025, sin mercado. BTC, LTC y ETC no llevan esa marca; ZEC lleva la misma fecha | API |
| Licencias MiCA | Kraken (Irlanda) y OKX Europa (Malta) | Registro de la ESMA |
| Reglas nuevas | Cambio del 14-12-2026 (v24), con masternodes entre varias personas. La 24.0.7 (15-12) corrige un fallo de votaciones que podía partir la red | DashCentral y notas de Dash Core |
| Resistencia cuántica | 25.0 en enero de 2027; 25.1 antes del 15-3-2027: objetivos, nada activo | dash.org, 5-12-2026 |

## Cálculos propios

- Masternode: 199.290 bloques al año × 0,7707 / 2.182 = 70,4 DASH (7,0 %; 1.980 €). Un cobro cada 4,0 días.
- Evonodo: 70,4 + 199.290 × 0,4623 / 361 = 325,6 DASH (8,1 %; 9.159 €). La parte de Platform es una media.
- Caída del 25,5 % con servidor de 10 € al mes: −7.173 + 1.728 − 120 = −5.566 €. Sin cambio de precio, +1.860 €. Equilibrio: −6,4 %.
- Emisión máxima: 2,0547 × 546 = 1.122 DASH al día; 3,2 % al año.
- 1.000 € en el máximo son hoy 22 €; multiplicar por 44,7. A 1.257,39 €, 12,875 M valen 16.189 M€.
- Próxima bajada: faltan 137.300 bloques; hacia septiembre de 2027 (estimación).
- Operaciones al día: 26.200 en diciembre de 2025 y unas 10.600 en diciembre de 2026 (26,7 días): −60 %.

## Solo por prensa o sin comprobar

- Parada de mayo de 2023, unas 16 horas (21 y 22-5): Cointelegraph, CoinDesk y otros, que citan al equipo. Su texto en Medium no se pudo abrir.
- Subidas de enero y septiembre de 2026: la prensa da motivos; ninguno está probado.
- AEON Pay y sus 50 millones de comercios: anuncio de la pasarela; no hay cifra de pagos en Dash.
- Pico de operaciones de febrero de 2026 y subida del dinero en Dash Platform: no se encontró la causa.
- Motivo por el que Bitvavo no tiene DASH: no encontrado (su web rechaza lecturas automáticas; no se forzó).
- Comisión de retirada y confirmaciones de DASH en Kraken: no se pudieron leer. No van en la guía.
- Uso de InstantSend en porcentaje: el explorador marca como firmada cualquier operación con ChainLock, también las recompensas. No sirve para medirlo.
- Cuántas monedas del arranque siguen en las mismas manos: no se sabe.
- Ninguna lista oficial de monedas afectadas por el artículo 79, ni consulta de Tributos sobre masternodes.
- No se encontró ninguna declaración de Dash sobre este reglamento.

## Qué caduca

Todo lo de mercado y de red. Antes del 10-7-2027, la norma europea y las plataformas. En el primer trimestre de 2027, Dash Core 25. En septiembre de 2027, la bajada de la recompensa.
