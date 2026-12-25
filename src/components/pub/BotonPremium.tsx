import type { ReactNode } from "react";
import { Crown } from "lucide-react";
import Tecla, { type TamanoTecla } from "@/components/cuaderno/Tecla";

/**
 * El botón de hacerse Premium en las páginas públicas del diseño nuevo
 * (24-12-2026): amarillo, con su corona. En el resto de la web (el panel)
 * sigue la tecla lila, `TeclaPremium`.
 *
 * Por defecto va a /api/checkout, que manda primero al registro si no hay
 * sesión y vuelve solo al pago. Con `href="/premium"`, a la página que lo
 * explica.
 */
export default function BotonPremium({
  href = "/api/checkout",
  children = "Hazte Premium",
  tamano = "normal",
  ancho,
  className,
}: {
  href?: string;
  children?: ReactNode;
  tamano?: TamanoTecla;
  ancho?: boolean;
  className?: string;
}) {
  return (
    <Tecla href={href} prefetch={false} color="amarillo" tamano={tamano} ancho={ancho} className={className}>
      <Crown size={tamano === "grande" ? 20 : 18} strokeWidth={2.4} fill="currentColor" aria-hidden="true" />
      {children}
    </Tecla>
  );
}
