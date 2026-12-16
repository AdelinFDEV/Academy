"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Litecoin tiene bloques cuatro veces más seguidos y cuatro veces más monedas que Bitcoin. ¿Qué consigue con eso?",
    opts: [
      "Que su emisión no tenga límite",
      "El mismo calendario de emisión, repartido en unidades más pequeñas y con bloques más seguidos",
      "Que sea cuatro veces más segura que Bitcoin",
      "Que sus mineros cobren cuatro veces más",
    ],
    ok: 1,
    exp: "Con un bloque cada 2,5 minutos y un tope de 84 millones, el calendario es el de Bitcoin multiplicado por cuatro en unidades. Gana agilidad, no seguridad.",
  },
  {
    q: "Ingresas LTC en Kraken, que pide 12 confirmaciones, y bitcoin, para el que pide 3. ¿Qué espera es más realista?",
    opts: [
      "LTC en 2,5 minutos y bitcoin en 10",
      "La misma media, unos 30 minutos, con menos margen de sorpresa en LTC",
      "LTC cuatro veces antes que bitcoin",
      "Bitcoin siempre llega antes",
    ],
    ok: 1,
    exp: "12 bloques de 2,5 minutos y 3 de 10 dan 30 minutos de media en los dos casos. Como los bloques llegan al azar, contar más bloques pequeños hace la espera más previsible.",
  },
  {
    q: "¿De dónde sale la mayor parte del premio de un minero de Litecoin en diciembre de 2026?",
    opts: [
      "De las comisiones de los usuarios",
      "De los 6,25 LTC de cada bloque",
      "De Dogecoin, que mina a la vez con el mismo trabajo",
      "De las donaciones a la Litecoin Foundation",
    ],
    ok: 2,
    exp: "Las dos redes comparten algoritmo y se minan juntas. A precios del 16 de diciembre de 2026, de cada 100 euros de premio 81 llegan de Dogecoin. Es un apoyo y, a la vez, una dependencia.",
  },
  {
    q: "¿Qué pasó en abril de 2026 tras el segundo ataque a MWEB?",
    opts: [
      "La red estuvo parada varios días",
      "Se robaron los LTC de las carteras de los usuarios",
      "Litecoin eliminó MWEB",
      "La red reescribió 13 bloques y hubo pagos dados por buenos que dejaron de existir",
    ],
    ok: 3,
    exp: "Una parte de los mineros siguió una cadena inválida durante unas tres horas. Al imponerse la válida, 13 bloques desaparecieron. Perdieron servicios de cambio entre redes, no quien guardaba LTC.",
  },
  {
    q: "Vives en España y pagas una cena con LTC que compraste más barato. ¿Qué dice Hacienda?",
    opts: [
      "Nada: los pagos pequeños no cuentan",
      "Que es una venta, y la ganancia frente a lo que te costó ese LTC tributa en la base del ahorro",
      "Que tributa el restaurante, no tú",
      "Que solo cuenta si compraste el LTC en un exchange español",
    ],
    ok: 1,
    exp: "Gastar una criptomoneda es transmitirla. La diferencia entre lo que valía al pagar y lo que te costó es ganancia o pérdida patrimonial, aunque el importe sea pequeño.",
  },
];

export default function GuideLitecoinQuiz() {
  return <GuideQuizBase slug="litecoin" badgeId="guide-litecoin" badgeName="Plata Digital" preguntas={PREGUNTAS} />;
}
