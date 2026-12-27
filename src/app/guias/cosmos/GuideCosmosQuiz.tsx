"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Lees que un gran banco va a crear su propia red con las herramientas de Cosmos. ¿Qué significa para tus ATOM?",
    opts: [
      "Que el banco tendrá que comprar ATOM para usarlas",
      "Que cobrarás una parte de sus comisiones",
      "Por sí solo, nada: puede usar la tecnología sin tocar ATOM",
      "Que su red pasará a formar parte de Cosmos Hub",
    ],
    ok: 2,
    exp: "Las herramientas son de código abierto y cada red elige su propia moneda. dYdX, Injective o Celestia lo hacen así. ATOM solo protege Cosmos Hub.",
  },
  {
    q: "Tu staking paga un 14,7 % en ATOM y la red crea un 10 % más de monedas al año. ¿Cuánto crece tu parte de la red?",
    opts: [
      "Alrededor de un 4,2 %",
      "Un 14,7 %",
      "Un 24,7 %",
      "Nada: queda exactamente igual",
    ],
    ok: 0,
    exp: "Tienes 1,147 veces tus ATOM, pero hay 1,10 veces más en total. Al dividir sale un 4,2 %. Y eso no dice nada del precio, que puede restar mucho más.",
  },
  {
    q: "Tienes ATOM en staking y mañana quieres venderlos. ¿Qué pasa?",
    opts: [
      "Se venden al momento, con una pequeña penalización",
      "Pierdes las recompensas de todo el año",
      "Tienes que esperar al final del trimestre",
      "Pides la salida y esperas 21 días, sin cobrar y con el precio moviéndose",
    ],
    ok: 3,
    exp: "La espera es de 21 días. Cambiar de validador sí es inmediato, pero sacar los ATOM para venderlos no.",
  },
  {
    q: "Envías ATOM desde tu cartera a un exchange. ¿Qué dato, además de la dirección, no puede faltar?",
    opts: [
      "El nombre de tu validador",
      "El memo, que identifica que el ingreso es tuyo",
      "El número de bloque",
      "Tus palabras secretas",
    ],
    ok: 1,
    exp: "El exchange usa una misma dirección para muchos clientes y distingue los ingresos por el memo. Las palabras secretas no se escriben ni se envían nunca.",
  },
  {
    q: "¿En qué punto está el rediseño de ATOM el 27 de diciembre de 2026?",
    opts: [
      "Aprobado entero: la inflación ya ha bajado al 7 %",
      "Solo está aprobado el primer paso, que corrigió el cálculo de la emisión",
      "Rechazado por completo",
      "Terminado: ATOM ya tiene un máximo de monedas",
    ],
    ok: 1,
    exp: "El 11 de diciembre se aprobó corregir un ajuste que hacía crear en torno a un 12,8 % al año en vez del 10 %. Los otros tres pasos se votarían entre enero y febrero de 2027.",
  },
];

export default function GuideCosmosQuiz() {
  return <GuideQuizBase slug="cosmos" badgeId="guide-cosmos" badgeName="Red de Redes" preguntas={PREGUNTAS} />;
}
