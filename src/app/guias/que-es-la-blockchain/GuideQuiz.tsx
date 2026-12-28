"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Alguien cambia una cifra en un bloque antiguo de su copia. ¿Qué pasa?",
    opts: [
      "El cambio llega a todas las copias en unos minutos",
      "La huella de ese bloque cambia, deja de encajar con el siguiente y los demás ignoran su copia",
      "La red se para hasta que un administrador lo revisa",
      "No pasa nada si el bloque tiene más de un año",
    ],
    ok: 1,
    exp: "Cada bloque guarda la huella del anterior. Al cambiar uno, el enlace se rompe, y el resto de la red conserva la copia buena.",
  },
  {
    q: "¿En qué se diferencian la prueba de trabajo y la prueba de participación?",
    opts: [
      "En la primera se compite con cálculo y electricidad; en la segunda se dejan monedas en garantía",
      "En nada: son dos nombres de lo mismo",
      "La segunda gasta más energía que la primera",
      "La primera es de redes privadas y la segunda, de públicas",
    ],
    ok: 0,
    exp: "Bitcoin usa la primera. Ethereum pasó a la segunda en septiembre de 2022 y redujo su gasto de energía un 99,95 %.",
  },
  {
    q: "Una sola empresa lleva una blockchain y decide quién entra. ¿Qué tipo es?",
    opts: ["Pública", "De consorcio", "De capa 2", "Privada"],
    ok: 3,
    exp: "En una privada manda su dueña. En una de consorcio se lo reparten varias entidades, y en una pública puede participar cualquiera que cumpla las reglas.",
  },
  {
    q: "¿Por qué cerró TradeLens, la blockchain de logística de Maersk e IBM?",
    opts: [
      "Porque un ataque del 51 % borró sus datos",
      "Porque la Unión Europea la prohibió",
      "Porque no consiguió la colaboración de todo el sector ni ser rentable",
      "Porque se pasó a Bitcoin",
    ],
    ok: 2,
    exp: "Maersk lo explicó el 29 de noviembre de 2022: la plataforma funcionaba, pero un registro compartido no sirve de mucho si no lo comparten todos.",
  },
  {
    q: "En los grandes robos de los últimos años, ¿qué suele fallar?",
    opts: [
      "La cadena de Bitcoin, que se reescribe a menudo",
      "Lo que hay alrededor: plataformas, puentes, claves y personas engañadas",
      "Los exploradores de bloques",
      "La función que calcula las huellas",
    ],
    ok: 1,
    exp: "En Binance falló el servicio que firmaba retiradas; en Bybit, engañaron a quienes autorizaban. La cadena apuntó los envíos tal como se los mandaron.",
  },
];

/** El quiz de la guía. Las cifras y los casos son los de page.tsx: se cambian a la vez. */
export default function GuideQuiz() {
  return (
    <GuideQuizBase
      slug="que-es-la-blockchain"
      badgeId="guide-blockchain"
      badgeName="Arquitecto de Cadenas"
      preguntas={PREGUNTAS}
    />
  );
}
