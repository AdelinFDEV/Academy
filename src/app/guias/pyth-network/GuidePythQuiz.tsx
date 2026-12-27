"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Pyth da un Bitcoin a 50.000 $ ± 30 $. ¿Qué significa el «± 30»?",
    opts: [
      "Que Bitcoin se moverá como mucho 30 $ en la próxima hora",
      "Que Pyth cobra 30 $ por consultar el precio",
      "Que las firmas que envían precios discrepan muy poco entre ellas",
      "Que el dato tiene 30 segundos de antigüedad",
    ],
    ok: 2,
    exp: "El intervalo de confianza mide el desacuerdo entre publicadores en ese momento. No predice nada. Si se ensancha de golpe, es señal de que algo va mal.",
  },
  {
    q: "El último precio de Bitcoin de Pyth en Ethereum era de julio. ¿Por qué?",
    opts: [
      "Porque nadie había llevado uno más reciente a esa cadena",
      "Porque Pyth dejó de dar el precio de Bitcoin",
      "Porque Ethereum bloquea los oráculos",
      "Porque Bitcoin no se movió desde julio",
    ],
    ok: 0,
    exp: "En el modelo pull, el precio se escribe en la cadena cuando una aplicación o un usuario lo lleva. Por eso la aplicación tiene que rechazar los precios viejos.",
  },
  {
    q: "Pyth ingresa más de un millón de dólares al mes. ¿Qué recibe quien tiene PYTH guardado?",
    opts: [
      "Un 60 % repartido entre todos los dueños",
      "Un descuento en las comisiones de Solana",
      "Una parte en dólares cada trimestre",
      "Nada directo: la DAO usa su parte para comprar PYTH y guardarlo",
    ],
    ok: 3,
    exp: "El 60 % de las suscripciones va a la DAO, que compra PYTH para su reserva. No se reparte ni se quema, y una votación podría cambiarlo.",
  },
  {
    q: "Una web te ofrece ganar un porcentaje con el Oracle Integrity Staking de PYTH. ¿Qué sabes tú?",
    opts: [
      "Que paga más cuanto más tiempo lo bloquees",
      "Que desde abril de 2026 paga cero, y todavía puedes perder hasta un 5 %",
      "Que es obligatorio para poder votar",
      "Que paga siempre en dólares",
    ],
    ok: 1,
    exp: "La DAO dejó las recompensas a cero el 22 de abril de 2026, pero la penalización sigue activa. Para votar se usa el otro staking, el de gobernanza.",
  },
  {
    q: "¿Qué está previsto en mayo de 2027?",
    opts: [
      "Que se creen PYTH nuevos sin límite",
      "Que la reserva se reparta entre los dueños",
      "Que se liberen los 2.125 millones de PYTH que faltan",
      "Que PYTH deje de existir",
    ],
    ok: 2,
    exp: "Es el cuarto y último desbloqueo: equivale al 27 % de lo que circulaba en diciembre de 2026. Que se liberen no significa que se vendan todos, pero se podrá.",
  },
];

export default function GuidePythQuiz() {
  return <GuideQuizBase slug="pyth-network" badgeId="guide-pyth-network" badgeName="Precio en Directo" preguntas={PREGUNTAS} />;
}
