"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";

/**
 * Publica una guía o un curso, o lo devuelve a borrador. Pide confirmación en
 * el propio botón: publicar es visible para todo el mundo al instante.
 *
 * Publicar va en amarillo, la acción principal; devolver a borrador, en
 * blanca, y su confirmación en coral, porque lo quita de la web. Hecho, suena
 * `guardado`; si falla, `error`.
 */
export default function BotonPublicar({ tipo, slug, publicar }: { tipo: "guia" | "curso"; slug: string; publicar: boolean }) {
  const router = useRouter();
  const [paso, setPaso] = useState<"reposo" | "confirmar" | "enviando">("reposo");
  const [error, setError] = useState<string | null>(null);

  async function enviar() {
    setPaso("enviando");
    setError(null);
    try {
      const res = await fetch("/api/admin/publicar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo, slug, publicar }),
      });
      if (!res.ok) {
        const datos = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(datos?.error ?? "No se pudo guardar. Inténtalo de nuevo.");
        sonar("error");
        setPaso("reposo");
        return;
      }
      sonar("guardado");
      router.refresh();
      setPaso("reposo");
    } catch {
      setError("No se pudo conectar. Inténtalo de nuevo.");
      sonar("error");
      setPaso("reposo");
    }
  }

  if (paso === "reposo") {
    return (
      <div className="ac-boton-caja">
        <Tecla color={publicar ? "amarillo" : "blanca"} tamano="peq" className={publicar ? undefined : "pb-tecla-linea"} ancho onClick={() => setPaso("confirmar")}>
          {publicar ? "Publicar" : "Volver a borrador"}
        </Tecla>
        {error && <p className="ac-error" role="alert">{error}</p>}
      </div>
    );
  }

  return (
    <div className="ac-boton-caja">
      <p className="ac-confirmar">
        {publicar ? "Será visible para todos y Google podrá indexarlo." : "Dejará de verse en la web."}
      </p>
      <div className="ac-confirmar-botones">
        <Tecla color={publicar ? "amarillo" : "coral"} tamano="peq" ancho onClick={enviar} disabled={paso === "enviando"}>
          {paso === "enviando" ? "Guardando…" : publicar ? "Sí, publicar" : "Sí, retirar"}
        </Tecla>
        <Tecla color="blanca" tamano="peq" className="pb-tecla-linea" ancho onClick={() => setPaso("reposo")} disabled={paso === "enviando"}>
          Cancelar
        </Tecla>
      </div>
    </div>
  );
}
