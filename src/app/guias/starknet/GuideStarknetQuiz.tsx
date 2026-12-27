"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Cómo sabe Ethereum que las cuentas de Starknet están bien?",
    opts: [
      "Repite todas las operaciones una por una",
      "Espera una semana por si alguien protesta",
      "Comprueba una prueba matemática que solo sale si las cuentas son correctas",
      "Se fía de la firma de StarkWare",
    ],
    ok: 2,
    exp: "Cada lote llega con una prueba STARK. Comprobarla cuesta mucho menos que repetir el trabajo. Esperar por si alguien protesta es lo que hacen las capas 2 optimistas, como Arbitrum.",
  },
  {
    q: "Las cuentas se prueban con matemáticas. ¿Significa eso que nadie puede cambiar las reglas de Starknet?",
    opts: [
      "No: 9 de los 12 miembros del Consejo de Seguridad pueden cambiarlas al instante",
      "Sí: el contrato no se puede tocar",
      "Sí, salvo que lo pida Ethereum",
      "No: puede hacerlo cualquiera que tenga 20.000 STRK",
    ],
    ok: 0,
    exp: "La prueba garantiza las cuentas, no quién escribe las normas. El Consejo puede actuar sin espera, y StarkWare puede hacer cambios normales con 8 días de margen.",
  },
  {
    q: "Delegas STRK y cobras cerca de un 6,5 % al año, ya sin comisión. ¿Qué pasa con tu parte de todo lo que circula?",
    opts: [
      "Crece un 6,5 %",
      "Se duplica en pocos años",
      "Depende solo del precio",
      "Se queda casi igual, porque en ese año salen a circular en torno a un 6,8 % más de STRK",
    ],
    ok: 3,
    exp: "Entre la emisión del staking y las tres liberaciones que quedan hasta marzo de 2027, la circulación crece algo más que tu saldo. En euros, además, manda el precio.",
  },
  {
    q: "En octubre de 2026 el 93,5 % votó a favor de explorar una capa 1 propia. ¿Qué se aprobó?",
    opts: [
      "Que Starknet deje Ethereum en enero de 2027",
      "Investigar la idea: el sondeo no era vinculante y falta la votación formal",
      "Crear un token nuevo que sustituya a STRK",
      "Cerrar los puentes con Ethereum",
    ],
    ok: 1,
    exp: "La nota oficial dice que el sondeo no aprueba el paso a capa 1. A 27 de diciembre de 2026, Starknet sigue siendo una capa 2 de Ethereum, y el plan prevé seguir con STRK.",
  },
  {
    q: "Compras STRK en un exchange que solo lo envía por la red Ethereum. ¿Qué haces si lo quieres usar en Starknet?",
    opts: [
      "Pego mi dirección de Starknet y ya está",
      "Da igual la red: el token es el mismo",
      "Lo envío a mi cartera de Ethereum y después lo paso por el puente",
      "Lo cambio antes por bitcoin",
    ],
    ok: 2,
    exp: "STRK existe en las dos redes, pero las direcciones y las carteras son distintas. Si la retirada sale por Ethereum, tiene que llegar a una dirección de Ethereum. El puente viene después.",
  },
];

export default function GuideStarknetQuiz() {
  return <GuideQuizBase slug="starknet" badgeId="guide-starknet" badgeName="Prueba Matemática" preguntas={PREGUNTAS} />;
}
