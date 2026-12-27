"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Tienes 10.000 JST en tu cartera y JustLend ingresa 9 millones de dólares en un trimestre. ¿Qué cobras?",
    opts: [
      "Una parte proporcional, en USDT",
      "Una parte proporcional, en JST nuevos",
      "Nada: ese dinero se usa para comprar JST y quemarlos",
      "Los intereses de los prestatarios",
    ],
    ok: 2,
    exp: "JST no reparte ingresos. La documentación oficial dice que se destinan a recomprar y quemar. Lo que puede cambiar es el número de JST que quedan, no tu saldo.",
  },
  {
    q: "¿Quién ha decidido las votaciones de JUST DAO desde octubre de 2022?",
    opts: [
      "Dos carteras, que pusieron más del 99,8 % de los votos en cada propuesta",
      "Miles de pequeños poseedores",
      "Los validadores de TRON",
      "Los usuarios que piden préstamos",
    ],
    ok: 0,
    exp: "En las 31 propuestas leídas en la cadena, de la 14 a la 44, una o dos carteras aportaron entre el 99,87 y el 100 % de los votos. Nunca votaron más de seis direcciones.",
  },
  {
    q: "El precio de JST se multiplica por dos y las recompras gastan los mismos dólares. ¿Qué pasa con la quema?",
    opts: [
      "Se quema el doble de JST",
      "Se quema lo mismo",
      "La quema se detiene",
      "Se quema la mitad de JST",
    ],
    ok: 3,
    exp: "Con el mismo dinero y el doble de precio se compra la mitad. Por eso la segunda ronda quemó 525 millones de JST con 20,5 millones de dólares y la quinta, 171 millones con 19,6.",
  },
  {
    q: "Depositas 1.000 dólares en TRX, con un factor de garantía del 75 %, y pides 500 USDT. ¿Cuándo te pueden liquidar?",
    opts: [
      "Cuando TRX baje un 10 %",
      "Cuando TRX baje algo más de un 33 %",
      "Solo si TRX llega a cero",
      "Nunca: has pedido menos de lo que has dejado",
    ],
    ok: 1,
    exp: "Tu límite es el 75 % de lo que vale el depósito. Con una caída de un tercio, el depósito vale 667 dólares, el límite baja a 500 y el valor de riesgo llega a 100.",
  },
  {
    q: "Encuentras un artículo que explica cómo crear USDJ dejando TRX en garantía. ¿Qué pasa si lo intentas hoy?",
    opts: [
      "Funciona, pero la comisión es más alta",
      "Solo funciona desde Europa",
      "No se puede: el sistema de USDJ se apagó en noviembre de 2025",
      "Recibes JST en lugar de USDJ",
    ],
    ok: 2,
    exp: "USDJ se cerró el 17 de noviembre de 2025. Quien conserve USDJ solo tiene un canje fijo a 1,5532 TRX. La stablecoin del ecosistema es ahora USDD.",
  },
];

export default function GuideJustQuiz() {
  return <GuideQuizBase slug="just" badgeId="guide-just" badgeName="Pilar de TRON" preguntas={PREGUNTAS} />;
}
