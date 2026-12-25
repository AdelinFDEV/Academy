"use client";

import { useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import MarcaLogo from "@/components/MarcaLogo";
import NavEnlaces from "@/components/NavEnlaces";
import Tecla from "@/components/cuaderno/Tecla";
import InterruptorSonido from "@/components/cuaderno/InterruptorSonido";
import DestinosEstado, { destinos } from "./DestinosEstado";
import "@/components/site-nav.css";
import "@/components/pub/pub.css";
import "./pagina-estado.css";

/**
 * El error inesperado de cualquier página (error.js de Next), en el estilo de
 * las páginas públicas (25-12-2026, ESTILO-PUBLICO.md) y hermano de
 * not-found.tsx: el mismo hero en tinta, con el botón de volver a intentarlo,
 * y debajo las mismas piezas por las que seguir.
 *
 * Es un componente de cliente (Next lo exige) y SiteNav lee la sesión en el
 * servidor, así que aquí la barra lleva solo la marca, los enlaces y el
 * altavoz. Por lo mismo, las piezas de abajo van sin cifras y sin el foro: no
 * se puede preguntar al servidor cuántas hay ni si el foro está abierto. Los
 * fallos del layout raíz no llegan aquí (eso sería global-error.js, que no
 * existe).
 *
 * `retry` vuelve a pedir y pintar la página (Next 16.3+; `reset` solo repinta).
 */
export default function ErrorPagina({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;

  return (
    <div className="blog-page pb">
      <nav className="blog-nav" aria-label="Principal">
        <Link href="/" className="blog-brand">
          <MarcaLogo />
        </Link>
        <NavEnlaces />
        <div className="blog-nav-end">
          <span className="nav-sonido">
            <InterruptorSonido />
          </span>
        </div>
      </nav>

      <main className="pb-main">
        <section className="pb-franja pb-franja--tinta pb-franja--hero">
          <div className="pb-in">
            <div className="pe-hero">
              <div className="pe-texto">
                <p className="pb-sello">Error</p>
                <h1 className="pb-h1">
                  Esta página <span className="pb-color pe-linea">ha fallado</span>
                </h1>
                <p className="pb-lead">
                  No se ha podido cargar. Vuelve a intentarlo y, si sigue igual, prueba de nuevo en unos
                  minutos.
                </p>
                <div className="pe-acciones">
                  <Tecla color="amarillo" onClick={() => retry()}>Volver a intentarlo</Tecla>
                  <Tecla href="/" color="blanca">Ir a la portada</Tecla>
                </div>
                {digest && <p className="pe-digest">Código del fallo: {digest}</p>}
              </div>
              {/* Como el «404» de su hermana: solo forma. */}
              <p className="pe-cifra pe-cifra--palabra" aria-hidden="true">Error</p>
            </div>
          </div>
        </section>

        <section className="pb-franja pb-franja--lila pe-franja-destinos" aria-labelledby="pe-destinos-titulo">
          <div className="pb-in">
            <h2 id="pe-destinos-titulo" className="pb-h2">
              Mientras tanto, <span className="pb-color">sigue por aquí</span>
            </h2>
            <div className="pe-hoja">
              <DestinosEstado lista={destinos()} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
