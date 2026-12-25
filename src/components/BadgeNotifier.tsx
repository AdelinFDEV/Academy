"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { bloquearScroll } from "@/lib/bloquearScroll";
import confetti from "canvas-confetti";
import Tecla from "@/components/cuaderno/Tecla";
import { sonar } from "@/lib/sonidos";
import { BADGE_DEFS, GUIDE_BADGE_DEFS_TODAS } from "@/lib/logros";
import Medalla, { type TonoMedalla } from "@/components/cuaderno/Medalla";
import { colorDeLogro } from "@/components/panel/PegatinaLogro";
import "./badge-notifier.css";

/**
 * Lo que el aviso necesita para pintarse. Un logro de `logros.tsx` ya lo cumple;
 * otras partes de la web (los hitos del diario) mandan el suyo completo en
 * `detail.notices`, con su propio encabezado y su enlace.
 */
export interface UnlockNotice {
  id: string;
  label: string;
  condition: string;
  reward?: string;
  bigIcon: React.ReactNode;
  /** De qué es su medalla: el color de su categoría o el metal de su nivel. Sin él, oro. */
  tono?: TonoMedalla;
  special?: boolean;
  eyebrow?: string;
  link?: { href: string; label: string };
}

export interface UnlockEventDetail {
  ids?: string[];
  notices?: UnlockNotice[];
}

const ALL_BADGE_DEFS: UnlockNotice[] = [...BADGE_DEFS, ...GUIDE_BADGE_DEFS_TODAS].map(b => ({ ...b, tono: colorDeLogro(b) }));

const COLORES_CONFETI = ["#ffd23f", "#5642d6", "#d9d5f3"];

/** Lo que tarda en entrar la ventana: hasta entonces sus botones no responden. */
const ENTRADA_MS = 600;

/**
 * El aviso de un logro nuevo: una ventana con su medalla, su nombre, cómo se ha
 * ganado y dos botones. Suena la fanfarria `logro` y cae un poco de confeti
 * (nunca con «reducir movimiento»).
 *
 * Sale en CUALQUIER página, también en las que no cargan pub.css ni dentro.css:
 * por eso lleva su propio CSS completo.
 */
function Popup({ badge, quedan, onClose }: { badge: UnlockNotice; quedan: number; onClose: () => void }) {
  const link = badge.link ?? { href: "/dashboard/logros", label: "Ver mis logros" };
  const especial = !!badge.special;

  // Solo se cierra con sus botones (pedido por el admin): ni tocando fuera ni
  // con Escape, y no responden hasta que la ventana ha entrado, para que un
  // doble clic sin querer no se la salte.
  const listo = useRef(false);
  const cerrar = useCallback(() => {
    if (!listo.current) return false;
    sonar("cerrar");
    onClose();
    return true;
  }, [onClose]);

  useEffect(() => {
    sonar("logro", especial ? 2 : 1);
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reloj = window.setTimeout(() => { listo.current = true; }, quieto ? 0 : ENTRADA_MS);
    void confetti({
      colors: COLORES_CONFETI, zIndex: 10001, disableForReducedMotion: true,
      particleCount: especial ? 60 : 30, spread: 70, startVelocity: 32, scalar: 0.8, origin: { x: 0.5, y: 0.4 },
    });
    return () => window.clearTimeout(reloj);
  }, [especial]);

  // La página de detrás no se desplaza; si el aviso no cabe, se desplaza él.
  useEffect(() => bloquearScroll(), []);

  return (
    <div className="bn-velo">
      <div className="bn-ventana" role="dialog" aria-modal="true" aria-labelledby="bn-titulo">
        <Medalla icono={badge.bigIcon} tono={badge.tono ?? "oro"} especial={especial} recien className="bn-medalla" />
        <p className="bn-antetitulo">{badge.eyebrow ?? "Logro desbloqueado"}</p>
        <h2 id="bn-titulo" className="bn-titulo">{badge.label}</h2>
        <p className="bn-texto">{badge.condition}</p>
        {badge.reward && <p className="bn-texto bn-premio">{badge.reward}</p>}

        <div className="bn-acciones">
          <Tecla color="amarillo" ancho autoFocus onClick={cerrar}>
            {quedan > 0 ? `Ver el siguiente (${quedan === 1 ? "queda 1" : `quedan ${quedan}`})` : "¡Genial!"}
          </Tecla>
          {/* Un enlace de solo hash no puede ir por Link (no dispara
              "hashchange"): se cambia el hash a mano. */}
          {link.href.startsWith("#") ? (
            <Tecla color="blanca" ancho onClick={() => { if (cerrar()) window.location.hash = link.href.slice(1); }}>
              {link.label}
            </Tecla>
          ) : (
            <Tecla href={link.href} color="blanca" ancho onClick={(e) => { if (!cerrar()) e.preventDefault(); }}>
              {link.label}
            </Tecla>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * La cola de avisos. Vive en refs y no en estado: el oyente se registra una
 * sola vez y no hay efectos dentro de un `setState`. `quedan` es su tamaño,
 * para pintarlo en el botón.
 */
export default function BadgeNotifier() {
  const [current, setCurrent] = useState<UnlockNotice | null>(null);
  const [quedan, setQuedan] = useState(0);
  const cola = useRef<UnlockNotice[]>([]);
  const ocupado = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mostrar = useCallback((aviso: UnlockNotice | null) => {
    ocupado.current = aviso !== null;
    setCurrent(aviso);
    setQuedan(cola.current.length);
  }, []);

  const dismiss = useCallback(() => {
    mostrar(null);
    const siguiente = cola.current.shift();
    if (!siguiente) return;
    // Una pausa corta entre aviso y aviso, para que se note que es otro.
    ocupado.current = true;
    timer.current = setTimeout(() => {
      timer.current = null;
      mostrar(siguiente);
    }, 300);
  }, [mostrar]);

  useEffect(() => {
    function onBadge(e: Event) {
      const { ids = [], notices = [] } = (e as CustomEvent<UnlockEventDetail>).detail;
      const badges = [
        ...ids.map((id) => ALL_BADGE_DEFS.find((b) => b.id === id)).filter((b): b is UnlockNotice => !!b),
        ...notices,
      ];
      if (badges.length === 0) return;
      cola.current.push(...badges);
      if (ocupado.current) setQuedan(cola.current.length);
      else mostrar(cola.current.shift() ?? null);
    }

    window.addEventListener("badge-unlocked", onBadge);
    return () => {
      window.removeEventListener("badge-unlocked", onBadge);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [mostrar]);

  if (!current) return null;
  return <Popup key={current.id} badge={current} quedan={quedan} onClose={dismiss} />;
}
