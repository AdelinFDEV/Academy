"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Tienes 100 NIGHT registrados y haces 50 operaciones en Midnight. ¿Cuántos NIGHT te quedan?",
    opts: [
      "50: cada operación cuesta un NIGHT",
      "Depende del precio de NIGHT ese día",
      "100: la comisión se paga con el DUST que generan",
      "Ninguno, porque NIGHT se convierte en DUST",
    ],
    ok: 2,
    exp: "NIGHT no se gasta al operar. Genera DUST, unos 71 al día con 100 NIGHT, y con ese saldo se pagan las comisiones.",
  },
  {
    q: "Las webs de precios dicen que circulan 16.607 millones de NIGHT. ¿Qué parte corresponde a lo asignado a la Fundación y su filial?",
    opts: [
      "Unos 73 de cada 100",
      "Ninguna: lo suyo está bloqueado",
      "Unos 10 de cada 100",
      "Todo: nadie más tiene NIGHT",
    ],
    ok: 0,
    exp: "La Fundación recibió 8.400 millones y Midnight TGE, 3.660, sin bloqueo. Suman 12.060 de los 16.607 que cuentan como circulantes. Lo reclamado por personas son 4.547.",
  },
  {
    q: "¿Quién produce los bloques de Midnight en diciembre de 2026?",
    opts: [
      "Cualquiera que tenga NIGHT suficientes",
      "Los operadores de Cardano, por sorteo",
      "Mineros con ordenadores potentes",
      "Un grupo cerrado de operadores autorizados",
    ],
    ok: 3,
    exp: "La cadena reserva 130 turnos a operadores autorizados y 0 a los que se registren. El plan es abrirlo a los operadores de Cardano, pero la documentación no da fecha.",
  },
  {
    q: "Quieres generar DUST y te ofrecen NIGHT en BNB Chain. ¿Te sirve?",
    opts: [
      "Sí: es la misma moneda en todas partes",
      "No: esa versión es un vale de un puente ajeno y no genera DUST",
      "Sí, pero genera la mitad",
      "Solo si la guardas en un exchange",
    ],
    ok: 1,
    exp: "Generan DUST los NIGHT de Cardano y los de Midnight, una vez registrados. Los de BNB Chain los emitió el puente de Wanchain, el que sufrió el robo de julio de 2026.",
  },
  {
    q: "Una web te ofrece hoy cobrar tu Lost-and-Found si conectas la cartera. ¿Qué piensas?",
    opts: [
      "Que hay prisa: el plazo acaba en marzo de 2027",
      "Que es normal: todas las webs pueden repartir NIGHT",
      "Que es sospechosa: el proyecto dice que esa fase no tendrá página propia",
      "Que basta con darle la frase de recuperación",
    ],
    ok: 2,
    exp: "Lost-and-Found funcionará con un contrato en Midnight, y el libro blanco no prevé una web para ayudarte. El plazo de marzo de 2027 es para retirar lo que ya reclamaste, en midnight.gd.",
  },
];

export default function GuideMidnightQuiz() {
  return <GuideQuizBase slug="midnight" badgeId="guide-midnight" badgeName="Secreto Demostrable" preguntas={PREGUNTAS} />;
}
