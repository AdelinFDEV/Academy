"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Subes unas fotos al almacenamiento normal de Filecoin sin hacer nada más. ¿Quién puede verlas?",
    opts: [
      "Solo tú, porque van en una cadena de bloques",
      "Solo tú y Protocol Labs",
      "Cualquiera que tenga su identificador, y también el proveedor que las guarda",
      "Nadie, hasta que pagues por abrirlas",
    ],
    ok: 2,
    exp: "Es público por defecto. Si quieres que nadie las vea, tienes que cifrarlas en tu ordenador antes de subirlas y guardar tú la clave.",
  },
  {
    q: "¿Qué ha pasado con la capacidad de la red desde agosto de 2022?",
    opts: [
      "Ha caído cerca de un 94 %",
      "Se ha multiplicado por diez",
      "Sigue más o menos igual",
      "No se puede saber, porque es un dato privado",
    ],
    ok: 0,
    exp: "Pasó de 17.302 PiB a 1.065 en diciembre de 2026. El dato es público y se actualiza cada día.",
  },
  {
    q: "Un proveedor deja de demostrar que guarda un archivo de los sellados. ¿Qué le ocurre?",
    opts: [
      "Nada, si avisa antes",
      "Pierde poder en la red al momento y paga una penalización en FIL que se destruye",
      "La red le cierra la cuenta y borra todos sus datos ese día",
      "Solo recibe un aviso por correo",
    ],
    ok: 1,
    exp: "Por eso deja FIL en garantía. Y si pasa 42 días seguidos fallando, la red da ese espacio por terminado.",
  },
  {
    q: "Pagas por guardar datos en Filecoin Onchain Cloud. ¿En qué moneda está puesto el precio?",
    opts: [
      "En FIL, siempre",
      "En bitcoin",
      "En la moneda que elija cada proveedor",
      "En dólares, y se paga con una stablecoin",
    ],
    ok: 3,
    exp: "Cuesta 5 dólares por TiB al mes con dos copias. Por eso, que más gente guarde datos no obliga a nadie a comprar FIL en la misma medida.",
  },
  {
    q: "Ves un «staking de FIL» al 5,5 % anual. ¿De dónde sale ese dinero?",
    opts: [
      "De validar bloques desde tu móvil",
      "De un fondo de garantía de Protocol Labs",
      "De los intereses que pagan los proveedores a los que se les prestan tus FIL",
      "De las cuotas de quienes guardan fotos",
    ],
    ok: 2,
    exp: "Es un préstamo, no un staking clásico. Si un proveedor no devuelve lo suyo, la pérdida la soportan quienes han puesto sus FIL.",
  },
];

export default function GuideFilecoinQuiz() {
  return <GuideQuizBase slug="filecoin" badgeId="guide-filecoin" badgeName="Disco Compartido" preguntas={PREGUNTAS} />;
}
