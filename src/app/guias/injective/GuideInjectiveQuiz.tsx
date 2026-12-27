"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Lees: «INJ es deflacionario, ya se han quemado más de 7 millones». Con los datos de diciembre de 2026, ¿qué pasa con el total?",
    opts: [
      "Baja un poco cada mes",
      "Está fijo en 100 millones",
      "Sube: se crean muchos más INJ de los que se queman",
      "Baja, pero solo para quien hace staking",
    ],
    ok: 2,
    exp: "En la recompra de diciembre se quemaron 8.850 INJ. En esos 28 días se crearon unos 347.000. Por eso ya hay 124,2 millones.",
  },
  {
    q: "Abres en Injective una posición sobre la acción de Apple. ¿Qué tienes?",
    opts: [
      "Un contrato que sigue su precio, sin acción ni dividendo",
      "Una acción de Apple guardada en la blockchain",
      "Una acción sin voto, pero con dividendo",
      "INJ respaldados por acciones de Apple",
    ],
    ok: 0,
    exp: "Los iAssets son contratos perpetuos. Pones dólares digitales como garantía y ganas o pierdes según el precio. Nunca eres accionista.",
  },
  {
    q: "Tienes INJ en staking y hoy decides venderlos. ¿Qué pasa?",
    opts: [
      "Los vendes al momento, con una comisión mayor",
      "Pierdes las recompensas que ya habías cobrado",
      "Tienes que esperar a la siguiente recompra",
      "Tardan 21 días en liberarse, y en ese tiempo no cobras",
    ],
    ok: 3,
    exp: "La salida son 21 días. Mientras tanto el precio se mueve y no puedes vender. Es el riesgo más real de este staking.",
  },
  {
    q: "¿Qué hay hoy en la página de GitHub del programa principal de Injective?",
    opts: [
      "Todo el código, abierto a cualquiera",
      "Un solo archivo que avisa de que el código es privado",
      "Nada: la página se ha borrado",
      "Solo el código de los contratos sobre acciones",
    ],
    ok: 1,
    exp: "El aviso dice que el código es privado desde el 9 de septiembre de 2026, nueve días después del robo de agosto. Desde fuera ya no se puede revisar.",
  },
  {
    q: "En septiembre de 2025 una empresa compró INJ para guardarlo. ¿Qué enseña su caso?",
    opts: [
      "Que una empresa cotizada garantiza un precio mínimo",
      "Que comprar mucho no evita perder: pagó 6,30 $ de media y hoy vale unos 5,13 $",
      "Que las empresas no pueden vender sus INJ",
      "Que cada compra crea INJ nuevos",
    ],
    ok: 1,
    exp: "Pineapple Financial reunió unos 7,2 millones de INJ. Al precio de hoy valen menos de lo que costaron, y lo reconoce en sus propias cuentas.",
  },
];

export default function GuideInjectiveQuiz() {
  return <GuideQuizBase slug="injective" badgeId="guide-injective" badgeName="Libro de Órdenes" preguntas={PREGUNTAS} />;
}
