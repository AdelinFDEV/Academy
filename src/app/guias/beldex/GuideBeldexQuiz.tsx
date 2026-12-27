"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Alguien mira en el explorador un pago hecho con Beldex. ¿Qué puede ver?",
    opts: [
      "El nombre de quien paga y de quien cobra",
      "La cantidad exacta, pero no quién la envía",
      "Que hubo un pago, cuándo y qué comisión llevó",
      "Nada: ni siquiera que el pago existe",
    ],
    ok: 2,
    exp: "El pago queda apuntado, con su hora y su comisión. Lo que se tapa es quién envía, quién recibe y cuánto.",
  },
  {
    q: "En diciembre de 2021, el número de BDX pasó de 1.401 a 9.901 millones. ¿Cómo?",
    opts: [
      "Un solo bloque creó 8.500 millones, para financiar el proyecto",
      "Los mineros los fueron sacando durante años",
      "Fue un ataque que nunca se corrigió",
      "Cada usuario recibió siete monedas por cada una que tenía",
    ],
    ok: 0,
    exp: "Lo explicó el propio equipo: temían quedarse sin fondos. Quien ya tenía BDX pasó a tener una parte siete veces menor del total.",
  },
  {
    q: "Un masternode de Beldex rinde cerca de un 17 % al año en BDX. ¿Qué falta en esa cifra?",
    opts: [
      "Nada: es lo que ganas en euros",
      "Que el depósito de 10.000 BDX no se recupera",
      "Que solo cobran los nodos más grandes",
      "El coste del servidor y lo que suba o baje el precio",
    ],
    ok: 3,
    exp: "Se cobra en BDX. En el último año el precio cayó un 26,4 %, más de lo que da el nodo, y el servidor se paga aparte.",
  },
  {
    q: "El 26 de junio de 2026 un validador recibió 900 millones de BDX por error. ¿Qué hizo la red?",
    opts: [
      "Dejarlos: lo escrito en la cadena no se toca",
      "Deshacer 1.327 bloques con un cambio de emergencia",
      "Repartirlos entre todos los usuarios",
      "Comprarlos poco a poco en el mercado",
    ],
    ok: 1,
    exp: "La cadena volvió a un punto anterior y los pagos de esas horas se anularon. Arregló el error, pero enseña que el historial puede cambiar.",
  },
  {
    q: "Beldex vale 487 millones de euros en pantalla. ¿Qué te dice eso si quieres vender?",
    opts: [
      "Que hay 487 millones esperando para comprar",
      "Que siempre venderás al precio que ves",
      "Poco: lo que cuenta son las órdenes de compra, y eran de unos 38.000 euros hasta un 10 % más abajo",
      "Que está garantizada por la empresa",
    ],
    ok: 2,
    exp: "La capitalización es una multiplicación, no una hucha. Para vender hace falta alguien que compre en ese momento.",
  },
];

export default function GuideBeldexQuiz() {
  return <GuideQuizBase slug="beldex" badgeId="guide-beldex" badgeName="Mensaje Oculto" preguntas={PREGUNTAS} />;
}
