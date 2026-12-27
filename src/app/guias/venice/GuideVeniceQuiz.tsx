"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Eliges un modelo de Google dentro de Venice, en modo Anónimo. ¿Qué pasa con tu mensaje?",
    opts: [
      "Se queda cifrado en tu dispositivo y no lo lee nadie",
      "Google lo rechaza, porque no sabe quién eres",
      "Lo ejecuta Venice en sus máquinas, sin pasar por Google",
      "Google lo recibe sin saber quién eres, y puede guardarlo según sus normas",
    ],
    ok: 3,
    exp: "El modo Anónimo oculta tu identidad, no el contenido. Si en el mensaje escribes tu nombre, el proveedor lo lee.",
  },
  {
    q: "¿Qué demostró la prueba publicada el 21 de noviembre de 2026?",
    opts: [
      "Que Venice guardaba todas las conversaciones",
      "Que 14 de los 18 modelos probados se ejecutaban en otras empresas",
      "Que el modo E2EE no cifraba nada",
      "Que el token VVV no existía en la cadena",
    ],
    ok: 1,
    exp: "La prueba enseñaba dónde se procesaban las peticiones. No demostró que alguien las guardara. Venice cambió después su documentación.",
  },
  {
    q: "Venice ha recortado la emisión y quema tokens. ¿Hay cada vez menos VVV?",
    opts: [
      "No: en el último año se crearon 9,6 veces más de los que se quemaron",
      "Sí, desde que empezó la quema en 2025",
      "Sí, porque hay un máximo de 100 millones",
      "No se puede saber: la cadena no lo enseña",
    ],
    ok: 0,
    exp: "Entre diciembre de 2025 y diciembre de 2026 se crearon 4,26 millones y se quemaron 0,44. La distancia se acorta, pero la oferta sigue creciendo.",
  },
  {
    q: "Creas un DIEM bloqueando 500 VVV y lo vendes. ¿Qué necesitas para recuperar tus VVV?",
    opts: [
      "Nada, se liberan solos a los siete días",
      "Pagar un dólar por cada día que estuvieron bloqueados",
      "Conseguir otro DIEM y devolverlo, cueste lo que cueste ese día",
      "Pedírselo a Venice por correo",
    ],
    ok: 2,
    exp: "Para liberar los VVV hay que destruir los mismos DIEM que creaste. Si su precio ha subido, recomprarlo puede salirte más caro que lo que cobraste.",
  },
  {
    q: "Bloqueas 100 VVV a 30,04 euros para no pagar el plan Pro. ¿Qué caída del precio se come lo que ganas en un año?",
    opts: [
      "Ninguna: los VVV bloqueados no pierden valor",
      "Alrededor de un 11 %",
      "Alrededor de un 50 %",
      "Tendría que caer a cero",
    ],
    ok: 1,
    exp: "La cuota ahorrada y los VVV cobrados suman unos 354 euros sobre 3.004 invertidos. En 2026, VVV cayó más de un 50 % tres veces.",
  },
];

export default function GuideVeniceQuiz() {
  return <GuideQuizBase slug="venice" badgeId="guide-venice" badgeName="Sin Registro" preguntas={PREGUNTAS} />;
}
