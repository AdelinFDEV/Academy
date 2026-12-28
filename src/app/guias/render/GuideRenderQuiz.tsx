"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

/** Las cifras son las de page.tsx (28-12-2026): se cambian a la vez. */
const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Qué se alquila en la red Render?",
    opts: [
      "Espacio en disco para guardar archivos",
      "La potencia de tarjetas gráficas de otras personas",
      "Cuentas de programas de diseño",
      "Dinero, a cambio de intereses",
    ],
    ok: 1,
    exp: "Un artista paga por usar tarjetas gráficas ajenas, y quien las presta cobra en RENDER.",
  },
  {
    q: "Tienes RNDR en tu propia cartera de Ethereum. ¿Qué haces para tener RENDER?",
    opts: [
      "Nada: se cambian solos",
      "Enviarlos a un administrador que te escriba por privado",
      "Venderlos: ya no se pueden cambiar",
      "Cambiarlos uno por uno en el portal oficial, escribiendo tú la dirección",
    ],
    ok: 3,
    exp: "El cambio es de uno por uno y en un solo sentido, en upgrade.rendernetwork.com. Los que estaban en un exchange los suele haber cambiado la plataforma.",
  },
  {
    q: "En 2026, por cada 100 RENDER creados, ¿cuántos se quemaron?",
    opts: ["Unos 34", "Unos 100", "Unos 150", "Ninguno"],
    ok: 0,
    exp: "Se crearon 5,79 millones y se quemaron 1,98. Diciembre fue la excepción: ese mes se quemó más de lo que se creó.",
  },
  {
    q: "Los clientes gastan los mismos euros, pero el token sube de precio. ¿Qué pasa con la quema?",
    opts: [
      "Se queman más RENDER",
      "Se queman los mismos",
      "Se queman menos RENDER, porque con cada uno se paga más trabajo",
      "Se deja de quemar",
    ],
    ok: 2,
    exp: "Los trabajos tienen precio en euros. Si cada RENDER vale más, hacen falta menos para pagar lo mismo.",
  },
  {
    q: "Quieres comprar una tarjeta cara solo para ganar RENDER. ¿Qué dice la documentación de la red?",
    opts: [
      "Que la recuperas en tres meses",
      "Que no lo hagas: no se garantiza que te llegue trabajo",
      "Que sirve cualquier tarjeta, también de AMD",
      "Que la fundación te devuelve el dinero",
    ],
    ok: 1,
    exp: "El trabajo depende de la demanda y la luz la pagas tú. Tiene más sentido si la tarjeta ya es tuya.",
  },
];

export default function GuideRenderQuiz() {
  return <GuideQuizBase slug="render" badgeId="guide-render" badgeName="Nodo Verificado" preguntas={PREGUNTAS} />;
}
