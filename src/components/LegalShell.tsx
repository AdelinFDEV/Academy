import Link from "next/link";
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import Footer from "@/components/Footer";
import IndiceLegal, { type ApartadoLegal } from "@/components/IndiceLegal";
import SiteNav from "@/components/SiteNav";
import { createClient } from "@/lib/supabase/server";
import "@/components/pub/pub.css";
import "./legal-shell.css";

/**
 * Los tres documentos legales. De aquí salen el conmutador del hero y el
 * cierre («los otros dos»): una sola lista, para que al añadir un cuarto no
 * haya que acordarse de enlazarlo en cada página. El resumen dice qué hay
 * dentro, con los títulos de sus propios apartados; no es texto legal.
 */
const DOCUMENTOS = [
  {
    ruta: "/aviso-legal",
    corto: "Aviso legal",
    titulo: "Aviso Legal",
    resumen: "Quién es el titular, las condiciones de uso, la suscripción y la advertencia de riesgo.",
    leer: "Leer el aviso legal",
  },
  {
    ruta: "/privacidad",
    corto: "Privacidad",
    titulo: "Política de Privacidad",
    resumen: "Qué datos tratamos y para qué, con quién se comparten, cuánto se conservan y qué derechos tienes.",
    leer: "Leer la política de privacidad",
  },
  {
    ruta: "/cookies",
    corto: "Cookies",
    titulo: "Política de Cookies",
    resumen: "Qué cookies y almacenamiento usa el sitio, cuáles necesitan tu permiso y cómo retirarlo.",
    leer: "Leer la política de cookies",
  },
] as const;

type RutaLegal = (typeof DOCUMENTOS)[number]["ruta"];

interface Props {
  /** La página que lo monta: marca su documento en el conmutador. */
  ruta: RutaLegal;
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

type ConHijos = { children?: ReactNode; id?: string; className?: string };

/** El texto plano de un nodo («Categoría de datos»), para usarlo de etiqueta. */
function textoDe(nodo: ReactNode): string {
  if (typeof nodo === "string" || typeof nodo === "number") return String(nodo);
  if (Array.isArray(nodo)) return nodo.map(textoDe).join("");
  if (isValidElement<ConHijos>(nodo)) return textoDe(nodo.props.children);
  return "";
}

/**
 * En el móvil, las tablas legales pasan a filas (legal-shell.css): cada fila
 * un bloque y cada dato con el nombre de su columna delante. Ese nombre se
 * copia aquí, en el servidor, de la cabecera de la tabla a cada celda
 * (`data-label`): así nadie tiene que escribirlo dos veces en las páginas.
 * Solo recorre elementos HTML, nunca componentes, y no cambia ningún texto.
 */
function etiquetarTablas(nodo: ReactNode): ReactNode {
  return Children.map(nodo, (el) => {
    if (!isValidElement<ConHijos>(el) || typeof el.type !== "string") return el;
    if (el.type === "table" && el.props.className?.split(" ").includes("lg-tabla")) {
      const partes = Children.toArray(el.props.children).filter((n): n is ReactElement<ConHijos> => isValidElement(n));
      const thead = partes.find((n) => n.type === "thead");
      const filaCabecera = thead && Children.toArray(thead.props.children).find((n): n is ReactElement<ConHijos> => isValidElement(n));
      const etiquetas = filaCabecera
        ? Children.toArray(filaCabecera.props.children).filter((n) => isValidElement(n)).map((n) => textoDe(n).trim())
        : [];
      if (etiquetas.length === 0) return el;
      return cloneElement(el, {
        children: Children.map(el.props.children, (parte) => {
          if (!isValidElement<ConHijos>(parte) || parte.type !== "tbody") return parte;
          return cloneElement(parte, {
            children: Children.map(parte.props.children, (fila) => {
              if (!isValidElement<ConHijos>(fila)) return fila;
              let i = 0;
              return cloneElement(fila, {
                children: Children.map(fila.props.children, (celda) => {
                  if (!isValidElement<ConHijos>(celda) || celda.type !== "td") return celda;
                  const etiqueta = etiquetas[i++];
                  return etiqueta ? cloneElement(celda as ReactElement<ConHijos & { "data-label"?: string }>, { "data-label": etiqueta }) : celda;
                }),
              });
            }),
          });
        }),
      });
    }
    if (el.props.children === undefined) return el;
    return cloneElement(el, { children: etiquetarTablas(el.props.children) });
  });
}

/**
 * El índice se saca del propio texto, en el servidor: cada `<section>` hija
 * cuyo primer `<h2>` empieza por «N. » es un apartado. Así no hay una segunda
 * lista de títulos que se desincronice, y el índice sale en el HTML.
 *
 * De paso, cada apartado se reparte en dos piezas para la rejilla de
 * legal-shell.css: su `<h2>` (con el número en su propio `<span>`, para
 * pintarlo aparte) y, en un `<div className="lg-texto">`, todo lo demás. Las
 * letras son las mismas y en el mismo orden: «1. Datos identificativos…» se
 * sigue leyendo igual. El texto legal no se toca aquí, solo cómo se ve (el
 * marco es RUMANO, PLATAFORMA.md; los datos, en src/lib/legal.ts).
 */
function leerApartados(children: ReactNode): { apartados: ApartadoLegal[]; cuerpo: ReactNode } {
  const apartados: ApartadoLegal[] = [];

  const cuerpo = Children.map(children, (hijo) => {
    if (!isValidElement<ConHijos>(hijo) || hijo.type !== "section") return hijo;
    const partes = Children.toArray(hijo.props.children);
    const titulo = partes.find((n): n is ReactElement<ConHijos> => isValidElement<ConHijos>(n) && n.type === "h2");
    const texto = titulo && typeof titulo.props.children === "string" ? titulo.props.children : null;
    const m = texto?.match(/^(\d+)\.\s*(.+)$/);
    if (!titulo || !m) return hijo;
    const id = hijo.props.id ?? `apartado-${m[1]}`;
    apartados.push({ id, numero: m[1], titulo: m[2] });
    return cloneElement(hijo, {
      id,
      children: [
        cloneElement(titulo, {
          key: "titulo",
          children: [<span key="n" className="lg-num">{m[1]}.</span>, " ", m[2]],
        }),
        <div key="texto" className="lg-texto">{partes.filter((n) => n !== titulo)}</div>,
      ],
    });
  });

  return { apartados, cuerpo: etiquetarTablas(cuerpo) };
}

/** «Política de Privacidad» → «Política de » + «Privacidad», que va en color. */
function partirTitulo(title: string): [string, string] {
  const corte = title.lastIndexOf(" ");
  return corte === -1 ? ["", title] : [title.slice(0, corte + 1), title.slice(corte + 1)];
}

/**
 * Las páginas legales (aviso legal, privacidad, cookies), en el estilo de las
 * páginas públicas (25-12-2026, ESTILO-PUBLICO.md). Son para LEER y para
 * encontrar un apartado, así que van de arriba abajo en este orden:
 *
 *   1. El hero, en tinta y corto: el título, la fecha y el paso a los otros
 *      dos documentos.
 *   2. El índice, sobre lila. No se queda fijo al bajar (el admin rechazó lo
 *      anclado): por eso al final del texto hay un «Volver al índice».
 *   3. El texto, sobre blanco: cada apartado con su número y su título a la
 *      izquierda y, a la derecha, el texto con una medida cómoda de leer.
 *   4. Los otros dos documentos.
 *
 * Sin llamadas a registrarse: aquí no tocan (el pie ya lleva la suya).
 */
export default async function LegalShell({ ruta, title, lastUpdated, children }: Props) {
  const { apartados, cuerpo } = leerApartados(children);
  const [inicio, final] = partirTitulo(title);
  const { data: { user } } = await (await createClient()).auth.getUser();
  const otros = DOCUMENTOS.filter((d) => d.ruta !== ruta);

  return (
    <div className="blog-page pb">
      <SiteNav user={!!user} />

      <main className="pb-main lg">
        {/* ══ 1 · El hero ══ */}
        <section className="pb-franja pb-franja--tinta pb-franja--hero">
          <div className="pb-in lg-hero">
            <div>
              <h1 className="pb-h1 lg-h1">
                {inicio}
                <span className="pb-color">{final}</span>
              </h1>
              {/* La fecha no se parte: si no cabe, baja entera a su línea. */}
              <p className="lg-fecha">Última actualización: <span>{lastUpdated}</span></p>
            </div>

            <nav className="lg-docs" aria-label="Documentos legales">
              <ul>
                {DOCUMENTOS.map((d) => (
                  <li key={d.ruta}>
                    <Link href={d.ruta} aria-current={d.ruta === ruta ? "page" : undefined}>{d.corto}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {/* ══ 2 · El índice ══ */}
        {apartados.length > 0 && (
          <section className="pb-franja pb-franja--lila lg-franja-indice">
            <div className="pb-in">
              <IndiceLegal apartados={apartados} />
            </div>
          </section>
        )}

        {/* ══ 3 · El texto ══ */}
        <section className="pb-franja">
          <div className="pb-in">
            <article className="lg-cuerpo">{cuerpo}</article>
            {apartados.length > 0 && (
              <p className="lg-volver">
                <a href="#lg-indice" className="pb-enlace">Volver al índice</a>
              </p>
            )}
          </div>
        </section>

        {/* ══ 4 · Los otros dos documentos ══ */}
        <section className="pb-franja pb-franja--lila" aria-labelledby="lg-otros-titulo">
          <div className="pb-in">
            <h2 id="lg-otros-titulo" className="pb-h2">
              Los otros <span className="pb-color">documentos legales</span>
            </h2>
            <ul className="lg-otros">
              {otros.map((d) => (
                <li key={d.ruta}>
                  <h3 className="pb-h3"><Link href={d.ruta}>{d.titulo}</Link></h3>
                  <p>{d.resumen}</p>
                  {/* Va pintado: el enlace del título cubre la pieza entera. */}
                  <span className="lg-otros-ir" aria-hidden="true">{d.leer}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
