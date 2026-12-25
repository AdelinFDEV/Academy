"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sonar } from "@/lib/sonidos";

/** Las secciones del panel, como pestañas bajo la barra del sitio. */
const SECCIONES = [
  { href: "/admin", label: "Analítica" },
  { href: "/admin/acciones", label: "Acciones" },
  { href: "/admin/foro", label: "Foro" },
  { href: "/admin/guias-instrucciones", label: "Guías" },
  { href: "/admin/seo-instrucciones", label: "SEO" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const activo = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <div className="pb-franja pb-franja--tinta ad-secciones">
      <div className="pb-in">
        <nav className="dn-pestanas" aria-label="Secciones del panel">
          {SECCIONES.map((s) => (
            <Link key={s.href} href={s.href} className="dn-pestana" aria-current={activo(s.href) ? "page" : undefined} onPointerDown={() => sonar("tecla")}>
              {s.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
