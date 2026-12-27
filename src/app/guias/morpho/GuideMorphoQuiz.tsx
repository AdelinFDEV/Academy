"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Un mercado de Morpho que acepta una stablecoin dudosa como garantía se hunde. ¿Quién pierde dinero?",
    opts: [
      "Todos los que tienen algo depositado en Morpho",
      "Quien prestó en ese mercado, directamente o a través de una bóveda que había puesto dinero en él",
      "Quien tiene el token MORPHO, que cubre las pérdidas",
      "Nadie: la asociación responde por los depósitos",
    ],
    ok: 1,
    exp: "Cada mercado está aislado y el fallo no pasa a los demás. Pero una bóveda reparte tu dinero entre varios: si su gestor eligió ese mercado, la pérdida te llega por ahí. Ni el token ni la asociación cubren nada.",
  },
  {
    q: "Dejas bitcoin por valor de 10.000 € y pides 5.000 € en un mercado con un límite del 86 %. ¿Cuándo te pueden liquidar?",
    opts: [
      "Cuando la garantía valga menos de unos 5.814 €, una caída del 41,9 %",
      "Cuando la garantía baje un 14 %",
      "Cuando la garantía valga exactamente 5.000 €",
      "Nunca, si pagas los intereses cada mes",
    ],
    ok: 0,
    exp: "Se divide la deuda entre el límite: 5.000 / 0,86 = 5.814 €. Los intereses se suman a la deuda, así que ese precio sube un poco cada día.",
  },
  {
    q: "¿Qué cobra hoy quien tiene tokens MORPHO?",
    opts: [
      "Una parte de los intereses que pagan los prestatarios",
      "El 25 % de lo que ganan las bóvedas",
      "Un dividendo anual de la asociación",
      "Nada: el token da voto, y la comisión del protocolo está a cero",
    ],
    ok: 3,
    exp: "El 27 de diciembre de 2026 la comisión del protocolo seguía sin activar. Si algún día se activa, la asociación defiende reinvertir ese dinero, no repartirlo.",
  },
  {
    q: "Una bóveda tiene 400 millones de dólares y solo 27 se pueden retirar en este momento. ¿Qué significa?",
    opts: [
      "Que ha perdido 373 millones",
      "Que la bóveda está cerrada para siempre",
      "Que el resto está prestado: si muchos quieren salir a la vez, habrá que esperar",
      "Que el gestor se ha llevado la diferencia",
    ],
    ok: 2,
    exp: "El dinero que genera intereses es el que está prestado. Vuelve cuando los prestatarios devuelven o llegan depósitos nuevos. Por eso conviene mirar esa cifra antes de entrar, no el día que quieres salir.",
  },
  {
    q: "¿Quién decide a qué mercados va el dinero de una bóveda?",
    opts: [
      "Su gestor, una empresa que puede cobrar comisión por ello",
      "Los dueños del token MORPHO, en una votación",
      "Un algoritmo que Morpho programa igual para todas",
      "Cada depositante, mercado a mercado",
    ],
    ok: 0,
    exp: "El gestor, o «curator», elige los mercados y los límites de cada uno. Morpho no lo supervisa. Dos bóvedas en la misma moneda pueden llevar riesgos muy distintos.",
  },
];

export default function GuideMorphoQuiz() {
  return <GuideQuizBase slug="morpho" badgeId="guide-morpho" badgeName="Mercado a Medida" preguntas={PREGUNTAS} />;
}
