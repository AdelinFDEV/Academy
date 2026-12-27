"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Por qué Jupiter partió la orden de 100.000 dólares entre varios mercados?",
    opts: [
      "Porque la ley obliga a repartir las órdenes grandes",
      "Para cobrar una comisión en cada mercado",
      "Porque un solo fondo se vacía con una orden así y cada unidad sale más cara",
      "Porque Solana no admite operaciones de más de 65.000 dólares",
    ],
    ok: 2,
    exp: "Es el impacto en el precio. Con un solo fondo, la oferta era de 386.544 JUP; con la mejor vía de Jupiter, de 504.346.",
  },
  {
    q: "Quieres cambiar 100.000 dólares por una moneda con muy poca liquidez. ¿Qué te sale más caro?",
    opts: [
      "Mover el precio con tu propia orden",
      "La comisión de Jupiter",
      "La comisión de la red Solana",
      "Nada: un agregador siempre encuentra un buen precio",
    ],
    ok: 0,
    exp: "En el ejemplo de KMNO, la comisión eran 100 dólares y el coste total, 63.832. Un agregador reparte la liquidez que hay; no la crea.",
  },
  {
    q: "Compras JLP y los que apuestan en los perpetuos de Jupiter tienen una racha ganadora. ¿Qué pasa?",
    opts: [
      "Ganas más, porque hay más comisiones y nada que pagar",
      "Nada: JLP vale siempre un dólar",
      "Jupiter paga las ganancias de su bolsillo",
      "El fondo paga esas ganancias, así que tu parte vale menos",
    ],
    ok: 3,
    exp: "JLP es la otra parte de la apuesta. Se queda el 75 % de las comisiones y lo que pierden los apostantes, pero también paga cuando ganan. Además sube y baja con SOL, ether y bitcoin.",
  },
  {
    q: "¿Qué te da tener JUP?",
    opts: [
      "Una parte de los beneficios de Jupiter, cada trimestre",
      "Voto en las decisiones si lo bloqueas, pero ningún derecho directo sobre las comisiones",
      "Permiso para usar el buscador de precios",
      "Una acción de la empresa",
    ],
    ok: 1,
    exp: "La mitad de los ingresos de cambios y perpetuos se dedica a recomprar JUP, pero no se reparte entre quienes lo tienen. Para cambiar monedas en Jupiter no hace falta JUP.",
  },
  {
    q: "La votación de febrero de 2026 aprobó la «emisión neta cero». ¿Qué significa para los 700 millones de JUP del Jupuary?",
    opts: [
      "Se destruyeron para siempre",
      "Se repartieron entre los que votaron",
      "Volvieron a la reserva: siguen existiendo y otra votación podría moverlos",
      "Se vendieron para pagar las recompras",
    ],
    ok: 2,
    exp: "Aplazar no es quemar. Lo que sí se quemó fueron 3.000 millones en enero de 2025. Las reservas del proyecto siguen guardando más de la mitad de los JUP que existen.",
  },
];

export default function GuideJupiterQuiz() {
  return <GuideQuizBase slug="jupiter" badgeId="guide-jupiter" badgeName="Mejor Ruta" preguntas={PREGUNTAS} />;
}
