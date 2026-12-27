"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Una web te dice que Polygon «hereda la seguridad de Ethereum» porque es una capa 2. ¿Qué falla?",
    opts: [
      "Nada: apunta un resumen en Ethereum, y con eso basta",
      "Que Polygon no tiene ninguna relación con Ethereum",
      "Que su red principal la protegen sus propios validadores, y Ethereum no comprueba si las cuentas cuadran",
      "Que Polygon funciona con minería, como Bitcoin",
    ],
    ok: 2,
    exp: "La red principal es una cadena lateral. El resumen que llega a Ethereum vale con la firma de dos tercios de los validadores de Polygon: nadie revisa allí las operaciones. La capa 2 de verdad, la zkEVM, cerró en julio de 2026.",
  },
  {
    q: "Encuentras 200 MATIC en tu cartera, en la red de Ethereum. ¿Qué haces?",
    opts: [
      "Cambiarlos uno por uno en Polygon Portal, escribiendo tú la dirección de la web",
      "Nada: ya se convirtieron solos en POL",
      "Dar tu frase semilla al soporte para que los migre",
      "Darlos por perdidos: el plazo terminó en 2024",
    ],
    ok: 0,
    exp: "En Ethereum el cambio es manual y, a 27 de diciembre de 2026, no tenía fecha límite. En la red de Polygon sí fue automático. Y nadie necesita tu frase semilla para migrar.",
  },
  {
    q: "En 2026 se crearon 205,9 millones de POL y se quemaron 187. ¿Qué dice eso?",
    opts: [
      "Que POL tiene un tope de monedas",
      "Que el precio tiene que subir",
      "Que la quema está garantizada cada año",
      "Que el total de POL casi no creció, pero solo porque la red se usó mucho",
    ],
    ok: 3,
    exp: "La quema sale de las comisiones: sin uso, no hay quema. En 2025 compensó 5 de cada 100 POL creados y en 2026, 91. Aun así, el precio cayó un 43 % en un año.",
  },
  {
    q: "Quieres hacer staking y retiras tus POL del exchange por la red de Polygon. ¿Qué pasa?",
    opts: [
      "Cobras el doble, porque es la red propia de POL",
      "Que no puedes delegarlos ahí: el staking se hace con POL en Ethereum y con ETH para las comisiones",
      "Los POL se pierden",
      "El staking empieza solo al llegar a tu cartera",
    ],
    ok: 1,
    exp: "Los contratos de staking están en Ethereum. Con POL en la red de Polygon puedes usar aplicaciones, pero para delegar tendrías que pasarlos antes por el puente.",
  },
  {
    q: "¿Qué demostró la actualización Salvador, de diciembre de 2026?",
    opts: [
      "Que un cambio de reglas acordado por la red puede sacar fondos de una dirección sin su clave privada",
      "Que Polygon puede crear POL para tapar un robo",
      "Que Ethereum puede anular operaciones de Polygon",
      "Que los fondos robados no se pueden recuperar nunca",
    ],
    ok: 0,
    exp: "Los 70,49 millones de POL eran robados y se devolvieron a Binance y a Polymarket, sin crear monedas nuevas. Pero salieron de cinco direcciones sin la clave de quien las controlaba, y eso sienta un precedente.",
  },
];

export default function GuidePolygonQuiz() {
  return <GuideQuizBase slug="polygon" badgeId="guide-polygon" badgeName="Cambio de Nombre" preguntas={PREGUNTAS} />;
}
