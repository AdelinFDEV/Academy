"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bookmark, Heart, Share2, X } from "lucide-react";
import { sonar } from "@/lib/sonidos";
import "./guide-interactions.css";

/**
 * Las reacciones de una guía: me gusta, guardar y compartir. Se ven siempre,
 * con cuenta y sin ella, y las tres piden cuenta gratuita (24-12-2026, pedido
 * por el admin): sin sesión, pulsar una abre la invitación a crearla, que
 * vuelve a la guía.
 *
 * Sale al final de cada guía (GuiaFinal) y en la guía destacada de la portada:
 *   · `compacta`: solo los iconos.
 *   · `tono="claro"`: sobre una tarjeta blanca.
 *   · Sin `initialLiked` ni `initialSaved`, y con sesión, los pregunta al cargar.
 */
interface Props {
  guideSlug: string;
  isLoggedIn: boolean;
  initialLiked?: boolean;
  initialSaved?: boolean;
  compacta?: boolean;
  tono?: "noche" | "claro";
}

type Accion = "gustar" | "guardar" | "compartir";

const INVITA: Record<Accion, string> = {
  gustar: "Crea tu cuenta para darle a me gusta",
  guardar: "Crea tu cuenta para guardar esta guía",
  compartir: "Crea tu cuenta para compartir esta guía",
};

/** Alterna una reacción en la cuenta y devuelve cómo ha quedado. */
async function alternar(ruta: "guide-likes" | "guide-saves", guide_slug: string): Promise<boolean> {
  const res = await fetch(`/api/${ruta}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ guide_slug }),
  });
  if (!res.ok) throw new Error(String(res.status));
  const datos = (await res.json()) as { liked?: boolean; saved?: boolean };
  return !!(datos.liked ?? datos.saved);
}

export default function GuideInteractions({ guideSlug, isLoggedIn, initialLiked, initialSaved, compacta, tono = "noche" }: Props) {
  const [gusta, setGusta] = useState(!!initialLiked);
  const [guardada, setGuardada] = useState(!!initialSaved);
  const [ocupado, setOcupado] = useState(false);
  const [compartida, setCompartida] = useState("");
  const [invita, setInvita] = useState<Accion>("guardar");
  const ventana = useRef<HTMLDialogElement>(null);

  const preguntar = isLoggedIn && initialLiked === undefined && initialSaved === undefined;
  useEffect(() => {
    if (!preguntar) return;
    let vivo = true;
    const slug = encodeURIComponent(guideSlug);
    void Promise.all([
      fetch(`/api/guide-likes?guide_slug=${slug}`).then((r) => r.json() as Promise<{ liked?: boolean }>),
      fetch(`/api/guide-saves?guide_slug=${slug}`).then((r) => r.json() as Promise<{ saved?: boolean }>),
    ])
      .then(([l, s]) => { if (vivo) { setGusta(!!l.liked); setGuardada(!!s.saved); } })
      .catch(() => { /* sin red: se ven sin marcar */ });
    return () => { vivo = false; };
  }, [preguntar, guideSlug]);

  /** Sin sesión, invita a crear la cuenta en vez de actuar. */
  function pideCuenta(accion: Accion): boolean {
    if (isLoggedIn) return false;
    sonar("abrir");
    setInvita(accion);
    ventana.current?.showModal();
    return true;
  }

  async function reaccionar(accion: "gustar" | "guardar") {
    if (pideCuenta(accion) || ocupado) return;
    const [antes, poner, ruta] = accion === "gustar"
      ? [gusta, setGusta, "guide-likes" as const]
      : [guardada, setGuardada, "guide-saves" as const];
    setOcupado(true);
    poner(!antes);
    sonar(!antes && accion === "guardar" ? "guardado" : "tecla");
    try {
      poner(await alternar(ruta, guideSlug));
    } catch {
      poner(antes);
      sonar("error");
    }
    setOcupado(false);
  }

  async function compartir() {
    if (pideCuenta("compartir")) return;
    sonar("tecla");
    const url = `${window.location.origin}/guias/${guideSlug}`;
    let aviso = "Compartida";
    try {
      if (navigator.share) {
        await navigator.share({ url });
      } else {
        await navigator.clipboard.writeText(url);
        aviso = "Enlace copiado";
      }
    } catch (e) {
      // Cerrar el menú de compartir no es un fallo.
      if (!(e instanceof DOMException && e.name === "AbortError")) sonar("error");
      return;
    }
    setCompartida(aviso);
    window.setTimeout(() => setCompartida(""), 2500);
    void fetch("/api/guide-shares", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guide_slug: guideSlug }),
    }).catch(() => { /* solo es el contador */ });
  }

  const vuelta = encodeURIComponent(`/guias/${guideSlug}`);
  const clase = `gre${compacta ? " gre--compacta" : ""}${tono === "claro" ? " gre--claro" : ""}`;

  return (
    <div className={clase}>
      <button type="button" className="gre-boton gre-boton--gusta" onClick={() => void reaccionar("gustar")} aria-pressed={gusta} aria-label="Me gusta">
        <Heart size={20} strokeWidth={2.4} aria-hidden="true" />
        {!compacta && <span>Me gusta</span>}
      </button>
      <button type="button" className="gre-boton gre-boton--guarda" onClick={() => void reaccionar("guardar")} aria-pressed={guardada} aria-label="Guardar la guía">
        <Bookmark size={20} strokeWidth={2.4} aria-hidden="true" />
        {!compacta && <span>{guardada ? "Guardada" : "Guardar"}</span>}
      </button>
      <button type="button" className="gre-boton" onClick={() => void compartir()} aria-label="Compartir la guía">
        <Share2 size={20} strokeWidth={2.4} aria-hidden="true" />
        {!compacta && <span>{compartida || "Compartir"}</span>}
      </button>
      {compacta && compartida && <span className="gre-aviso" aria-hidden="true">{compartida}</span>}
      <span className="sr-only" role="status">{compartida}</span>

      {!isLoggedIn && (
        <dialog
          ref={ventana}
          className="gre-ventana"
          aria-label={INVITA[invita]}
          onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        >
          <div className="gre-hoja">
            <button type="button" className="gre-cerrar" onClick={() => { sonar("cerrar"); ventana.current?.close(); }} aria-label="Cerrar">
              <X size={20} strokeWidth={2.6} aria-hidden="true" />
            </button>
            <p className="gre-titulo">{INVITA[invita]}</p>
            <p className="gre-texto">Es gratis y sin tarjeta. Tendrás tus guías guardadas y tu progreso de lectura en cualquier dispositivo.</p>
            <Link href={`/register?next=${vuelta}`} className="gre-crear">Crear mi cuenta gratis</Link>
            <p className="gre-entrar">¿Ya tienes cuenta? <Link href={`/login?next=${vuelta}`}>Inicia sesión</Link></p>
          </div>
        </dialog>
      )}
    </div>
  );
}
