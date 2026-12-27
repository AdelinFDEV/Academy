"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Un amigo quiere mandarte DOGE y te pide tu dirección de Ethereum, «porque es como Shiba Inu». ¿Qué falla?",
    opts: [
      "Nada: las dos monedas usan las mismas direcciones",
      "Que Dogecoin vive en la red de Litecoin, no en la de Ethereum",
      "Que Dogecoin tiene su propia red; Shiba Inu es un token de Ethereum",
      "Que antes hay que cambiar los DOGE por Shiba Inu",
    ],
    ok: 2,
    exp: "Dogecoin tiene cadena, bloques y mineros propios. En Ethereum solo existen copias envueltas por terceros, como las del puente que robaron en diciembre de 2026.",
  },
  {
    q: "Cada bloque crea siempre 10.000 DOGE. ¿Por qué baja entonces la inflación en porcentaje?",
    opts: [
      "Porque la misma cantidad se compara con un total cada vez mayor",
      "Porque la recompensa se parte por la mitad cada cuatro años",
      "Porque las comisiones se queman",
      "Porque los bloques salen cada vez más despacio",
    ],
    ok: 0,
    exp: "Unos 4.980 millones al año son un 3,16 % de lo que hay hoy. Dentro de diez años, esa misma cantidad será un 2,4 %. Baja el porcentaje, no las monedas nuevas.",
  },
  {
    q: "Si los mineros de Litecoin dejaran de incluir los bloques de Dogecoin, ¿qué pasaría?",
    opts: [
      "Nada: Dogecoin tiene sus propios mineros, que son mayoría",
      "Dogecoin pasaría a crear más monedas por bloque",
      "Los DOGE se convertirían en LTC",
      "Dogecoin perdería casi toda la potencia que lo protege",
    ],
    ok: 3,
    exp: "De los 2.017 bloques que leímos, 2.009 se minaron junto a uno de Litecoin. El incentivo para seguir es fuerte: Dogecoin paga unos 81 de cada 100 euros que cobran esos mineros.",
  },
  {
    q: "Para que 1 DOGE valiera 1 euro hoy, ¿qué tendría que ocurrir?",
    opts: [
      "Que se cerraran los ETF de Estados Unidos",
      "Que todos los DOGE juntos valieran unos 157.000 millones de euros, 22 veces más que ahora",
      "Que la red creara menos bloques durante un año",
      "Que Dogecoin valiera más que Bitcoin",
    ],
    ok: 1,
    exp: "El precio por sí solo dice poco: hay que multiplicarlo por las monedas que existen. Y cada año hay unos 4.980 millones más, así que la cuenta sube con el tiempo.",
  },
  {
    q: "Una sola dirección guarda el 17,27 % de los DOGE. ¿Qué puedes concluir?",
    opts: [
      "Que una persona controla el precio",
      "Que es la cartera de los creadores",
      "Que puede ser una plataforma que guarda monedas de muchos clientes: la cadena no dice de quién es",
      "Que esas monedas están perdidas para siempre",
    ],
    ok: 2,
    exp: "La cadena enseña saldos, no nombres. Varias de las mayores direcciones se atribuyen a plataformas. El riesgo sigue ahí, pero es otro: mucho depende de unas pocas empresas.",
  },
];

export default function GuideDogecoinQuiz() {
  return <GuideQuizBase slug="dogecoin" badgeId="guide-dogecoin" badgeName="Perro Guardián" preguntas={PREGUNTAS} />;
}
