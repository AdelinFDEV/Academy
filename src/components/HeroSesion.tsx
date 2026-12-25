import type { ReactNode } from "react";
import Link from "next/link";
import Tecla from "@/components/cuaderno/Tecla";
import BotonPremium from "@/components/pub/BotonPremium";
import type { CursoEnMarcha } from "@/lib/cursos";
import type { GuideMeta } from "@/lib/guides";
import { NIVEL } from "@/lib/buscarGuias";
import { destinoPorRuta } from "@/lib/herramientas";
import { formatoES } from "@/lib/formato";
import "./hero-sesion.css";

/**
 * El hero de la portada para quien ya ha entrado (25-12-2026, el boceto «Sigue
 * donde lo dejaste» de disenos/lamina-portada-sesion.png, sin pegatinas).
 *
 *  · En grande, lo siguiente que le toca: su curso a medias y la lección en la
 *    que se quedó. Sin curso, el catálogo si es Premium o, si no lo es, la
 *    próxima guía que no ha completado.
 *  · Al lado, su Diario, el Portfolio Adelin y el foro, cada uno con su dato.
 *  · Al pie, sus cuentas: racha, guías, logros y certificados.
 *
 * Todo son datos suyos; lo que no hay no se inventa. Lleva el único <h1> de la
 * portada. Sin sesión sale HeroInicio.
 */

interface Props {
  nombre: string;
  premium: boolean;
  /** El curso a medias más avanzado; null si no tiene ninguno. */
  curso: CursoEnMarcha | null;
  /** La guía más reciente que no ha completado. */
  guia: GuideMeta | null;
  /** Sus operaciones apuntadas; solo cuenta para quien tiene Premium. */
  diario: { operaciones: number; ganadas: number };
  /** Rentabilidad de la cartera; null si ahora mismo no se puede calcular. */
  rentabilidad: number | null;
  /** Avisos del foro sin leer; null si el foro no está abierto para quien mira. */
  avisos: number | null;
  cuentas: { racha: number; guias: number; logros: number; certificados: number };
}

function pasoDe(s: CursoEnMarcha["siguiente"]): string {
  if (!s) return "No tienes nada pendiente ahora mismo";
  if (s.tipo === "leccion") return `Módulo ${s.moduloOrden}: ${s.titulo}`;
  if (s.tipo === "examen") return `Te toca el examen del módulo ${s.moduloOrden}`;
  return "Te toca el examen final";
}

function Pieza({ href, tono, nombre, dato, linea }: { href: string; tono: string; nombre: string; dato: string; linea: string }) {
  return (
    <li>
      <Link href={href} className={`hs-pieza hs-pieza--${tono}`}>
        <span className="hs-pieza-nombre">{nombre}</span>
        <strong>{dato}</strong>
        <span>{linea}</span>
      </Link>
    </li>
  );
}

export default function HeroSesion({ nombre, premium, curso, guia, diario, rentabilidad, avisos, cuentas }: Props) {
  const quien = { logueado: true, premium };
  const acierto = diario.operaciones ? Math.round((diario.ganadas / diario.operaciones) * 100) : 0;

  let titular = "Esto es lo siguiente.";
  let principal: ReactNode = null;
  if (curso) {
    titular = "Sigue donde lo dejaste.";
    const s = curso.siguiente;
    const destino = `/aula/${curso.slug}${s?.tipo === "leccion" ? `/${s.slug}` : ""}`;
    principal = (
      <>
        <p className="hs-aviso">Tu curso a medias</p>
        <h2 className="hs-nombre">{curso.titulo}</h2>
        <div className="hs-avance">
          <p><b>{pasoDe(s)}</b><span>{curso.leccionesHechas} de {curso.leccionesTotales} lecciones</span></p>
          <span className="hs-barra" role="progressbar" aria-label="Avance del curso" aria-valuemin={0} aria-valuemax={100} aria-valuenow={curso.porcentaje}>
            <i style={{ width: `${curso.porcentaje}%` }} />
          </span>
        </div>
        <div className="hs-botones">
          <Tecla href={destino} color="amarillo">{s?.tipo === "leccion" ? "Seguir con la lección" : "Seguir con el curso"}</Tecla>
          <Link href="/cursos" className="pb-enlace">Todos los cursos</Link>
        </div>
      </>
    );
  } else if (premium) {
    principal = (
      <>
        <p className="hs-aviso">Tus cursos</p>
        <h2 className="hs-nombre">Aún no has empezado ninguno</h2>
        <p className="hs-texto">Entran todos en tu Premium. Lección a lección, con un examen por módulo y tu certificado al final.</p>
        <div className="hs-botones"><Tecla href="/cursos" color="amarillo">Elegir mi primer curso</Tecla></div>
      </>
    );
  } else if (guia) {
    principal = (
      <>
        <p className="hs-aviso">Tu próxima guía</p>
        <h2 className="hs-nombre">{guia.title}</h2>
        <p className="hs-texto">{NIVEL[guia.difficulty]} · {guia.readTime}. Acaba con un quiz: si lo aciertas entero, el logro es tuyo.</p>
        <div className="hs-botones">
          <Tecla href={`/guias/${guia.slug}`} color="amarillo">Leer la guía</Tecla>
          <BotonPremium href="/premium" className="hs-premium">Ver Premium</BotonPremium>
        </div>
      </>
    );
  }

  return (
    <section className="hs pb-franja pb-franja--tinta pb-franja--hero" aria-labelledby="hs-titulo">
      <div className="pb-in">
        <h1 id="hs-titulo" className="hs-titulo">
          Hola, {nombre}. <span className="pb-color">{titular}</span>
        </h1>

        <div className="hs-cuerpo">
          <div className="hs-principal">{principal}</div>
          <ul className="hs-piezas" aria-label="Tus herramientas">
            <Pieza
              href={destinoPorRuta("/dashboard/trading", quien)}
              tono="azul"
              nombre="Diario de Trading"
              dato={!premium ? "Con Premium" : diario.operaciones ? `${acierto} % de acierto` : "Sin estrenar"}
              linea={!premium ? "Apunta tus operaciones y mira qué te funciona" : diario.operaciones ? `${diario.operaciones} ${diario.operaciones === 1 ? "operación apuntada" : "operaciones apuntadas"}` : "Apunta tu primera operación"}
            />
            <Pieza
              href={destinoPorRuta("/portfolio", quien)}
              tono="menta"
              nombre="Portfolio Adelin"
              dato={rentabilidad === null ? "Mi cartera real" : `${rentabilidad > 0 ? "+" : ""}${formatoES(rentabilidad, { maximumFractionDigits: 1 })} %`}
              linea={rentabilidad === null ? "Mis posiciones, una a una" : "Rentabilidad de la cartera"}
            />
            {avisos === null ? (
              <Pieza href="/glosario" tono="coral" nombre="Diccionario" dato="Busca un término" linea="Cada palabra, explicada" />
            ) : (
              <Pieza
                href={avisos > 0 ? "/foro/mio" : "/foro"}
                tono="coral"
                nombre="Foro"
                dato={avisos > 0 ? `${avisos} ${avisos === 1 ? "novedad" : "novedades"}` : "¿Alguna duda?"}
                linea={avisos > 0 ? "En lo tuyo, sin leer" : "Mira lo que se está preguntando"}
              />
            )}
          </ul>
        </div>
      </div>

      <ul className="hs-cuentas" aria-label="Así vas">
        <li><Link href="/dashboard/logros"><b>{cuentas.racha}</b> {cuentas.racha === 1 ? "día de racha" : "días de racha"}</Link></li>
        <li><Link href="/dashboard"><b>{cuentas.guias}</b> {cuentas.guias === 1 ? "guía completada" : "guías completadas"}</Link></li>
        <li><Link href="/dashboard/logros"><b>{cuentas.logros}</b> {cuentas.logros === 1 ? "logro" : "logros"}</Link></li>
        <li><Link href="/dashboard/certificados"><b>{cuentas.certificados}</b> {cuentas.certificados === 1 ? "certificado" : "certificados"}</Link></li>
      </ul>
    </section>
  );
}
