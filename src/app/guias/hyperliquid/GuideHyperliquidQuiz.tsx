"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Qué es Hyperliquid, en esencia?",
    opts: [
      "Una wallet para guardar criptomonedas",
      "Un exchange de perpetuos que corre sobre su propia blockchain con un libro de órdenes público",
      "Una stablecoin respaldada por dólares",
      "Un banco con licencia europea",
    ],
    ok: 1,
    exp: "Hyperliquid es un DEX de derivados con blockchain propia. Sus órdenes y sus cuentas son públicas. Lo que depositas deja tu cartera y pasa a esa red, así que dependes de que funcione.",
  },
  {
    q: "¿Qué diferencia a Hyperliquid de la mayoría de DEX como Uniswap?",
    opts: [
      "Usa un creador de mercado automático (AMM) con pools de liquidez",
      "Usa un libro de órdenes (order book) donde se cruzan órdenes reales de compra y venta",
      "No permite operar, solo consultar precios",
      "Funciona únicamente sobre Ethereum",
    ],
    ok: 1,
    exp: "Uniswap fija el precio con una fórmula, un AMM. Hyperliquid usa un libro de órdenes: compradores y vendedores se cruzan a precios concretos, como en un exchange clásico.",
  },
  {
    q: "¿Qué es el HLP (Hyperliquidity Provider)?",
    opts: [
      "El equipo fundador de Hyperliquid",
      "Un fondo comunitario que hace de creador de mercado y liquidador, y en el que los usuarios pueden depositar y repartirse lo que gane o pierda",
      "Una comisión que se paga por cada operación",
      "El nombre de la blockchain de Hyperliquid",
    ],
    ok: 1,
    exp: "El HLP hace de contrapartida y se queda con las posiciones liquidadas. Reparte lo que gana y también lo que pierde: en noviembre de 2025 le costó unos 4,9 millones de dólares una maniobra con POPCAT.",
  },
  {
    q: "¿Qué tuvo de especial el airdrop del token HYPE en noviembre de 2024?",
    opts: [
      "Que solo lo recibieron fondos de inversión",
      "Que repartió un 31 % de todas las monedas entre usuarios con puntos, sin una parte para fondos de inversión",
      "Que fue gratuito para cualquier persona del mundo sin haber usado el producto",
      "Que se canceló antes de repartirse",
    ],
    ok: 1,
    exp: "Fueron 310 millones de HYPE, el 31 % del total, para quienes habían ganado puntos usando la plataforma. El equipo dice que se financió solo, sin fondos de inversión, y se reservó un 23,8 %.",
  },
  {
    q: "¿Cuál es uno de los principales riesgos que se le señalan a Hyperliquid?",
    opts: [
      "Que no tiene ningún producto funcionando",
      "Que el control está en pocas manos: la fundación reúne casi la mitad del HYPE delegado, y los validadores ya cerraron un mercado, el de JELLY",
      "Que es imposible retirar fondos",
      "Que no cobra comisiones y por eso no es sostenible",
    ],
    ok: 1,
    exp: "En diciembre de 2026 había 27 validadores, y los cinco de la fundación reunían el 47,5 % del HYPE delegado. En marzo de 2025 votaron cerrar el mercado de JELLY a un precio que evitó la pérdida del HLP.",
  },
];

export default function GuideHyperliquidQuiz() {
  return <GuideQuizBase slug="hyperliquid" badgeId="guide-hyperliquid" badgeName="Maestro del Libro de Órdenes" preguntas={PREGUNTAS} />;
}
