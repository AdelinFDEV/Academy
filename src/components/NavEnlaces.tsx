"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { destinoPorRuta } from "@/lib/herramientas";
import { sonar } from "@/lib/sonidos";

/**
 * Los enlaces de la barra, en texto (24-12-2026, rama rediseno-conversion):
 * las tres piezas de pago, lo gratuito (con las guías delante: 26-12-2026) y, siempre el último y tras una
 * barrita, el foro (pedido por el admin). Donde no caben se esconden
 * (site-nav.css) y siguen en el menú.
 *
 * A dónde lleva cada uno lo decide el catálogo según quién mire: la ficha
 * pública a quien no tiene acceso, la herramienta a quien sí. Si el foro se
 * enseña o no, `SiteNav`.
 */
const ENLACES = [
  { ruta: "/cursos", label: "Cursos" },
  { ruta: "/portfolio", label: "Portfolio Adelin" },
  { ruta: "/dashboard/trading", label: "Diario de Trading" },
  { ruta: "/guias", label: "Guías" },
  { ruta: "/glosario", label: "Diccionario" },
  { ruta: "/calculadora", label: "Calculadora" },
] as const;

export default function NavEnlaces({ logueado = false, premium = false, foro = false }: {
  logueado?: boolean;
  premium?: boolean;
  foro?: boolean;
}) {
  const pathname = usePathname();

  const enlace = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      className="nav-enlace"
      aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
      onPointerDown={() => sonar("tecla")}
    >
      {label}
    </Link>
  );

  return (
    <div className="blog-nav-center">
      {ENLACES.map((e) => enlace(destinoPorRuta(e.ruta, { logueado, premium }), e.label))}
      {foro && <span className="nav-separador" aria-hidden="true" />}
      {foro && enlace("/foro", "Foro")}
    </div>
  );
}
