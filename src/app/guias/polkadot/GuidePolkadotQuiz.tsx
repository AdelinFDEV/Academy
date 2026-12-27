"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Un equipo pequeño lanza su cadena como parachain de Polkadot. ¿Qué se ahorra?",
    opts: [
      "Escribir las reglas de su cadena",
      "Pagar: las parachains son gratis",
      "Reunir sus propios validadores, porque la vigilan los de Polkadot",
      "Revisar su código, porque Polkadot garantiza que no tenga fallos",
    ],
    ok: 2,
    exp: "Es la seguridad compartida: los validadores comunes comprueban sus bloques. Pero paga por ese tiempo (coretime), y si sus reglas o su aplicación tienen un fallo, Polkadot no lo tapa.",
  },
  {
    q: "Lees que para entrar en Polkadot hay que ganar una subasta. ¿Qué piensas?",
    opts: [
      "Que el texto es antiguo: hoy se compra coretime, en bloques de 28 días o según se use",
      "Que es correcto: las subastas son cada dos años",
      "Que es correcto, pero solo para cadenas grandes",
      "Que es falso: nunca hubo subastas",
    ],
    ok: 0,
    exp: "Las subastas empezaron en 2021 y bloqueaban DOT hasta 96 semanas. En septiembre de 2024 llegó el coretime, que se parece más a un alquiler.",
  },
  {
    q: "Nominas 1.000 DOT durante un año y acabas con unos 1.028. ¿Qué ha pasado con tu parte del total?",
    opts: [
      "Ha crecido un 2,8 %",
      "Ha crecido un 6,1 %, sumando la emisión",
      "No ha cambiado: el staking siempre compensa la emisión",
      "Se ha encogido un poco, porque la cantidad de DOT ha crecido un 3,3 %",
    ],
    ok: 3,
    exp: "Tienes más monedas, pero hay aún más en total: tu parte baja un 0,4 %. Sin staking habría bajado un 3,2 %. El motivo es que solo el 45,2 % de los DOT nuevos va a quien hace staking.",
  },
  {
    q: "Tu validador hace trampas en diciembre de 2026. ¿Qué les pasa a tus DOT nominados?",
    opts: [
      "La red te quita la misma proporción que a él",
      "Nada: desde julio de 2026 el castigo solo alcanza al validador",
      "Quedan bloqueados 28 días como castigo",
      "Pasan a la reserva común de Polkadot",
    ],
    ok: 1,
    exp: "El 6 de julio de 2026 se quitó el castigo a los nominadores y la espera bajó de 28 a unos 2 días. A cambio, cada validador arriesga al menos 10.000 DOT propios.",
  },
  {
    q: "Abres una cartera antigua y marca 0 DOT. ¿Cuál es la explicación más probable?",
    opts: [
      "Que mira la Relay Chain, y los saldos están en Asset Hub desde noviembre de 2025",
      "Que tus DOT caducaron al fijarse el tope de 2.100 millones",
      "Que tienes que enviarlos a una web para migrarlos",
      "Que se convirtieron en JAM",
    ],
    ok: 0,
    exp: "Los saldos se mudaron solos el 4 de noviembre de 2025, con la misma dirección. Basta con actualizar la cartera. Quien te pida tu frase o tus DOT para «migrarlos» quiere robarte.",
  },
];

export default function GuidePolkadotQuiz() {
  return <GuideQuizBase slug="polkadot" badgeId="guide-polkadot" badgeName="Seguridad Compartida" preguntas={PREGUNTAS} />;
}
