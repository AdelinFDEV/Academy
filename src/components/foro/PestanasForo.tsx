"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import PuntoNovedades from "@/components/foro/PuntoNovedades";
import { colorDe } from "@/components/foro/categorias";

/** En qué parte del foro se está: la de su tema, o una de estas. */
export type SitioForo = "todas" | "preguntar" | "buscar" | "ranking" | "normas" | "mio";

/**
 * Las pestañas del foro, las mismas en todas sus pantallas: a la izquierda los
 * temas y a la derecha el ranking, las normas y «Lo mío». La del tema que se
 * lee va en su color. Si no caben (tableta y móvil), la fila se desliza con
 * el dedo, y al entrar se coloca sola para que la pestaña marcada se vea.
 */
export default function PestanasForo({
  temas,
  tema,
  sitio,
  conSesion,
}: {
  temas: { slug: string; nombre: string }[];
  /** El tema que se está viendo (en su listado o en uno de sus hilos). */
  tema?: string;
  sitio?: SitioForo;
  conSesion: boolean;
}) {
  const fila = useRef<HTMLElement>(null);

  useEffect(() => {
    const caja = fila.current;
    const marcada = caja?.querySelector<HTMLElement>("[aria-current]");
    if (caja && marcada) caja.scrollLeft = marcada.offsetLeft - (caja.clientWidth - marcada.offsetWidth) / 2;
  }, [tema, sitio]);

  const resto: { href: string; nombre: string; sitio: SitioForo }[] = [
    { href: "/foro/ranking", nombre: "Ranking", sitio: "ranking" },
    { href: "/foro/normas", nombre: "Normas", sitio: "normas" },
    ...(conSesion ? [{ href: "/foro/mio", nombre: "Lo mío", sitio: "mio" } as const] : []),
  ];

  return (
    <nav ref={fila} className="fo-tabs" aria-label="El foro">
      <ul>
        <li>
          <Link href="/foro" aria-current={sitio === "todas" ? "page" : undefined}>Todas</Link>
        </li>
        {temas.map((t) => (
          <li key={t.slug}>
            <Link href={`/foro/${t.slug}`} aria-current={tema === t.slug ? "page" : undefined} style={colorDe(t.slug)}>{t.nombre}</Link>
          </li>
        ))}
      </ul>
      <ul>
        {resto.map((r) => (
          <li key={r.sitio}>
            <Link href={r.href} aria-current={sitio === r.sitio ? "page" : undefined}>
              {r.nombre}
              {/* Sus novedades: las pide el navegador aparte. */}
              {r.sitio === "mio" && <PuntoNovedades />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
