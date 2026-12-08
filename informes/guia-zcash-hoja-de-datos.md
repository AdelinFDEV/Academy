# Hoja de datos · guía «Qué es Zcash»

Revisión a fondo del borrador del 14-11-2026, hecha el 08-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/zcash/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Precio de ZEC | 768,23 $ · 706,98 € | CoinGecko API, 08-12-2026 20:15 UTC |
| Puesto por capitalización | 11.º (unos 13.100 M$) | CoinGecko |
| ZEC emitidos | 17.083.599 en circulación; 17.084.977 emitidos contando la hucha; máximo 21 M | CoinGecko; zecstats.org |
| Ritmo de bloques | 3.434 bloques en 24 h (≈ 25 s); altura 3.656.315 | Blockchair API, 08-12-2026 |
| ZEC blindados | 4.972.897 ZEC, 29,1 % de los emitidos. Transparentes 12.030.584 (70,4 %); hucha 81.496 (0,5 %) | zecstats.org/shielded-percentage y zecstats.com, 08-12-2026 ~20:20 UTC |
| Por fondo | Sprout 12.224 · Sapling 256.182 · Orchard 310.340 · Ironwood 4.394.151 (88,4 % de lo blindado) | zecstats.org |
| Orchard al sellarse | 3.661.233 ZEC; migrado a Ironwood el 90,5 % | zecstats.org/ironwood (solo en el panel, no en un ZIP) |
| Porcentaje blindado, histórico | ≈ 30,7 % (dic. 2025), 30,4 % (mar. 2026), 25,5 % (jul. 2026), 29,3 % (nov. 2026) | Etiquetas de la gráfica de zecstats.com: aproximadas |
| Operaciones | Unas 6.850 de usuarios al día (media 7 d); 44,6 % tocan una dirección blindada | zecstats.com, 08-12-2026 |
| Lanzamiento | Bloque 1: 28-10-2016 16:19 UTC | Blockchair |
| Sapling | Bloque 419.200: 29-10-2018 02:15 UTC (28 de octubre en América). La guía dice «octubre de 2018» y «2018» | ZIP 205; Blockchair |
| Orchard / NU5 | Bloque 1.687.104: 31-05-2022 17:50 UTC. Halo 2, sin ceremonia | ZIP 252 y 224; z.cash/upgrade/nu5 |
| Fallo de Orchard | Hallado el 29-05-2026 por Taylor Hornby, en una auditoría para Shielded Labs. Orchard desactivado en el bloque 3.363.426 (1 de junio), unas 24 h. NU6.2 en el bloque 3.364.600 (03-06-2026 04:03 UTC). CVE-2026-54496 | ZIP 257; aviso de ZODL; aviso GHSA-ww9q-8r59-xv46 del repositorio de Zebra |
| Sobre si se usó | ZODL y el aviso de Zebra: «no hay pruebas». Shielded Labs: improbable, pero no se puede descartar | zodl.com; shieldedlabs.net («Four questions…») |
| Ironwood / NU6.3 | Bloque 3.428.143: 28-07-2026 14:07 UTC. Orchard solo admite salidas; el traslado enseña la cantidad | ZIP 258, 2006 y 318; Blockchair |
| Demostración de Ironwood | Publicada el 28-07-2026 por Project Tachyon, en Lean, «más de 2.700» teoremas; sobre supuestos criptográficos | tachyon.z.cash |
| NU7 | Bloque 3.543.405: 06-11-2026 02:34 UTC. Bloques de 75 a 25 s; recompensa 0,52083333 ZEC; halving cada 5.040.000 bloques; el próximo, bloque 6.132.390 (≈ 24-11-2028) | ZIP 218 y 259; Blockchair |
| Sprout congelado | NU7 prohíbe las operaciones v4, las únicas que gastan de Sprout. «The ability to spend Sprout funds may never be re-enabled» | ZIP 2003 |
| Comisiones | 60 % sale de la circulación y el minero cobra el 40 % (ZIP 235). Se reemite desde el bloque 8.939.664 (≈ febrero de 2031, proyección nuestra) (ZIP 237) | zips.z.cash |
| Comisiones del primer mes | 49,42 ZEC desde NU7; 29,65 a la reserva | CoinDesk Research, edición de diciembre de 2026 |
| Tarifa | Mínimo antiguo 10.000 zat (0,0001 ZEC); desde el bloque 3.590.000 (≈ 19-11-2026), 2.000 zat (0,00002 ZEC). La mediana en cadena sigue en 10.000 zat | ZIP 317 y 2009; Blockchair |
| Ceremonias | Sprout: seis participantes; «John Dobbertin» era Edward Snowden (27-04-2022). Sapling: 87 aportaciones en la fase 1 y más de 90 en la 2 | zodl.com (entradas antiguas de ECC); nota de prensa de Zcash Media |
| Fallo de 2018 | Ariel Gabizon, 01-03-2018; arreglado con Sapling; público el 05-02-2019 | zodl.com |
| Reparto del bloque | ZIP 1014 (7/5/8 %), ZIP 1015 (8 % becas + 12 % hucha, desde nov. 2024), ZIP 1016 y 271 (fondo de los poseedores, desde NU6.1; voto trimestral, 420.000 ZEC y mayoría simple) | zips.z.cash |
| Fondo de los poseedores | 152.359 ZEC; siguiente votación, 17-12-2026 | openzcash.org/zec-observatory; foro de Zcash |
| NU7.1 | Consultas del 16 al 30-11-2026: 8 % de las becas a una hucha y bloques de 20 s. Acuerdo declarado el 01-12-2026; sin fecha; mineros en contra (Foundry) | zfnd.org/zcap-polling-results-nu7-1; foro |
| Organizaciones | El equipo de ECC salió en enero de 2026 y fundó ZODL; Zashi pasa a llamarse Zodl (16-02-2026). zcashd dejó de funcionar el 18-07-2026 | zodl.com; documentación de zcashd |
| Carteras que blindan por defecto | Zodl, Vizor, Edge, Zingo, Keystone, Unstoppable, zecd | z.cash/wallets, 08-12-2026 |
| Retiradas de Kraken | Solo a direcciones «t» | Ayuda de Kraken, actualizada el 21-10-2026 |
| Cotiza en euros | Kraken (ZEC/EUR), Bitstamp (ZEC/EUR), OKX Europa (ZEC-EUR) | API públicas de cada una, 08-12-2026 |
| Bit2Me | Retiró ZEC: negociable hasta el 21-04-2025 | Blog de Bit2Me, 20-03-2025 |
| Norma europea | Art. 79 (prohibición a entidades), art. 2.1.25 (definición: «systematically or optionally»), art. 90 (desde el 10-07-2027) | Reglamento (UE) 2024/1624, texto del DOUE |
| MiCA en España | Fin del periodo transitorio: 1 de julio de 2026 | Página MiCA de la CNMV |
| Binance 2023 / OKX 2024 | Binance rectificó el 26-06-2023 (ZEC se quedó). OKX retiró los pares el 05-01-2024; hoy vuelve a listarlo | The Block; ayuda de OKX; API de OKX Europa |
| Fondos cotizados | Grayscale ZCSH, NYSE Arca, desde el 25-08-2026. 21Shares (CH1608218801, Euronext, 22-09-2026, 2,5 %). CoinShares (GB00BNRRG954, Euronext París, 28-10-2026, 1,5 %) | SEC (EDGAR); fichas de los emisores |
| Hacienda | Permuta: V0999-18. FIFO: V1604-18 (por resúmenes). Tramos del ahorro: 19 % hasta 6.000 € | DGT; fuentes secundarias para los tramos |
| DAC8 | En vigor en la UE desde el 01-01-2026; España sin transponer (el proyecto decayó con la disolución de las Cortes); dictamen motivado del 19-11-2026 | Comisión Europea; prensa para lo de España |
| Precios de 2026 | 197,12 $ (08-03), 620,93 → 362,16 $ (del 4 al 7 de junio), 1.653,12 $ (27-09) | CoinGecko, cierres diarios |
| Cypherpunk | 341.858,75 ZEC | Nota de resultados del 16-11-2026 |

## Lo que se quitó o se corrigió del borrador

- **La norma europea.** El borrador decía que estaba abierto si ZEC cuenta como «moneda que refuerza el anonimato». La definición del reglamento incluye las que ocultan «de forma opcional»: describe a Zcash. Lo abierto es si una plataforma que solo usa direcciones transparentes cumple.
- **DAC8.** Decía que los exchanges ya envían los datos a Hacienda desde 2026. España no la ha transpuesto.
- **«Dos fallos en ocho años»** pasa a diez (2016-2026).
- **Sprout:** «la propuesta deja abierta la posibilidad de devolver el acceso» se cambia por lo que dice el ZIP 2003: quizá no vuelva nunca.
- **Porcentaje blindado:** del 28,9 % (14-11) al 29,1 % (08-12), y se añade que lleva un año sin crecer.
- **Precio:** de «rondaba los 880» a 768 $; se añaden el mínimo y el máximo del año.
- **Grayscale:** de 596.000 ZEC (septiembre) a 558.099 (4 de diciembre).
- **Quién mantiene Zcash:** se cuenta la salida del equipo de Electric Coin Company y el fin de zcashd.
- Lo nuevo: el paso a paso, la cuenta de la emisión diaria, dónde cotiza en euros, los productos cotizados europeos, NU7.1, las tres ideas equivocadas y las preguntas frecuentes.

## Solo por prensa o sin comprobar: dicho con cautela o fuera de la guía

- **ZEC del fondo de Grayscale (558.099, 04-12-2026):** prensa que cita sus datos; la web de Grayscale no cargó. La guía lo dice así en la fuente.
- **Shielded Labs y la criptografía poscuántica «en 2027»:** solo prensa. La guía dice «trabaja para tenerlo en 2027».
- **OKX volvió a listar ZEC a finales de 2025:** prensa, más su API de hoy.
- **Minería con ASIC desde 2018:** conocimiento general, sin fuente primaria leída.
- **Modelo 721 y la cartera propia:** la página de la AEAT habla de monedas custodiadas por terceros en el extranjero; el umbral de 50.000 € no se cita en la guía.
- **Que blindar no tributa:** no hay consulta de la DGT sobre traspasos entre direcciones propias ni sobre monedas de privacidad. Se dice como criterio general.
- **Fuera:** la encuesta sobre seguridad cuántica cerrada el 08-12-2026 (solo prensa), la situación de Binance en España (solo prensa), SwissBorg (solo prensa), el máximo histórico de CoinGecko (3.191,93 $ el día del lanzamiento: un artefacto) y el estado MiCA de cada plataforma, que no se miró en el registro: por eso la guía manda a comprobarlo en la CNMV.
