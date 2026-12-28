/**
 * Lo que la ficha pública de un curso añade para Google y para quien llega
 * desde él, sin tocar los datos del curso en Supabase.
 *
 * El nombre del curso sale en el certificado, en la tarjeta de /cursos y en el
 * aula, y tiene que ser corto: «Fiscalidad cripto en España». Lo que la gente
 * escribe en Google es otra cosa: «curso de fiscalidad sobre criptomonedas».
 * Aquí va lo segundo, sin tocar lo primero.
 *
 * Sin entrada, la ficha usa el título y el subtítulo del curso, como siempre,
 * y no pinta las secciones opcionales.
 */

export interface CursoSeo {
  /** El title, sin la marca: la añade el layout («%s | AdelinBTC»). Máximo 48 caracteres. */
  title: string;
  /** La description de Google: 110-160 caracteres, con la consulta. */
  description: string;
  /**
   * El <h1> de la ficha, si debe decir algo más que el nombre del curso.
   * Va con la misma consulta que el title: Google los compara.
   */
  h1?: string;
  /**
   * Regla del diccionario: cada término técnico, enlazado a su ficha en su
   * PRIMERA aparición en la página (descripción, objetivos, «Para quién es»
   * y «Al día», en ese orden). Texto exacto tal como sale escrito → slug del glosario,
   * que tiene que existir y tener `extended`.
   */
  terminos?: Record<string, string>;
  /** «Para quién es»: a quién le sirve y a quién no. El panel de SEO lo pide en toda ficha de curso. */
  para?: { si: string[]; no: string[] };
  /**
   * Preguntas frecuentes, visibles en la página. Sin FAQPage en el JSON-LD a
   * propósito: Google retiró ese resultado el 07-05-2026 y no se añade a
   * páginas nuevas (/admin/seo-instrucciones, «Datos estructurados»).
   */
  faq?: { q: string; a: string; enlace?: { href: string; texto: string } }[];
  /**
   * «Al día»: lo reciente que el temario ya recoge, con su fecha en el <h2>.
   * Es lo que separa este curso de los que salen junto a él en Google, que
   * son de 2022 a 2025. **Se revisa antes de cada campaña de la renta**, junto
   * con el año del `title`: una fecha vieja aquí miente, y en YMYL eso pesa.
   */
  alDia?: { fecha: string; puntos: string[] };
}

export const CURSO_SEO: Record<string, CursoSeo> = {
  "bitcoin-y-dca": {
    title: "Curso de Bitcoin para principiantes y DCA",
    description:
      "Curso de Bitcoin para principiantes: qué es, cuánto ha caído y cómo comprar poco a poco con DCA, un tope y un plan escrito. Precios reales hasta 2026.",
    h1: "Curso de Bitcoin para principiantes: DCA a largo plazo",
    terminos: {
      bitcoin: "bitcoin",
      DCA: "dca",
      halving: "halving",
      FIFO: "fifo",
    },
    // Todo sale del temario (scripts/cursos/bitcoin-y-dca/curso.json).
    para: {
      si: [
        "Quieres comprar bitcoin poco a poco y no sabes por dónde empezar.",
        "Ya compras cada mes, lo que se llama DCA, pero sin un tope ni una regla para vender.",
        "Compraste antes de la caída y no sabes si seguir, parar o vender.",
        "Quieres hacer las cuentas con precios reales, también con los que salieron mal.",
      ],
      no: [
        "Buscas saber si bitcoin va a subir: el curso no lo predice, y explica por qué nadie puede.",
        "Quieres comprar y vender a corto plazo, o aprender a invertir en otras criptomonedas.",
        "Necesitas ese dinero en una fecha que no puedes mover, o aún no has empezado y lo quieres usar antes de ocho años. El curso te enseña a apartarlo antes de comprar nada.",
      ],
    },
    // Precios de Bitstamp y fuentes en informes/revision-curso-bitcoin-y-dca.md.
    alDia: {
      fecha: "diciembre de 2026",
      puntos: [
        "La caída que empezó en octubre de 2025, contada mes a mes: bitcoin llegó a perder un 68 % desde su máximo en dólares y el 27 de diciembre de 2026 no lo había recuperado.",
        "El ciclo de cuatro años y el halving después de lo ocurrido en 2025 y 2026: qué encaja con esa idea y por qué sigue sin ser una ley.",
        "Las plataformas en la Unión Europea desde el 1 de julio de 2026: solo pueden dar servicio las autorizadas, y el curso enseña a leer el registro europeo con una fila real.",
        "Cómo tributa en España vender una parte: el orden FIFO y el problema de vender perdiendo mientras sigues comprando cada mes.",
      ],
    },
    faq: [
      {
        q: "¿Es buen momento para comprar bitcoin?",
        a: "Nadie lo sabe, y el curso no te lo va a decir. Te enseña a decidir lo que sí depende de ti: qué dinero puedes usar, cuánto como máximo, durante cuántos meses y qué harás si cae. Puedes perder todo lo que pongas. Repartir las compras tampoco evita perder: muchas veces comprar de golpe ha salido mejor.",
      },
      {
        q: "¿Necesito experiencia previa?",
        a: "No. Es de nivel básico y empieza desde cero. Tampoco hace falta comprar nada: los ejercicios se pueden hacer con datos que da el curso, como las cuentas de Candela, un personaje inventado que compra a precios reales. El plan lo escribes tú, y «no compro» también vale.",
      },
      {
        q: "¿Qué me llevo hecho al terminar?",
        a: "Tu plan de DCA: por qué compras, tu tope, tu compra mensual, dónde guardas, qué harás en una caída y cuándo venderás. Lo escribes por partes a lo largo del curso y lo puedes descargar en PDF.",
      },
      {
        q: "¿Sustituye a un asesor financiero?",
        a: "No. Enseña un método para decidir, no te dice cuánto poner ni si te conviene comprar. Para tu caso concreto, habla con un profesional autorizado.",
      },
      {
        q: "¿El certificado es un título oficial?",
        a: "No. Es un certificado de aprovechamiento de AdelinBTC Academy, con tu nombre, tu nota y un código que cualquiera puede comprobar en su página pública. No es un título homologado.",
      },
      {
        q: "¿Cuánto cuesta el curso?",
        a: "Está incluido en la suscripción Premium, junto con el resto de cursos y las herramientas de la academia. No se paga aparte.",
        enlace: { href: "/premium", texto: "Ver qué incluye Premium" },
      },
      {
        q: "¿Hay algo gratis para empezar?",
        a: "Sí. La guía gratuita de Bitcoin explica qué es y cómo funciona, y es un buen sitio para empezar antes del curso.",
        enlace: { href: "/guias/bitcoin", texto: "Leer la guía de Bitcoin" },
      },
    ],
  },
  "coinmarketcap-y-coingecko": {
    title: "Curso de CoinMarketCap y CoinGecko",
    description:
      "Curso de CoinMarketCap y CoinGecko en español: capitalización, FDV, oferta, volumen y liquidez, y una revisión de siete pasos antes de comprar un token.",
    h1: "Curso de CoinMarketCap y CoinGecko: qué dice cada número",
    terminos: {
      "oferta circulante": "oferta-circulante",
      FDV: "fdv",
      liquidez: "liquidez",
      volumen: "volumen",
    },
    // Todo sale del temario (scripts/cursos/coinmarketcap-y-coingecko/curso.json).
    para: {
      si: [
        "Abres CoinMarketCap o CoinGecko y solo entiendes el precio.",
        "Te han hablado de un token pequeño y quieres saber qué es antes de poner dinero.",
        "Te han prometido que una moneda «va a llegar a 1 €» y quieres comprobar si la cuenta sale.",
        "Quieres hacer siempre las mismas comprobaciones, en el mismo orden, y saber cuándo parar.",
      ],
      no: [
        "Buscas la próxima moneda que se multiplique: el curso no recomienda ninguna.",
        "Quieres predecir precios. Estos datos dicen qué tienes delante, no adónde va.",
        "Buscas programar con los datos de estas webs o conectarlas a tu propia aplicación.",
      ],
    },
    // Fuentes en informes/revision-curso-coinmarketcap-y-coingecko.md.
    alDia: {
      fecha: "diciembre de 2026",
      puntos: [
        "CoinGecko retiró en marzo de 2026 la nota de confianza de cada mercado: el curso enseña a mirar directamente lo que esa nota resumía.",
        "CoinMarketCap ya deja comprar tokens desde la propia web: qué cambia y por qué no hace falta para mirar datos.",
        "Dos monedas reales, UNI y LEO, leídas con sus cifras de finales de diciembre de 2026.",
      ],
    },
    faq: [
      {
        q: "¿Es mejor CoinMarketCap o CoinGecko?",
        a: "El curso enseña a usar las dos, porque no siempre dan el mismo número. Cuando no coinciden, la diferencia suele venir de cómo cuenta cada una la oferta o de qué plataformas incluye. En ninguna de las dos estar en la lista garantiza que una moneda sea fiable.",
      },
      {
        q: "¿Necesito experiencia previa o tener criptomonedas?",
        a: "No. Es de nivel básico y no hace falta comprar nada, abrir una cuenta ni conectar una wallet. Los ejercicios se hacen mirando las webs o con los datos que da cada lección.",
      },
      {
        q: "¿Qué me llevo hecho al terminar?",
        a: "Tu revisión, escrita por partes en la propia web: lo que has leído de tres monedas, las señales que te obligan a parar y los siete pasos completos de la moneda que elijas. Al final la tienes junta y la puedes guardar en PDF.",
      },
      {
        q: "¿Tiene relación con CoinMarketCap o con CoinGecko?",
        a: "Ninguna. Es un curso independiente de AdelinBTC Academy. No cobra de esas webs ni ellas lo han revisado.",
      },
      {
        q: "¿El certificado es un título oficial?",
        a: "No. Es un certificado de aprovechamiento de AdelinBTC Academy, con tu nombre, tu nota y un código que cualquiera puede comprobar en su página pública. No es un título homologado.",
      },
      {
        q: "¿Cuánto cuesta el curso?",
        a: "Está incluido en la suscripción Premium, junto con el resto de cursos y las herramientas de la academia. No se paga aparte.",
        enlace: { href: "/premium", texto: "Ver qué incluye Premium" },
      },
      {
        q: "¿Hay algo gratis para empezar?",
        a: "Sí. El diccionario explica gratis qué es la capitalización de una moneda, con ejemplos, y es un buen sitio para empezar.",
        enlace: { href: "/glosario/market-cap", texto: "Leer qué es la capitalización" },
      },
    ],
  },
  "psicologia-del-trading": {
    title: "Curso de psicología del trading",
    description:
      "Curso de psicología del trading con estudios y no con frases motivadoras: aversión a la pérdida, sesgos, tamaño de posición y qué hacer tras una mala racha.",
    h1: "Curso de psicología del trading",
    terminos: {
      "day trading": "day-trading",
      "aversión a la pérdida": "aversion-a-la-perdida",
      "sesgo de confirmación": "sesgo-de-confirmacion",
      "plan de trading": "plan-de-trading",
    },
    // Todo sale del temario (scripts/cursos/psicologia-del-trading/curso.json).
    para: {
      si: [
        "Ya operas y sabes qué deberías hacer, pero en el momento haces otra cosa.",
        "Cortas pronto lo que gana y aguantas lo que pierde.",
        "Después de una pérdida te cuesta parar y vuelves a entrar para recuperarla.",
        "Tienes un plan de trading y quieres cumplirlo, con reglas escritas y una revisión semanal.",
      ],
      no: [
        "Buscas una estrategia o señales de compra y venta: el curso no enseña ninguna.",
        "Quieres que te prometan ganancias. Los estudios del primer módulo muestran que la mayoría pierde.",
      ],
    },
    faq: [
      {
        q: "¿La psicología basta para ganar dinero con el trading?",
        a: "No. Explica una parte de las pérdidas, no todas. Sin un método con ventaja, controlar las emociones no te hace ganar: te ayuda a no estropear la ventaja que tengas. La última lección del primer módulo está dedicada a esa diferencia.",
      },
      {
        q: "¿Necesito experiencia previa?",
        a: "Es de nivel intermedio: da por hecho que ya operas, aunque sea poco o en simulado. Si no operas todavía, puedes hacer todos los ejercicios con las operaciones de Sergio, el personaje del curso. No hace falta saber de psicología.",
      },
      {
        q: "¿Qué me llevo hecho al terminar?",
        a: "Tu plan psicológico: tu riesgo por operación, tus reglas para antes y después de operar, y qué harás tras una pérdida. Lo escribes por partes a lo largo del curso y lo puedes descargar en PDF.",
      },
      {
        q: "¿Qué no hace este curso?",
        a: "No enseña una estrategia, no da señales y no es terapia. Si operar te está haciendo daño a ti o a tu economía, el curso te dice a qué línea de ayuda gratuita llamar.",
      },
      {
        q: "¿El certificado es un título oficial?",
        a: "No. Es un certificado de aprovechamiento de AdelinBTC Academy, con tu nombre, tu nota y un código que cualquiera puede comprobar en su página pública. No es un título homologado.",
      },
      {
        q: "¿Cuánto cuesta el curso?",
        a: "Está incluido en la suscripción Premium, junto con el resto de cursos y las herramientas de la academia. No se paga aparte.",
        enlace: { href: "/premium", texto: "Ver qué incluye Premium" },
      },
      {
        q: "¿Hay algo gratis para empezar?",
        a: "Sí. La guía gratuita sobre cómo hacer un diario de trading explica qué apuntar en cada operación, que es la costumbre en la que se apoya este curso.",
        enlace: { href: "/guias/como-hacer-un-diario-de-trading", texto: "Leer la guía del diario de trading" },
      },
    ],
  },
  "seguridad-cripto": {
    title: "Curso de seguridad en criptomonedas",
    description:
      "Curso de seguridad en criptomonedas para principiantes: dónde guardarlas, cómo cuidar tu seed phrase, cómo reconocer las estafas y tu plan escrito.",
    h1: "Curso de seguridad en criptomonedas",
    terminos: {
      "seed phrase": "seed-phrase",
      exchange: "exchange",
      phishing: "phishing",
      "cold wallet": "cold-wallet",
    },
    // Todo sale del temario (scripts/cursos/seguridad-cripto/curso.json).
    para: {
      si: [
        "Vas a comprar tus primeras criptomonedas y no quieres perderlas por un error de principiante.",
        "Lo tienes todo en un exchange y no sabes bien qué pasaría si mañana cerrara.",
        "Tienes una cartera propia y tus palabras están en una foto o en una nota del móvil.",
        "Te han escrito ofreciéndote una inversión o «ayuda» con tu cuenta y no supiste si era de fiar.",
      ],
      no: [
        "Buscas que te digan qué plataforma o qué cartera usar: el curso enseña a elegir, no recomienda ninguna.",
        "Quieres una garantía de que nunca te robarán. Nadie puede darla, y el curso lo dice desde la primera lección.",
        "Buscas seguridad informática avanzada o para empresas: es un curso para particulares.",
      ],
    },
    faq: [
      {
        q: "¿Cómo protejo mis criptomonedas si acabo de empezar?",
        a: "Con tres cosas, por este orden: aprender a reconocer un engaño, proteger tu correo y tu plataforma con un segundo factor que no sea un SMS, y no dejar en la plataforma más de lo que vas a usar. El curso las enseña una a una y termina con tu plan escrito.",
      },
      {
        q: "¿Necesito experiencia previa?",
        a: "No. Es de nivel básico y explica cada término la primera vez que sale. Todos los ejercicios se pueden hacer aunque todavía no tengas criptomonedas.",
      },
      {
        q: "¿Qué me llevo hecho al terminar?",
        a: "Tu plan de seguridad: una hoja con tus propias reglas, que escribes por partes a lo largo del curso y puedes descargar en PDF. Lo que es secreto, como dónde guardas tus claves, se queda en papel y nunca se escribe en la web.",
      },
      {
        q: "¿Me dice qué exchange o qué wallet usar?",
        a: "No. No recomienda ninguna plataforma ni ninguna cartera. Te enseña a comprobar si una plataforma está autorizada y a decidir tú cuánto guardas en cada sitio. Tampoco es asesoramiento financiero ni jurídico.",
      },
      {
        q: "¿El certificado es un título oficial?",
        a: "No. Es un certificado de aprovechamiento de AdelinBTC Academy, con tu nombre, tu nota y un código que cualquiera puede comprobar en su página pública. No es un título homologado.",
      },
      {
        q: "¿Cuánto cuesta el curso?",
        a: "Está incluido en la suscripción Premium, junto con el resto de cursos y las herramientas de la academia. No se paga aparte.",
        enlace: { href: "/premium", texto: "Ver qué incluye Premium" },
      },
      {
        q: "¿Hay algo gratis para empezar?",
        a: "Sí. La ficha del diccionario sobre la seed phrase explica qué son las palabras de tu cartera y por qué nadie debe pedírtelas, que es la primera regla del curso.",
        enlace: { href: "/glosario/seed-phrase", texto: "Leer qué es una seed phrase" },
      },
    ],
  },
  "fiscalidad-cripto-espana": {
    // El año va en el title porque es lo que distingue este curso de los
    // que salen a su lado (de 2022 a 2025). Se cambia con `alDia`, cada campaña.
    title: "Curso de fiscalidad de criptomonedas 2026",
    description:
      "Curso de fiscalidad de criptomonedas en España, revisado en diciembre de 2026: FIFO, staking, DeFi, pérdidas, Renta y 721, con un año entero de cuentas hechas.",
    h1: "Curso de fiscalidad de criptomonedas en España",
    terminos: {
      FIFO: "fifo",
      staking: "staking",
      airdrops: "airdrop",
      DeFi: "defi",
      "regla de la recompra": "regla-de-la-recompra",
      permutas: "permuta",
      stablecoins: "stablecoin",
      IRPF: "irpf",
      lending: "lending",
      "pool de liquidez": "liquidity-pool",
      "Compensar pérdidas": "compensacion-de-perdidas",
      "modelo 721": "modelo-721",
      "Impuesto sobre el Patrimonio": "impuesto-sobre-el-patrimonio",
      "requerimiento de Hacienda": "requerimiento-de-hacienda",
      DAC8: "dac8",
    },
    para: {
      si: [
        "Compras, vendes o cambias criptomonedas y declaras tus impuestos en España.",
        "Has hecho staking, has recibido airdrops o usas DeFi, y no sabes dónde va cada cosa en la Renta.",
        "Quieres hacer tu declaración tú, o entender la que te prepara tu asesor antes de firmarla.",
        "Tienes pérdidas y quieres aprovecharlas sin caer en la regla de la recompra.",
      ],
      no: [
        "Buscas que alguien revise tu caso concreto: eso es trabajo de un asesor fiscal, y el curso te dice cuándo hace falta.",
        "Declaras en otro país: todo el curso es normativa española de territorio común.",
      ],
    },
    // Cada punto sale del informe del curso (informes/curso-fiscalidad-cripto-espana.md,
    // «Decisiones tomadas»), no de memoria.
    alDia: {
      fecha: "diciembre de 2026",
      puntos: [
        "DAC8 tal como está hoy: en vigor en la Unión Europea y sin incorporar por el Estado, aunque Navarra y territorios vascos como Gipuzkoa y Álava sí la han incorporado en sus normas. Y lo que Hacienda ya sabe por los modelos 172, 173 y 721.",
        "Las consultas de la Dirección General de Tributos de 2024 a 2026 sobre staking, lending, airdrops y DeFi, y lo que todavía no ha aclarado.",
        "La comisión de pasar criptomonedas entre monederos tuyos: Hacienda ha contestado que no cuenta para el IRPF.",
        "La regla de la recompra en criptomonedas, que no tiene consulta de la DGT: qué está claro y cuál es la lectura prudente.",
        "La autoliquidación rectificativa, la vía para corregir una declaración desde la Renta 2024.",
        "Los límites para estar obligado a declarar lo de 2026, comprobados en la ley. Las fechas de la campaña de 2027 aún no están publicadas.",
      ],
    },
    faq: [
      {
        q: "¿Me dice qué poner en cada casilla de la Renta?",
        a: "Te lleva apartado a apartado. Los números de casilla cambian cada año, así que el curso da los que están confirmados en el modelo de 2025 y, para el resto, el nombre del apartado. Antes de presentar, comprueba siempre el modelo de tu año.",
      },
      {
        q: "¿Sirve para la declaración de la renta de este año?",
        a: "Sí. Las cuentas se hacen con una Renta de 2025 completa, que es el último modelo publicado, y el método es el mismo para lo que hayas operado en 2026 y declares en 2027. Los tipos y los límites se comprobaron en la fecha que ves arriba, y se repasan antes de cada campaña.",
      },
      {
        q: "¿Necesito saber de impuestos para seguirlo?",
        a: "No. Empieza por qué grava el impuesto y por qué hay dos bases con escalas distintas. Es de nivel intermedio porque da por hecho que ya compras o vendes criptomonedas, no que sepas de fiscalidad.",
      },
      {
        q: "¿Qué me llevo hecho al terminar?",
        a: "Tu expediente fiscal: la lista de tus cuentas, tu hoja de cálculo empezada, tus rentas sin venta clasificadas, tus decisiones de fin de año, lo que te toca presentar y un calendario. Lo preparas por partes, una en cada módulo. Si aún no tienes criptomonedas, puedes hacerlo con los datos de Nerea, la inversora inventada del curso.",
      },
      {
        q: "¿Sustituye a un asesor fiscal?",
        a: "No. Te enseña a entender y preparar tu declaración, y a reconocer los casos que necesitan a un profesional: una actividad económica, un robo que quieres declarar, un patrimonio grande o una carta de Hacienda que no sabes contestar.",
      },
      {
        q: "¿El certificado es un título oficial?",
        a: "No. Es un certificado de aprovechamiento de AdelinBTC Academy, con tu nombre, tu nota y un código que cualquiera puede comprobar en su página pública. No es un título homologado ni habilita para ejercer como asesor fiscal.",
      },
      {
        q: "¿Cuánto cuesta el curso?",
        a: "Está incluido en la suscripción Premium, junto con el resto de cursos y las herramientas de la academia. No se paga aparte.",
        enlace: { href: "/premium", texto: "Ver qué incluye Premium" },
      },
      {
        q: "¿Hay algo gratis para empezar?",
        a: "Sí. La guía gratuita de fiscalidad cripto en España resume lo esencial: qué tributa, el método FIFO, el staking y el modelo 721. El curso va más allá, con un año entero de operaciones calculado, su Renta apartado a apartado y qué hacer si Hacienda te escribe.",
        enlace: { href: "/guias/fiscalidad-cripto-espana", texto: "Leer la guía de fiscalidad cripto" },
      },
    ],
  },
};
