import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import Boton from "@/components/foro/Boton";
import BuscadorForo from "@/components/foro/BuscadorForo";
import PestanasForo, { type SitioForo } from "@/components/foro/PestanasForo";
import { temasDelForo } from "@/lib/foro/datos/hilos";
import "@/app/foro/foro.css";

/**
 * El marco de todas las pantallas del foro, a todo el ancho (24-12-2026,
 * elegido por el admin: «que no quede encapsulado»): bajo la barra, una
 * cabecera oscura con el buscador, el botón de preguntar y las pestañas; el
 * contenido, sobre lila; y el pie.
 *
 * El contenido va en una hoja blanca. La pantalla que reparte el suyo en
 * varias piezas (el listado, un hilo) pide `hoja={false}` y las pone ella.
 */
export default async function MarcoForo({
  conSesion,
  sitio,
  tema,
  hoja = true,
  busqueda,
  children,
}: {
  conSesion: boolean;
  /** Lo que se marca en las pestañas: un sitio del foro o el tema que se lee. */
  sitio?: SitioForo;
  tema?: string;
  hoja?: boolean;
  /** En la página de resultados: lo buscado, y si el cursor empieza en la caja. */
  busqueda?: { texto: string; enfocar: boolean };
  children: React.ReactNode;
}) {
  // Sin los temas el foro se lee igual: las pestañas salen solo con lo demás.
  const temas = await temasDelForo().catch(() => []);
  return (
    <div className="blog-page fo-pagina">
      <SiteNav user={conSesion} />
      <div className="fo-cab">
        <div className="fo-cab-in">
          <div className="fo-cab-fila">
            <Link href="/foro" className="fo-cab-titulo">El foro</Link>
            {/* Antes de preguntar, mira si ya está respondido. */}
            <BuscadorForo inicial={busqueda?.texto} enfocar={busqueda?.enfocar} />
            {sitio !== "preguntar" && <Boton href="/foro/preguntar" className="fo-cab-preguntar">Hacer una pregunta</Boton>}
          </div>
          <PestanasForo temas={temas} tema={tema} sitio={sitio} conSesion={conSesion} />
        </div>
      </div>
      <main className="fo-main">{hoja ? <div className="fo-hoja">{children}</div> : children}</main>
      <Footer />
    </div>
  );
}
