"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Pagas un café con Dash y el bar lo da por bueno en dos segundos, sin esperar a un bloque. ¿Quién lo respalda?",
    opts: [
      "Dash Core Group, que revisa cada pago",
      "Un minero, que ha metido el pago en un bloque",
      "Un grupo de masternodes, que ha firmado que esas monedas ya están gastadas",
      "Nadie: el bar se fía de ti",
    ],
    ok: 2,
    exp: "Es InstantSend. El grupo de masternodes bloquea esas monedas y la red rechaza cualquier otro pago que intente gastarlas. El bloque llega después.",
  },
  {
    q: "Un masternode cobra unos 70 DASH al año por cada 1.000. Si el precio cae un 25 % en ese año, ¿qué te pasa?",
    opts: [
      "Pierdes: el 7 % en DASH no tapa una caída del 25 % en euros",
      "Ganas un 7 % en euros, pase lo que pase",
      "Ni ganas ni pierdes, porque el depósito está protegido",
      "La red te compensa con más DASH",
    ],
    ok: 0,
    exp: "Los premios se cobran en DASH, así que valen menos cuando el precio baja, y tu depósito también. Falta aún restar el servidor.",
  },
  {
    q: "Mandas DASH desde tu cartera con un pago normal, sin mezclar ni blindar nada. ¿Qué puede ver cualquiera?",
    opts: [
      "Nada: Dash oculta todos los pagos",
      "Solo la fecha",
      "Solo la cantidad, nunca las direcciones",
      "Las direcciones y la cantidad, igual que en Bitcoin",
    ],
    ok: 3,
    exp: "La privacidad de Dash es optativa. Si no la usas, el pago queda a la vista en la cadena.",
  },
  {
    q: "«En 2027 Europa prohíbe Dash». ¿Qué falla en esa frase?",
    opts: [
      "Nada: el reglamento nombra a Dash y prohíbe tenerlo",
      "La norma obliga a las plataformas, no a quien guarda la moneda, y no trae una lista de nombres",
      "La norma solo afecta a los mineros",
      "Esa norma se retiró en 2026",
    ],
    ok: 1,
    exp: "El Reglamento (UE) 2024/1624 limita lo que pueden ofrecer las plataformas desde el 10 de julio de 2027. Que Dash encaje en su definición es una lectura muy razonable, pero nadie lo ha confirmado.",
  },
  {
    q: "¿De dónde sale el dinero con el que se paga al equipo que programa Dash?",
    opts: [
      "De una comisión sobre cada pago",
      "De un banco que financia el proyecto",
      "De un fondo que se lleva hasta el 20 % de las monedas nuevas y que votan los masternodes",
      "De los DASH que se guardaron los fundadores en 2014",
    ],
    ok: 2,
    exp: "Cada mes, unos 30 días, los masternodes votan qué propuestas se pagan. Lo que no se gasta no llega a crearse.",
  },
];

export default function GuideDashQuiz() {
  return <GuideQuizBase slug="dash" badgeId="guide-dash" badgeName="Pago al Instante" preguntas={PREGUNTAS} />;
}
