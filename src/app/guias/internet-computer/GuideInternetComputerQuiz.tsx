"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Usas una aplicación alojada en Internet Computer. ¿Quién paga por el gasto que haces en la red?",
    opts: [
      "Tú, con una comisión en ICP por cada clic",
      "Los proveedores de nodos, de su bolsillo",
      "Quien ha creado la aplicación, con ciclos que cargó antes",
      "Nadie: usar la red no cuesta nada",
    ],
    ok: 2,
    exp: "Cada programa lleva su propio depósito de ciclos, que se compran quemando ICP. Si se vacía, la aplicación se congela. Por eso puedes usarla sin tener ni una moneda.",
  },
  {
    q: "Creas una neurona con un plazo de dos años y un mes después necesitas el dinero. ¿Qué ocurre?",
    opts: [
      "Tienes que iniciar la salida y esperar los dos años enteros",
      "Lo recuperas en siete días",
      "Lo recuperas al momento, perdiendo la recompensa",
      "Lo recuperas al cabo de los 23 meses que faltan",
    ],
    ok: 0,
    exp: "El plazo no corre mientras la neurona está bloqueada. La cuenta atrás empieza cuando pides salir. Los siete días son lo que tarda la recompensa en convertirse en ICP, no el capital.",
  },
  {
    q: "En los doce meses que acaban el 27 de diciembre de 2026, ¿qué pasó con la cantidad de ICP?",
    opts: [
      "Bajó, porque los ciclos queman ICP",
      "Se quedó igual: hay un máximo fijado",
      "No se puede saber, la red no lo publica",
      "Creció un 2,59 %: se crearon unas 20 veces más ICP de los que se quemaron",
    ],
    ok: 3,
    exp: "Se crearon unos 14,87 millones y se quemaron 0,72. La quema existe, pero es pequeña porque la red se usa poco para lo que cuesta mantenerla.",
  },
  {
    q: "¿Qué decidieron los tribunales sobre el informe de Arkham que acusaba a personas cercanas a DFINITY de vender?",
    opts: [
      "Que el informe era cierto y DFINITY debía pagar",
      "Que la demanda de DFINITY contra Arkham y el New York Times no podía seguir, sin decir si el informe acertaba",
      "Que el informe era falso y había que retirarlo",
      "Nada: el caso sigue abierto en primera instancia",
    ],
    ok: 1,
    exp: "Los jueces vieron que DFINITY no había explicado de forma creíble que se publicara sabiendo que era falso. No entraron en si las ventas ocurrieron. La propia Arkham dijo que no podía confirmarlo.",
  },
  {
    q: "Una subred normal tiene 13 máquinas. ¿Cuántas pueden fallar o hacer trampas sin que se pare?",
    opts: ["Ninguna", "Cuatro", "Seis", "Doce"],
    ok: 1,
    exp: "Aguanta mientras falle menos de un tercio: cuatro de trece. Con cinco, la subred puede pararse. Es un grupo mucho más pequeño que el de las redes con miles de validadores.",
  },
];

export default function GuideInternetComputerQuiz() {
  return (
    <GuideQuizBase
      slug="internet-computer"
      badgeId="guide-internet-computer"
      badgeName="Ordenador Mundial"
      preguntas={PREGUNTAS}
    />
  );
}
