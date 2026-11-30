import type { ReactNode } from "react";
import { Heart } from "lucide-react";
import GuiasRelacionadas from "./GuiasRelacionadas";

/**
 * El final de una guía, justo después del quiz (30-11-2026, pedido por el
 * admin: «rediseña de cero la parte final y las recomendaciones, y colócala
 * mejor, quizás justo después del quiz»). Una sola pieza común para todas:
 *
 *   1. El cierre: «¿Te ha resultado útil?» en una tarjeta naranja suave con
 *      su teclita, y los botones de me gusta, guardar y compartir
 *      (`GuideInteractions`, que cada guía pasa como hijo con sus datos).
 *   2. Las guías recomendadas (`GuiasRelacionadas`), con sus portadas.
 *
 * Las dos van dentro de la hoja de la guía, como sus últimas secciones. CSS
 * en src/app/guias/guias.css, bloque «El final de la guía».
 *
 * Uso: `<GuiaFinal slug={SLUG}><GuideInteractions … /></GuiaFinal>`.
 */
export default function GuiaFinal({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <>
      <section className="gbc-section gbc-cierre" aria-label="¿Te ha resultado útil esta guía?">
        <div className="gbc-gc">
          <div className="gbc-cierre-tarjeta">
            <span className="gbc-cierre-ic" aria-hidden="true"><Heart size={22} strokeWidth={2.6} /></span>
            <div className="gbc-cierre-texto">
              <p className="gbc-cierre-t">¿Te ha resultado útil esta guía?</p>
              <p className="gbc-cierre-d">Guárdala para repasarla o compártela con quien esté empezando.</p>
            </div>
            <div className="gbc-cierre-botones">{children}</div>
          </div>
        </div>
      </section>
      <GuiasRelacionadas slug={slug} />
    </>
  );
}
