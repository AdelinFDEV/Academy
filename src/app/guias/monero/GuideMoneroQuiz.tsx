"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Qué tres datos de una operación oculta Monero y Bitcoin enseña?",
    opts: [
      "La fecha, la comisión y el número de bloque",
      "Quién envía, quién recibe y cuánto",
      "El país, el idioma y el dispositivo",
      "El nombre, el DNI y el banco",
    ],
    ok: 1,
    exp: "Monero usa una técnica para cada dato: firmas en anillo para el emisor, direcciones de un solo uso para el receptor y cantidades cifradas. La fecha y la comisión sí se ven.",
  },
  {
    q: "Vives en España y tienes XMR en tu propia cartera. ¿Estás incumpliendo alguna ley?",
    opts: [
      "Sí: Monero está prohibida en la Unión Europea",
      "Sí, desde que Kraken la retiró en 2024",
      "No: tenerla es legal; las restricciones afectan a las empresas que la ofrecen",
      "Solo si tienes más de 1.000 euros",
    ],
    ok: 2,
    exp: "Ninguna norma prohíbe a un particular tener Monero. La regulación europea obliga a plataformas y custodios, y por eso en diciembre de 2026 ninguna plataforma autorizada en Europa la vende.",
  },
  {
    q: "¿Qué cambia el 10 de julio de 2027 con el reglamento europeo contra el blanqueo?",
    opts: [
      "Se confiscan las monedas de privacidad",
      "Los exchanges y custodios de la UE no podrán operar con monedas de anonimato reforzado",
      "Monero pasa a ser pública por ley",
      "Nada: es una recomendación",
    ],
    ok: 1,
    exp: "El artículo 79 del Reglamento (UE) 2024/1624 prohíbe a los proveedores de servicios mantener cuentas con estas monedas. No afecta a tu cartera propia, pero cierra la vía regulada.",
  },
  {
    q: "Usas Monero con una cartera conectada a un nodo que no es tuyo. ¿Qué puede saber quien gestiona ese nodo?",
    opts: [
      "Nada: en Monero todo va cifrado",
      "Tu saldo y a quién pagas",
      "Tu dirección IP y la hora a la que envías cada operación",
      "Tu clave privada",
    ],
    ok: 2,
    exp: "La cadena oculta quién paga, quién cobra y cuánto, pero no tu conexión. Los casos de rastreo conocidos se apoyan en eso, en las plataformas que identifican al cliente y en los descuidos, no en romper la criptografía.",
  },
  {
    q: "Compraste bitcoin por 500 € y, cuando vale 626 €, lo cambias por Monero. ¿Qué dice Hacienda?",
    opts: [
      "Nada, hasta que vuelvas a euros",
      "Nada, porque el cambio a Monero no se ve",
      "Que has vendido el bitcoin: es una permuta, y tienes una ganancia de 126 € que declarar",
      "Que el Monero está exento por ser una moneda de privacidad",
    ],
    ok: 2,
    exp: "Cambiar una criptomoneda por otra es una permuta, y tributa aunque no toques euros. Como hoy Monero se consigue casi siempre cambiando otra moneda, comprarla ya genera una operación que declarar. Y el registro lo tienes que guardar tú.",
  },
];

export default function GuideMoneroQuiz() {
  return <GuideQuizBase slug="monero" badgeId="guide-monero" badgeName="Sobre Cerrado" preguntas={PREGUNTAS} />;
}
