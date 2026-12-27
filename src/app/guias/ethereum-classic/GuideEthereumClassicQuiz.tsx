"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Un amigo compra ETC porque «es Ethereum, pero más barato». ¿Qué le falta saber?",
    opts: [
      "Que ETC se cambia por ETH a la par cuando quieras",
      "Que son dos redes separadas desde 2016, y ETC no da derecho a nada en Ethereum",
      "Que ETC es la versión de prueba de Ethereum",
      "Nada: es la misma moneda con otro nombre",
    ],
    ok: 1,
    exp: "Comparten la historia hasta el 20 de julio de 2016. Desde entonces cada una tiene su precio, sus aplicaciones y sus reglas.",
  },
  {
    q: "¿Qué hizo Ethereum en julio de 2016 que Ethereum Classic no aceptó?",
    opts: [
      "Dejar de minar",
      "Poner un tope a las monedas",
      "Crear The DAO",
      "Cambiar las reglas para devolver el dinero sacado de The DAO",
    ],
    ok: 3,
    exp: "La bifurcación movió unos 12 millones de ETH a un contrato de reembolso. ETC es la cadena que siguió sin ese cambio.",
  },
  {
    q: "La recompensa es de 1,6384 ETC por bloque. ¿Qué pasará en el bloque 30.000.001?",
    opts: [
      "Bajará un 20 %, a 1,31072 ETC",
      "Bajará a la mitad, como en Bitcoin",
      "Se acabarán los ETC nuevos",
      "Subirá, para atraer mineros",
    ],
    ok: 0,
    exp: "Baja un 20 % cada 5 millones de bloques. Al ritmo de diciembre de 2026, la próxima bajada caería en septiembre de 2028.",
  },
  {
    q: "Depositas ETC en Kraken y pasan diez horas sin verlos. ¿Qué es lo más probable?",
    opts: [
      "Que los hayas perdido",
      "Que Kraken haya cerrado tu cuenta",
      "Que sigan contando los 2.880 bloques que exige",
      "Que tengas que pagar otra comisión",
    ],
    ok: 2,
    exp: "Kraken calcula unas 12 horas. La espera larga viene de los ataques que ETC sufrió en 2019 y 2020.",
  },
  {
    q: "Mandas ETC a tu propia dirección de Ethereum, de la que tienes la clave. ¿Los has perdido?",
    opts: [
      "Sí, siempre",
      "No: están en esa misma dirección, pero en la red de Ethereum Classic",
      "Sí, salvo que Ethereum los devuelva",
      "No: se convierten solos en ETH",
    ],
    ok: 1,
    exp: "Las dos redes usan la misma clave y la misma dirección. Basta con ver la cartera en la red de ETC. En un exchange ajeno, en cambio, dependes de que quiera ayudarte.",
  },
];

export default function GuideEthereumClassicQuiz() {
  return <GuideQuizBase slug="ethereum-classic" badgeId="guide-ethereum-classic" badgeName="El Código Manda" preguntas={PREGUNTAS} />;
}
