"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import GuiaPortada from "@/components/GuiaPortada";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import type { GuideMeta } from "@/lib/guides";

type SavedGuide = {
  slug: string;
  savedAt: string;
  meta: GuideMeta;
};

/** Cuántas filas salen de entrada; el resto, con un botón. */
const A_LA_VISTA = 5;

/** Las guías guardadas, en el panel: una fila por guía, con su portada y el aspa para quitarla. */
export default function DashboardSavedGuides({ initialGuides }: { initialGuides: SavedGuide[] }) {
  const [guides, setGuides] = useState(initialGuides);
  const [removing, setRemoving] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [todas, setTodas] = useState(false);

  /** Se quita al instante; si el servidor no lo confirma, vuelve a su sitio y se avisa. */
  async function unsave(e: React.MouseEvent, slug: string) {
    e.preventDefault();
    e.stopPropagation();
    if (removing) return;
    sonar("tecla");
    const antes = guides;
    setRemoving(slug);
    setError("");
    setGuides((prev) => prev.filter((g) => g.slug !== slug));
    try {
      const r = await fetch("/api/guide-saves", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guide_slug: slug }),
      });
      if (!r.ok) throw new Error(String(r.status));
    } catch {
      setGuides(antes);
      setError("No se pudo quitar la guía. Inténtalo de nuevo.");
      sonar("error");
    }
    setRemoving(null);
  }

  if (guides.length === 0) {
    return (
      <div className="dn-vacio">
        <p>No tienes guías guardadas.</p>
        <Tecla href="/guias" color="blanca" tamano="peq" className="pb-tecla-linea">Explorar guías</Tecla>
      </div>
    );
  }

  return (
    <>
      {error && <p className="dn-aviso dn-aviso--error pl-error" role="alert">{error}</p>}
      <ul className="dn-filas">
        {(todas ? guides : guides.slice(0, A_LA_VISTA)).map((g) => (
          <li key={g.slug} className="pl-guardada">
            <Link href={`/guias/${g.slug}`} className="dn-fila">
              <GuiaPortada guia={g.meta} className="pl-guardada-portada" sizes="112px" />
              <span className="dn-crece">
                <b className="pl-fila-titulo">{g.meta.title}</b>
                <span className="dn-detalle">Nivel {g.meta.difficulty} · {g.meta.readTime}</span>
              </span>
            </Link>
            <button
              type="button"
              className="dn-icono"
              onClick={(e) => unsave(e, g.slug)}
              disabled={removing === g.slug}
              aria-label={`Quitar «${g.meta.title}» de guardados`}
              title="Quitar de guardados"
            >
              <X size={17} strokeWidth={2.4} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      {!todas && guides.length > A_LA_VISTA && (
        <Tecla color="blanca" tamano="peq" className="pb-tecla-linea pl-mas" onClick={() => setTodas(true)}>
          Ver las {guides.length}
        </Tecla>
      )}
    </>
  );
}
