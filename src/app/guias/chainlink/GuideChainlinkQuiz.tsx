"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Por qué un contrato inteligente no puede consultar por sí mismo el precio del ether en internet?",
    opts: [
      "Porque consultar internet cuesta demasiado gas",
      "Porque todos los ordenadores de la red deben llegar al mismo resultado, y eso es imposible si cada uno consulta fuera por su cuenta",
      "Porque los precios de las criptomonedas son secretos",
      "Sí puede: Chainlink solo lo hace más rápido",
    ],
    ok: 1,
    exp: "Una blockchain solo conoce lo que está escrito en ella. Si cada nodo consultara una web, podrían obtener respuestas distintas y la red no se pondría de acuerdo. Por eso hace falta un oráculo.",
  },
  {
    q: "Siete nodos dan el precio del ether. Seis dicen unos 1.450 $ y uno, que miente, dice 4.500 $. ¿Qué precio se apunta si se usa la mediana?",
    opts: ["Unos 1.890 $, la media de todos", "4.500 $, el más alto", "Unos 1.450 $", "Ninguno: la ronda se anula"],
    ok: 2,
    exp: "La mediana es el valor del medio una vez ordenados. El mentiroso queda en un extremo y no cuenta. Con la media, en cambio, habría arrastrado el precio a unos 1.890 $ y podría provocar liquidaciones.",
  },
  {
    q: "El precio ETH/USD de Chainlink en Ethereum lo dan 31 operadores. ¿Cuántos tendrían que mentir a la vez para falsearlo?",
    opts: ["Uno basta, si es rápido", "Cuatro, como en cualquier red", "Dieciséis, más de la mitad", "Los 31: si uno dice la verdad, gana"],
    ok: 2,
    exp: "Con la mediana, el valor del medio solo cambia si los mentirosos son mayoría. Con 31 operadores hacen falta 16 de acuerdo. El método no hace imposible el engaño: lo encarece.",
  },
  {
    q: "¿Qué pasó con el precio de LUNA que daba Chainlink en mayo de 2022?",
    opts: [
      "Chainlink fue hackeado y dio un precio inventado",
      "El precio tenía un mínimo configurado en 0,10 $ y dejó de bajar aunque LUNA valía mucho menos",
      "Los nodos se desconectaron durante una semana",
      "Chainlink se negó a dar el precio de LUNA desde el principio",
    ],
    ok: 1,
    exp: "El dato dejó de actualizarse por debajo de su suelo de seguridad. Aplicaciones que se fiaban de él valoraron LUNA a 0,10 $ cuando valía unas diez veces menos, y alguien lo aprovechó.",
  },
  {
    q: "Compras LINK pensando en ponerlo a rendir con el staking de Chainlink. ¿Qué deberías saber antes?",
    opts: [
      "Que el staking está garantizado al 10 % anual",
      "Que el cupo público está lleno, paga un 4,32 % neto y solo respalda el precio del ether",
      "Que el staking crea LINK nuevo sin límite",
      "Que retirar es inmediato",
    ],
    ok: 1,
    exp: "El staking actual es una primera versión con cupo: el público, de 40.875.000 LINK, estaba lleno en diciembre de 2026. Paga un 4,32 % neto, respalda solo el precio ETH/USD de Ethereum y retirar lleva 28 días más 7.",
  },
];

export default function GuideChainlinkQuiz() {
  return <GuideQuizBase slug="chainlink" badgeId="guide-chainlink" badgeName="Mensajero Fiable" preguntas={PREGUNTAS} />;
}
