"use client";

import { Download } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";

/**
 * «Descargar en PDF»: abre el diálogo de impresión, donde se elige «Guardar
 * como PDF». Lo usan el certificado del aula y el de la vitrina.
 */
export default function BotonImprimir() {
  return (
    <Tecla color="amarillo" onClick={() => window.print()}>
      <Download size={18} strokeWidth={2.4} aria-hidden="true" /> Descargar en PDF
    </Tecla>
  );
}
