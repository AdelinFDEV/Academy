"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import BotonGoogle from "@/components/BotonGoogle";
import Tecla from "@/components/cuaderno/Tecla";

/**
 * «Tu cuenta» en el pie del ordenador: los dos botones de registro para quien
 * no ha entrado y, para quien sí, sus páginas.
 *
 * La sesión se mira en la cookie «sb-…-auth-token», igual que StreakTracker:
 * el pie también lo pinta `error.tsx`, que es de cliente y no puede preguntar
 * al servidor. Solo decide qué enlaces se enseñan; no protege nada.
 */
const haySesion = () => /(?:^|;\s*)sb-[^=]*-auth-token(?:\.\d+)?=/.test(document.cookie);
const sinAvisos = () => () => {};

export default function PieCuenta() {
  const conSesion = useSyncExternalStore(sinAvisos, haySesion, () => false);

  if (conSesion) {
    return (
      <div className="pie-grupo">
        <span className="pie-rotulo">Tu cuenta</span>
        <Link href="/dashboard">Mi dashboard</Link>
        <Link href="/dashboard/perfil">Mi perfil</Link>
      </div>
    );
  }

  return (
    <div className="pie-grupo pie-registro">
      <span className="pie-rotulo">Crea tu cuenta gratis</span>
      <BotonGoogle />
      <Tecla href="/register" ancho className="pie-cta">Crear cuenta con mi correo</Tecla>
      <p>¿Ya tienes cuenta? <Link href="/login">Entrar</Link></p>
    </div>
  );
}
