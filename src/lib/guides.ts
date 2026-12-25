/**
 * Una guía. Desde el 31-10-2026 TODAS se leen enteras sin cuenta ni pago; lo
 * único que pide una cuenta gratuita es su quiz (`GuideQuizCuenta`), porque
 * guarda el resultado y desbloquea el logro.
 */
export interface GuideMeta {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  /**
   * De qué va, en una frase de 72 caracteres como mucho: la que sale en las
   * filas de la portada (GuiasInicio). Dice qué vas a entender, no repite
   * «Qué es X», y solo lo que la guía cuenta. Sin él, sale `description`.
   */
  gancho?: string;
  difficulty: "básico" | "intermedio" | "avanzado";
  sections: number;
  badge: string;
  badgeId: string;
  readTime: string;
  color: string;
  topics: string[];
  tags: string[];
  /**
   * Foto de portada, en `public/` (p. ej. `/guias/xrp.webp`). WebP a 1.600 px
   * de ancho y calidad 82, como toda portada. Sin ella, las tarjetas pintan
   * el color de la guía con su título corto.
   */
  portada?: string;
  /**
   * Cuánto se acerca la portada en las miniaturas cuadradas, que enseñan solo
   * el dibujo de la derecha (de serie, 1.06). Se sube cuando por la izquierda
   * asoma un trozo del rótulo.
   */
  encuadre?: number;
  /** Tiene su propio `opengraph-image.tsx` en su carpeta. */
  imagenPropia?: boolean;
  /**
   * Día en que el admin la publicó («AAAA-MM-DD»). **Obligatorio en toda guía
   * que se asciende desde `BORRADORES`**: es lo que la ordena frente a los
   * borradores publicados que aún no han ascendido (`guiasVisibles`). Sin él
   * quedaba por detrás de todos ellos aunque fuera la última: pasó el
   * 06-12-2026, con Cardano por delante de la guía de computación cuántica.
   * Las guías anteriores a /admin/acciones no lo llevan y van primero, en el
   * orden del array. `npm run check` vigila que no se olvide.
   */
  publicadaEl?: string;
}

// En orden cronológico: la más antigua primero. Quién es «la más reciente» lo
// decide `guiasVisibles` (src/lib/guiasVisibles.ts), que mezcla este array con
// los borradores ya publicados y los ordena por su fecha de publicación.
export const GUIDES: GuideMeta[] = [
  {
    slug: "que-es-la-blockchain",
    title: "¿Qué es la blockchain?",
    shortTitle: "Blockchain",
    description: "De Satoshi al presente: historia, funcionamiento, estado actual y amenaza cuántica.",
    gancho: "De Satoshi a hoy: qué es, cómo funciona y qué la amenaza.",
    difficulty: "básico",
    sections: 8,
    badge: "Arquitecto de Cadenas",
    badgeId: "guide-blockchain",
    readTime: "25 min",
    color: "#e6b455",
    topics: ["Origen e historia", "Cómo funciona", "Estado actual 2026", "Amenaza cuántica"],
    tags: ["EXPLICACIONES"],
    portada: "/guias/que-es-la-blockchain-cuaderno.webp",
  },
  {
    slug: "worldcoin",
    title: "¿Qué es Worldcoin? La criptomoneda que escanea tu iris",
    shortTitle: "Worldcoin",
    description: "El proyecto de Sam Altman que reparte criptomoneda a cambio de escanear tu iris: cómo funciona el Orb, qué es World ID y por qué ha sido prohibido en varios países.",
    gancho: "Por qué te dan criptomonedas por escanear el iris, y quién lo prohíbe.",
    difficulty: "intermedio",
    sections: 8,
    badge: "Prueba de Humanidad",
    badgeId: "guide-worldcoin",
    readTime: "18 min",
    color: "#e6b455",
    topics: ["El Orb y World ID", "Proof of Personhood", "Tokenomics de WLD", "Controversias y prohibiciones"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/worldcoin-cuaderno.webp",
    encuadre: 1.1,
  },
  {
    slug: "render",
    title: "¿Qué es Render (RENDER)? La red que alquila la potencia de tu GPU",
    shortTitle: "Render",
    description: "El proyecto que conecta a artistas 3D con GPUs ociosas de todo el mundo: cómo funciona el renderizado descentralizado, su tokenomics Burn-and-Mint, la migración a Solana y por qué es la estrella del sector DePIN.",
    gancho: "Cómo se alquilan tarjetas gráficas paradas a artistas 3D.",
    difficulty: "intermedio",
    sections: 8,
    badge: "Nodo Verificado",
    badgeId: "guide-render",
    readTime: "18 min",
    color: "#e6b455",
    topics: ["GPUs ociosas en red", "Proof of Render", "Burn-and-Mint Equilibrium", "DePIN e IA"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/render-cuaderno.webp",
    encuadre: 1.16,
  },
  {
    slug: "hyperliquid",
    title: "¿Qué es Hyperliquid? El exchange de perpetuos que vive on-chain",
    shortTitle: "Hyperliquid",
    description: "El DEX de perpetuos que corre sobre su propia blockchain con un libro de órdenes 100% on-chain: cómo logra velocidad de exchange centralizado sin custodia, qué son HyperBFT y HyperEVM, el vault HLP y el token HYPE del airdrop sin fondos de inversores.",
    gancho: "Un exchange de futuros que funciona dentro de su propia blockchain.",
    difficulty: "intermedio",
    sections: 8,
    badge: "Maestro del Libro de Órdenes",
    badgeId: "guide-hyperliquid",
    readTime: "20 min",
    color: "#e6b455",
    topics: ["Libro de órdenes on-chain", "HyperBFT y HyperEVM", "El vault HLP", "Token HYPE y buybacks"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/hyperliquid-cuaderno.webp",
    encuadre: 1.2,
  },
  {
    slug: "xrp",
    title: "¿Qué es XRP y Ripple? El activo puente para pagos globales",
    shortTitle: "XRP y Ripple",
    description: "XRP, Ripple y el XRP Ledger explicados a fondo: la diferencia entre la empresa y el activo, cómo funciona el consenso sin minería del XRPL (RPCA y la UNL), su papel como moneda puente en pagos internacionales, el juicio con la SEC, el escrow y los riesgos de centralización. Con simulador de consenso, quiz y logro.",
    gancho: "Qué separa a Ripple de XRP, y qué pasó en el juicio con la SEC.",
    difficulty: "avanzado",
    sections: 8,
    badge: "Validador de Confianza",
    badgeId: "guide-xrp",
    readTime: "22 min",
    color: "#e6b455",
    topics: ["Ripple vs XRP vs XRPL", "Consenso sin minería (RPCA/UNL)", "Moneda puente y ODL", "El caso SEC y el escrow"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/xrp-cuaderno.webp",
    encuadre: 1.22,
  },
  {
    slug: "fiscalidad-cripto-espana",
    title: "Fiscalidad cripto en España: modelo 721, staking, FIFO y ganancias",
    shortTitle: "Fiscalidad cripto",
    description: "Qué tributa y qué no, el método FIFO obligatorio, la escala del ahorro del 19% al 30%, cómo declarar staking, airdrops y minería, el modelo 721 de criptomonedas en el extranjero, el Impuesto sobre el Patrimonio y la compensación de pérdidas. Con simulador FIFO y calculadora de impuestos por tramos.",
    gancho: "Qué se declara, cuánto se paga y cómo se calcula con FIFO.",
    difficulty: "avanzado",
    sections: 9,
    badge: "Cuentas Claras",
    badgeId: "guide-fiscalidad-cripto",
    readTime: "28 min",
    color: "#e6b455",
    topics: ["Hechos imponibles", "FIFO y tramos del ahorro", "Staking, airdrops y minería", "Modelo 721 y Patrimonio"],
    tags: ["EXPLICACIONES"],
    portada: "/guias/fiscalidad-cripto-espana-cuaderno.webp",
    encuadre: 1.22,
    imagenPropia: true,
  },
  {
    slug: "como-hacer-un-diario-de-trading",
    title: "Cómo hacer un diario de trading",
    shortTitle: "Diario de trading",
    description: "Qué apuntar en cada operación, las cuatro cifras que dicen si tu método gana dinero, cómo registrar las emociones y la rutina para revisarlo. Con calculadora de R y esperanza.",
    gancho: "Qué apuntar en cada operación para saber si tu método gana dinero.",
    difficulty: "básico",
    sections: 8,
    badge: "Bitácora al Día",
    badgeId: "guide-diario-trading",
    readTime: "16 min",
    color: "#e6b455",
    topics: ["Qué apuntar", "Win rate, R y esperanza", "Emociones", "Rutina de revisión"],
    tags: ["EXPLICACIONES"],
    portada: "/guias/como-hacer-un-diario-de-trading-cuaderno.webp",
  },
  {
    slug: "ethereum",
    title: "Qué es Ethereum y cómo funciona",
    shortTitle: "Ethereum",
    description: "Ethereum sin jerga: qué son los contratos inteligentes, cuánto cuesta el gas con una calculadora, cómo funciona el staking, por qué existen las capas 2 y los tres errores que más dinero cuestan.",
    gancho: "Contratos inteligentes, comisiones y los tres errores más caros.",
    difficulty: "básico",
    sections: 9,
    badge: "Ordenador Mundial",
    badgeId: "guide-ethereum",
    readTime: "14 min",
    color: "#e6b455",
    topics: ["Contratos inteligentes", "El gas, con números", "Staking y capas 2", "Errores caros"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/ethereum-cuaderno.webp",
    encuadre: 1.25,
  },
  {
    slug: "solana",
    title: "Qué es Solana y qué ha pagado por ser tan rápida",
    shortTitle: "Solana",
    description: "Por qué Solana es tan rápida y barata, lo que cuesta de verdad usarla, las seis caídas de la red con fecha y causa, cuánto rinde el staking de SOL descontando la inflación y sus riesgos.",
    gancho: "Por qué es tan rápida y barata, y qué le ha costado serlo.",
    difficulty: "intermedio",
    sections: 9,
    badge: "A Contrarreloj",
    badgeId: "guide-solana",
    readTime: "13 min",
    color: "#e6b455",
    topics: ["Por qué es tan rápida", "Comisiones y depósitos", "Las caídas, una a una", "El staking de SOL"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/solana-cuaderno.webp",
    encuadre: 1.14,
  },
  {
    slug: "cardano",
    title: "Qué es Cardano (ADA) y cuánto rinde su staking",
    shortTitle: "Cardano",
    description: "Cardano y ADA explicados con las preguntas que se hace la gente: por qué avanza despacio, cuánto rinde de verdad el staking con calculadora, cómo delegar y elegir pool, qué paga a Hacienda y qué se le critica.",
    gancho: "Por qué avanza despacio y cuánto rinde de verdad su staking.",
    difficulty: "básico",
    sections: 10,
    badge: "Delegador Paciente",
    badgeId: "guide-cardano",
    readTime: "17 min",
    color: "#e6b455",
    topics: ["Por qué va despacio", "Cuánto rinde el staking", "Cómo delegar y elegir pool", "Hacienda y riesgos"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/cardano-cuaderno.webp",
    publicadaEl: "2026-12-03",
  },
  {
    slug: "computacion-cuantica-bitcoin",
    title: "Computación cuántica y Bitcoin: ¿puede romper su criptografía?",
    shortTitle: "Cuántica y Bitcoin",
    description: "Qué puede romper un ordenador cuántico en Bitcoin y qué no: el aviso de la NSA de diciembre de 2026 separando hecho de rumor, qué direcciones están expuestas, las fechas de cada red y qué hacer tú.",
    gancho: "Qué podría romper un ordenador cuántico, y qué hacer con tus bitcoin.",
    difficulty: "intermedio",
    sections: 10,
    badge: "Guardián Poscuántico",
    badgeId: "guide-computacion-cuantica",
    readTime: "18 min",
    color: "#e6b455",
    topics: ["El aviso de la NSA", "Qué direcciones están expuestas", "Los plazos de cada red", "Qué hacer con tus bitcoin"],
    tags: ["EXPLICACIONES"],
    portada: "/guias/computacion-cuantica-bitcoin-cuaderno.webp",
    publicadaEl: "2026-12-06",
  },
  {
    slug: "chainlink",
    title: "Qué es Chainlink (LINK) y para qué sirve",
    shortTitle: "Chainlink",
    description: "Chainlink explicado con un solo ejemplo y datos reales de la red: cómo llega un precio a una blockchain, un simulador para engañarla, LINK, su staking leído en los contratos, Hacienda y riesgos.",
    gancho: "Cómo llega un precio real a una blockchain sin que nadie lo falsee.",
    difficulty: "intermedio",
    sections: 11,
    badge: "Mensajero Fiable",
    badgeId: "guide-chainlink",
    readTime: "17 min",
    color: "#e6b455",
    topics: ["El problema del oráculo", "Un precio, paso a paso", "LINK y su staking", "Hacienda y riesgos"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/chainlink-cuaderno.webp",
    publicadaEl: "2026-12-07",
  },
  {
    slug: "criptomonedas-poscuanticas",
    title: "Criptomonedas poscuánticas: las 5 de verdad",
    shortTitle: "Poscuánticas",
    description: "De 14 criptomonedas que se dicen resistentes a la computación cuántica, solo 5 firman así desde su primer bloque: Quantus, QRL, Abelian, Mochimo y Cellframe. Qué hace cada una, si se usa y cuánto pesa tu compra.",
    gancho: "De 14 que dicen resistir a la cuántica, solo 5 lo hacen de origen.",
    difficulty: "intermedio",
    sections: 12,
    badge: "Cinco de Catorce",
    badgeId: "guide-poscuanticas",
    readTime: "18 min",
    color: "#e6b455",
    topics: ["Qué es poscuántica de verdad", "Las cinco, una a una", "Cuál se usa", "España y riesgos"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/criptomonedas-poscuanticas-cuaderno.webp",
    publicadaEl: "2026-12-08",
  },
  {
    slug: "zcash",
    title: "Qué es Zcash (ZEC): cómo funciona y si es legal",
    shortTitle: "Zcash",
    description: "Zcash con datos de la red: qué ve un tercero en cada tipo de pago, cuánto ZEC está blindado de verdad, el fallo de Orchard de 2026, cómo usarlo paso a paso, si es legal en España y qué paga a Hacienda.",
    gancho: "Qué ve un tercero en cada pago, y cuánto ZEC es privado de verdad.",
    difficulty: "intermedio",
    sections: 11,
    badge: "Prueba Silenciosa",
    badgeId: "guide-zcash",
    readTime: "18 min",
    color: "#e6b455",
    topics: ["Transparente o blindada", "El fallo de Orchard", "21 millones y el fondo", "España y Hacienda"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/zcash-cuaderno.webp",
    encuadre: 1.13,
    publicadaEl: "2026-12-08",
  },
  {
    slug: "monero",
    title: "Qué es Monero (XMR): si es legal y rastreable",
    shortTitle: "Monero",
    description: "Monero con datos de la red: qué ve un observador en Bitcoin y qué ve en Monero, los casos reales de rastreo, por qué ya no se vende en plataformas europeas, cómo se consigue hoy desde España y qué pide Hacienda.",
    gancho: "Qué oculta, si se puede rastrear y cómo se consigue desde España.",
    difficulty: "intermedio",
    sections: 10,
    badge: "Sobre Cerrado",
    badgeId: "guide-monero",
    readTime: "17 min",
    color: "#e6b455",
    topics: ["Qué oculta y cómo", "¿Es rastreable?", "Cómo se consigue hoy", "España y Hacienda"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/monero-cuaderno.webp",
    encuadre: 1.11,
    publicadaEl: "2026-12-08",
  },
  {
    slug: "litecoin",
    title: "Qué es Litecoin (LTC) y cuánto tarda un pago",
    shortTitle: "Litecoin",
    description: "Litecoin medido: cuánto se espera de verdad en Coinbase, Bitvavo y Kraken, por qué sus mineros viven de Dogecoin, el próximo halving, el fallo de MWEB de 2026 y qué pide Hacienda.",
    gancho: "Cuánto tarda un pago y por qué sus mineros cobran en Dogecoin.",
    difficulty: "básico",
    sections: 11,
    badge: "Plata Digital",
    badgeId: "guide-litecoin",
    readTime: "17 min",
    color: "#e6b455",
    topics: ["Litecoin frente a Bitcoin", "Un pago, medido", "El próximo halving", "El fallo de 2026"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/litecoin-cuaderno.webp",
    publicadaEl: "2026-12-16",
  },
  {
    slug: "tron",
    title: "Qué es TRON (TRX) y por qué mueve el USDT",
    shortTitle: "TRON",
    description: "TRON contada desde un envío de 500 USDT: el recibo medido en envíos reales con calculadora, por qué TRX ya no es deflacionario, quién controla la red y por qué el USDT se puede congelar.",
    gancho: "Lo que cuesta enviar USDT, y por qué te lo pueden congelar.",
    difficulty: "básico",
    sections: 11,
    badge: "Peaje Pagado",
    badgeId: "guide-tron",
    readTime: "15 min",
    color: "#e6b455",
    topics: ["La red del USDT", "El coste de un envío", "¿Se quema o se crea?", "El USDT se puede congelar"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/tron-cuaderno.webp",
    publicadaEl: "2026-12-21",
  },
  {
    slug: "near",
    title: "Qué es NEAR Protocol: cómo funciona y qué rinde",
    shortTitle: "NEAR Protocol",
    description: "Qué es NEAR Protocol, sin jerga: cuentas con nombre, sharding, el NEAR que bloquea guardar datos (con calculadora) y lo que rinde el staking de verdad.",
    gancho: "Cuentas con nombre propio y lo que rinde de verdad su staking.",
    difficulty: "intermedio",
    sections: 10,
    badge: "Nombre Propio",
    badgeId: "guide-near",
    readTime: "16 min",
    color: "#e6b455",
    topics: ["Cuentas con nombre", "Sharding", "Almacenamiento y staking", "Intents y la rebaja al 1,6 %"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/near-cuaderno.webp",
    publicadaEl: "2026-12-21",
  },
  {
    slug: "uniswap",
    title: "Qué es Uniswap (UNI) y cómo funciona por dentro",
    shortTitle: "Uniswap",
    description: "Qué es Uniswap y cómo fija el precio: la fórmula x·y=k con números, una calculadora de pérdida impermanente, el token UNI y su quema, y lo que dice Hacienda.",
    gancho: "Cómo se cambia una criptomoneda por otra sin intermediario.",
    difficulty: "intermedio",
    sections: 9,
    badge: "Producto Constante",
    badgeId: "guide-uniswap",
    readTime: "16 min",
    color: "#e6b455",
    topics: ["La fórmula x · y = k", "Liquidez y pérdida impermanente", "El token UNI y su quema", "Uniswap y Hacienda"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/uniswap-cuaderno.webp",
    publicadaEl: "2026-12-21",
  },
  {
    slug: "canton",
    title: "Qué es Canton Network (CC) y cómo funciona",
    shortTitle: "Canton Network",
    description: "Qué es Canton Network: la red de bancos donde cada parte solo ve sus contratos, cómo se emite Canton Coin (CC) sin preventa y qué puedes hacer desde España.",
    gancho: "La red de los bancos: cada uno ve solo sus propios contratos.",
    difficulty: "intermedio",
    sections: 9,
    badge: "Vista Reservada",
    badgeId: "guide-canton",
    readTime: "14 min",
    color: "#e6b455",
    topics: ["Privacidad entre partes", "El Global Synchronizer", "Cómo se emite Canton Coin", "CC desde España"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/canton-cuaderno.webp",
    publicadaEl: "2026-12-21",
  },
  {
    slug: "stellar",
    title: "Qué es Stellar (XLM) y en qué difiere de XRP",
    shortTitle: "Stellar",
    description: "Stellar de lo práctico a lo teórico: la reserva mínima con calculadora, el memo, cuántos XLM guarda la fundación, sus 5.000 millones en fondos tokenizados y sus diferencias con XRP.",
    gancho: "Qué necesitas para empezar y en qué se diferencia de XRP.",
    difficulty: "básico",
    sections: 10,
    badge: "Línea de Confianza",
    badgeId: "guide-stellar",
    readTime: "14 min",
    color: "#e6b455",
    topics: ["Tres sorpresas al empezar", "La reserva, con números", "Stellar frente a XRP", "Fondos tokenizados"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/stellar-cuaderno.webp",
    publicadaEl: "2026-12-21",
  },
  {
    slug: "sui",
    title: "Qué es Sui (SUI): cómo funciona y sus riesgos",
    shortTitle: "Sui",
    description: "Qué es Sui, la criptomoneda SUI: objetos en vez de cuentas, comisiones que te devuelven (con calculadora), zkLogin, el hackeo de Cetus y sus desbloqueos.",
    gancho: "Comisiones que te devuelven en parte y el hackeo de Cetus.",
    difficulty: "intermedio",
    sections: 10,
    badge: "Objeto Propio",
    badgeId: "guide-sui",
    readTime: "15 min",
    color: "#e6b455",
    topics: ["Objetos y Move", "Comisiones y devolución", "El caso Cetus", "Desbloqueos y staking"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/sui-cuaderno.webp",
    publicadaEl: "2026-12-21",
  },
  {
    slug: "toncoin",
    title: "Qué es Toncoin (ahora Gram), la red de Telegram",
    shortTitle: "Toncoin (Gram)",
    description: "Qué es Toncoin y por qué ahora se llama Gram: qué hacer si tenías TON, su relación con Telegram, cuánto da el staking, sus riesgos y cómo tributa en España.",
    gancho: "La red de Telegram cambia de nombre: qué hacer si tenías TON.",
    difficulty: "básico",
    sections: 9,
    badge: "Vuelta al Gram",
    badgeId: "guide-toncoin",
    readTime: "15 min",
    color: "#e6b455",
    topics: ["Cambio de nombre a Gram", "Telegram y su cartera", "Staking y dilución", "Hacienda y MiCA"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/toncoin-cuaderno.webp",
    publicadaEl: "2026-12-23",
  },
  {
    slug: "rain",
    title: "Qué es Rain crypto (RAIN) y qué riesgos tiene",
    shortTitle: "Rain",
    description: "Qué es Rain crypto (RAIN): el protocolo de mercados de predicción en Arbitrum, quién está detrás, sus cifras reales y si puedes usarlo legalmente desde España.",
    gancho: "Un mercado de predicciones: cómo funciona y si es legal en España.",
    difficulty: "intermedio",
    sections: 9,
    badge: "Paraguas Abierto",
    badgeId: "guide-rain",
    readTime: "16 min",
    color: "#e6b455",
    topics: ["Mercados de predicción", "Para qué sirve RAIN", "Las cifras, una frente a otra", "DGOJ y Hacienda"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/rain-cuaderno.webp",
    publicadaEl: "2026-12-23",
  },
  {
    slug: "aave",
    title: "Qué es Aave (AAVE) y cómo funciona un préstamo",
    shortTitle: "Aave",
    description: "Qué es Aave y cómo presta sin banco: un préstamo en euros, a qué precio te liquidan con calculadora, los préstamos flash, GHO, el token AAVE y Hacienda.",
    gancho: "Pedir un préstamo sin banco, y a qué precio te liquidan.",
    difficulty: "intermedio",
    sections: 10,
    badge: "Lejos del Uno",
    badgeId: "guide-aave",
    readTime: "17 min",
    color: "#e6b455",
    topics: ["Préstamos con colateral", "Factor de salud y liquidación", "El token AAVE y Umbrella", "Aave y Hacienda"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/aave-cuaderno.webp",
    publicadaEl: "2026-12-23",
  },
];

/**
 * Las guías de la MÁS NUEVA a la más antigua — el orden en que se le muestran
 * al usuario en cualquier listado.
 *
 * Solo cuenta lo que está en `GUIDES`: es para lo que se pinta en el navegador
 * (el buscador, el panel). Los listados públicos usan `guiasVisiblesRecientes`,
 * que incluye los borradores publicados y ordena por fecha de publicación.
 */
export const GUIDES_NEWEST_FIRST: GuideMeta[] = [...GUIDES].reverse();

/**
 * Una guía terminada que espera en /admin/acciones a que el admin la publique.
 *
 * Tiene su carpeta, su CSS y su quiz como cualquier otra, y está desplegada,
 * pero nadie la ve salvo el admin: no sale en listados, ni en el sitemap, y su
 * URL responde 404 a los demás. El admin la publica con un botón, que apunta
 * su slug en la tabla `guias_publicadas`; desde ese momento es pública sin
 * desplegar nada (`src/lib/guiasVisibles.ts`).
 */
export interface GuiaBorrador extends GuideMeta {
  /** Día en que quedó lista («AAAA-MM-DD»). */
  lista: string;
  /** La consulta de Google a la que responde. */
  consulta: string;
  /** Día de su auditoría SEO («AAAA-MM-DD»), o null si el admin dijo que no. */
  auditada: string | null;
}

/**
 * Las guías construidas y sin publicar. **Una guía nueva se da de alta AQUÍ,
 * nunca directamente en `GUIDES`**: así desplegar no la publica, y publicar es
 * siempre un gesto del admin.
 *
 * Cuando el admin ya la ha publicado, en la siguiente sesión se «asciende»: su
 * objeto se mueve al final de `GUIDES` (sin `lista`, `consulta` ni `auditada`,
 * y **con `publicadaEl`**, el día en que se publicó) y se borra de aquí. Hasta entonces ya es pública, indexable y con su quiz;
 * lo que le falta es la vitrina de Logros, que lee `GUIDES` desde el
 * navegador. El buscador ya la enseña: pide las publicadas a `/api/guias/publicadas`.
 *
 * **El orden del array es el orden de publicación**, y así salen en
 * /admin/acciones: una guía va siempre DETRÁS de los borradores a los que
 * enlaza, para que ningún enlace lleve a una página que aún no existe. Al dar
 * de alta una guía nueva, colócala después de las que enlaza.
 */
export const BORRADORES: GuiaBorrador[] = [
  {
    slug: "hedera",
    title: "Qué es Hedera (HBAR) y cómo funciona hashgraph",
    shortTitle: "Hedera",
    description: "Qué es Hedera (HBAR): por qué no es una blockchain, quién la gobierna, cuánto cuesta cada operación con calculadora, el staking sin bloqueo y qué pide Hacienda.",
    gancho: "Por qué no es una blockchain y quién la gobierna.",
    difficulty: "intermedio",
    sections: 10,
    badge: "Rumor Ordenado",
    badgeId: "guide-hedera",
    readTime: "15 min",
    color: "#e6b455",
    topics: ["Cómo funciona hashgraph", "El consejo que la gobierna", "Comisiones fijas en dólares", "HBAR, staking y Hacienda"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/hedera-cuaderno.webp",
    lista: "2026-11-14",
    consulta: "qué es hedera",
    auditada: "2026-12-20",
  },
  {
    slug: "quant",
    title: "Qué es Quant (QNT) y para qué sirve su token",
    shortTitle: "Quant",
    description: "Qué es Quant (QNT): el software Overledger, qué bancos lo usan de verdad y si eso mueve el token. Con simulador de licencias, riesgos y cómo tributa en España.",
    gancho: "Qué bancos usan su software, y si eso mueve el precio del token.",
    difficulty: "intermedio",
    sections: 9,
    badge: "Licencia en Regla",
    badgeId: "guide-quant",
    readTime: "15 min",
    color: "#e6b455",
    topics: ["Overledger, explicado", "Los acuerdos con bancos", "Para qué sirve el token QNT", "QNT desde España"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/quant-cuaderno.webp",
    lista: "2026-11-14",
    consulta: "qué es quant qnt",
    auditada: "2026-12-20",
  },
  {
    slug: "bnb",
    title: "Qué es BNB y para qué sirve sin Binance",
    shortTitle: "BNB",
    description: "BNB con datos de su propia red: la fórmula de la quema con calculadora, de dónde sale el 1,6 % del staking, qué hacer antes de que Binance cierre en España y qué pide Hacienda.",
    gancho: "Cómo se quema BNB y qué hacer antes de que Binance cierre en España.",
    difficulty: "básico",
    sections: 10,
    badge: "Combustible de la Casa",
    badgeId: "guide-bnb",
    readTime: "17 min",
    color: "#e6b455",
    topics: ["Sus dos vidas", "La fórmula de la quema", "Staking sin emisión", "Binance cierra en España"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/bnb-cuaderno.webp",
    lista: "2026-11-13",
    consulta: "qué es bnb",
    auditada: "2026-12-19",
  },
  {
    slug: "bitcoin-cash",
    title: "Qué es Bitcoin Cash (BCH) y por qué se separó",
    shortTitle: "Bitcoin Cash",
    description: "Qué es Bitcoin Cash, por qué se separó de Bitcoin en 2017, cuánto BCH te tocó, cuánto se usan de verdad sus bloques y cómo tributa en España.",
    gancho: "Por qué se separó de Bitcoin en 2017 y cuánto se usa hoy.",
    difficulty: "intermedio",
    sections: 10,
    badge: "Rama Partida",
    badgeId: "guide-bitcoin-cash",
    readTime: "16 min",
    color: "#e6b455",
    topics: ["La división de 2017", "Bloques grandes o capa 2", "BCH frente a BTC", "Hacienda y divisiones"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/bitcoin-cash-cuaderno.webp",
    lista: "2026-11-14",
    consulta: "qué es bitcoin cash",
    auditada: "2026-12-19",
  },
  {
    slug: "avalanche",
    title: "Qué es Avalanche (AVAX): cadenas, L1 y staking",
    shortTitle: "Avalanche",
    description: "Qué es Avalanche (AVAX), la red de tres cadenas compatible con Ethereum: cómo funciona, sus L1, lo que rinde el staking (con calculadora) y qué pide Hacienda.",
    gancho: "Tres cadenas en una red, y lo que rinde de verdad su staking.",
    difficulty: "intermedio",
    sections: 10,
    badge: "Veinte al Azar",
    badgeId: "guide-avalanche",
    readTime: "15 min",
    color: "#e6b455",
    topics: ["Las tres cadenas", "Consenso por muestreo", "Avalanche L1", "Staking tras Helicon"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/avalanche-cuaderno.webp",
    lista: "2026-11-14",
    consulta: "qué es avalanche",
    auditada: "2026-12-19",
  },
  {
    slug: "bittensor",
    title: "Qué es Bittensor (TAO) y quién cobra la emisión",
    shortTitle: "Bittensor",
    description: "Qué es Bittensor y cómo paga en TAO por aportar IA: subredes, mineros, dTAO y halvings, con calculadora del reparto diario y lo que pide Hacienda del staking.",
    gancho: "Cómo se cobra en TAO por aportar inteligencia artificial.",
    difficulty: "intermedio",
    sections: 9,
    badge: "Mente Distribuida",
    badgeId: "guide-bittensor",
    readTime: "15 min",
    color: "#e6b455",
    topics: ["Subredes y Yuma", "El reparto, con calculadora", "dTAO y tokens alfa", "Hacienda del staking"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/bittensor-cuaderno.webp",
    lista: "2026-11-14",
    consulta: "qué es bittensor",
    auditada: "2026-12-20",
  },
  {
    slug: "ethena",
    title: "Qué es Ethena (ENA) y cómo funciona USDe",
    shortTitle: "Ethena",
    description: "Qué es Ethena y cómo sostiene USDe su dólar: la cobertura con números, de dónde sale el rendimiento, qué pasó en 2025 y si puedes usarlo desde España.",
    gancho: "Cómo mantiene USDe su dólar y de dónde sale el rendimiento.",
    difficulty: "intermedio",
    sections: 9,
    badge: "Delta Cero",
    badgeId: "guide-ethena",
    readTime: "15 min",
    color: "#e6b455",
    topics: ["La cobertura, con simulador", "El respaldo real de USDe", "Octubre de 2025 en Binance", "BaFin, ESMA y Hacienda"],
    tags: ["CRIPTOMONEDAS"],
    portada: "/guias/ethena-cuaderno.webp",
    lista: "2026-11-14",
    consulta: "qué es ethena",
    auditada: "2026-12-20",
  },
];

/** Publicadas y borradores: para validar un slug o un logro, exista como exista. */
export const TODAS_LAS_GUIAS: GuideMeta[] = [...GUIDES, ...BORRADORES];

export function getGuide(slug: string): GuideMeta | undefined {
  return [...GUIDES, ...BORRADORES].find((g) => g.slug === slug);
}
