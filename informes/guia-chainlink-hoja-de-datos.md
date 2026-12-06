# Hoja de datos · guía «Qué es Chainlink»

Revisión a fondo del borrador del 13-11-2026, hecha el 06-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente primaria. Lo que caduca está apuntado también en la cabecera de `src/app/guias/chainlink/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de LINK | 7,59 $ · 7,02 € | CoinGecko API, 06-12-2026 20:23 UTC |
| Puesto por capitalización | 15.º | CoinGecko |
| Máximo histórico | 52,70 $ el 09-05-2021; hoy −85,6 % | CoinGecko |
| LINK en circulación | 766,85 millones de 1.000 millones (máximo y total) | CoinGecko |
| Cupo público del staking v0.2 | 40.874.991 de 40.875.000 LINK: lleno | Contrato `0xBc10…B5e` en Ethereum (`getTotalPrincipal`, `getMaxPoolSize`), 06-12-2026 |
| Cupo de operadores | 1.694.261 de 4.125.000 LINK | Contrato `0xA1d7…Dc5` |
| Total en staking | 42.569.252 LINK (5,6 % de lo que circula); la página del feed ETH/USD da 42.569.261 | Contratos + data.chain.link |
| Rendimiento del cupo público | 4,5 % bruto; 4 % de eso va a los operadores; 4,32 % neto | Bóveda `0x9969…d813` (`getRewardBuckets`): 1.765.802 LINK/año base ÷ 40.875.000; blog oficial de v0.2 (tabla de parámetros) |
| Recompensas pagadas hasta | 17-03-2027 (marca de tiempo 1805259334 en la bóveda) | Bóveda de recompensas |
| Retirada | 28 días de espera + 7 días para retirar | Contratos (`getUnbondingParams`: 2.419.200 s y 604.800 s) y blog v0.2 |
| Rampa de recompensas | 90 días | Blog v0.2 |
| Castigo a operadores | 700 LINK por operador; 7.000 LINK a quien dé la alerta; solo el precio ETH/USD de Ethereum | Blog v0.2 |
| Mínimo y máximo por persona | 1 y 15.000 LINK | Blog v0.2 |
| Feed ETH/USD en Ethereum | 31 operadores, mínimo 21 respuestas, umbral 0,5 % | data.chain.link, 06-12-2026 ~19:53 UTC |
| Respuestas del 06-12 a las 19:53 UTC | 30 de 31 respondieron; entre 1.453,37 y 1.453,78 $ (0,41 $, un 0,03 %); precio publicado 1.453,68 $ | data.chain.link |
| Latido (heartbeat) del ETH/USD | 1 hora (la página muestra una cuenta atrás de 25 min) | data.chain.link + documentación |
| Valor protegido (según Chainlink) | 46.370 millones de $ | metrics.chain.link, «Updated diciembre de 2026» |
| Valor de las operaciones habilitadas | 37,08 billones de $ (acumulado) | metrics.chain.link |
| Valor protegido (según DefiLlama) | Chainlink 26.739 M$ en 548 protocolos · Chronicle 3.217 M$ · Pyth 2.517 M$ · RedStone 2.305 M$ | defillama.com/oracles, leído en el navegador el 06-12-2026 |
| Chainlink Reserve | 7,06 M LINK · 53,3 M$ · coste medio 11,11 $ · entradas semanales (134.682 LINK el 03-12-2026) · empezó en agosto de 2025 | metrics.chain.link/reserve (captura en `public/capturas/chainlink/`) |
| Staking v0.2 en vigor | desde noviembre-diciembre de 2023 (migración por fases) | Blog v0.2 |
| Fondos cotizados de LINK en EE. UU. | Grayscale GLNK, desde el 02-12-2025 (comisión 0,35 % tras la exención); Bitwise CLNK, después | Nota de Grayscale en GlobeNewswire; The Block; Decrypt |
| Swift | 09-07-2026: su registro sobre blockchain «listo para usarse», 17 bancos van a probar pagos con depósitos tokenizados; la liquidación final sigue por los sistemas de siempre. Chainlink ofrece una forma de conectarse a él sin custodiar las claves | Nota de prensa de swift.com; chain.link/blog/sibos-2026-recap |
| LUNA, mayo de 2022 | `minAnswer` de 0,10 $; Venus (BNB Chain) perdió unos 11,2 M$; Blizz Finance (Avalanche) unos 8,3 M$ | Halborn; The Record; REKT (da 13,5 M$ para Venus: se usa 11,2, la de Halborn y Venus) |
| TrueUSD y la prueba de reservas | 22-02-2023: primera stablecoin en bloquear su emisión con la prueba de reservas de Chainlink. Después, 456 M$ de su reserva acabaron en Aria Commodities (Dubái); congelados por un tribunal en octubre de 2025 | Nota de prensa de Chainlink; CoinDesk 22-02-2023; Yahoo Finance / CoinDesk 2025 |
| Fiscalidad | Staking: rendimiento del capital mobiliario (DGT V1766-22, criterio general; no hay consulta sobre LINK) | DGT |

## Lo que se quitó o se corrigió del borrador

- «Más de 100.000 millones protegidos (mayo de 2026)»: la cifra de hoy en la misma fuente es 46.370 M$. Se cambia y se explica por qué DefiLlama da menos.
- El ejemplo de un ether a 3.000 $: el 06-12-2026 vale 1.453 $. El ejemplo y el simulador pasan a 1.450 $.
- «Swift lleva desde 2023 haciendo pruebas»: se actualiza a lo de julio de 2026, contado como lo que es.
- «Cómo está en noviembre de 2026» del staking: releído en los contratos.

## No comprobado, y fuera de la guía

- La cuota de mercado de Chainlink «63 %», «69 %» u «84 %»: solo en webs secundarias con métodos distintos. Se dan las cifras de DefiLlama tal cual, sin porcentaje.
- Si Chainlink renovará las recompensas del staking después del 17-03-2027: no hay anuncio. Se dice que no lo hay.
