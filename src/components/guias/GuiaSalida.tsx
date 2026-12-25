"use client";

import BotonGuia from "./BotonGuia";

/** La salida de una guía, justo antes del pie: volver arriba o a la web. */
export default function GuiaSalida() {
  function subir() {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: quieto ? "instant" : "smooth" });
  }
  return (
    <nav className="gbc-section gbc-salida" aria-label="Salir de la guía">
      <div className="gbc-gc">
        <BotonGuia tipo="noche" onClick={subir}>Volver arriba</BotonGuia>
        <BotonGuia tipo="opcion" href="/">Volver al inicio</BotonGuia>
      </div>
    </nav>
  );
}
