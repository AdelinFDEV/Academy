"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Compras 500 € de ONDO porque quieres cobrar los intereses de los bonos del Tesoro. ¿Qué has comprado?",
    opts: [
      "Una parte de los bonos que guarda Ondo",
      "Una participación en los ingresos de Ondo Finance",
      "Un token de gobernanza, que no paga intereses ni reparte ingresos",
      "Un dólar digital que sube un poco cada día",
    ],
    ok: 2,
    exp: "ONDO sirve para votar en la Ondo DAO. Los intereses de la deuda pública llegan a quien tiene USDY u OUSG, que son productos distintos, con sus propios requisitos.",
  },
  {
    q: "Tienes una acción de Nvidia tokenizada por Ondo (NVDAon). ¿Qué derecho te da?",
    opts: [
      "Canjearla por su valor en dinero, con identificación previa, pero no ser accionista de Nvidia",
      "Aparecer en el registro de accionistas de Nvidia",
      "Recibir en casa la acción real cuando la pidas",
      "Cobrar los dividendos íntegros, sin retención",
    ],
    ok: 0,
    exp: "Es una nota: deuda de una sociedad de las Islas Vírgenes Británicas, garantizada con las acciones reales. Sigue el precio y reinvierte el dividendo, después de una retención del 30 %.",
  },
  {
    q: "RWA.xyz atribuye a Ondo 4.190 millones de dólares en activos. ¿Por qué el dinero de verdad es algo menos?",
    opts: [
      "Porque la cifra incluye el valor del token ONDO",
      "Porque los bonos se cuentan en euros",
      "Porque la mitad del dinero está prestado",
      "Porque 418 millones se cuentan dos veces: un producto de Ondo respalda a otro",
    ],
    ok: 3,
    exp: "SHVon, un fondo de deuda pública tokenizado por Ondo, tiene un solo tenedor y forma parte del respaldo de USDY. Sin repetirlo, quedan unos 3.770 millones.",
  },
  {
    q: "El 18 de enero de 2027 se liberan unos 1.710 millones de ONDO. Si la capitalización no cambia, ¿qué le pasa a cada ONDO?",
    opts: [
      "Nada: los tokens liberados ya existían",
      "Pierde en torno a un 26 %, porque el mismo valor se reparte entre más tokens",
      "Pierde un 35 %, lo mismo que crece la oferta",
      "Sube, porque hay más votos en la DAO",
    ],
    ok: 1,
    exp: "Circularían 6.580 millones en vez de 4.869. Dividir 4.869 entre 6.580 da 0,74: cada token se queda con el 74 % de su valor. Para no bajar, la capitalización tendría que crecer un 35 %.",
  },
  {
    q: "Vives en España, no eres inversor profesional y compras una acción de Ondo en un exchange descentralizado. ¿Qué riesgo concreto corres?",
    opts: [
      "Que Hacienda la confunda con bitcoin",
      "Que el token deje de seguir a la acción cada fin de semana",
      "No poder canjearla con el emisor, que exige identificarse y cumplir sus requisitos",
      "Ninguno: el token es el mismo que vende Ondo",
    ],
    ok: 2,
    exp: "El token es el mismo, pero el derecho a canjearlo pasa por la identificación. Quien no la supera depende de encontrar a otro comprador.",
  },
];

export default function GuideOndoQuiz() {
  return <GuideQuizBase slug="ondo" badgeId="guide-ondo" badgeName="Letra del Tesoro" preguntas={PREGUNTAS} />;
}
