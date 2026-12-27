"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Ana paga a Luis, y Eva paga a Marcos, en el mismo instante. ¿Qué hace Aptos?",
    opts: [
      "Rechaza uno de los dos pagos",
      "Pone los dos pagos en fila, por orden de comisión",
      "Pide a los cuatro que avisen antes de qué cuentas van a tocar",
      "Procesa los dos a la vez y comprueba después que no se han pisado",
    ],
    ok: 3,
    exp: "Block-STM ejecuta a la vez y comprueba después. Si dos operaciones tocan la misma cuenta, repite solo la que se equivocó. Quien pide declarar antes las cuentas es Solana.",
  },
  {
    q: "Lees que Aptos hace 170.000 operaciones por segundo. ¿Qué es esa cifra?",
    opts: [
      "La media del último mes",
      "Una prueba de laboratorio de sus creadores; la red real hace unas 110 de media",
      "El máximo que alcanzó la red en diciembre de 2026",
      "Las operaciones que hace en un día",
    ],
    ok: 1,
    exp: "Sale del artículo técnico de Block-STM. En los 30 días medidos, la red hizo unas 110 por segundo de media, con un pico de 2.434.",
  },
  {
    q: "¿Qué pasa con el máximo de 2.100 millones de APT?",
    opts: [
      "Ya se ha alcanzado",
      "El programa impide crear uno más desde 2022",
      "Se aprobó en marzo de 2026, pero el programa de la red todavía no lo aplica",
      "Se votó y se rechazó",
    ],
    ok: 2,
    exp: "La votación salió adelante sin votos en contra, y su propio texto decía que el código vendría después. El 27 de diciembre de 2026 seguía sin estar.",
  },
  {
    q: "Tienes 1.000 APT en staking todo el año y el precio cae un 20 %. ¿Cómo acabas, en euros?",
    opts: [
      "Perdiendo: cobras unos 24 APT, pero la bajada pesa mucho más",
      "Ganando, porque el staking lo compensa",
      "Igual, porque la red devuelve la diferencia",
      "Sin nada, porque pierdes los APT bloqueados",
    ],
    ok: 0,
    exp: "Con un 8 % de comisión cobras unos 24 APT. El saldo del año es de unos 58 euros menos: el staking da más monedas, no protege su precio.",
  },
  {
    q: "Aptos hace 9,5 millones de operaciones al día. ¿Quién las hace, sobre todo?",
    opts: [
      "Millones de personas pagando en tiendas",
      "BlackRock, con su fondo BUIDL",
      "Decibel, un mercado de futuros que funciona con programas automáticos",
      "Los validadores, al cobrar su recompensa",
    ],
    ok: 2,
    exp: "En nuestra muestra, 97 de cada 100 eran de Decibel, y tres direcciones enviaban el 88 % del total. Muchas operaciones no significan muchos usuarios.",
  },
];

export default function GuideAptosQuiz() {
  return <GuideQuizBase slug="aptos" badgeId="guide-aptos" badgeName="Bloque Paralelo" preguntas={PREGUNTAS} />;
}
