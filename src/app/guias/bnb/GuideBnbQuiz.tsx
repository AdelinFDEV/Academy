"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

/** Cifras a 19-12-2026 (informes/guia-bnb-hoja-de-datos.md). Al revisar la guía, se revisan aquí. */
const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Cuál de estas cosas puedes hacer con BNB sin tener cuenta en Binance?",
    opts: [
      "Conseguir descuento en las comisiones del exchange",
      "Pagar el gas de una operación en BNB Chain desde tu propia cartera",
      "Entrar en los repartos de monedas nuevas de Binance",
      "Ninguna: BNB solo funciona dentro de Binance",
    ],
    ok: 1,
    exp: "BNB tiene dos vidas. Los descuentos y los repartos dependen del exchange. Pagar el gas, hacer staking y votar se hace en BNB Chain, desde una cartera propia y sin cuenta en ningún sitio.",
  },
  {
    q: "Según la fórmula oficial, si el precio de BNB baja durante un trimestre, ¿qué pasa con la quema?",
    opts: [
      "Se suspende hasta que el precio se recupere",
      "Se queman más monedas, aunque valgan menos dólares",
      "Se queman menos monedas para no hundir más el precio",
      "Nada: siempre se queman las mismas",
    ],
    ok: 1,
    exp: "La fórmula divide entre el precio mediano más mil. Con BNB a 455 dólares saldrían unos 1,8 millones por trimestre; a 1.000 dólares, unos 1,3 millones.",
  },
  {
    q: "¿De dónde sale el rendimiento del staking de BNB, hasta un 1,63 % al año en diciembre de 2026?",
    opts: [
      "De crear BNB nuevos cada día",
      "De las quemas trimestrales",
      "De las comisiones que pagan los usuarios de la red",
      "De los beneficios del exchange Binance",
    ],
    ok: 2,
    exp: "BNB no se emite: solo se destruye. Los validadores cobran las comisiones de la red y reparten una parte a quien delega en ellos. Por eso el staking no diluye a quien no participa.",
  },
  {
    q: "Tienes 300 € en Binance desde España en diciembre de 2026. ¿Cuánto te cobra al mes por dejarlos?",
    opts: [
      "Nada hasta el 31 de diciembre",
      "El 0,025 %: unos 8 céntimos",
      "El mínimo de 10 USDC, unos 9,40 €: un 3 % al mes",
      "El 10 % del saldo",
    ],
    ok: 2,
    exp: "Desde el 29 de noviembre cobra el 0,025 % del saldo con un mínimo de 10 USDC. En un saldo pequeño manda el mínimo, y quien tiene menos que la comisión lo pierde entero.",
  },
  {
    q: "¿Por qué una operación en BNB Chain cuesta unas centésimas de céntimo y en Ethereum bastante más?",
    opts: [
      "Porque Binance paga las comisiones de todos",
      "Porque la mantienen solo 45 validadores, y ponerse de acuerdo entre pocos es rápido y barato",
      "Porque no registra las operaciones en una blockchain",
      "Porque BNB vale menos que ETH",
    ],
    ok: 1,
    exp: "Es un intercambio: comisiones casi nulas a cambio de concentrar el control en pocos validadores. Rápida y barata, y también una red que unos pocos pueden parar, como en 2022.",
  },
];

export default function GuideBnbQuiz() {
  return <GuideQuizBase slug="bnb" badgeId="guide-bnb" badgeName="Combustible de la Casa" preguntas={PREGUNTAS} />;
}
