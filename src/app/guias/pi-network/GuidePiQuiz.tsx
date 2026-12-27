"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Tu app marca 1.500 PI y no has migrado nada. ¿Cuánto podrías vender hoy?",
    opts: [
      "Los 1.500, al precio de mercado",
      "La mitad, porque el resto lo guarda la fundación",
      "Nada: el saldo de la app son puntos hasta que pasa a tu cartera",
      "Los 1.500, pero solo a otros usuarios de Pi",
    ],
    ok: 2,
    exp: "Las condiciones de uso de Pi lo llaman «indicador de puntos», sin valor en dinero. Se puede vender lo que ya ha migrado a la cartera y no está bloqueado.",
  },
  {
    q: "¿Qué hace de verdad el botón que pulsas cada 24 horas?",
    opts: [
      "Registra que sigues activo, y a cambio la app te apunta puntos",
      "Pone el procesador de tu móvil a resolver cálculos, como en Bitcoin",
      "Firma los bloques de la red Pi",
      "Compra PI en el mercado a tu nombre",
    ],
    ok: 0,
    exp: "La propia web de Pi dice que la app no usa los recursos del teléfono. Los bloques los firman siete validadores, no los móviles.",
  },
  {
    q: "Una web de precios dice que hay 11.543 millones de PI en circulación. ¿Qué se te escapa?",
    opts: [
      "Que esa cifra incluye los 100.000 millones que existirán",
      "Que más de la mitad está bloqueada y todavía no se puede vender",
      "Que esos PI son solo los del equipo",
      "Nada: en circulación significa libre para vender",
    ],
    ok: 1,
    exp: "El explorador oficial separa 5.983 millones bloqueados y 5.560 millones libres. Lo bloqueado se irá soltando: 2.386 millones en los próximos doce meses.",
  },
  {
    q: "Alguien te escribe: por 50 euros te desbloquea los PI, y necesita tus 24 palabras. ¿Qué haces?",
    opts: [
      "Le das solo las doce primeras",
      "Pagas, pero con tarjeta para poder reclamar",
      "Le pides que te enseñe antes su cuenta verificada",
      "Nada: el bloqueo no se puede quitar, y con esas palabras te vacía la cartera",
    ],
    ok: 3,
    exp: "El bloqueo es irreversible y la frase solo se escribe en wallet.pinet.com, dentro de Pi Browser. Quien la tiene mueve tus PI, y eso no se deshace.",
  },
  {
    q: "Pi figura en el registro europeo de documentos MiCA. ¿Qué significa?",
    opts: [
      "Que la Unión Europea ha aprobado Pi y responde por él",
      "Que sus promotores han presentado el documento informativo que pide la norma, sin que nadie lo haya aprobado",
      "Que se puede pagar con PI en cualquier tienda europea",
      "Que un fondo te devuelve el dinero si el precio cae",
    ],
    ok: 1,
    exp: "El documento lo dice en su primera declaración: ninguna autoridad de la Unión lo ha aprobado. También avisa de que PI no está cubierto por ningún fondo de garantía.",
  },
];

export default function GuidePiQuiz() {
  return <GuideQuizBase slug="pi-network" badgeId="guide-pi-network" badgeName="Círculo de Confianza" preguntas={PREGUNTAS} />;
}
