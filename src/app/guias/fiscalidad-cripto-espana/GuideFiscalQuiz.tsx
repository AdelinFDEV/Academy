"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Cambias 1 BTC por ETH en una plataforma, sin pasar por euros. ¿Se declara?",
    opts: [
      "No, porque no has llevado dinero a tu banco",
      "Sí, es un cambio y cuenta como una venta",
      "Solo si el ETH sube después de cambiarlo",
      "Solo si la plataforma está fuera de España",
    ],
    ok: 1,
    exp: "Cambiar una criptomoneda por otra es una permuta. Para Hacienda, vendes el BTC a su precio de ese momento y compras ETH. La ganancia o la pérdida aparece ahí, aunque no hayas tocado un euro.",
  },
  {
    q: "Compraste BTC cinco veces, a precios distintos, y vendes una parte. ¿Qué precio de compra usas?",
    opts: [
      "El de la compra que más te convenga",
      "El precio medio de las cinco compras",
      "El de las compras más antiguas",
      "El de la compra más cara de todas",
    ],
    ok: 2,
    exp: "El criterio de Hacienda es el FIFO: se vende primero lo que se compró primero, juntando todas tus plataformas. Si llevas años comprando, lo más antiguo suele ser lo más barato, y por eso la ganancia sale más alta.",
  },
  {
    q: "Cobras staking durante el año y no vendes esas monedas. ¿Qué haces en la Renta?",
    opts: [
      "Nada, hasta que las vendas por euros",
      "Lo sumas a tu nómina, como un sueldo",
      "Declaras lo que valían el día que las cobraste",
      "Declaras lo que valían el 31 de diciembre",
    ],
    ok: 2,
    exp: "Hacienda lo trata como un interés (consulta V1766-22). Se declara por su valor en euros del día en que lo cobras, aunque no vendas y aunque luego baje. Ese valor será su precio de compra cuando las vendas.",
  },
  {
    q: "El 31 de diciembre tienes 60.000 € en una plataforma de fuera de España y 20.000 € en un monedero con tus claves. ¿Qué pones en el modelo 721?",
    opts: [
      "Los 80.000 €, porque pasas del límite",
      "Solo los 60.000 € de la plataforma",
      "Nada, porque parte está en tu monedero",
      "Solo los 20.000 € de tu monedero",
    ],
    ok: 1,
    exp: "El 721 cuenta solo lo que te guarda una empresa de fuera. Si las claves las tienes tú, queda fuera de este modelo. Eso no libra a esas monedas de la Renta el día que las vendas.",
  },
  {
    q: "Tu nómina es de 18.000 € de un solo pagador y este año has perdido 300 € vendiendo criptomonedas. ¿Tienes que presentar la Renta?",
    opts: [
      "No, porque ganas menos de 22.000 €",
      "No, porque has perdido dinero",
      "Sí, y además te conviene",
      "Solo si la pérdida pasa de 500 €",
    ],
    ok: 2,
    exp: "El límite de 22.000 € solo te libra si no has vendido ni cambiado nada. El de los 500 € de pérdida pide que todo lo demás sume 1.000 € o menos, y tu nómina pasa de ahí. Al declararla, podrás restar esa pérdida de lo que ganes este año o los cuatro siguientes.",
  },
];

export default function GuideFiscalQuiz() {
  return <GuideQuizBase slug="fiscalidad-cripto-espana" badgeId="guide-fiscalidad-cripto" badgeName="Cuentas Claras" preguntas={PREGUNTAS} />;
}
