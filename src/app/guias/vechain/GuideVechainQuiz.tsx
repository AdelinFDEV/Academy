"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Una bodega apunta en VeChain que su vino es de 2015, pero es de 2021. ¿Qué hace la red?",
    opts: [
      "Rechaza el apunte, porque los validadores comprueban la añada",
      "Lo borra cuando alguien lo denuncia",
      "Guarda el apunte falso tal cual, y nadie podrá cambiarlo sin que se note",
      "Avisa a quien escanee la botella",
    ],
    ok: 2,
    exp: "La cadena conserva lo que alguien escribe, sea verdad o no. Impide retocarlo después, pero no mira dentro de la botella. La confianza la pone quien firma e inspecciona.",
  },
  {
    q: "Compraste 50.000 VET en 2024 y los dejaste quietos en tu cartera. ¿Cuánto VTHO generan hoy?",
    opts: [
      "Ninguno: desde diciembre de 2025 solo genera VTHO el VET en staking",
      "Lo mismo que en 2024, porque la regla no se puede cambiar",
      "La mitad, porque no eres validador",
      "Depende de si suben las comisiones",
    ],
    ok: 0,
    exp: "La actualización Hayabusa terminó con la generación automática. El VTHO que acumularas antes sigue ahí, pero para cobrar más tienes que delegar en StarGate.",
  },
  {
    q: "¿De dónde sale el dinero con el que VeBetterDAO premia a sus usuarios?",
    opts: [
      "De las marcas que patrocinan cada aplicación",
      "De las comisiones de la red",
      "De los intereses de los VET en staking",
      "De monedas B3TR nuevas que se crean cada semana",
    ],
    ok: 3,
    exp: "Cada semana se crean unos 2,66 millones de B3TR. Como nadie los respalda con ingresos, su valor depende de que alguien quiera comprarlos: en un año han caído un 87,8 %.",
  },
  {
    q: "Bloqueas 10.000 VET, unos 40 euros, y durante un año el precio de VET baja un 10 %. ¿Cómo quedas?",
    opts: [
      "Ganas, porque el staking compensa las bajadas",
      "Pierdes: cobras unos 0,91 euros y tus VET valen unos 4 euros menos",
      "Igual: el multiplicador ajusta la recompensa al precio",
      "Pierdes los 10.000 VET, porque el validador te castiga",
    ],
    ok: 1,
    exp: "El primer nivel da alrededor de un 2,3 % al año, así que una bajada del 2,2 % ya se lo come. El staking no protege del precio.",
  },
  {
    q: "Lees que una gran marca «es socia de VeChain». ¿Qué conviene comprobar primero?",
    opts: [
      "Si el precio de VET subió el día del anuncio",
      "Cuántos seguidores tiene la marca",
      "Qué se firmó, cuándo, y si la marca lo confirma hoy: puede ser una prueba, un patrocinio o un informe",
      "Si la marca acepta VET como forma de pago",
    ],
    ok: 2,
    exp: "Lo de BMW fue una prueba, lo de la UFC un patrocinio y lo de BCG un informe. Los tres se cuentan como «socios», y ninguno equivale a un cliente que use la red a diario.",
  },
];

export default function GuideVechainQuiz() {
  return <GuideQuizBase slug="vechain" badgeId="guide-vechain" badgeName="Rastro Verificado" preguntas={PREGUNTAS} />;
}
