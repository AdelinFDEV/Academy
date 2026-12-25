import Link from "next/link";
import { Trophy } from "lucide-react";
import { getGuide } from "@/lib/guides";
import BotonGuia from "@/components/guias/BotonGuia";
import Medalla from "@/components/cuaderno/Medalla";
import { GUIDE_BADGE_DEFS_TODAS } from "@/lib/logros";

/**
 * Lo que ve en el quiz quien no tiene cuenta.
 *
 * Desde el 31-10-2026 las guías se leen enteras sin registrarse; lo único que
 * pide cuenta gratuita es el quiz, porque guarda el resultado y desbloquea el
 * logro de la guía, y eso necesita saber de quién es. Vale para TODAS las
 * guías: cada una envuelve su quiz con `isRegistered ? <Quiz /> : <GuideQuizCuenta />`.
 *
 * Un bloque violeta con la medalla del logro. CSS en guias.css.
 */
export default function GuideQuizCuenta({ slug }: { slug: string }) {
  const guia = getGuide(slug);
  const vuelta = encodeURIComponent(`/guias/${slug}`);
  // El logro real de la guía, el de la pestaña Logros (30-11-2026).
  const logro = guia ? GUIDE_BADGE_DEFS_TODAS.find((b) => b.id === guia.badgeId) : undefined;

  return (
    <div className="qzc">
      <Medalla icono={logro?.bigIcon ?? <Trophy size={48} aria-hidden="true" />} tono="cielo" especial />
      <div>
        <p className="qz-ey">El quiz desbloquea un logro</p>
        <p className="qz-nombre">Crea tu cuenta gratis para hacer el quiz</p>
        <p className="qz-texto">
          La guía es tuya entera, sin registrarte. El quiz guarda tu resultado y te da el logro
          {guia ? <> <strong>{guia.badge}</strong></> : null}, y para eso necesita saber quién eres.
          Gratis y sin tarjeta.
        </p>
        <div className="qz-acciones">
          <BotonGuia href={`/register?next=${vuelta}`}>Crear mi cuenta gratis</BotonGuia>
          <p>¿Ya tienes cuenta? <Link href={`/login?next=${vuelta}`}>Inicia sesión</Link></p>
        </div>
      </div>
    </div>
  );
}
