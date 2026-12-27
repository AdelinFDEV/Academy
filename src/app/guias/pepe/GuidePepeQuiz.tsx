"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Te ofrecen «PEPE» en una web nueva y quieres saber si es el de esta guía. ¿Qué miras?",
    opts: [
      "Que el dibujo sea la misma rana",
      "Que las siglas sean PEPE",
      "Que el precio tenga muchos ceros",
      "Que la dirección del contrato sea la misma, letra a letra",
    ],
    ok: 3,
    exp: "El nombre, las siglas y el dibujo los copia cualquiera. La dirección del contrato, no: en Ethereum, el de Pepe empieza por 0x6982 y acaba en 1933.",
  },
  {
    q: "Los creadores renunciaron a la propiedad del contrato. ¿Qué te garantiza eso?",
    opts: [
      "Que el precio no puede caer",
      "Que nadie puede crear más PEPE ni ponerle un impuesto a las ventas",
      "Que ninguna cartera tiene muchos PEPE",
      "Que alguien te devuelve el dinero si algo sale mal",
    ],
    ok: 1,
    exp: "Las reglas quedan fijas para siempre, también las malas: la cartera que bloquearon antes de renunciar sigue bloqueada y nadie puede liberarla.",
  },
  {
    q: "El 24 de agosto de 2023 salieron 16 billones de PEPE hacia los exchanges. ¿De dónde salieron?",
    opts: [
      "De la cartera de reserva del equipo, con las firmas que pedía",
      "De un fallo en el código del token",
      "Del fondo de Uniswap, que se vació",
      "De una cartera de Binance que hackearon",
    ],
    ok: 0,
    exp: "El contrato no falló. La cartera del equipo pedía cinco firmas de ocho, y las tuvo. Por eso conviene mirar quién guarda las monedas, además del código.",
  },
  {
    q: "Tienes 16 billones de PEPE, que en pantalla valen 57 millones de euros. ¿Por qué no cobrarías eso en su fondo de Uniswap?",
    opts: [
      "Porque el fondo cobra un 80 % de comisión",
      "Porque el contrato prohíbe vender tanto",
      "Porque el fondo solo tiene unos 11 millones de euros en ETH, y cada venta baja el precio",
      "Porque los PEPE antiguos valen menos",
    ],
    ok: 2,
    exp: "Cobrarías unos 9,2 millones y dejarías el precio un 97 % más abajo. La capitalización multiplica un precio por todas las monedas; no es dinero esperando en una caja.",
  },
  {
    q: "¿Qué haría falta para que 1 PEPE valiera 1 céntimo de euro?",
    opts: [
      "Que subiera unas diez veces",
      "Que todos los PEPE juntos valieran unos 4,2 billones de euros, más que todas las criptomonedas de hoy",
      "Que el equipo quemara un 10 % de los tokens",
      "Que lo admitiera un exchange más",
    ],
    ok: 1,
    exp: "Hay 420,69 billones de PEPE. A 1 céntimo cada uno salen 4,2 billones de euros: unas 2,5 veces lo que valen hoy todas las criptomonedas juntas.",
  },
];

export default function GuidePepeQuiz() {
  return <GuideQuizBase slug="pepe" badgeId="guide-pepe" badgeName="Letra Pequeña" preguntas={PREGUNTAS} />;
}
