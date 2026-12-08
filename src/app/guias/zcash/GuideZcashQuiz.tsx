"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Recibes 3 ZEC en una dirección transparente desde un exchange. ¿Qué puede ver cualquiera en el explorador?",
    opts: [
      "Nada: en Zcash todo es privado por defecto",
      "Solo que hubo una operación, sin cantidad",
      "Tu dirección, la del exchange y los 3 ZEC, igual que en Bitcoin",
      "Solo la comisión, porque la cantidad va cifrada",
    ],
    ok: 2,
    exp: "La privacidad de Zcash es opcional. Una operación entre direcciones transparentes se ve entera. Solo las blindadas ocultan emisor, receptor y cantidad.",
  },
  {
    q: "Blindas 2,5 ZEC a las 10:00 y a las 10:05 desblindas 2,5 ZEC hacia otra dirección transparente. ¿Qué ha pasado con tu privacidad?",
    opts: [
      "Nada: lo que pasa dentro del fondo blindado no deja rastro",
      "Probablemente se pueda enlazar: la misma cantidad entra y sale en minutos",
      "Las dos operaciones quedan cifradas para siempre",
      "Se ha perdido el dinero, porque no se puede desblindar",
    ],
    ok: 1,
    exp: "Al blindar y al desblindar la cantidad es visible. Si coinciden la cifra y el momento, un observador puede suponer que son la misma persona. La privacidad sale de mover el dinero dentro del fondo blindado.",
  },
  {
    q: "En 2026 se encontró un fallo en Orchard que habría permitido crear ZEC falsos. ¿Cómo se protegió el resto de la moneda?",
    opts: [
      "Se borraron todos los ZEC de Orchard",
      "Se pasó a privacidad obligatoria, como Monero",
      "Se selló Orchard y solo se puede salir hacia Ironwood por un torniquete que no deja sacar más de lo que entró",
      "No se hizo nada, porque el fallo no era grave",
    ],
    ok: 2,
    exp: "El torniquete limita lo que sale de Orchard a lo que se depositó de forma verificable. Si alguien hubiera fabricado monedas falsas, se quedarían atrapadas dentro. En diciembre de 2026, más del 90 % ya había cruzado.",
  },
  {
    q: "En diciembre de 2026, ¿qué parte de los ZEC emitidos estaba en fondos blindados?",
    opts: [
      "Casi todos: en Zcash lo normal es blindar",
      "Alrededor del 29 %; el resto está en direcciones transparentes, a la vista",
      "Menos del 1 %",
      "No se puede saber, porque los fondos blindados son secretos",
    ],
    ok: 1,
    exp: "Según ZecStats, el 8 de diciembre de 2026 había 4,97 millones de ZEC blindados, el 29,1 % de los emitidos. El saldo total de cada fondo sí es público; lo que no se ve es de quién es cada moneda.",
  },
  {
    q: "Vives en España y tienes ZEC en tu propia cartera. ¿Qué cambia para ti el 10 de julio de 2027?",
    opts: [
      "Tener ZEC pasa a ser ilegal",
      "Hacienda deja de considerar ganancia la venta de ZEC",
      "Nada te obliga a ti: la norma prohíbe a bancos y plataformas europeas operar con monedas de anonimato, así que puede cerrarse la vía para cambiarlo por euros",
      "Los ZEC blindados se convierten en transparentes",
    ],
    ok: 2,
    exp: "El Reglamento (UE) 2024/1624 obliga a las plataformas, no a los particulares. Tener y enviar ZEC seguirá siendo legal. El riesgo es de liquidez: que las plataformas europeas dejen de ofrecerlo.",
  },
];

export default function GuideZcashQuiz() {
  return <GuideQuizBase slug="zcash" badgeId="guide-zcash" badgeName="Prueba Silenciosa" preguntas={PREGUNTAS} />;
}
