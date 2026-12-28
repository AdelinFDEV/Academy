"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Compras 500 XRP. ¿Qué tienes?",
    opts: [
      "Una pequeña parte de la empresa Ripple",
      "Una moneda que se mueve en el XRP Ledger, sin ser dueño de nada de Ripple",
      "Un préstamo a Ripple que cobra intereses",
      "Quinientos dólares digitales",
    ],
    ok: 1,
    exp: "XRP es la moneda y Ripple es la empresa. Tener XRP no te da acciones, beneficios ni voto en la compañía. Y tampoco es una stablecoin: su precio cambia cada día.",
  },
  {
    q: "La lista recomendada tiene 35 validadores. ¿Qué pasa si fallan 8 a la vez?",
    opts: [
      "Nada: basta con que quede uno",
      "Se pierden los XRP que se estaban enviando",
      "Ripple decide sola qué operaciones valen",
      "La red se detiene hasta que vuelva a haber acuerdo suficiente",
    ],
    ok: 3,
    exp: "Hace falta el acuerdo de cerca del 80 %. Con 27 de 35 no se llega, así que la red deja de cerrar bloques. Prefiere pararse antes que dar por buena una operación dudosa.",
  },
  {
    q: "El 1 de diciembre de 2026 se soltaron 1.000 millones de XRP del bloqueo de Ripple. ¿Qué se hizo con ellos?",
    opts: [
      "700 millones se volvieron a bloquear y 300 pasaron a otra cartera de Ripple",
      "Se vendieron todos ese día",
      "Se destruyeron",
      "Se repartieron entre los validadores",
    ],
    ok: 0,
    exp: "Está escrito en la propia red. Los 700 millones volvieron al final de la cola, con salida en julio de 2029. Los otros 300 son los que Ripple puede usar o vender.",
  },
  {
    q: "¿Cómo terminó el caso de la SEC contra Ripple?",
    opts: [
      "Ripple ganó en todo y no pagó nada",
      "XRP se prohibió en Estados Unidos",
      "Ripple paga 125 millones de dólares, pero las ventas de XRP en exchanges no se consideraron venta de valores",
      "Sigue abierto en el Tribunal Supremo",
    ],
    ok: 2,
    exp: "Los dos retiraron sus recursos el 7 de agosto de 2025. Quedó en pie la condena por las ventas directas a grandes inversores, y también la parte favorable: la de las ventas en exchanges.",
  },
  {
    q: "Alguien asegura que XRP llegará a 100 dólares. ¿Qué supondría?",
    opts: [
      "Que XRP valdría lo mismo que hoy, pero repartido entre más gente",
      "Que toda la red valdría unas 6,6 veces lo que vale hoy Bitcoin",
      "Que Ripple tendría que crear más XRP",
      "Que valdría la mitad que Bitcoin",
    ],
    ok: 1,
    exp: "Con 63.747 millones de XRP en circulación, a 100 dólares sumarían unos 6 billones de euros. Bitcoin vale unos 904.000 millones. El precio de una moneda no dice nada sin contar cuántas hay.",
  },
];

export default function GuideXrpQuiz() {
  return <GuideQuizBase slug="xrp" badgeId="guide-xrp" badgeName="Validador de Confianza" preguntas={PREGUNTAS} />;
}
