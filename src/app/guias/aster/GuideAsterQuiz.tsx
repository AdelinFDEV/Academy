"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Apuestas 100 dólares a que Bitcoin sube, con 1001x. ¿Cuánto tiene que bajar para que te liquiden?",
    opts: [
      "Alrededor de un 10 %",
      "Alrededor de un 1 %",
      "Alrededor de un 0,06 %, unos 30 dólares",
      "Tiene que llegar a cero",
    ],
    ok: 2,
    exp: "La posición es de unos 100.000 dólares. Un movimiento del 0,06 % en contra ya se come el 60 % de lo que pusiste, y ahí se cierra.",
  },
  {
    q: "¿Por qué retiró DefiLlama el volumen de Aster en octubre de 2025?",
    opts: [
      "Porque se parecía demasiado al de Binance y no podía comprobar quién operaba",
      "Porque demostró que todo el volumen era falso",
      "Porque Aster sufrió un robo y cerró",
      "Porque se lo ordenó un juez",
    ],
    ok: 0,
    exp: "Faltaban datos para confirmarlo o descartarlo. Lo repuso unas dos semanas después, y su fundador siguió diciendo que no podía verificar las cifras.",
  },
  {
    q: "¿Qué relación tiene CZ, el fundador de Binance, con Aster?",
    opts: [
      "Es el director y dirige el equipo",
      "Ninguna: solo comparten la cadena BNB",
      "Aster es una filial de Binance",
      "Se define como asesor, YZi Labs es inversor minoritario y él compró el token",
    ],
    ok: 3,
    exp: "Él mismo dijo que no está en el equipo. Que alguien famoso compre un token no dice nada de lo que valdrá: desde su compra, ASTER vale menos de la mitad.",
  },
  {
    q: "Aster gasta el 99 % de sus comisiones en recomprar ASTER. ¿Qué hace con esos tokens?",
    opts: [
      "Los quema todos",
      "Los reparte entre quienes tienen ASTER bloqueado, y quema otros tantos de la reserva",
      "Los guarda el equipo",
      "Los vende para pagar a los validadores",
    ],
    ok: 1,
    exp: "Lo recomprado vuelve a manos de quien hace staking. Lo que se quema es una cantidad igual de tokens que aún no circulaban.",
  },
  {
    q: "¿Qué puedes comprobar por tu cuenta sobre Aster Chain?",
    opts: [
      "Todo: su código es abierto y cualquiera puede ser validador",
      "Nada: no hay ni explorador ni contratos públicos",
      "Los contratos del puente, pero no el código central, que Aster no publica",
      "Solo el precio del token",
    ],
    ok: 2,
    exp: "Los contratos donde se deposita el dinero están a la vista. El motor que casa las órdenes, no: ahí toca fiarse.",
  },
];

export default function GuideAsterQuiz() {
  return <GuideQuizBase slug="aster" badgeId="guide-aster" badgeName="Órdenes Ocultas" preguntas={PREGUNTAS} />;
}
