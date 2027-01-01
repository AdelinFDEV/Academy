# GUÍAS PENDIENTES — lo que queremos lanzar

Aquí se apuntan las **guías que queremos hacer en el futuro**: el tema, la búsqueda que queremos ganar y qué le resuelve al lector. Cómo se monta una guía no está aquí: la fuente de verdad es el panel `/admin/guias-instrucciones`, y la auditoría SEO, [`AUDITORIA-SEO.md`](./AUDITORIA-SEO.md).

**Cómo se usa:**

- Una idea entra aquí cuando el admin la quiere tener en cuenta, aunque no tenga fecha.
- Cuando se empieza a montar, **se mueve a `TAREAS.md`** y **se borra de aquí** en el mismo commit. Lo publicado no se queda en esta lista.
- Todas las guías son **gratuitas** (desde el 31-10-2026). Una guía nueva lleva su `[slug].css`, su alta en `GUIDES` y la auditoría SEO, y no se publica sin el «sí» del admin.

Para ver las que ya existen:

```bash
grep -h '  slug: "' src/lib/guides.ts
```

---

## Formato de cada idea

```
### Título de trabajo

| | |
|---|---|
| **Búsqueda objetivo** | la consulta que queremos ganar en Google |
| **Para quién** | |
| **Qué le resuelve** | |
| **Enlaza con** | cursos, guías y fichas del diccionario relacionados |

Notas: rivales que ya la cubren, el hueco que dejan, datos que hay que comprobar.
```

---

## Criptomonedas por explicar — top 50 de CoinGecko

Una guía por moneda, poco a poco, como las de Worldcoin, Render, Hyperliquid y XRP. La lista sale del **top 50 por capitalización de CoinGecko a 13-11-2026**, quitando lo que no toca explicar. El ranking cambia cada día: antes de empezar una, se vuelve a mirar.

```bash
curl -s "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50"   | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>JSON.parse(d).forEach(c=>console.log(c.market_cap_rank,c.symbol.toUpperCase(),c.name)))"
```

**No queda ninguna pendiente** de las que cerró el admin: las últimas se hicieron el 27-12-2026 y están en `BORRADORES`. Si quiere seguir, las siguientes candidatas son las de aquí abajo.

### Para más adelante: del puesto 50 al 100 (CoinGecko, 15-11-2026)

Mismo criterio que la primera: fuera estables, tokens de exchange, memes (salvo las tres de la categoría «Meme coins»: Dogecoin, Shiba Inu y Pepe) y activos tradicionales tokenizados. Para ver el tramo, el comando de arriba con `per_page=100`. **El puesto es el de ese día** y cambia: antes de empezar una, se vuelve a mirar, y si la moneda ha caído mucho o el proyecto ha cambiado, se decide con el admin si sigue mereciendo guía.

Se guardan por si el admin quiere seguir después.

| Puesto | Proyecto | Símbolo | Qué es, en una línea | Nota |
|---|---|---|---|---|
| 54 | World Liberty Financial | WLFI | Token de gobierno del proyecto DeFi de la familia Trump, emisor de la estable USD1 | Tema político: datos y fuentes con cuidado; sin opinión |

**Fuera de este tramo, y por qué** (el mismo criterio de abajo):

- **Bitway (BTW):** descartada por el admin el 27-12-2026. Había caído un 87 % desde su récord del 12-12-2026, con acusaciones públicas sin probar de manipulación, y estaba en el puesto 100.
- **Ya tienen guía o borrador:** Aave (51), Ethena (52), Worldcoin (70) y Render (79).
- **Estables:** USDD, BFUSD, USDGO, Open USD, GHO, Usual USD, EURC, TrueUSD y YLDS.
- **Tokens de exchange:** HTX DAO, Bitget Token, KuCoin y Gate.
- **Plataforma centralizada:** NEXO, la moneda de la casa de un servicio de préstamos y compraventa. Fuera por el mismo motivo que los exchanges (decidido por el admin el 15-11-2026).
- **Descartada tras comprobarla (27-12-2026):** Pieverse. Tiene producto (asistentes de IA en aplicaciones de chat), pero su token no hace falta para usarlo, no publica usuarios ni ingresos y ha cambiado de rumbo varias veces.
- **Activos tradicionales tokenizados:** Invesco USTB y Janus Henderson JAAA (fondos de deuda). Irían en la guía única sobre tokenización.

Asomaban justo detrás del 100, por si el ranking se mueve: Ether.fi y Flare.

**Fuera de la lista, y por qué:**

- **Ya explicadas en la web**: XRP y Hyperliquid (tienen guía) y Bitcoin (guía publicada el 27-12-2026 y curso *Bitcoin y DCA*).
- **Hechas el 27-12-2026, en `BORRADORES`**: Ondo, Polkadot, Arbitrum, Polygon, Kaspa y Pi Network; y después Dogecoin, Shiba Inu, Pepe, Venice, JUST, Morpho, Pump.fun, Sky, Aster, Algorand, Internet Computer y Ethereum Classic; y, del puesto 61 al 100, Jupiter, PancakeSwap, Cosmos, Starknet, Midnight, Mantle, Lighter, Pearl, Injective, XDC Network y Beldex; y, por último, LayerZero, Dash, Filecoin, VeChain, Stacks, Pyth Network y Aptos. De ellas, el 01-01-2027 se publicaron Kaspa, Venice, VeChain, Cosmos, Pump.fun, Starknet, Ondo, LayerZero, Injective, JUST, Pearl, Polygon, Polkadot, PancakeSwap y Jupiter.
- **Estables**: USDT, USDC, USDS, USDe, DAI, USD1, RLUSD, PYUSD, USDG y USDF. Se explican en el curso *DeFi y stablecoins*, no una a una.
- **Tokens de exchange** (decidido por el admin el 13-11-2026): LEO Token, WhiteBIT Coin, Cronos y OKB. BNB es la única excepción y está en la lista. Son la moneda de la casa de un exchange; se explican, si hace falta, dentro de lo que cuenta de cada exchange, no como guía propia.
- **Memes**: MemeCore (una red hecha para memes, que CoinGecko clasifica como meme). Dogecoin, Shiba Inu y Pepe sí tienen guía, en su categoría «Meme coins».
- **Activos tradicionales tokenizados**, que no son una criptomoneda propia sino un activo de fuera envuelto en un token: Figure HELOC (préstamos hipotecarios), Tether Gold y PAX Gold (oro), Ondo USDY y Circle USYC (deuda del Tesoro de EE. UU.) y Spiko Amundi (un fondo monetario en euros). Si interesan, darían para **una sola guía** sobre la tokenización de activos.

**Hechas el 13-11-2026, también en `BORRADORES`:** Ethereum, Solana, Cardano, Chainlink, BNB, TRON, Monero y Stellar.

---

## Otras ideas

Salen de repasar los cursos (13-11-2026): temas que encajan mejor como guía que como curso. Sin búsqueda objetivo todavía; se fija con la Fase 0 de la auditoría SEO al empezar.

### Staking: de dónde sale lo que te pagan

| | |
|---|---|
| **Búsqueda objetivo** | por decidir (algo como «qué es el staking») |
| **Para quién** | Quien ve un porcentaje anual en su exchange o en su cartera y se pregunta si es verdad |
| **Qué le resuelve** | De dónde sale el dinero, cuánto queda al descontar la emisión y la comisión, qué puede salir mal y cómo tributa en España |
| **Enlaza con** | curso *DeFi y stablecoins* (lección 4.3, «De dónde sale el rendimiento»), curso *Fiscalidad* (lección 3.1), la ficha `staking` y las guías de las redes que lo tienen |

Notas: las guías de cada red ya cuentan su propio staking con cifras. Esta explica el mecanismo y compara redes; antes de escribirla, mirar que no compita en Google con ellas ni con la ficha.

### Qué pasa con tus criptomonedas si te pasa algo

| | |
|---|---|
| **Búsqueda objetivo** | por decidir (algo como «herencia criptomonedas») |
| **Para quién** | Quien guarda sus criptomonedas en una cartera propia |
| **Qué le resuelve** | Cómo dejar un plan para que su familia pueda recuperarlas sin entregarle hoy sus claves |
| **Enlaza con** | curso *Seguridad cripto* (lección 3.3, «Passphrase y herencia»), fichas `seed-phrase` y `clave-privada` |

Notas: el curso lo toca en una lección; aquí se desarrolla entero. Ojo con la parte legal de la herencia, que depende del país: se explica el plan práctico y se remite a un profesional para lo jurídico.

### MiCA: qué protege al inversor y qué no

| | |
|---|---|
| **Búsqueda objetivo** | por decidir (algo como «qué es MiCA») |
| **Para quién** | Quien compra en un exchange y quiere saber si está protegido |
| **Qué le resuelve** | Qué cambia con el reglamento europeo, cómo comprobar si un exchange está autorizado y qué riesgos siguen siendo suyos |
| **Enlaza con** | la idea de curso «Tu primera compra de cripto» (`CURSOS-PENDIENTES.md`), curso *Seguridad cripto* |

Notas: tema muy regulatorio y que cambia; cada dato, con la fuente oficial (EUR-Lex, ESMA, CNMV) y su fecha.

### Dónde guardar criptomonedas de forma segura

| | |
|---|---|
| **Búsqueda objetivo** | «dónde guardar criptomonedas de forma segura» (también «wallet fría o caliente», «es seguro Binance / Coinbase») |
| **Para quién** | Quien acaba de comprar y las tiene en el exchange |
| **Qué le resuelve** | Exchange, cartera en el móvil o cartera fría: qué puede fallar en cada una y cuándo compensa cambiar |
| **Enlaza con** | curso *Seguridad cripto*, fichas `cold-wallet` y `seed-phrase`, y las ideas de herencia y MiCA |

Notas: idea del 28-12-2026, sacada de las búsquedas reales. Los primeros resultados son de empresas que venden carteras o de exchanges: el hueco es una respuesta sin nada que vender.

### Cómo saber si una criptomoneda es una estafa, y qué hacer si te han estafado

| | |
|---|---|
| **Búsqueda objetivo** | «cómo saber si una criptomoneda es una estafa» (también «me han estafado con criptomonedas», «cómo recuperar criptomonedas robadas») |
| **Para quién** | Quien duda antes de comprar, y quien ya ha perdido dinero y busca ayuda |
| **Qué le resuelve** | Qué comprobar antes; y si ya ha pasado, dónde denunciar y por qué «recuperar tu dinero» suele ser una segunda estafa |
| **Enlaza con** | curso *Seguridad cripto*, curso *CoinMarketCap y CoinGecko* |

Notas: idea del 28-12-2026, sacada de las búsquedas reales. Pueden ser dos guías: se decide con la Fase 1. Fuentes: CNMV, Banco de España, INCIBE y Policía.

### Cómo invertir en bitcoin en España poco a poco

| | |
|---|---|
| **Búsqueda objetivo** | «cómo invertir en bitcoin en España» (también «cuánto invertir en bitcoin», «dca bitcoin») |
| **Para quién** | Quien quiere empezar y no sabe con cuánto, dónde ni cada cuánto |
| **Qué le resuelve** | Los pasos, cuánto cuesta cada forma de comprar, la compra periódica con los años malos incluidos y qué paga a Hacienda |
| **Enlaza con** | guía de Bitcoin, curso *Bitcoin y DCA*, ficha `dca`, Portfolio Adelin |

Notas: idea del 28-12-2026, sacada de las búsquedas reales. Mirar que no compita en Google con la guía de Bitcoin ni con la ficha del curso. Sin recomendar cuánto poner.
