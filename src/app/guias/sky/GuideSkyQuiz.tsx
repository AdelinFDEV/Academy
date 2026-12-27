"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Encuentras 1 MKR en una cartera vieja y lo cambias con la penalización del 6 %. ¿Qué recibes?",
    opts: [
      "24.000 SKY, porque el cambio es fijo",
      "1 SKY, porque son la misma moneda",
      "22.560 SKY: 24.000 menos el 6 %",
      "Nada: el plazo terminó en septiembre de 2025",
    ],
    ok: 2,
    exp: "El cambio de partida es de 24.000 SKY por MKR y el contrato se queda la penalización: 1.440 SKY con el 6 %. No hay fecha límite, pero la penalización sube un punto cada tres meses, siempre por votación.",
  },
  {
    q: "Tienes DAI y lees que Maker ahora se llama Sky. ¿Qué tienes que hacer?",
    opts: [
      "Nada obligatorio: DAI sigue vivo y se cambia uno a uno por USDS cuando quieras",
      "Cambiarlos cuanto antes, porque DAI también tiene penalización",
      "Convertirlos en MKR y después en SKY",
      "Venderlos: DAI dejó de tener respaldo",
    ],
    ok: 0,
    exp: "La penalización solo afecta a MKR. DAI y USDS salen del mismo sistema, comparten respaldo y se cambian uno a uno en los dos sentidos. Lo que sí cambia es dónde puedes usarlos: en Europa, varios exchanges los han retirado.",
  },
  {
    q: "¿De dónde sale el 3,8 % anual que paga sUSDS?",
    opts: [
      "De crear SKY nuevos cada día",
      "De lo que gana Sky con el dinero que respalda USDS; el porcentaje lo fija una votación",
      "Del banco central, a través de los bonos",
      "De la penalización que pagan los que cambian MKR tarde",
    ],
    ok: 1,
    exp: "Sky cobra intereses a quien usa sus dólares y reparte una parte. El porcentaje se vota: puede bajar, y no lo garantiza nadie.",
  },
  {
    q: "En noviembre de 2026, quien tenía stUSDS no pudo retirar durante semanas. ¿Por qué no les pasó a los de sUSDS?",
    opts: [
      "Porque sUSDS lo cubre un fondo de garantía",
      "Porque sUSDS estaba congelado y nadie lo intentó",
      "Porque son dos nombres de lo mismo y sí les pasó",
      "Porque stUSDS presta a quien deja SKY en garantía, y ese dinero estaba casi todo prestado; sUSDS es aparte",
    ],
    ok: 3,
    exp: "Una letra cambia el riesgo. stUSDS financia préstamos con garantía en SKY: si todo está prestado, no hay con qué pagar las salidas. El mayor deudor era la empresa del cofundador.",
  },
  {
    q: "Casi 10.200 millones de SKY están delegados para votar. ¿Qué dato de la guía obliga a la cautela?",
    opts: [
      "Que nadie ha votado nunca",
      "Que cada persona tiene un solo voto",
      "Que una sola dirección reúne el 54,7 % de lo delegado",
      "Que solo votan los que tienen MKR",
    ],
    ok: 2,
    exp: "Se vota con monedas, no por personas. El 27 de diciembre, los dos primeros delegados sumaban el 79,2 %. Y esas votaciones deciden la penalización, el rendimiento y hasta el código de USDS.",
  },
];

export default function GuideSkyQuiz() {
  return <GuideQuizBase slug="sky" badgeId="guide-sky" badgeName="Cambio de Guardia" preguntas={PREGUNTAS} />;
}
