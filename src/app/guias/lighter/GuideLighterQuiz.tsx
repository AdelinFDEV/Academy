"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Abres una apuesta con la cuenta gratuita de Lighter y la dejas un mes. ¿Qué puedes acabar pagando?",
    opts: [
      "Nada: la comisión es cero",
      "Una cuota mensual fija",
      "La financiación de cada hora y la diferencia entre comprar y vender",
      "Un porcentaje de lo que ganes",
    ],
    ok: 2,
    exp: "La comisión es cero, pero la financiación se paga entre usuarios cada hora. En los 30 días que medimos, quien apostaba a que Bitcoin subía pagó un 0,63 % de la posición.",
  },
  {
    q: "¿Qué demuestran las pruebas matemáticas que Lighter manda a Ethereum?",
    opts: [
      "Que las órdenes y las liquidaciones siguieron las reglas",
      "Que el token LIT va a subir",
      "Que el precio que llega de fuera es correcto",
      "Que nadie puede cambiar el contrato",
    ],
    ok: 0,
    exp: "Demuestran que se aplicaron las reglas. No cubren el precio de referencia, que hay que creerse, ni impiden que el equipo cambie el contrato.",
  },
  {
    q: "¿Qué puede hacer hoy el grupo de siete firmas que gobierna el contrato?",
    opts: [
      "Nada sin esperar 21 días",
      "Solo cambiar el logotipo y la web",
      "Votar, pero deciden los dueños de LIT",
      "Con cuatro firmas, saltarse la espera y cambiarlo al momento",
    ],
    ok: 3,
    exp: "Hay una espera de 21 días, pero cuatro de las siete firmas pueden anularla. ETHBEAT dice que hasta ahora se la han saltado en todos los cambios.",
  },
  {
    q: "¿Qué pasa con la mitad de los LIT, la del equipo y los inversores?",
    opts: [
      "Ya se vendió en la salida",
      "Cumple un año de bloqueo a finales de 2026 y sale poco a poco en tres años",
      "Se quemó en julio de 2026",
      "Está bloqueada para siempre",
    ],
    ok: 1,
    exp: "Son 500 millones de LIT. Repartidos en 36 meses salen a unos 13,9 millones al mes: un 5,6 % de lo que circula hoy.",
  },
  {
    q: "En Kraken ves «LIT/EUR» a 0,03 euros. ¿Qué es?",
    opts: [
      "Lighter, de oferta",
      "Un fallo de Kraken",
      "El token de Litentry, otro proyecto: allí Lighter aparece como LIGHTER",
      "Una parte de un LIT de Lighter",
    ],
    ok: 2,
    exp: "Varios proyectos usan las mismas letras. Antes de comprar, comprueba el nombre completo y el precio: el 27 de diciembre de 2026, el de Lighter valía 2,46 euros.",
  },
];

export default function GuideLighterQuiz() {
  return <GuideQuizBase slug="lighter" badgeId="guide-lighter" badgeName="Comisión Cero" preguntas={PREGUNTAS} />;
}
