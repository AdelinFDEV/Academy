"use client";

import GuideQuizBase, { type PreguntaQuiz } from "@/components/GuideQuizBase";

const PREGUNTAS: PreguntaQuiz[] = [
  {
    q: "Dos aplicaciones usan LayerZero. Una exige un verificador y la otra, tres. ¿Qué cambia?",
    opts: [
      "Nada: las dos usan el mismo protocolo",
      "La de tres va a otra blockchain",
      "En la primera basta con engañar a uno para colar un mensaje falso",
      "La de uno es más segura, porque hay menos gente implicada",
    ],
    ok: 2,
    exp: "La seguridad depende de los ajustes que elige cada aplicación. Con un solo verificador, si ese firma algo falso, nadie más lo frena.",
  },
  {
    q: "¿Qué permitió el robo de KelpDAO en abril de 2026?",
    opts: [
      "Engañaron al único verificador que se exigía, el de LayerZero Labs",
      "Alguien adivinó las claves de los usuarios de Kelp",
      "Un error en los contratos de ZRO",
      "Una votación de la Fundación LayerZero",
    ],
    ok: 0,
    exp: "Manipularon los nodos que consultaba el verificador de LayerZero Labs y este firmó un mensaje falso. Como Kelp no pedía una segunda firma, el mensaje pasó.",
  },
  {
    q: "LayerZero mueve cada vez más mensajes. ¿Qué gana ZRO con eso hoy?",
    opts: [
      "Una parte de cada mensaje, que se reparte entre quienes tienen ZRO",
      "Se destruye ZRO con cada envío",
      "Sube de precio de forma automática",
      "Nada directo: las comisiones van a verificadores y ejecutores",
    ],
    ok: 3,
    exp: "La comisión propia del protocolo sigue apagada. Las cuatro votaciones para activarla fracasaron por falta de participación.",
  },
  {
    q: "En diciembre de 2026 la Fundación recompró unos 154.000 ZRO. ¿Con qué conviene compararlo?",
    opts: [
      "Con el precio máximo de 2024",
      "Con los 23,6 millones que se desbloquearon ese mes para inversores y equipo",
      "Con el número de redes conectadas",
      "Con los mensajes enviados ese día",
    ],
    ok: 1,
    exp: "Una recompra se mide contra las monedas nuevas que pueden salir a la venta. Aquí, lo desbloqueado fue 154 veces lo recomprado.",
  },
  {
    q: "Haces staking de ZRO en enero de 2027 y en febrero necesitas el dinero. ¿Qué pasa?",
    opts: [
      "Lo retiras y pierdes solo la recompensa",
      "Lo vendes con un descuento a la Fundación",
      "No puedes sacarlo: está bloqueado hasta el 31 de marzo de 2027",
      "Lo recuperas en siete días",
    ],
    ok: 2,
    exp: "En esta primera etapa no hay salida anticipada. Los siete días de espera, como máximo, empiezan a contar después de esa fecha.",
  },
];

export default function GuideLayerzeroQuiz() {
  return (
    <GuideQuizBase
      slug="layerzero"
      badgeId="guide-layerzero"
      badgeName="Mensaje Entregado"
      preguntas={PREGUNTAS}
    />
  );
}
