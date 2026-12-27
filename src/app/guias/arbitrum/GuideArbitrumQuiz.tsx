"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Has retirado 500 ARB a una cartera nueva, por Arbitrum One. No tienes nada más en ella. ¿Puedes enviarlos a otra persona?",
    opts: [
      "Sí, la comisión se descuenta de los propios ARB",
      "Sí, porque en Arbitrum los envíos son gratis",
      "No: hace falta ETH dentro de Arbitrum para pagar la comisión",
      "No: antes hay que volver a Ethereum y esperar siete días",
    ],
    ok: 2,
    exp: "Las comisiones de Arbitrum se pagan en ETH. Con ARB o USDC, pero sin ETH, puedes recibir y no puedes enviar. Con un euro en ETH tienes para cientos de operaciones.",
  },
  {
    q: "La DAO de Arbitrum ingresó 6,19 millones de dólares en el primer semestre de 2026. ¿Cuánto le toca a quien guarda ARB?",
    opts: [
      "Nada: los ingresos van al tesoro y ARB solo da voto",
      "Una parte proporcional, pagada cada mes en ETH",
      "Solo cobra quien hace staking de ARB en la red",
      "El 10 %, que es lo que devuelven las redes Orbit",
    ],
    ok: 0,
    exp: "ARB es un token de gobernanza. Los ingresos entran en el tesoro de la DAO y no se reparten. Ese 10 % existe, pero lo pagan las redes que usan la tecnología, no lo cobran los dueños de ARB.",
  },
  {
    q: "¿Por qué el puente oficial te hace esperar unos siete días al volver a Ethereum?",
    opts: [
      "Porque Ethereum tarda una semana en procesar un envío",
      "Porque el Consejo de Seguridad revisa cada retirada a mano",
      "Porque el puente presta tu dinero durante esa semana",
      "Porque es el plazo para que cualquiera demuestre que el resultado publicado es falso",
    ],
    ok: 3,
    exp: "Arbitrum da por bueno el resultado y deja un plazo para denunciarlo. Hasta que vence, Ethereum no suelta el dinero. Un puente rápido no se salta la regla: te adelanta el dinero otra persona, y espera ella.",
  },
  {
    q: "El 30 de octubre de 2026 se congelaron en Arbitrum 74,5 millones de ARB robados a Binance, sin tener la clave del ladrón. ¿Qué demuestra?",
    opts: [
      "Que cualquier usuario puede denunciar una cartera y congelarla",
      "Que nueve de los doce miembros del Consejo pueden cambiar los contratos al instante",
      "Que el secuenciador puede gastar el dinero de los usuarios",
      "Que Ethereum revisa las operaciones y bloquea los robos",
    ],
    ok: 1,
    exp: "El Consejo de Seguridad cambió un contrato en Ethereum, movió los fondos y lo dejó como estaba. Esta vez era dinero robado, y se devolvió por votación. Pero el poder existe, y es uno de los motivos por los que la red sigue en etapa 1.",
  },
  {
    q: "Tienes USDC.e en Arbitrum y tu exchange solo acepta USDC nativo por esa red. ¿Qué haces?",
    opts: [
      "Enviarlo igual: los dos valen un dólar y el exchange los convierte",
      "Enviarlo por Arbitrum Nova, que admite los dos",
      "Cambiarlo antes por USDC nativo y enviar una cantidad pequeña de prueba",
      "Esperar siete días a que se convierta solo",
    ],
    ok: 2,
    exp: "Son dos monedas con dos contratos distintos: el nativo empieza por 0xaf88 y el USDC.e por 0xff97. Si envías la que no aceptan, puede que no te la abonen. En España, ese cambio es una permuta y se declara.",
  },
];

export default function GuideArbitrumQuiz() {
  return <GuideQuizBase slug="arbitrum" badgeId="guide-arbitrum" badgeName="Siete Días" preguntas={PREGUNTAS} />;
}
