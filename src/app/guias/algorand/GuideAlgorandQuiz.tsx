"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "¿Quién sabe qué cuenta va a proponer el próximo bloque de Algorand?",
    opts: [
      "La fundación, que publica un calendario",
      "Todos los nodos, porque el turno es rotativo",
      "Solo la propia cuenta, hasta que enseña su bloque con la prueba",
      "Las 20 cuentas con más ALGO, que se ponen de acuerdo",
    ],
    ok: 2,
    exp: "Cada cuenta hace el sorteo en su ordenador. Cuando los demás se enteran de que ha ganado, el bloque ya está enviado.",
  },
  {
    q: "¿De dónde sale casi todo lo que se paga por validar?",
    opts: [
      "De un bono que pone la fundación, comprometido hasta enero de 2028",
      "De las comisiones que pagan los usuarios",
      "De ALGO nuevos que se crean en cada bloque",
      "De las multas a los nodos que fallan",
    ],
    ok: 0,
    exp: "El 27 de diciembre de 2026 el bono era de 8,02 ALGO por bloque, y la mitad de las comisiones sumaba 0,016. En Algorand no se crean monedas nuevas ni hay multas.",
  },
  {
    q: "Tienes 5.000 ALGO y montas tu propio nodo. ¿Qué cobras?",
    opts: [
      "Lo mismo que en un pool, sin comisión",
      "La mitad, por no llegar al mínimo",
      "Nada hasta que pase un año",
      "Nada: puedes participar, pero solo se cobra desde 30.000 ALGO",
    ],
    ok: 3,
    exp: "Un nodo pequeño ayuda a la red, pero no cobra. Con menos de 30.000 ALGO, el camino para cobrar es un pool o el staking líquido.",
  },
  {
    q: "¿Tus ALGO están ya protegidos de un ordenador cuántico?",
    opts: [
      "Sí, toda la red lo está desde 2022",
      "Solo si los guardas en una cuenta con firma Falcon; una cuenta normal, no",
      "Sí, siempre que hagas staking",
      "No, porque Algorand no tiene nada de eso",
    ],
    ok: 1,
    exp: "Las cuentas Falcon existen desde agosto de 2026 y hay que elegirlas. El sorteo y los votos de la red siguen con criptografía clásica: el cambio está previsto para 2027.",
  },
  {
    q: "Cuando circulen los 10.000 millones de ALGO, ¿qué pasa?",
    opts: [
      "La red deja de funcionar",
      "Se empieza a quemar un 1 % al año",
      "Nada se crea: esas monedas ya existen, solo que la fundación habrá repartido todas",
      "Se crean otros 10.000 millones",
    ],
    ok: 2,
    exp: "Todos los ALGO nacieron el primer día. Lo que queda por decidir es con qué se pagará a los validadores cuando se acabe el bono.",
  },
];

export default function GuideAlgorandQuiz() {
  return (
    <GuideQuizBase
      slug="algorand"
      badgeId="guide-algorand"
      badgeName="Sorteo Secreto"
      preguntas={PREGUNTAS}
    />
  );
}
