"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Ana envía 0,01 bitcoin a Luis. ¿Quién comprueba que Ana tiene ese dinero y no lo ha gastado ya?",
    opts: [
      "El banco de Ana, como en cualquier transferencia",
      "La empresa que creó Bitcoin",
      "Los miles de ordenadores de la red, cada uno con su copia del registro",
      "Luis, llamando a Ana para confirmarlo",
    ],
    ok: 2,
    exp: "Cada nodo guarda el historial completo y aplica las mismas reglas. Si Ana intenta gastar dos veces lo mismo, los nodos rechazan la segunda operación. No hay banco ni empresa en medio.",
  },
  {
    q: "¿Qué ocurre en un halving?",
    opts: [
      "Los mineros pasan a cobrar la mitad de bitcoin nuevos por cada bloque",
      "El precio de bitcoin se divide entre dos",
      "Tu saldo se reduce a la mitad",
      "Se destruye la mitad de los bitcoin que existen",
    ],
    ok: 0,
    exp: "Cada 210.000 bloques, unos cuatro años, la recompensa se parte por la mitad. Hoy son 3,125 bitcoin por bloque. Ni tu saldo ni el precio cambian por norma ese día.",
  },
  {
    q: "Tienes 100 € en bitcoin y su precio cae un 80 %. ¿Cuánto tiene que subir después para volver a los 100 €?",
    opts: ["Un 80 %", "Un 100 %", "Un 180 %", "Un 400 %"],
    ok: 3,
    exp: "Te quedan 20 €. Para pasar de 20 a 100 hay que multiplicar por cinco, que es subir un 400 %. Por eso las grandes caídas de bitcoin han tardado años en recuperarse.",
  },
  {
    q: "Compras bitcoin en una plataforma y lo dejas allí. ¿Qué tienes en realidad?",
    opts: [
      "Bitcoin en tu poder: nadie más puede tocarlo",
      "Un derecho a que la plataforma te lo entregue, porque las claves las tiene ella",
      "Una acción de la empresa que hace Bitcoin",
      "Un depósito cubierto por el fondo de garantía de los bancos",
    ],
    ok: 1,
    exp: "Quien tiene la clave privada mueve el dinero. En una plataforma la tiene ella; tú dependes de que cumpla. Y el fondo de garantía de depósitos cubre euros en un banco, no criptomonedas.",
  },
  {
    q: "Cambias parte de tus bitcoin por ether, sin pasar por euros. ¿Qué ve Hacienda en España?",
    opts: [
      "Nada, porque no has recibido euros",
      "Un regalo, que declara quien lo recibe",
      "Una permuta: cuenta como si hubieras vendido esos bitcoin",
      "Solo cuenta si el cambio supera los 50.000 €",
    ],
    ok: 2,
    exp: "Cambiar una criptomoneda por otra es una permuta y tributa por la ganancia que llevaras. Lo que no tributa es comprar bitcoin con euros y guardarlo.",
  },
];

export default function GuideBitcoinQuiz() {
  return <GuideQuizBase slug="bitcoin" badgeId="guide-bitcoin" badgeName="Bloque Génesis" preguntas={PREGUNTAS} />;
}
