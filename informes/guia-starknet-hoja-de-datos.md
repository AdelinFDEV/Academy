# Hoja de datos · Guía «Qué es Starknet (STRK)»

Todo leído el **27-12-2026** salvo que se diga otra cosa. «En cadena» = lectura directa de los contratos con un nodo público. «Cálculo» = cuenta propia a partir de datos de esta hoja.

## 1 · Precio (CoinGecko, 15:37 UTC, en euros)
- 0,0565 € · 456 M€ · puesto 98. Circulan 8.075,7 M; total 10.205,4 M.
- Máximo 4,09 € (20-2-2024): −98,6 %. Mínimo 0,01919 € (18-8-2026).
- Serie: 27-12-2025 0,0721 · 12-10-2026 0,1098 (máximo de los últimos 12 meses) · 27-11 0,0282 · 3-12 0,0230 · 6-12 0,0588 · 13-12 0,0347 · 25-12 0,0619 · 27-12 0,0567.
- **Por qué subió: no confirmado.** Coincide con la visión «Starknet L1» y el fichaje de un asesor conocido (3-12). La prensa que contó el +96 % en un día del 6-12 dice que no había causa confirmada (CoinLineup, edgeX).

## 2 · Quién
- StarkWare (Israel); Eli Ben-Sasson, cofundador y consejero delegado, coinventor de los STARK. Año de fundación: 2017 según Globes, 2018 según Bitstamp. **No se pone en la guía.**
- Abril de 2026: despidos; alrededor del 30 % según fuentes de Globes (13-4-2026). La empresa no dio cifra.
- Fundación Starknet, aparte. Red principal en pruebas: 29-11-2021 (ETHBEAT).

## 3 · Descentralización (ETHBEAT, antes L2BEAT; docs.starknet.io)
- ZK rollup, **etapa 1** (desde 15-5-2025). Valor asegurado 394,9 M$.
- Cambios normales: multifirma de StarkWare 2 de 6, con 8 días de espera. Consejo de Seguridad 9 de 12: al instante.
- Sin salida forzosa. Tres secuenciadores, los tres de StarkWare. Los validadores solo atestiguan (fase 2 de 4). Los docs dicen «currently still centralized».

## 4 · Paradas (starknet.io/blog y status.starknet.io)
- 2-9-2025: 02:20-13:40 UTC, unas 9 h de servicio degradado o parado; dos vueltas atrás, ~1,5 h de actividad anulada.
- 5-1-2026: 09:42-14:17 UTC (4 h 35 min); 18 min anulados.
- 4-4-2024: unas 4 h (ETHBEAT). Después del 5-1-2026 no consta otra parada en la página de estado.

## 5 · Salida a Ethereum (medición propia)
- Eventos `LogStateUpdate` del contrato principal, 26-12 12:58 a 27-12 14:56 UTC: 40 actualizaciones en 16 lotes. Un lote cada 1,73 h de mediana. Una operación tarda **1,75 h de media** (0,6-3,0 h). Después hay que reclamar en Ethereum.
- Arbitrum: 6,4 días de mediana (hoja de la guía de Arbitrum).
- Cancelar un depósito en StarkGate: unos 5 días (docs).

## 6 · Comisiones por operación (medición propia)
- 252 operaciones correctas en 80 bloques repartidos entre 26-12 21:15 y 27-12 15:49 UTC: mediana 0,107 STRK (0,6 céntimos de €); el 80 % central, entre 0,015 y 0,79 STRK (0,1-4,5 céntimos).

## 7 · Uso
- Depositado en aplicaciones: 36,5 M$ (DefiLlama, puesto 35); 238,8 M$ hace un año (−85 %).
- **Causa principal:** Extended se fue a Arc el 22-10-2026 (docs.extended.exchange). Tenía en Starknet 118,8 M$ el 11-10 (DefiLlama). La red pasó de 159 M$ (19-10) a 36 (8-11).
- Aplicaciones: Ekubo 17,7 · Vesu 14,2 · Endur 10,3 M$. Stablecoins 33,7 M$.
- Comisiones de la red: 2.525 $ el 26-12; 151.474 $ en 30 días; 1,85 M$ en un año.
- Operaciones de usuario al día (ETHBEAT): media de 30 días 356.864; 26-11 102.293; 6-12 922.514; 26-12 190.174. Arbitrum, media de 30 días: 1.590.762.

## 8 · Token (docs.starknet.io)
- 10.000 M creados. Equipo 20,04 %, inversores 18,17 %, StarkWare 10,76 % (= 48,97 %). Fundación: ayudas 12,93, reservas 10, provisiones 9, descuentos 9, tesorería 8,10, donaciones 2.
- Liberaciones: hasta 64 M/mes (15-4-2024 a 15-3-2025); hasta 127 M/mes (15-4-2025 a 15-3-2027). Comprobación: 768 + 3.048 = 3.816 M = 38,2 %. Quedan 3 = **381 M, 4,7 % de lo que circula** (cálculo).
- «No está pensado como inversión» (docs). No da parte de StarkWare. Las comisiones no se queman. Desde 1-9-2025 el protocolo cobra solo en STRK; un paymaster deja pagar con otra moneda.
- Reparto gratuito: >700 M a casi 1,3 M de direcciones desde 20-2-2024; reclamados ~500 M (blog; Ben-Sasson, 3-7-2024). Crítica: exigir 0,005 ETH en una fecha. Primera liberación (~1.300 M el 15-4-2024) cambiada el 22-2-2024 a 64 M/mes (The Block, Cointelegraph).

## 9 · Staking (en cadena, bloque 20.166.823; docs)
- 1.765,37 M STRK (21,9 % de lo que circula). Emisión 169,83 M/año (2,1 % de lo que circula): 75 % para STRK, 25 % para BTC.
- STRK bruto: 0,75 × 169,83 / 1.765,37 = **7,2 %**. El panel de Endur da 7,21 %: coincide.
- Sale en 7 días, sin cobrar. Validador: 20.000 STRK; delegar, sin mínimo. Sin atestiguar, cero esa época. No hay penalización sobre el depósito descrita en la documentación.
- 109 validadores activos de 279; 58.518 delegadores; tres suman un tercio del poder y diez el 76,5 % (Endur).
- BTC en staking: 382. Rinde ~13,6 % pagado en STRK (Endur).
- Voto: de media, solo el 0,5 % del STRK en staking votó en las seis últimas propuestas (foro, SNIP-45).
- **Cálculo a 12 meses:** la circulación crece 169,83 + 381 = 550,8 M, un 6,8 %. Con un 10 % de comisión, el staking da un 6,5 %.
- **Cálculo:** la emisión vale 9,6 M€ al año; las comisiones, 1,85 M$ (unos 1,7 M€).

## 10 · Starknet L1 (foro, starknet.io/L1, GitHub)
- StarkWare lo anuncia el 8-10-2026. Sondeo 15 a 22-10: 93,52 % a favor, 3.236 votos. Nota oficial: no aprueba el paso a capa 1.
- El equipo de gobernanza de L2BEAT votó NO: perdería las garantías de Ethereum.
- Diseño: prueba de trabajo con minado combinado con Bitcoin; solo STRK; sin token nuevo. Código público el 9-12, «early, unaudited». Voto formal pendiente. Red principal, objetivo: primer trimestre de 2027.
- Hoy las cuentas normales siguen firmando con curva elíptica.

## 11 · Bitcoin y privacidad
- strkBTC: BTC bloqueado y cinco entidades que firman (Twinstake, NEAR Intents, Luganodes, UTXO, Xverse). El blog la llama primera fase. 158,37 en circulación (en cadena).
- STRK20: saldos y envíos ocultos opcionales. Entradas y salidas, públicas. Clave de lectura en manos de un tercero (FPI), que puede abrir el historial ante petición legal. Al 8-12: 25.907 depósitos de 3.807 direcciones (Cumulo, foro).

## 12 · zkLend
- Febrero de 2025, unos 9,5 M$, fallo de redondeo en el contrato de la aplicación. Cerró en junio de 2025; le quedaban unos 200.000 $ para afectados (DL News, Halborn).

## 13 · España
- STRK/EUR en Kraken, Bitvavo y Bit2Me (API de cada uno). Bitvavo: retirar cuesta 17 STRK (~0,96 €) y solo por Ethereum.
- Staking: rendimiento del capital mobiliario (V1766-22).

## No comprobado
- Por qué red retira STRK Kraken y Bit2Me. · Gas de reclamar una retirada en Ethereum. · Resultado de la votación de SNIP-45 (27-11 a 4-12). · Año exacto de fundación de StarkWare.
