"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Quién fija el precio de una moneda recién creada en Pump.fun?",
    opts: [
      "Su creador, al publicarla",
      "Un comité de Pump.fun",
      "Una fórmula: sube con cada compra y baja con cada venta",
      "El precio medio de otras monedas parecidas",
    ],
    ok: 2,
    exp: "La curva es una fórmula escrita en un programa de Solana. Cada compra encarece el siguiente token y cada venta lo abarata.",
  },
  {
    q: "Compras 100 € en la web y vendes enseguida, sin que nadie más opere. ¿Cuánto recuperas?",
    opts: ["Unos 96,63 €", "100 €", "98,75 €", "Nada"],
    ok: 0,
    exp: "Pagas el 1,70 % al entrar y otro 1,70 % al salir: 1,25 % de la curva más 0,45 % de la web. Empiezas perdiendo un 3,4 %.",
  },
  {
    q: "Según Bitquery, ¿cuántas monedas de Pump.fun llegaron a graduarse entre noviembre de 2025 y octubre de 2026?",
    opts: ["Una de cada 3", "Una de cada 10", "Casi todas", "Una de cada 58"],
    ok: 3,
    exp: "Una de cada 58. Y el 79 % no volvió a tener una sola operación después de su primer día.",
  },
  {
    q: "¿Qué derecho te da tener la moneda PUMP?",
    opts: [
      "Una parte de los ingresos de la plataforma",
      "Ninguno sobre ingresos, beneficios ni dividendos",
      "Acciones de la empresa",
      "Un interés fijo cada mes",
    ],
    ok: 1,
    exp: "Lo dice el propio anuncio oficial del 28 de abril de 2026: PUMP no es una acción, ni deuda, ni un derecho a los ingresos.",
  },
  {
    q: "Cambias SOL por una moneda de Pump.fun. ¿Qué ve Hacienda?",
    opts: [
      "Nada hasta que pases a euros",
      "Una compra exenta por ser pequeña",
      "Una permuta: tributa la ganancia o la pérdida de tu SOL",
      "Un regalo",
    ],
    ok: 2,
    exp: "Cambiar una cripto por otra es una permuta. Al volver a SOL haces otra, así que cada ida y vuelta son dos operaciones que declarar.",
  },
];

export default function GuidePumpFunQuiz() {
  return (
    <GuideQuizBase slug="pump-fun" badgeId="guide-pump-fun" badgeName="Curva Completa" preguntas={PREGUNTAS} />
  );
}
