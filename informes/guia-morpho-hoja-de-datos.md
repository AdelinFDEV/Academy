# Hoja de datos · guía «Qué es Morpho»

Guía nueva, investigada y escrita el 27-12-2026. Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/morpho/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio, puesto y capitalización | 1,46 € (1,57 $); 61.º; 1.038 M€ | CoinGecko API |
| Máximo histórico | 4,05 € el 17-1-2025: hoy −64 %. 30 días, −2,4 %; un año, +44,9 % (en euros) | CoinGecko API |
| Oferta | Circulan 710,35 M; máximo 1.000 M | CoinGecko API |
| Depositado (TVL, sin lo prestado) | 9.030 M$: 8.856 en mercados variables y 178 en Midnight. Prestado, 4.316-4.320 M$ | DefiLlama API; coincide por redes con la API de Morpho |
| Máximo de TVL | 11.629 M$ el 5-11-2026, mirando la serie entera | DefiLlama |
| Puesto entre los de préstamos | 2.º; Aave, 14.430 M$; Spark, 3.000 M$ | DefiLlama |
| Redes (depositado / prestado, M$) | Ethereum 3.692/1.639 · Base 2.975/1.516 · Robinhood Chain 700/538 · Stable 408/154 · Arc 330/77 | DefiLlama |
| Arranque de cada producto | Optimizador sobre Compound, 19-8-2022; sobre Aave, 8-10-2022; Blue, 14-1-2024; Midnight, 22-7-2026 (estreno anunciado el 21-7) | Primer día de cada serie en DefiLlama |
| Retirada del optimizador | Votaciones MIP 84, 120 y 121 (octubre de 2025) | Foro y Snapshot de Morpho |
| Mayor mercado | cbBTC/USDC en Base, límite 86 %: 1.114,9 M$ depositados, 990,1 prestados | API de Morpho |
| Bóvedas de la tabla | High Yield USDC (Base): 400,7 M$, 27,0 retirables, 25 % de comisión, 4,11 → 3,07 %. Prime USDC (Base): 307,7; 124,8; 0 %; 4,37 %. Prime EURCV (Ethereum): 165,0; 121,5; 0 %; 3,00 % | API de Morpho |
| Concentración en Prime EURCV | Una dirección tiene el 84 % (129,6 de 154,4 M EURCV); lo retirable es el 73,6 % del total | API de Morpho, posiciones |
| Topes de comisión de bóvedas | 50 % de los intereses y 5 % anual | Documentación de Morpho, «Risks» |
| Comisión del protocolo | Cero: `feeRecipient` = 0x0 en Ethereum y Base, y ningún mercado con comisión en la API. Tope del contrato, 25 % de los intereses | Contrato 0xBBBB…FFCb por RPC pública y API |
| Intereses pagados en un año | 242,0 M$; ingresos del protocolo, 0 | DefiLlama, «fees» y «revenue» |
| Premio de liquidación | min(1,15; 1/(0,3 × LLTV + 0,7)): 4,4 % con el 86 % | Documentación, «Blue Liquidation» |
| Reparto y calendario | DAO 35,4 · inversores 27,5 · fundadores 15,2 · asociación 6,3 · reserva 5,8 · primeros colaboradores 4,9 · usuarios 4,9 (a 7-11-2024) | Documentación, «MORPHO Token» |
| Un solo activo | Comunicado del 6-6-2025: la empresa pasa a ser filial al 100 % de la asociación, que por ley no tiene accionistas | Blog de Morpho |
| Ronda | 175 M$, 9-6-2026: Paradigm, a16z crypto y Ribbit | Blog de Morpho |
| Votación de los 150 M | MIP 131, abril de 2026: 4,3 M a favor, 0 en contra | Snapshot |
| El token no da derechos económicos | Ni dividendos, ni intereses, ni parte de la asociación | Folleto del token, 20-4-2026 |
| EURCV | Más de la mitad de la emisión, en una bóveda de Morpho (julio de 2026) | EBA/Rep/2026/22 |
| Recompensa por fallos | Hasta 2,5 M$ (Cantina) | Documentación, «Risks» |
| MORPHO con euros | Kraken, Bitvavo y Bit2Me. Retirada en Bitvavo, 0,65 MORPHO (≈ 0,95 €), solo Ethereum | API de cada plataforma |
| Autorizaciones | Kraken (Payward Europe), Bitvavo, Bit2Me y Deblock, en la lista de la CNMV | CNMV, PDF de proveedores |
| DeFi Earn en el EEE | Disponible; avisa de esperas al retirar y nombra varios proveedores | Ayuda de Kraken |
| Deblock | Presta en EURCV; esa parte, fuera de MiCA y con Morpho debajo | Web de Deblock en español |
| Aviso de la asociación | «No es una entidad regulada»; el usuario comprueba si puede usarlo | Aviso legal de la documentación |

## Cálculos propios

- **Liquidación**: deuda / 0,86. 3.000 → 3.488 €; 5.000 → 5.814 €; 7.000 → 8.140 €; 8.000 → 9.302 €. Garantía perdida con 5.000 € de deuda: 5.000 × 1,0438 = 5.219 €.
- **Rendimiento neto**: 10.000 × 4,11 % × 0,75 = 308 €. Pérdida del 10 %: 1.000 €; 1.000 / 308 = 3,2 años.
- **Lo que falta por liberar**: (152 + 67) M en 24 meses desde el 21-11-2025 = 9,125 M al mes, 13,3 M€. Quedan 329 de 730 días: 98,7 M, el 13,9 % de lo que circula. Supone que el bloqueo de los fundadores cuenta desde que el token se pudo transferir (21-11-2024), como dice la regla escrita; el tope oficial es el 17-5-2028.

## Solo por prensa o por terceros: dicho con cautela

- **La ronda fue una compra de tokens**: Fortune a través de The Block. El blog no publica bloqueos.
- **Coinbase, 1.400 M$ prestados y 3.000 M$ de garantía**: la empresa, a través de The Block (22-9-2026).
- **Comisiones en debate**: publicación de Frambot en X del 7-12-2026, a través de crypto.news.
- **Caída de diciembre**: Galaxy Research a través de ChainCatcher. 759 M$ liquidados, 0,29 $ sin cobrar; tres de cinco mercados sin liquidez, siete minutos como mucho.
- **Abril de 2025, 2,6 M$**: Cointelegraph. **Stream, 700.000 $**: Entropy Advisors, foro de Arbitrum. **USR y msUSD**: Protos; el oráculo parado, Webacy.
- **V0648-24**: heredada de la guía de Aave, ya contrastada allí.

## Lo que no se pudo comprobar

- Que los préstamos de Coinbase estén en España: solo aparecen anuncios de Estados Unidos y Reino Unido.
- El bloqueo de los tokens vendidos en junio de 2026.
- La pérdida final de los depositantes en los casos de USR y msUSD. La API de Morpho da cifras de deuda incobrable infladas por intereses que nadie pagará: **no usarlas**.
- Un criterio de Hacienda sobre las participaciones de una bóveda.
- La lista completa de fundadores en fuente propia: la guía solo nombra a Paul Frambot.

## Lo que caduca

- Precio, TVL, redes y bóvedas: a diario. Lo que falta por liberar: 9,1 M menos cada mes.
- La comisión del protocolo: si se activa, cambian los apartados 6 y 10 y la pregunta 3 del quiz.
- La API GraphQL de Morpho se apaga el 31-1-2027.

## Capturas en la guía

- `ronda-175`, `blog-token-unico`, `token-reparto` y `riesgos-documentacion`.
- **No se pudieron capturar**: DefiLlama (bloquea navegadores automáticos) y la aplicación de Morpho (pide aceptar condiciones).
