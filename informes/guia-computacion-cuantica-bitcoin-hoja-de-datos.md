# Hoja de datos · guía «Computación cuántica y Bitcoin»

Contraste del documento del admin (guion del vídeo) con sus fuentes, hecho el 5-6 de diciembre de 2026. Los precios se releen el día en que se escriba la guía.

## Confirmado

| Dato | Fuente |
|---|---|
| Aviso de la NSA «Immediate Actions to Push Toward Post-Quantum», miércoles 2-12-2026 (una fuente lo fecha el 1). Manda inventariar las curvas elípticas que no sean P-384 o P-521. No dice que nada esté roto ni nombra secp256k1 | https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/ |
| Declaración conjunta ONCD + NSA + CISA: los avances «do not present an immediate and widespread threat» | https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/ |
| Rob Joyce: «This is a strategic call to arms. It is not a tactical emergency.» (falta su publicación original; la fuente enlaza un reenvío) | news.bitcoin.com |
| FT, 3-12: según dos fuentes, los hallazgos de OpenAI y Anthropic no comprometen RSA-2048 | https://www.ft.com/content/319cf763-44ce-4597-bfd6-518d73038f39 |
| NYT, 3-12: la NSA pidió a OpenAI y Anthropic limitar su investigación en criptografía a un equipo pequeño coordinado con la agencia | https://www.nytimes.com/2026/12/03/us/cybersecurity-encryption-ai-nsa.html |
| Trabajo de Anthropic del 30-11: ataque teórico a estándares poscuánticos de retículos (se citan ML-KEM y ML-DSA); no toca RSA ni Bitcoin | Tom's Hardware vía SiliconReport; Decrypt |
| Ocho tecnológicas (OpenAI, Anthropic, Google, Microsoft…) pidieron acelerar la migración | Decrypt |
| Bitcoin firma con curva elíptica secp256k1 (ECDSA y Schnorr), no con RSA | Decrypt; Cryptobriefing |
| Valsorda: leyendo el aviso entre líneas, las curvas de 256 bits están probablemente rotas o mucho más débiles (paráfrasis; falta su texto) | Cryptobriefing |
| Google Quantum AI, 31-3-2026: menos de 500.000 cúbits físicos y unos minutos para ECDLP-256 (unos 1.200-1.450 cúbits lógicos), 20 veces menos que la estimación anterior | https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/ |
| Unos 6,9 M de BTC con la clave pública ya visible; la cifra sale del trabajo de Google (CoinDesk, 25-4-2026). Glassnode y Bitcoin Magazine avisan: expuesto no es perdido | https://www.coindesk.com/tech/2026/04/25/clock-is-ticking-for-bitcoin-to-prevent-quantum-threat-as-it-could-drain-6-9-million-btc-including-satoshi-s · https://insights.glassnode.com/measuring-bitcoins-quantum-exposed-supply/ |
| Declaración del 3-12 de nueve colaboradores de Bitcoin (Pieter Wuille, Matt Corallo, Murch y seis más), a título individual: borradores antes de fin de enero de 2027 (esquema de firma, integración en Script, un tipo de salida nuevo). Es plazo de propuestas, no de activación | https://stacker.news/items/1625094 (no Delving Bitcoin) |
| BIP 360 (P2MR) y BIP 361 («Post Quantum Migration and Legacy Signature Sunset»): restringe el gasto con firmas antiguas cinco años después de activarse | https://github.com/bitcoin/bips |
| Adam Back: el aviso no trae nada nuevo sobre las curvas de 256 bits (la tabla es de 2016). Nic Carter: Bitcoin va por detrás y la amenaza puede llegar entre 2028 y 2033 | BeInCrypto; CoinMarketCap Academy (faltan sus publicaciones originales) |
| Solana (3-12): activos protegidos con criptografía poscuántica al acabar el primer trimestre de 2027; Falcon-512, ML-DSA-44, SLH-DSA-128s; Ed25519-PoKoS (experimental); Transaction v1 desde el 15-9-2026 (1.232 → 4.096 bytes); Quantumglow a finales de 2027; 18.500 op/s en un clúster de pruebas el 11-10-2026 | https://solana.com/news/solana-is-going-post-quantum · https://x.com/solana/status/2128392754850054634 |
| Ripple (Garlinghouse, 3-12): adelanta de 2028 a prioridad de 2027 | CoinDesk 4-12-2026 |
| Google migra en 2029 (Heather Adkins al FT) | Decrypt |
| BTC (CoinGecko, por horas): 59.968 $ el 2-12 a las 12:00 UTC; mínimo 41.334 $ el 5-12 a las 13:00 UTC (−31 %); 43.266 $ el 5-12 a las 22:47 UTC | api.coingecko.com |
| QRL +93 % en 7 días (puesto 176, 138 M$), QANX +78 % (532, 27 M$), QTC +127 % (590, 24 M$), a 5-12 | api.coingecko.com |
| QRL funciona desde junio de 2018; su 2.0 (Zond) sigue sin fecha | https://www.theqrl.org/2/ |

## Sin confirmar en ninguna fuente leída (fuera de la guía salvo que aparezca la fuente)

- El rumor del 29-11 y la frase de Elon Musk.
- «4 trabajos», «modelos no públicos» y la escala «galáctica» (Cloudflare).
- Mark Chen (The Information).
- Los 1.400 M$ liquidados el 3-12 y las acciones de Coinbase, Strategy y Cloudflare.
- Brian Armstrong («código rojo»), Michael Saylor y Jameson Lopp.
- Ethereum «hacia 2029» y Cloudflare «de 2029 a 2027».
- Amazon y Apple entre las firmantes.

## Corregido respecto al documento

- «Martes 2» → miércoles 2 de diciembre.
- El −14 % del jueves 3 es de máximo a mínimo dentro del día; de apertura a cierre fue cerca del −9 %.
- «Bloquear las monedas no mudadas» → BIP 361 restringe gastar con firmas antiguas, cinco años después de activarse.
- «Desarrolladores de Bitcoin Core en Delving Bitcoin» → colaboradores que firman a título individual, en Stacker News.
- La cita conjunta es «immediate and widespread threat», y la firman las tres agencias.
