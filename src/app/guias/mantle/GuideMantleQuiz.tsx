"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "La tesorería de Mantle anuncia 1.033 millones de dólares, y 587 son MNT. ¿Con qué cifra conviene compararla?",
    opts: [
      "Con la total, porque un MNT vale lo mismo que un dólar",
      "Con ninguna: la tesorería no es pública",
      "Con los 446 millones que no son MNT, porque el resto vale lo que valga su propia moneda",
      "Con el doble, porque la mitad de los tokens no circula",
    ],
    ok: 2,
    exp: "Si MNT cae a la mitad, esos 587 millones también. Lo que no depende de su moneda son unos 446 millones: ether, bitcoin y dólares digitales, sobre todo.",
  },
  {
    q: "¿Qué derecho te da un MNT sobre el dinero de la tesorería?",
    opts: [
      "Ninguno: puedes votar, pero no cambiarlo por una parte",
      "Una parte proporcional, que se cobra cada año",
      "El de cambiarlo por ether cuando quieras",
      "Un interés fijo que paga Bybit",
    ],
    ok: 0,
    exp: "MNT sirve para pagar las comisiones de la red y para votar. No reparte ingresos ni se puede canjear por lo que hay en la caja.",
  },
  {
    q: "Quieres sacar tu dinero de la red Mantle a Ethereum por el puente oficial. ¿Cuánto cuentas con esperar?",
    opts: [
      "Unos segundos, como en cualquier pago",
      "Siempre siete días",
      "No se puede salir sin pasar por Bybit",
      "Algo más de 12 horas",
    ],
    ok: 3,
    exp: "El contrato exige 12 horas desde que se publica en Ethereum el estado de la red, y se publica más o menos cada hora. Los siete días son de las redes que usan otro tipo de prueba.",
  },
  {
    q: "El contrato de Mantle recibe una actualización que no te gusta. ¿Cuánto tiempo garantizado tienes para salir antes de que se aplique?",
    opts: [
      "Una semana",
      "Ninguno: seis de catorce firmas pueden aplicarla sin espera",
      "Doce horas",
      "Hasta que voten todos los dueños de MNT",
    ],
    ok: 1,
    exp: "Es uno de los dos riesgos que ETHBEAT marca en rojo. Las 12 horas son lo que tarda una retirada normal, no un aviso previo.",
  },
  {
    q: "¿Qué se sabe de la causa de la caída de MNT en la noche del 4 de diciembre de 2026?",
    opts: [
      "Que hackearon la red Mantle",
      "Que Bybit dejó de aceptar MNT",
      "Que cayó mucho más que Bitcoin y que no hay una causa confirmada",
      "Que la tesorería vendió todos sus tokens",
    ],
    ok: 2,
    exp: "Perdió un 23 % en una hora, con Bitcoin cayendo un 4 %. No hemos encontrado una explicación de Mantle ni de Bybit, así que cualquier motivo concreto es una suposición.",
  },
];

export default function GuideMantleQuiz() {
  return <GuideQuizBase slug="mantle" badgeId="guide-mantle" badgeName="Tesorería Abierta" preguntas={PREGUNTAS} />;
}
