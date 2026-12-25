"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { GuiaBuscador } from "@/app/api/guias/publicadas/route";
import BotonGoogle from "@/components/BotonGoogle";
import BuscadorGuias from "@/components/BuscadorGuias";
import LogoutButton from "@/components/LogoutButton";
import { InstagramIcon } from "@/components/SocialLinks";
import InterruptorSonido from "@/components/cuaderno/InterruptorSonido";
import Tecla from "@/components/cuaderno/Tecla";
import { paraBuscador } from "@/lib/buscarGuias";
import { INSTAGRAM_DM_URL, YOUTUBE_URL } from "@/lib/contacto";
import { GUIDES_NEWEST_FIRST } from "@/lib/guides";
import "./menu-indice.css";

/**
 * El menú (24-12-2026, rama rediseno-conversion; boceto 1
 * elegido por el admin): un índice a pantalla completa, sobre el azul noche de
 * la portada, con los destinos en letra grande y, al lado, el buscador y la
 * cuenta (debajo, en el móvil y la tableta). Sin iconos, cajas ni flechas. Lo
 * abre, lo cierra y lo anima BlogMobileMenu.
 */
const GRATIS = [
  { ruta: "/guias", label: "Guías" },
  { ruta: "/glosario", label: "Diccionario" },
  { ruta: "/calculadora", label: "Calculadora" },
  { ruta: "/logros", label: "Logros" },
];
const PREMIUM = [
  { ruta: "/cursos", label: "Cursos" },
  { ruta: "/portfolio", label: "Portfolio Adelin" },
  { ruta: "/dashboard/trading", label: "Diario de Trading" },
];

interface Props {
  user: boolean;
  isPremium: boolean;
  isAdmin: boolean;
  userName?: string;
  foro: boolean;
  precio: string;
  destino: (ruta: string) => string;
  activo: (href: string) => boolean;
  close: () => void;
  primerEnlace: React.Ref<HTMLAnchorElement>;
}

export default function MenuIndice({ user, isPremium, isAdmin, userName, foro, precio, destino, activo, close, primerEnlace }: Props) {
  // Las publicadas desde /admin/acciones que aún no están en GUIDES.
  const [nuevas, setNuevas] = useState<GuiaBuscador[]>([]);
  useEffect(() => {
    let vivo = true;
    fetch("/api/guias/publicadas")
      .then((r) => (r.ok ? r.json() : []))
      .then((lista: GuiaBuscador[]) => {
        if (vivo) setNuevas(lista.filter((g) => !GUIDES_NEWEST_FIRST.some((c) => c.slug === g.slug)));
      })
      // Sin red, el buscador sigue con las de GUIDES.
      .catch(() => {});
    return () => { vivo = false; };
  }, []);

  const enlace = ({ ruta, label }: { ruta: string; label: string }, ref?: React.Ref<HTMLAnchorElement>) => {
    const href = destino(ruta);
    return (
      <Link key={ruta} ref={ref} href={href} onClick={close} className="mi-enlace" aria-current={activo(href) ? "page" : undefined}>
        {label}
      </Link>
    );
  };

  return (
    <div className="mi">
      <div className="mi-inner">
        <div className="mi-cuerpo">
          <nav className="mi-indice" aria-label="Secciones de la academia">
            <div className="mi-grupo">
              <span className="mi-rotulo">Gratis</span>
              {GRATIS.map((e, i) => enlace(e, i === 0 ? primerEnlace : undefined))}
              {/* El foro, siempre el último y tras una barrita, como en la barra. */}
              {foro && <span className="mi-separador" aria-hidden="true" />}
              {foro && enlace({ ruta: "/foro", label: "Foro" })}
            </div>
            <div className="mi-grupo">
              <span className="mi-rotulo">Premium</span>
              {PREMIUM.map((e) => enlace(e))}
            </div>
          </nav>

          <aside className="mi-lado" aria-label="Tu cuenta">
            <BuscadorGuias guias={[...nuevas, ...GUIDES_NEWEST_FIRST].map(paraBuscador)} />
            {user ? (
              <div className="mi-cuenta">
                <span className="mi-titulo">{userName || "Tu cuenta"}</span>
                <Link href="/dashboard" onClick={close}>Mi dashboard</Link>
                <Link href="/dashboard/perfil" onClick={close}>Mi perfil</Link>
                {isAdmin && <Link href="/admin" onClick={close}>Panel admin</Link>}
                <LogoutButton onDone={close} />
              </div>
            ) : (
              <div className="mi-registro">
                <span className="mi-titulo">Crea tu cuenta gratis</span>
                <BotonGoogle />
                <Tecla href="/register" onClick={close} ancho className="mi-cta">Crear cuenta con mi correo</Tecla>
                <p>¿Ya tienes cuenta? <Link href="/login" onClick={close}>Entrar</Link></p>
              </div>
            )}
          </aside>
        </div>

        <div className="mi-pie">
          {!isPremium && (
            <p>
              <Link href="/premium" onClick={close} className="mi-premium">
                <strong><span className="mi-premium-todo">Todo </span>Premium por {precio} al mes<span className="mi-premium-punto">.</span></strong>{" "}
                <span className="mi-premium-ver">Ver qué incluye</span>
              </Link>
            </p>
          )}
          <span className="mi-redes">
            {/* En el móvil el altavoz no está en la barra: está aquí. */}
            <span className="mi-sonido"><InterruptorSonido /></span>
            <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" onClick={close} aria-label="Escríbeme por Instagram"><InstagramIcon size={26} /></a>
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" onClick={close} aria-label="Mi canal de YouTube">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.5v-7l6.3 3.5-6.3 3.5z" />
              </svg>
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
