"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Un minero de Pearl encuentra un bloque. ¿Qué ha comprobado la red?",
    opts: [
      "Que un cliente pagó por ese cálculo",
      "Que la respuesta de la IA era correcta",
      "Que multiplicó las tablas de números que dice, sin mirar de dónde salieron",
      "Que gastó menos electricidad que los demás",
    ],
    ok: 2,
    exp: "La prueba demuestra que el cálculo se hizo. No demuestra que alguien lo necesitara: también valen tablas inventadas al azar.",
  },
  {
    q: "Guardas tus PEARL un año y el valor total de la red no cambia. ¿Qué pasa con lo tuyo?",
    opts: [
      "Vale bastante menos, porque habrá un 67 % más de monedas",
      "Vale lo mismo, porque tienes las mismas monedas",
      "Vale más, porque el máximo está limitado",
      "Desaparece si no lo pones a minar",
    ],
    ok: 0,
    exp: "La misma tarta se reparte entre más trozos. Con 1.000 euros te quedarían unos 600. Es una cuenta, no un pronóstico.",
  },
  {
    q: "El equipo dice que guarda «alrededor del 4,6 %» de los PEARL. ¿Sobre qué cantidad está calculado?",
    opts: [
      "Sobre los que ya existían ese día",
      "Sobre los que se venden en los exchanges",
      "Sobre los que se crearán en un año",
      "Sobre los 2.100 millones que habrá al final",
    ],
    ok: 3,
    exp: "Son 98 millones. Frente a los 373 millones que se habían creado el 9 de noviembre de 2026, es un 26 %: uno de cada cuatro.",
  },
  {
    q: "Quieres comprar una RTX 4090 para minar PEARL. ¿Qué riesgo tiene además de la luz?",
    opts: [
      "Que las tarjetas gráficas no sirven para minar PEARL",
      "Que el borrador del próximo cambio de reglas la deja fuera",
      "Que la red deja de crear monedas en 2027",
      "Que solo pueden minar los socios de la empresa",
    ],
    ok: 1,
    exp: "El borrador PIP-3 solo admite dos familias de Nvidia, Hopper y Blackwell. La RTX 4090 no es de ninguna. Aún no hay fecha.",
  },
  {
    q: "En una aplicación ves «PRL» y crees que es Pearl. ¿Qué haces?",
    opts: [
      "Comprar: las siglas no se repiten",
      "Mirar solo que el precio sea parecido",
      "Comprobar el nombre y la red: en Coinbase, PRL es Perle, otra moneda",
      "Enviar una cantidad grande para probar",
    ],
    ok: 2,
    exp: "La moneda de Pearl figura como PEARL en Coinbase y Kraken, y sus direcciones empiezan por prl1. Perle es un token de la red Solana.",
  },
];

export default function GuidePearlQuiz() {
  return <GuideQuizBase slug="pearl" badgeId="guide-pearl" badgeName="Trabajo Útil" preguntas={PREGUNTAS} />;
}
