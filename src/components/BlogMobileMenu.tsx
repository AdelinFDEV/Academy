"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import MenuIndice from "./MenuIndice";
import Tecla from "./cuaderno/Tecla";
import { bloquearScroll } from "@/lib/bloquearScroll";
import { destinoPorRuta } from "@/lib/herramientas";
import { sonar } from "@/lib/sonidos";

interface Props {
  user: boolean;
  isPremium?: boolean;
  userName?: string;
  isAdmin?: boolean;
  /** El foro existe para quien mira (lo decide `SiteNav` en el servidor). */
  foro?: boolean;
  /** El precio de Premium, ya formateado («19,99€»). Llega del servidor
   *  (`SiteNav`, de `@/lib/stripe`): este componente es de cliente y no puede
   *  importarlo, y escribirlo a mano aquí era una segunda copia que olvidar. */
  precio: string;
}

/**
 * El botón del menú y su ventana a pantalla completa, en todas las pantallas.
 * Lo que hay dentro es MenuIndice (24-12-2026, rama rediseno-conversion), y el
 * aspecto y la animación, menu-indice.css.
 *
 * Se abre en círculo desde el botón y al cerrar vuelve a él: por eso el menú
 * sigue montado un instante después de cerrarlo (`montado`).
 *
 * Solo hay UNA barra de desplazamiento, la del propio menú: al abrirlo se
 * bloquea el scroll del documento entero (el elemento html), no solo el del
 * body. Con `overflow-x: hidden` en los dos (globals.css), bloquear solo el
 * body dejaba la barra de la página a la vista junto a la del menú.
 *
 * A dónde lleva cada enlace NO se decide aquí: lo decide el catálogo con
 * `destinoPorRuta`, según quién mire (la ficha pública a quien no tiene
 * acceso, la herramienta a quien sí).
 */
export default function BlogMobileMenu({ user, isPremium = false, userName, isAdmin = false, foro = false, precio }: Props) {
  const [open, setOpen] = useState(false);
  // Sigue en pantalla mientras se recoge, después de cerrarlo.
  const [montado, setMontado] = useState(false);
  // De dónde sale la ventana: el centro del botón del menú.
  const [origen, setOrigen] = useState({ x: "100%", y: "0px" });
  const pathname = usePathname();
  const primerEnlace = useRef<HTMLAnchorElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  const activo = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const destino = (ruta: string) => destinoPorRuta(ruta, { logueado: user, premium: isPremium });
  const close = () => setOpen(false);

  /** Abre o cierra, con su sonido, desde el centro del botón. */
  const alternar = () => {
    // Con la página algo desplazada, la barra baja lo mismo para quedar arriba
    // (site-nav.css), y el círculo sale de donde estará el botón.
    const bajada = open ? 0 : Math.max(0, Math.round(window.scrollY));
    const r = boton.current?.getBoundingClientRect();
    if (r) setOrigen({ x: `${Math.round(r.left + r.width / 2)}px`, y: `${Math.round(r.top + r.height / 2 + bajada)}px` });
    sonar(open ? "cerrar" : "abrir");
    if (!open) {
      boton.current?.closest<HTMLElement>(".blog-nav")?.style.setProperty("--mm-bajada", `${bajada}px`);
      setMontado(true);
    }
    setOpen(!open);
  };

  // Al abrir se monta (en `alternar`); al cerrar se deja que se recoja (0,85 s,
  // menu-indice.css) y después se quita. Con «reducir movimiento», al momento.
  useEffect(() => {
    if (open || !montado) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const espera = window.setTimeout(() => setMontado(false), quieto ? 0 : 950);
    return () => window.clearTimeout(espera);
  }, [open, montado]);

  // Con el menú abierto, la página de debajo no se desplaza; Escape lo cierra
  // (con su sonido, y el foco vuelve al botón del menú) y el foco entra en el
  // primer enlace, como en cualquier diálogo.
  useEffect(() => {
    if (!open) return;
    // El bloqueo común, con contador (src/lib/bloquearScroll.ts).
    const soltar = bloquearScroll();
    // Sin desplazar la página al darle el foco.
    primerEnlace.current?.focus({ preventScroll: true });
    const alPulsar = (e: KeyboardEvent) => {
      // Con el buscador abierto encima, Escape es suyo: lo cierra a él.
      if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
      sonar("cerrar");
      setOpen(false);
      boton.current?.focus();
    };
    window.addEventListener("keydown", alPulsar);
    return () => {
      soltar();
      window.removeEventListener("keydown", alPulsar);
    };
  }, [open]);

  return (
    <>
      <Tecla
        color={open ? "tinta" : "blanca"}
        tamano="peq"
        icono
        className={`btn-hamburger${open ? " open" : ""}`}
        ref={boton}
        onClick={alternar}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
      >
        <span className="hamburger-lines" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </Tecla>

      {(open || montado) && (
        <div
          className={`mm${open ? "" : " is-cerrando"}`}
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          aria-hidden={open ? undefined : true}
          style={{ "--mm-x": origen.x, "--mm-y": origen.y } as React.CSSProperties}
        >
          <MenuIndice
            user={user}
            isPremium={isPremium}
            isAdmin={isAdmin}
            userName={userName}
            foro={foro}
            precio={precio}
            destino={destino}
            activo={activo}
            close={close}
            primerEnlace={primerEnlace}
          />
        </div>
      )}
    </>
  );
}
