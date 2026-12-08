"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Qué hace falta para que una criptomoneda sea poscuántica «por defecto»?",
    opts: [
      "Que su web diga que es resistente a la computación cuántica",
      "Que todas las firmas de la red, desde el primer bloque, usen un sistema que un ordenador cuántico no sabe romper",
      "Que cada usuario pueda activar una firma poscuántica si quiere",
      "Que tenga una red de pruebas con firmas poscuánticas",
    ],
    ok: 1,
    exp: "Opcional, en pruebas o prometido no cuenta. Solo es poscuántica por defecto la red en la que todas las firmas son resistentes desde el primer bloque, sin que nadie tenga que activar nada.",
  },
  {
    q: "QANX se disparó con el susto de la cuántica. ¿Por qué no pasa el corte?",
    opts: [
      "Porque usa firmas basadas en hash",
      "Porque es demasiado antigua",
      "Porque hoy vive en Ethereum y BNB Chain con la firma de siempre, y su red poscuántica no ha salido",
      "Porque solo se puede minar con ASIC",
    ],
    ok: 2,
    exp: "La moneda de QANplatform es hoy un token de Ethereum y BNB Chain que firma con curva elíptica. Su red propia, la poscuántica, no tiene fecha de lanzamiento.",
  },
  {
    q: "Compras QTC, la moneda de Quantus, en Solana. ¿Tienes la protección poscuántica?",
    opts: [
      "Sí: QTC es poscuántica esté donde esté",
      "No: esa copia vive en Solana y firma con la clave de Solana",
      "Sí, siempre que la guardes más de un año",
      "Solo si la compras con euros",
    ],
    ok: 1,
    exp: "Un token envuelto firma con las reglas de la red donde vive. La protección de Quantus solo la tienes con la moneda en su propia red.",
  },
  {
    q: "QRL vale unos 122 millones de dólares y mueve unos 155.000 al día. ¿Qué significa eso para quien compra?",
    opts: [
      "Que es imposible que su precio baje",
      "Que con tan poco volumen, una compra o una venta grande mueve mucho el precio",
      "Que es la más usada para pagar de todas las criptomonedas",
      "Nada: el volumen no influye en el precio",
    ],
    ok: 1,
    exp: "Se negocia poco más de una moneda de cada mil al día. Cuanto menos volumen, más empuja el precio tu propia orden, al comprar y sobre todo al vender.",
  },
  {
    q: "¿Qué tienen en común las firmas de QRL y de Mochimo?",
    opts: [
      "Las dos son de retículos, como la de Abelian",
      "Las dos están solo en una red de pruebas",
      "Las dos se basan en hash, y cada llave firma una sola vez",
      "Las dos copian la firma de Bitcoin",
    ],
    ok: 2,
    exp: "QRL usa XMSS y Mochimo WOTS+, dos firmas basadas en hash. Firmar dos veces con la misma llave pone en peligro la dirección: QRL tacha las llaves usadas y Mochimo estrena una en cada envío.",
  },
];

export default function GuidePoscuanticasQuiz() {
  return <GuideQuizBase slug="criptomonedas-poscuanticas" badgeId="guide-poscuanticas" badgeName="Cinco de Catorce" preguntas={PREGUNTAS} />;
}
