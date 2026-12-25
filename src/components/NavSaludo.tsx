"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import LogoutButton from "@/components/LogoutButton";
import AvatarUsuario from "@/components/AvatarUsuario";
import { sonar } from "@/lib/sonidos";
import { bloquearScroll } from "@/lib/bloquearScroll";

export type PlanUsuario = "admin" | "premium" | "free";

const PLAN_TEXTO: Record<PlanUsuario, string> = {
  admin: "Admin",
  premium: "Premium",
  free: "Plan gratuito",
};

/**
 * Tu cuenta en la barra: la foto y el nombre de pila (en el móvil, solo la
 * foto) y, al pulsar, quién eres, tus páginas y cerrar sesión. Rehecha el
 * 24-12-2026 (rama rediseno-conversion) con el aspecto de la barra y el menú.
 *
 * El plan lo resuelve la barra (`SiteNav`) desde el perfil, así que es el
 * mismo en todas las páginas.
 */
export default function NavSaludo({
  nombre,
  plan,
  avatar = null,
}: {
  nombre: string;
  plan: PlanUsuario;
  /** La foto de perfil elegida (`profiles.avatar`); sin ella, la inicial. */
  avatar?: string | null;
}) {
  const [abierto, setAbierto] = useState(false);
  // Sigue en pantalla mientras se recoge, después de cerrarlo.
  const [montado, setMontado] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  // Se cierra al pulsar fuera o con Escape, que devuelve el foco al botón. Con
  // `pointerdown` y no `mousedown`: Safari en el iPhone no lanza eventos de
  // ratón al tocar una zona que no es un enlace.
  useEffect(() => {
    if (!abierto) return;
    // El bloqueo común, con contador (src/lib/bloquearScroll.ts).
    const soltar = bloquearScroll();
    const fuera = (e: PointerEvent) => {
      if (caja.current?.contains(e.target as Node)) return;
      sonar("cerrar");
      setAbierto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      sonar("cerrar");
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener("pointerdown", fuera);
    window.addEventListener("keydown", tecla);
    return () => {
      soltar();
      document.removeEventListener("pointerdown", fuera);
      window.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  // Al cerrar se deja que se recoja (0,14 s, site-nav.css) y después se quita.
  useEffect(() => {
    if (abierto || !montado) return;
    const espera = window.setTimeout(() => setMontado(false), 130);
    return () => window.clearTimeout(espera);
  }, [abierto, montado]);

  const cerrar = () => setAbierto(false);
  // Solo el nombre de pila en la barra; en el desplegable, el nombre entero.
  const pila = nombre.trim().split(/\s+/)[0] ?? nombre;

  return (
    <div className="nav-saludo-wrap" ref={caja}>
      <button
        type="button"
        className="nav-saludo"
        ref={boton}
        onClick={() => {
          sonar(abierto ? "cerrar" : "abrir");
          if (!abierto) setMontado(true);
          setAbierto(!abierto);
        }}
        aria-expanded={abierto}
        aria-label={`Cuenta de ${nombre}`}
      >
        <AvatarUsuario avatar={avatar} inicial={pila.charAt(0).toUpperCase()} className="nav-saludo-foto" />
        <span className="nav-saludo-nombre">{pila}</span>
        <ChevronDown className="nav-saludo-flecha" size={16} strokeWidth={2.6} aria-hidden="true" />
      </button>

      {(abierto || montado) && (
        <div className={`nav-saludo-menu${abierto ? "" : " is-cerrando"}`} aria-hidden={abierto ? undefined : true}>
          <div className="nav-saludo-quien">
            <strong>{nombre}</strong>
            <span>{PLAN_TEXTO[plan]}</span>
          </div>
          <Link href="/dashboard" onClick={cerrar}>Mi dashboard</Link>
          <Link href="/dashboard/perfil" onClick={cerrar}>Mi perfil</Link>
          {plan === "free" && <Link href="/premium" onClick={cerrar}>Hazte Premium</Link>}
          <LogoutButton onDone={cerrar} />
        </div>
      )}
    </div>
  );
}
