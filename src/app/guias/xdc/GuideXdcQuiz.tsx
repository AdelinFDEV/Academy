"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Un vídeo dice que XDC «está aprobada por ISO 20022». ¿Qué falla en la frase?",
    opts: [
      "Nada: la aprobaron en 2025",
      "Solo están aprobadas XRP y Stellar",
      "La norma describe mensajes entre bancos: no da el visto bueno a ninguna moneda",
      "La aprobación la da SWIFT, no ISO",
    ],
    ok: 2,
    exp: "ISO 20022 es un formato para los mensajes financieros. XDC Network dice que su red está pensada para entenderse con él. Eso no obliga a ningún banco a comprar XDC.",
  },
  {
    q: "La red registra cerca de un millón de operaciones al día. ¿De qué son la mayoría?",
    opts: [
      "Firmas automáticas de los propios nodos",
      "Pagos de empresas que importan y exportan",
      "Compras y ventas de XDC",
      "Envíos de USDC entre particulares",
    ],
    ok: 0,
    exp: "En una muestra de 240 bloques, el 87 % eran firmas de los nodos. Por eso el número de operaciones dice poco del uso, y conviene mirar las comisiones y el dinero depositado.",
  },
  {
    q: "Alguien monta un masternode y la red lo deja en la reserva. ¿Cuánto cobra del reparto?",
    opts: [
      "Lo mismo que un nodo activo",
      "El 8 % anual fijo",
      "La mitad que un nodo activo",
      "Nada: el reparto de hoy es solo para los 108 activos",
    ],
    ok: 3,
    exp: "El 90 % de lo que se crea va a los 108 nodos activos y el 10 % a la fundación. Pagar también a la reserva es una propuesta que, de momento, solo funciona en la red de pruebas.",
  },
  {
    q: "¿Por qué hay hoy más XDC en circulación que hace un año?",
    opts: [
      "Porque los masternodes crean miles de millones al año",
      "Sobre todo porque salen monedas que ya existían y estaban apartadas",
      "Porque se dejó de quemar comisiones",
      "Porque el máximo de 37.500 millones se duplicó",
    ],
    ok: 1,
    exp: "Las recompensas crearon 73 millones en un año, un 0,2 % del total. Lo que circula creció en unos 4.000 millones: son monedas creadas al principio que han salido de las reservas, o que ahora se cuentan como libres.",
  },
  {
    q: "Un masternode activo rinde alrededor de un 6 % al año en XDC. ¿Cuándo pierdes euros?",
    opts: [
      "Nunca: el depósito está garantizado",
      "Solo si la red se para",
      "En cuanto XDC cae algo menos de un 6 % en ese año",
      "Solo si el precio cae más de la mitad",
    ],
    ok: 2,
    exp: "La recompensa se cobra en la misma moneda que has bloqueado. Una caída de casi el 6 % se la come entera, antes de pagar el servidor. En el último año la caída fue del 47 %.",
  },
];

export default function GuideXdcQuiz() {
  return <GuideQuizBase slug="xdc" badgeId="guide-xdc" badgeName="Comercio Mundial" preguntas={PREGUNTAS} />;
}
