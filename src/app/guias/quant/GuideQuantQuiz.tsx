"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Un amigo te dice que Quant es «una blockchain como Ethereum, pero para bancos». ¿Qué le corriges?",
    opts: [
      "Que Quant es sobre todo una empresa que vende software para conectar redes y sistemas, y QNT es un token que vive en Ethereum",
      "Nada: Quant tiene su propia cadena con validadores abiertos",
      "Que Quant es una stablecoin respaldada por libras",
      "Que Quant es un exchange británico",
    ],
    ok: 0,
    exp: "Overledger es software de una empresa, Quant Network, que conecta blockchains entre sí y con los sistemas de los bancos. QNT es un token ERC-20 sobre Ethereum.",
  },
  {
    q: "La Clearing House elige a Quant para su red de depósitos tokenizados. ¿Qué se deduce sobre el token?",
    opts: [
      "Que los bancos estadounidenses tendrán que comprar QNT",
      "Que QNT pasa a ser una moneda regulada en EE. UU.",
      "Que se quemarán QNT con cada pago",
      "Nada directo: el acuerdo es con la empresa, y ningún comunicado dice que los bancos usen QNT",
    ],
    ok: 3,
    exp: "Ni la Clearing House ni Quant han dicho que esa red use QNT. Un contrato de la empresa es ingreso para la empresa; que mueva el token es otra cuestión.",
  },
  {
    q: "Las licencias de Overledger se cobran en dinero y se convierten a QNT. Si el precio de QNT se duplica, ¿qué pasa con los QNT que retiene una misma licencia?",
    opts: [
      "Se duplican",
      "Se reducen a la mitad, porque la cuota está fijada en dinero",
      "Se quedan igual",
      "Desaparecen",
    ],
    ok: 1,
    exp: "La cuota se pacta en euros, libras o dólares. A más precio, menos tokens hacen falta para cubrirla. La demanda de QNT por licencias es una cantidad de dinero, no de tokens.",
  },
  {
    q: "¿Por qué se dice que el software de Quant es «cerrado»?",
    opts: [
      "Porque solo funciona de noche",
      "Porque QNT no se puede vender",
      "Porque el núcleo de Overledger no es público y está protegido con patentes; lo abierto son sobre todo herramientas para conectarse",
      "Porque la empresa no tiene web",
    ],
    ok: 2,
    exp: "En redes como Bitcoin o Ethereum cualquiera puede leer y auditar el código. En Quant, lo central es propiedad de la empresa, que tiene patentes concedidas en Estados Unidos y Japón.",
  },
  {
    q: "Vives en España, compraste QNT a 100 € y lo cambias por ETH cuando vale 150 €. ¿Qué pasa con Hacienda?",
    opts: [
      "Nada, porque no has pasado a euros",
      "Solo tributa si usas un exchange español",
      "Tributan los 150 € enteros como rendimiento del trabajo",
      "Has tenido una ganancia de 50 € por cada QNT, que tributa en la base del ahorro",
    ],
    ok: 3,
    exp: "Cambiar una criptomoneda por otra es una permuta: Hacienda la trata como una venta. La ganancia es la diferencia entre el valor de salida y lo que te costó.",
  },
  {
    q: "Una cuota de licencia se pacta en 100.000 euros y se paga en QNT. Si el precio de QNT se duplica, ¿qué pasa con los QNT que hacen falta?",
    opts: [
      "Se duplican",
      "Se reducen a la mitad: la demanda de las licencias es una cantidad de euros, no de tokens",
      "No cambian",
      "Quant los quema",
    ],
    ok: 1,
    exp: "Con la cuota fija en euros, a más precio hacen falta menos QNT. Por eso las licencias pueden sostener el precio si crecen mucho los clientes, pero no lo empujan solas.",
  },
];

export default function GuideQuantQuiz() {
  return <GuideQuizBase slug="quant" badgeId="guide-quant" badgeName="Licencia en Regla" preguntas={PREGUNTAS} />;
}
