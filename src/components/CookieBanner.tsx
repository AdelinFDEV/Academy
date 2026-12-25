"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Tecla from "@/components/cuaderno/Tecla";
import { CONSENT_EVENT, guardarConsentimiento, leerConsentimiento, type Consentimiento } from "@/lib/consent";
import "./cookie-banner.css";

/*
 * Cuándo sale: cuando el navegador no tiene ninguna elección guardada. Se lee
 * con `useSyncExternalStore`, igual que la sesión en el pie (PieCuenta): en el
 * servidor no hay `localStorage`, así que allí nunca se pinta, y al hidratar se
 * mira de verdad. Es lo mismo que hacía el efecto de antes, sin el segundo
 * pintado. Quien guarda la elección avisa con CONSENT_EVENT.
 */
function alElegir(avisar: () => void) {
  window.addEventListener(CONSENT_EVENT, avisar);
  return () => window.removeEventListener(CONSENT_EVENT, avisar);
}
const faltaElegir = () => !leerConsentimiento();
const enElServidor = () => false;

/**
 * Banner de cookies.
 *
 * Hasta que entró Google Analytics esto era informativo: guardaba la respuesta
 * y no la leía nadie, porque no había nada opcional que activar. Ahora la
 * elección **decide de verdad** si se carga la analítica, y por eso el estado
 * vive en `@/lib/consent` en vez de aquí dentro.
 *
 * Desde el 25-12-2026, sobrio y pequeño (ESTILO-PUBLICO.md): una tarjeta en
 * tinta en la esquina de abajo, con su filo claro para que se vea igual sobre
 * una página blanca que sobre una oscura. Sale en TODAS las páginas, también
 * en las de dentro, y la primera vez que alguien llega: por eso el texto es
 * corto (y en el móvil, más), para no tapar el botón principal de la página.
 *
 * Las dos teclas son IGUALES —mismo tamaño, mismo color, mismo peso— y van una
 * al lado de la otra: rechazar lo opcional tiene que ser exactamente tan fácil
 * y tan visible como aceptarlo (RGPD, PLATAFORMA.md). No se le da color a
 * «Aceptar todas».
 */
export default function CookieBanner() {
  const sinElegir = useSyncExternalStore(alElegir, faltaElegir, enElServidor);
  // Al elegir se cierra siempre, aunque no se haya podido guardar (modo
  // privado, almacenamiento bloqueado): en esta visita no se vuelve a preguntar.
  const [cerrado, setCerrado] = useState(false);

  function elegir(valor: Consentimiento) {
    guardarConsentimiento(valor);
    setCerrado(true);
  }

  if (!sinElegir || cerrado) return null;

  return (
    <div className="cb" role="dialog" aria-label="Preferencias de cookies" aria-live="polite">
      {/* Una sola frase, con dos incisos (.cb-detalle) que en el móvil no se
          pintan: allí cada línea de más es botón de la página que se tapa. Lo
          que hace falta para decidir (qué es opcional, de quién es y dónde
          está el detalle) se queda siempre. */}
      <p className="cb-texto">
        Usamos cookies esenciales<span className="cb-detalle"> (tu sesión y la seguridad)</span> y, solo si
        aceptas, de <strong>analítica</strong> (Google&nbsp;Analytics)
        <span className="cb-detalle"> para saber qué páginas se leen</span>. Sin publicidad ni venta de datos.{" "}
        <Link href="/cookies" className="cb-enlace">Política de cookies</Link>
      </p>

      <div className="cb-acciones">
        <Tecla color="blanca" className="cb-tecla" onClick={() => elegir("essential")}>
          Solo esenciales
        </Tecla>
        <Tecla color="blanca" className="cb-tecla" onClick={() => elegir("all")}>
          Aceptar todas
        </Tecla>
      </div>
    </div>
  );
}
