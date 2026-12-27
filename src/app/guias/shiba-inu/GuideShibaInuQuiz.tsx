"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "«SHIB cuesta 0,00000298 euros: está baratísimo, solo tiene que llegar a 1 céntimo». ¿Qué se le olvida a quien lo dice?",
    opts: [
      "Que a 1 céntimo dejaría de poder venderse en los exchanges",
      "Que hay 589 billones de SHIB: a 1 céntimo, valdrían juntos más de seis veces lo que vale Bitcoin",
      "Que el contrato impide que el precio pase de su récord",
      "Que cada año se crean más SHIB y el precio se diluye",
    ],
    ok: 1,
    exp: "El precio de una unidad no dice si algo es caro. Cuenta el total: 0,01 € por 589,24 billones son unos 5,9 billones de euros. Y no se crean SHIB nuevos: el contrato no tiene esa función.",
  },
  {
    q: "Un titular dice: «La quema de Shiba Inu sube un 10.000 %». ¿Qué miras primero?",
    opts: [
      "El precio de Bitcoin de ese día",
      "Si lo ha compartido la cuenta oficial",
      "Cuántos meses seguidos lleva subiendo",
      "Cuántos SHIB se quemaron y cuánto valían en euros",
    ],
    ok: 3,
    exp: "Un porcentaje enorme sobre casi nada sigue siendo casi nada. En los doce meses hasta el 27 de diciembre de 2026 se quemaron 5.278 millones de SHIB: unos 15.700 euros en todo el año.",
  },
  {
    q: "¿De dónde salen casi todos los SHIB quemados?",
    opts: [
      "De un solo envío de Vitalik Buterin, en mayo de 2021",
      "De las comisiones de Shibarium",
      "De una quema automática en cada compra",
      "De Ryoshi, antes de desaparecer",
    ],
    ok: 0,
    exp: "El 16 de mayo de 2021 mandó 410,24 billones a una dirección sin salida. Es el 99,9 % de todo lo quemado hasta hoy.",
  },
  {
    q: "Tenías SHIB en tu propia cartera de Ethereum el día del ataque a Shibarium. ¿Qué te pasó?",
    opts: [
      "Los perdiste, porque Shibarium guarda todos los SHIB",
      "Se congelaron hasta que abrió el puente",
      "Nada: el robo fue en el puente, no en el contrato de SHIB",
      "Recibiste un SOU por su valor",
    ],
    ok: 2,
    exp: "El atacante vació depósitos del puente que une Ethereum y Shibarium. Quien no había cruzado monedas por él no perdió ninguna. El SOU es solo para los afectados.",
  },
  {
    q: "Te llega un aviso: «Reclama tu SOU gratis, conecta tu cartera». Tú nunca usaste Shibarium. ¿Qué es?",
    opts: [
      "Un reparto para todos los que tienen SHIB",
      "Una estafa: el SOU no se reparte y solo lo piden los afectados",
      "La devolución de la quema",
      "Un premio por votar con BONE",
    ],
    ok: 1,
    exp: "El propio equipo avisó en febrero de 2026: el SOU nunca llega solo a tu cartera. Conectarla en una web falsa y firmar puede dejarte sin nada.",
  },
];

export default function GuideShibaInuQuiz() {
  return (
    <GuideQuizBase slug="shiba-inu" badgeId="guide-shiba-inu" badgeName="Contador de Ceros" preguntas={PREGUNTAS} />
  );
}
