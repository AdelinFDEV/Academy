"use client";

import { useState } from "react";
import Tecla from "@/components/cuaderno/Tecla";
import { X } from "lucide-react";
import { sonar } from "@/lib/sonidos";

type SavedTerm = {
  term: string;
  definition: string;
  category: string;
};

/** Cuántas filas salen de entrada; el resto, con un botón. */
const A_LA_VISTA = 4;

/** Los términos guardados del diccionario, en el panel: una fila por término. */
export default function DashboardSavedTerms({
  initialTerms,
}: {
  initialTerms: SavedTerm[];
}) {
  const [terms, setTerms] = useState(initialTerms);
  const [removing, setRemoving] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [todas, setTodas] = useState(false);

  /** Se quita al instante; si el servidor no lo confirma, vuelve a su sitio y se avisa. */
  async function unsave(t: SavedTerm) {
    if (removing) return;
    sonar("tecla");
    const antes = terms;
    setRemoving(t.term);
    setError("");
    setTerms((prev) => prev.filter((x) => x.term !== t.term));
    try {
      const r = await fetch("/api/terms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term: t.term, definition: t.definition, category: t.category }),
      });
      if (!r.ok) throw new Error(String(r.status));
    } catch {
      setTerms(antes);
      setError("No se pudo quitar el término. Inténtalo de nuevo.");
      sonar("error");
    }
    setRemoving(null);
  }

  if (terms.length === 0) {
    return (
      <div className="dn-vacio">
        <p>No tienes términos guardados.</p>
        <Tecla href="/glosario" color="blanca" tamano="peq" className="pb-tecla-linea">Explorar el diccionario</Tecla>
      </div>
    );
  }

  return (
    <>
      {error && <p className="dn-aviso dn-aviso--error pl-error" role="alert">{error}</p>}
      <ul className="dn-filas">
        {(todas ? terms : terms.slice(0, A_LA_VISTA)).map((t) => (
          <li key={t.term} className="dn-fila">
            <span className="dn-crece">
              <b className="pl-fila-titulo">{t.term}</b> <span className="pb-suave">{t.category}</span>
              <span className="dn-detalle pl-definicion">{t.definition}</span>
            </span>
            <button
              type="button"
              className="dn-icono"
              onClick={() => unsave(t)}
              disabled={removing === t.term}
              aria-label={`Quitar «${t.term}» de guardados`}
              title="Quitar de guardados"
            >
              <X size={17} strokeWidth={2.4} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      {!todas && terms.length > A_LA_VISTA && (
        <Tecla color="blanca" tamano="peq" className="pb-tecla-linea pl-mas" onClick={() => setTodas(true)}>
          Ver los {terms.length}
        </Tecla>
      )}
    </>
  );
}
