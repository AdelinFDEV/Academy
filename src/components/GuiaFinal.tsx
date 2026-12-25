import type { ReactNode } from "react";
import GuiasRelacionadas from "./GuiasRelacionadas";
import GuiaSalida from "./guias/GuiaSalida";

/**
 * El final de una guía, justo después del quiz. Una sola pieza para todas:
 *
 *   1. El cierre: «¿Te ha resultado útil?» y los botones de me gusta, guardar
 *      y compartir (`GuideInteractions`, que cada guía pasa como hijo).
 *   2. Las guías recomendadas (`GuiasRelacionadas`), con sus portadas.
 *   3. La salida (`GuiaSalida`): volver arriba o al inicio.
 *
 * Uso: `<GuiaFinal slug={SLUG}><GuideInteractions … /></GuiaFinal>`.
 */
export default function GuiaFinal({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <>
      <section className="gbc-section gbc-cierre" aria-label="¿Te ha resultado útil esta guía?">
        <div className="gbc-gc">
          <div>
            <p className="gbc-cierre-t">¿Te ha resultado útil esta guía?</p>
            <p className="gbc-cierre-d">Guárdala para repasarla o compártela con quien esté empezando.</p>
          </div>
          {children}
        </div>
      </section>
      <GuiasRelacionadas slug={slug} />
      <GuiaSalida />
    </>
  );
}
