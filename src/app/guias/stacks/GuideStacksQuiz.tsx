"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Qué hace Bitcoin exactamente por Stacks?",
    opts: [
      "Revisa que cada contrato de Stacks sea correcto",
      "Guarda los bitcoins que respaldan sBTC y responde por ellos",
      "Fija el orden y el historial: borrar un bloque ya anclado exigiría reescribir Bitcoin",
      "Ejecuta las aplicaciones y le cobra la comisión",
    ],
    ok: 2,
    exp: "Stacks deja su huella en cada bloque de Bitcoin, y eso protege su historial. Pero Bitcoin no lee los contratos ni sabe qué es un sBTC. Quien aprueba los bloques son los firmantes de Stacks.",
  },
  {
    q: "Tienes 0,1 sBTC en tu cartera, con tu propia clave. ¿De quién dependes para recuperar 0,1 bitcoins?",
    opts: [
      "De que al menos 11 de los 15 firmantes de sBTC aprueben la salida",
      "De nadie: con tu clave basta",
      "De los mineros de Bitcoin",
      "Del exchange donde compraste",
    ],
    ok: 0,
    exp: "Controlas el recibo, no los bitcoins. Están en una dirección compartida por 15 firmantes, y cada salida necesita 11 firmas.",
  },
  {
    q: "¿De dónde sale el bitcoin que cobra quien bloquea STX?",
    opts: [
      "De los bitcoins nuevos que crea la red Bitcoin",
      "De los préstamos que hace la Fundación Stacks",
      "De las multas a los firmantes que fallan",
      "De los mineros de Stacks, que lo gastan para ganar STX nuevos",
    ],
    ok: 3,
    exp: "Los mineros pujan con bitcoin por crear bloques y llevarse los STX recién emitidos. Por eso el pago depende de lo que valgan esos STX: si valen menos, interesa pujar menos.",
  },
  {
    q: "Bloqueas 1.000 STX un año, cobras lo equivalente al 6,9 % y STX cae un 25 %. ¿Cómo acabas?",
    opts: [
      "Ganando, porque cobras en bitcoin",
      "Perdiendo: lo cobrado solo tapa una caída del 6,9 %",
      "Igual: el contrato compensa la bajada",
      "Sin nada: la red te quita los STX bloqueados",
    ],
    ok: 1,
    exp: "El pago en bitcoin es pequeño frente a lo que se mueve STX. Tus STX vuelven enteros, porque no hay castigo, pero valiendo un 25 % menos.",
  },
  {
    q: "Desde julio de 2026, ¿quién cobra primero cuando se reparte el bitcoin de los mineros?",
    opts: [
      "Quien lleva más tiempo con sus STX bloqueados",
      "Los cinco firmantes más grandes",
      "Los bonos, donde grandes inversores bloquean bitcoin junto a STX",
      "Todos a la vez, a partes iguales",
    ],
    ok: 2,
    exp: "Los bonos cobran antes, con un objetivo del 3 % anual. De lo que sobra, el 85 % va a quien solo bloquea STX y el 15 % a una reserva. Cuantos más bonos, menos puede quedar para el resto.",
  },
];

export default function GuideStacksQuiz() {
  return <GuideQuizBase slug="stacks" badgeId="guide-stacks" badgeName="Capa de Bitcoin" preguntas={PREGUNTAS} />;
}
