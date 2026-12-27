"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Dos mineros de Kaspa encuentran un bloque a la vez. ¿Qué pasa con ellos?",
    opts: [
      "Uno se descarta y su minero no cobra, como en Bitcoin",
      "La red se para hasta que los mineros votan cuál vale",
      "Entran los dos, y una regla común decide después en qué orden van",
      "Se juntan en un solo bloque del doble de tamaño",
    ],
    ok: 2,
    exp: "Cada bloque apunta a los que su minero ya había visto. Con esas flechas, GHOSTDAG ordena los bloques simultáneos sin tirar ninguno. Por eso Kaspa puede sacar diez por segundo.",
  },
  {
    q: "¿En qué se diferencia la emisión de Kaspa de la de Bitcoin?",
    opts: [
      "La recompensa de Kaspa baja un poco cada mes, hasta quedarse en la mitad al cabo de un año",
      "Kaspa no tiene un máximo de monedas",
      "La recompensa de Kaspa baja a la mitad cada cuatro años, igual que en Bitcoin",
      "En Kaspa la recompensa sube cuando hay menos mineros",
    ],
    ok: 0,
    exp: "Baja alrededor de un 5,6 % cada mes, y doce bajadas la dejan en la mitad. A finales de 2026 ya estaba emitido el 97,1 % de los KAS.",
  },
  {
    q: "El 27 de diciembre de 2026, ¿de dónde salía casi todo lo que cobran los mineros de Kaspa?",
    opts: [
      "De las comisiones de los usuarios",
      "De un fondo de la fundación",
      "De otra moneda que se mina a la vez, como en Litecoin",
      "De los KAS nuevos, justo la parte que se reduce a la mitad cada año",
    ],
    ok: 3,
    exp: "Unos 35.700 euros al día salían de monedas nuevas y solo unas decenas de euros, de comisiones. Si las comisiones o el precio no crecen, la red tendrá cada año menos dinero para pagar su seguridad.",
  },
  {
    q: "Guardas KAS en un Ledger y en 2025 enviaste varias veces desde esa cuenta. ¿Qué te toca hacer?",
    opts: [
      "Nada: el fallo solo afectaba a Bitcoin",
      "Actualizar el dispositivo y la aplicación de Kaspa, y mover los KAS a una cuenta nueva",
      "Actualizar la aplicación y seguir usando la misma cuenta",
      "Dar tus 24 palabras al soporte para que comprueben la cuenta",
    ],
    ok: 1,
    exp: "La actualización protege las firmas futuras, no las que ya hiciste. Ledger pide mover los fondos a una cuenta nueva si enviaste KAS antes de actualizar. Y nunca te pedirá tus 24 palabras.",
  },
  {
    q: "¿Cuál de estas mejoras de Kaspa estaba activa a finales de 2026?",
    opts: [
      "DAGKnight, el nuevo sistema para ordenar bloques",
      "Los 100 bloques por segundo",
      "Toccata, que permite poner condiciones al gasto de las monedas",
      "PQAI, las firmas resistentes a ordenadores cuánticos",
    ],
    ok: 2,
    exp: "Toccata se activó el 30 de junio de 2026. DAGKnight seguía en desarrollo, los 100 bloques por segundo eran investigación y PQAI, una propuesta para finales de enero de 2027.",
  },
];

export default function GuideKaspaQuiz() {
  return <GuideQuizBase slug="kaspa" badgeId="guide-kaspa" badgeName="Diez por Segundo" preguntas={PREGUNTAS} />;
}
