# Hoja de datos · guía «Qué es Uniswap»

Revisión a fondo del borrador del 14-11-2026, hecha el 19-12-2026 con el método de `/admin/guias-instrucciones` § «Revisar una guía a fondo». Cada cifra se leyó ese día en su fuente. Lo que caduca está apuntado también en la cabecera de `src/app/guias/uniswap/page.tsx`.

## Confirmado en fuente primaria

| Dato | Valor | Fuente |
|---|---|---|
| Volumen | 55.878 M$ en 30 días; 1.332 M$ en 24 h; 4,10 billones desde 2018; 50 redes | API de DefiLlama, 19-12-2026 |
| Valor depositado | 2.600 M$ (DefiLlama); en la propia web, 2.054 M€: v2 342, v3 1.049 y v4 664 M€ | API de DefiLlama; app.uniswap.org/explore |
| Unichain y Base | 18,1 M$ y 3.968 M$ depositados | API de DefiLlama |
| UNI emitidos | 1.000.000.000 exactos | Contrato de UNI en Ethereum (`totalSupply`), por RPC |
| UNI quemados | 116,03 M en la dirección 0x…dEaD (11,6 %); a mediados de noviembre, unos 114 M | Contrato de UNI (`balanceOf`), por RPC |
| Precio de UNI | 4,24 € · 4,52 $; puesto 29; capitalización 2.566 M€; en circulación 605,7 M | CoinGecko API |
| Máximo histórico | 37,37 € (02-05-2021): −88,7 %; un año, −14,7 %; 30 días, −9,3 % | CoinGecko |
| UNIfication | 125.342.017 votos a favor, quórum de 40 M; ejecutada el 29-12-2025 | Web de gobernanza (vote.uniswapfoundation.org, propuesta 93) |
| Propuesta 100 | Ejecutada el 27-07-2026: comisiones de parte de los fondos v4 en siete redes | Prensa (Phemex), heredado del borrador con The Block |
| UNI con euros | Kraken, Bitvavo y Bit2Me | API de cada plataforma |

## Capturas en la guía

- `votacion-unification`: el resultado de la votación en la web de gobernanza.
- `blog-unification`: el artículo de Uniswap Labs del 10-11-2025.
- `uniswap-explorar`: volumen del día y dinero depositado por versión en la web de Uniswap.
- **No se pudieron capturar**: DefiLlama y Etherscan (control antibots).

## Lo que se quitó o se corrigió del borrador

- **Volumen de 30 días**: de 63.000 a 55.878 M$. **Valor depositado**: de 3.200 a 2.600 M$.
- **Unichain**: de 23 a 18 M$; Base, de «más de 5.000» a 3.968 M$.
- **UNI quemados**: de 114 a 116 M.
- **UNIfication**: se añade la ejecución del 29-12-2025 y su recuento, con captura.
- **Precio de UNI**: nuevo, con cifras.
- **España**: dónde comprar UNI con euros.

## Solo por prensa o sin comprobar: dicho con cautela

- **El 99,9 % de los votos**: The Block, heredado; la captura enseña los votos a favor y el quórum.
- **Despliegue del fee switch por redes**: The Block (julio de 2026) y Phemex.
- **Consulta V0648-24 de la DGT**: heredada del borrador.
