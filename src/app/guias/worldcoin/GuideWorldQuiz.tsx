"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Una web te pide tu World ID. ¿Qué recibe de ti?",
    opts: [
      "La foto de tu iris",
      "Tu nombre y tu edad",
      "La confirmación de que eres una persona única, y nada más",
      "El saldo de tu cartera",
    ],
    ok: 2,
    exp: "World ID usa una prueba de conocimiento cero: demuestra que tienes el carné sin enseñar cuál es ni de quién.",
  },
  {
    q: "Te verificas en un Orb por primera vez en diciembre de 2026. ¿Cuántos WLD te regalan?",
    opts: [
      "Ninguno: el reparto se cerró a gente nueva el 1 de junio de 2026",
      "25 de golpe y 3 cada mes",
      "Los que decida el operador del Orb",
      "Lo equivalente a 80 euros",
    ],
    ok: 0,
    exp: "Solo siguen cobrando quienes empezaron antes de esa fecha, y solo hasta completar sus doce meses.",
  },
  {
    q: "¿Qué pasó con el regreso de Worldcoin a España en febrero de 2026?",
    opts: [
      "Abrió en Barcelona sin problemas",
      "El Tribunal Supremo lo prohibió para siempre",
      "La AEPD le puso una multa",
      "La AEPD mandó una advertencia y la empresa lo aplazó",
    ],
    ok: 3,
    exp: "Fue una advertencia, no una multa. La empresa pospuso la vuelta sin dar una fecha nueva.",
  },
  {
    q: "Quieres enviar tus WLD de World Money a un exchange. ¿Qué compruebas antes?",
    opts: [
      "Que el precio haya subido ese día",
      "Que el exchange acepte WLD por la misma red que vas a elegir",
      "Que tu iris esté borrado",
      "Nada: todas las redes son iguales",
    ],
    ok: 1,
    exp: "Tus WLD están en World Chain, y algunos exchanges solo los reciben por Ethereum. Si las redes no coinciden, puedes perderlos.",
  },
  {
    q: "¿Por qué preocupa tanto que se filtre un código de iris?",
    opts: [
      "Porque ocupa mucho espacio",
      "Porque sirve para gastar tus WLD",
      "Porque el iris no se puede cambiar, como sí se cambia una contraseña",
      "Porque deja de funcionar la cámara del móvil",
    ],
    ok: 2,
    exp: "Es un dato que te acompaña toda la vida. Por eso la ley europea protege los datos biométricos más que otros.",
  },
];

export default function GuideWorldQuiz() {
  return <GuideQuizBase slug="worldcoin" badgeId="guide-worldcoin" badgeName="Prueba de Humanidad" preguntas={PREGUNTAS} />;
}
