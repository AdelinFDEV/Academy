"use client";

import { useState } from "react";
import Tecla from "@/components/cuaderno/Tecla";
import { GoogleIcon } from "@/components/acceso/Campos";

/**
 * «Continuar con Google» fuera de las pantallas de acceso: en el hero de la
 * portada (24-12-2026). Hace lo mismo que el de /register y /login: crea la
 * cuenta si no existe y, si existe, entra. Vuelve por /auth/callback, que
 * lleva al dashboard o avisa en /login si la cuenta no se admite.
 *
 * El cliente de Supabase se carga al pulsar, no con la portada: quien no
 * pulsa no lo descarga.
 */
export default function BotonGoogle({ className }: { className?: string }) {
  const [abriendo, setAbriendo] = useState(false);

  async function entrar() {
    setAbriendo(true);
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${location.origin}/auth/callback` },
      });
      if (!error) return; // el navegador ya se está yendo a Google
    } catch {
      // Sin red o sin respuesta: se resuelve abajo, igual que un error.
    }
    // Que nadie se quede en un botón muerto: el registro tiene las dos vías.
    location.assign("/register");
  }

  return (
    <Tecla color="blanca" ancho className={className} onClick={entrar} disabled={abriendo}>
      <GoogleIcon />
      {abriendo ? "Abriendo Google…" : "Continuar con Google"}
    </Tecla>
  );
}
