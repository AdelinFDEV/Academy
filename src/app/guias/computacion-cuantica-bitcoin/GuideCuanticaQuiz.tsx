"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

/** La pregunta 3 lleva fechas de diciembre de 2026: se revisa con la guía. */
const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Lees un titular: «La inteligencia artificial rompe RSA». ¿Qué significa eso para tus bitcoin?",
    opts: [
      "Que hay que venderlos ya: Bitcoin se protege con RSA",
      "Poco, de entrada: Bitcoin no usa RSA, firma con una curva elíptica",
      "Nada, nunca: la criptografía de Bitcoin no se puede romper",
      "Que la minería deja de funcionar",
    ],
    ok: 1,
    exp: "Bitcoin no usa RSA: firma con la curva elíptica secp256k1 y usa funciones hash. Un ordenador cuántico grande amenazaría a las dos primeras familias, pero un titular sobre RSA no es un titular sobre Bitcoin.",
  },
  {
    q: "¿Qué necesita ver un atacante con un ordenador cuántico para intentar sacar tu clave privada?",
    opts: [
      "Tu dirección, que es pública",
      "Tu frase de recuperación",
      "Tu clave pública, que en muchas direcciones no se ve hasta que gastas",
      "El saldo de tu cartera",
    ],
    ok: 2,
    exp: "El algoritmo de Shor parte de la clave pública. Una dirección normal solo enseña su huella, y la clave se publica al gastar. Por eso importa tanto no reutilizar direcciones.",
  },
  {
    q: "¿Qué prometieron nueve colaboradores de Bitcoin el 3 de diciembre de 2026?",
    opts: [
      "Activar las firmas poscuánticas en enero de 2027",
      "Congelar las monedas de Satoshi",
      "Borradores de propuestas antes de acabar enero de 2027, sin fecha de activación",
      "Cambiar Bitcoin a la misma criptografía que Solana",
    ],
    ok: 2,
    exp: "Prometieron borradores: un esquema de firma, su encaje en Bitcoin y un tipo de dirección nuevo. Firman a título personal, y adoptar el cambio dependerá de los usuarios. Proponer no es activar.",
  },
  {
    q: "Tienes bitcoin en una dirección bc1q de la que nunca has gastado. ¿Cómo está su clave pública?",
    opts: [
      "Escondida detrás de una huella: es la situación más protegida hoy",
      "A la vista desde el primer día",
      "A la vista solo si el saldo es grande",
      "No tiene clave pública",
    ],
    ok: 0,
    exp: "Las direcciones bc1q, 1 y 3 guardan la huella de la clave, no la clave. Mientras no gastes desde ellas, no hay nada de lo que partir. Las bc1p (Taproot) sí la enseñan desde el principio.",
  },
  {
    q: "Asustado, cambias tus bitcoin por una criptomoneda «poscuántica» sin pasar por euros. ¿Qué ve Hacienda en España?",
    opts: [
      "Nada, porque no has tocado euros",
      "Una permuta: tributa como una venta de tus bitcoin",
      "Un movimiento entre carteras tuyas",
      "Una donación",
    ],
    ok: 1,
    exp: "Cambiar una criptomoneda por otra es una permuta, y cierra la ganancia o la pérdida de la que entregas. Mover bitcoin entre direcciones tuyas no: ahí no cambian de dueño.",
  },
];

export default function GuideCuanticaQuiz() {
  return <GuideQuizBase slug="computacion-cuantica-bitcoin" badgeId="guide-computacion-cuantica" badgeName="Guardián Poscuántico" preguntas={PREGUNTAS} />;
}
