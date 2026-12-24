/**
 * Las preguntas frecuentes de Premium. **Fuente única**: hoy las usa
 * /premium (la sección de la portada se quitó el 24-12-2026).
 *
 * Hasta el 08-11-2026 había una segunda lista en un popup flotante
 * (`DudasInstagram`) que decía cosas distintas —«cancela en 1 clic», ya
 * retirado de /premium por no ser verdad—. El popup se quitó y sus preguntas
 * viven aquí: si cambia una respuesta, cambia en todas partes a la vez.
 *
 * Cada respuesta tiene que poder comprobarse en el código.
 */
export interface PreguntaFrecuente {
  q: string;
  a: string;
}

export const PREGUNTAS_FRECUENTES: PreguntaFrecuente[] = [
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Sí, sin permanencia ni preguntas. Cancelas desde «Mi perfil», en el portal seguro de Stripe, y mantienes el acceso hasta el final del periodo que ya has pagado.",
  },
  {
    q: "¿Los cursos se pagan aparte?",
    a: "No. Todos los cursos van incluidos en la suscripción, también los que se publiquen más adelante. Sin compras sueltas.",
  },
  {
    q: "Si cancelo, ¿pierdo mis certificados?",
    a: "No. Los certificados que hayas ganado se quedan en la vitrina de tu panel y puedes descargarlos siempre, aunque ya no seas Premium. Cualquiera puede verificarlos con su código.",
  },
  {
    q: "¿El precio me subirá más adelante?",
    a: "A ti no. El precio al que te suscribes queda fijado mientras mantengas la suscripción activa, aunque suba para quien entre después. Si cancelas y vuelves más adelante, entrarías con la tarifa que haya entonces.",
  },
  {
    q: "¿Mi diario lo ve alguien más?",
    a: "No. Tu diario es privado: solo lo ves tú. Ni otros usuarios ni la academia lo enseñan en ninguna parte.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Con tarjeta, a través de Stripe. El pago va cifrado y nosotros nunca vemos los datos de tu tarjeta.",
  },
  {
    q: "¿Esto es asesoramiento financiero?",
    a: "No. Es formación y herramientas para que tomes tus propias decisiones con criterio. Nadie puede garantizarte rentabilidad: quien lo haga, te está mintiendo.",
  },
];
