"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Te escriben: «PancakeSwap ahora es Pancake, conecta tu cartera para migrar tu CAKE». ¿Qué haces?",
    opts: [
      "Migrarlo cuanto antes, porque el token antiguo deja de valer",
      "Enviar primero una cantidad pequeña para probar",
      "Nada: cambió el nombre, pero no hay token nuevo ni migración",
      "Vender el CAKE y comprar el nuevo en un exchange",
    ],
    ok: 2,
    exp: "El cambio de nombre es real, y por eso la estafa resulta creíble. La moneda y los contratos son los mismos. Quien te pide migrar quiere tu firma.",
  },
  {
    q: "Pones dinero en un fondo de dos monedas. Una se multiplica por cuatro y la otra no se mueve. Sin contar comisiones, ¿cómo acabas?",
    opts: [
      "Con un 20 % menos que si las hubieras guardado, aunque con más euros que al empezar",
      "Con menos euros de los que pusiste",
      "Igual que si las hubieras guardado",
      "Con el doble que si las hubieras guardado",
    ],
    ok: 0,
    exp: "El fondo va vendiendo la moneda que sube. Con 1.000 € acabas en 2.000, pero guardándolas tendrías 2.500. Esa diferencia es la pérdida impermanente, y solo compensa si las comisiones la superan.",
  },
  {
    q: "En octubre de 2026 se quemó más CAKE del que se creó. ¿Qué puedes concluir?",
    opts: [
      "Que el precio subirá en los próximos meses",
      "Que quien tiene CAKE cobró una parte de las comisiones",
      "Que PancakeSwap ya no crea CAKE nuevo",
      "Que hay menos monedas, sin saber por eso qué hará el precio",
    ],
    ok: 3,
    exp: "Se crearon 674.316 y se quemaron 1.790.527: hay menos. Pero el precio también depende de cuánta gente quiere comprar, y sigue un 96 % por debajo de su máximo.",
  },
  {
    q: "«The Flip» se aprobó con el 70,9 % de los votos. ¿Qué dato cambia la lectura?",
    opts: [
      "Que votaron millones de personas",
      "Que una sola cartera puso el 70 % de todo lo votado, y sin ella habría perdido",
      "Que el equipo tiene prohibido votar",
      "Que el resultado no se puede consultar",
    ],
    ok: 1,
    exp: "Votaron 43 carteras. Un CAKE es un voto, así que pesa el dinero y no las personas. Los votos son públicos, pero no de quién es cada cartera.",
  },
  {
    q: "Retiras CAKE de tu exchange a una cartera en BNB Chain. Allí no tienes ninguna otra moneda. ¿Qué pasa cuando quieres cambiarlo?",
    opts: [
      "Que no puedes: el gas de esa red se paga en BNB",
      "Que el gas se descuenta del CAKE",
      "Que PancakeSwap te adelanta el gas",
      "Que la primera operación es gratis",
    ],
    ok: 0,
    exp: "Toda operación en BNB Chain paga gas en BNB. Por eso conviene retirar un poco de BNB junto con el CAKE, o antes.",
  },
];

export default function GuidePancakeswapQuiz() {
  return (
    <GuideQuizBase
      slug="pancakeswap"
      badgeId="guide-pancakeswap"
      badgeName="Tortitas Contadas"
      preguntas={PREGUNTAS}
    />
  );
}
