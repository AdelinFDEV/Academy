import Tecla from "@/components/cuaderno/Tecla";
import { cargarAcciones, faltaAlCurso, type CursoAccion, type GuiaAccion } from "@/lib/acciones";
import BotonPublicar from "./BotonPublicar";
import "./acciones.css";

/**
 * /admin/acciones · Lo que está construido y espera a que el admin lo publique.
 *
 * Aquí llegan las guías y los cursos ya terminados y con su SEO hecho. Nadie
 * más que el admin los ve hasta que pulsa «Publicar». El foro va aparte, en su
 * propia sección.
 */
export const dynamic = "force-dynamic";

const ZONA = "Europe/Bucharest";

function fecha(iso: string | null) {
  if (!iso) return "—";
  const t = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00Z` : iso;
  return new Date(t).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: ZONA });
}

function Dato({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <div className="ac-dato">
      <dt>{etiqueta}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function TarjetaGuia({ g }: { g: GuiaAccion }) {
  const publicada = Boolean(g.publicada);
  return (
    <article className="ac-tarjeta">
      <div className="ac-tarjeta-cuerpo">
        <div className="ac-cabecera">
          <span className="dn-chip">Guía</span>
          {g.auditada
            ? <span className="dn-chip dn-chip--sube">SEO auditado el {fecha(g.auditada)}</span>
            : <span className="dn-chip dn-chip--baja">Sin auditoría SEO</span>}
        </div>
        <h3 className="dn-h3">{g.title}</h3>
        <p className="ac-descripcion">{g.description}</p>
        <dl className="ac-datos">
          <Dato etiqueta="Búsqueda a la que responde">{g.consulta}</Dato>
          <Dato etiqueta="Dirección"><code>/guias/{g.slug}</code></Dato>
          <Dato etiqueta="Lectura">{g.readTime} · {g.difficulty}</Dato>
          <Dato etiqueta={publicada ? "Publicada" : "Lista desde"}>{fecha(g.publicada ?? g.lista)}</Dato>
        </dl>
      </div>
      <div className="ac-tarjeta-acciones">
        <Tecla href={`/guias/${g.slug}`} color="blanca" tamano="peq" className="pb-tecla-linea" ancho target="_blank">{publicada ? "Ver la guía" : "Ver el borrador"}</Tecla>
        <BotonPublicar tipo="guia" slug={g.slug} publicar={!publicada} />
      </div>
    </article>
  );
}

function TarjetaCurso({ c }: { c: CursoAccion }) {
  const falta = faltaAlCurso(c);
  return (
    <article className="ac-tarjeta">
      <div className="ac-tarjeta-cuerpo">
        <div className="ac-cabecera">
          <span className="dn-chip">Curso</span>
          {!c.published && (falta
            ? <span className="dn-chip dn-chip--baja">{falta}</span>
            : <span className="dn-chip dn-chip--sube">Completo</span>)}
        </div>
        <h3 className="dn-h3">{c.titulo}</h3>
        {c.descripcion && <p className="ac-descripcion">{c.descripcion}</p>}
        <dl className="ac-datos">
          <Dato etiqueta="Contenido">{c.modulos} módulos · {c.lecciones} lecciones · {c.preguntas} preguntas</Dato>
          <Dato etiqueta="Dirección"><code>/cursos/{c.slug}</code></Dato>
          <Dato etiqueta="Último cambio">{fecha(c.updated_at)}</Dato>
        </dl>
      </div>
      <div className="ac-tarjeta-acciones">
        <Tecla href={`/cursos/${c.slug}`} color="blanca" tamano="peq" className="pb-tecla-linea" ancho target="_blank">{c.published ? "Ver el curso" : "Ver el borrador"}</Tecla>
        {(c.published || !falta) && <BotonPublicar tipo="curso" slug={c.slug} publicar={!c.published} />}
      </div>
    </article>
  );
}

export default async function AccionesPage() {
  const { guias, cursos, faltaSql } = await cargarAcciones();

  // En el orden de `BORRADORES`, que es el orden de publicación: cada guía va
  // detrás de las que enlaza (src/lib/guides.ts). Se publican de arriba abajo.
  const guiasListas = guias.filter((g) => !g.publicada);
  const guiasPublicadas = guias.filter((g) => g.publicada);
  const cursosListos = cursos.filter((c) => !c.published && !faltaAlCurso(c));
  const cursosEnObras = cursos.filter((c) => !c.published && faltaAlCurso(c));
  const cursosPublicados = cursos.filter((c) => c.published);
  const listos = guiasListas.length + cursosListos.length;

  return (
    <>
      <section className="pb-franja pb-franja--tinta ad-hero">
        <div className="pb-in">
          <header className="dn-cab">
            <div>
              <h1 className="dn-h1">Acciones</h1>
              <p className="dn-sub">
                Lo que ya está construido y con su SEO hecho, a falta de que tú lo publiques. Hasta que pulses «Publicar», solo lo ves tú.
              </p>
            </div>
            <p className="ac-contador">
              <span className="dn-numero dn-numero--grande">{listos}</span>
              <span className="dn-detalle">{listos === 1 ? "pendiente de publicar" : "pendientes de publicar"}</span>
            </p>
          </header>
          {faltaSql && (
            <p className="dn-aviso dn-aviso--error ad-aviso">
              <span>Falta ejecutar <code>scripts/create-acciones.sql</code> en Supabase: sin él, esta página no puede leer ni guardar nada.</span>
            </p>
          )}
        </div>
      </section>

      <section className="pb-franja pb-franja--lila"><div className="pb-in">
        <h2 className="dn-h2 ad-titulo">Listo para publicar <span className="ac-cuenta">{listos}</span></h2>
        {listos === 0 ? (
          <p className="ac-nota">
            No hay nada esperando. Cuando una guía o un curso estén terminados y auditados, aparecerán aquí con su botón de publicar.
          </p>
        ) : (
          <div className="ac-lista">
            {guiasListas.map((g) => <TarjetaGuia key={g.slug} g={g} />)}
            {cursosListos.map((c) => <TarjetaCurso key={c.slug} c={c} />)}
          </div>
        )}
      </div></section>

      {cursosEnObras.length > 0 && (
        <section className="pb-franja"><div className="pb-in">
          <h2 className="dn-h2 ad-titulo">En construcción <span className="ac-cuenta">{cursosEnObras.length}</span></h2>
          <p className="ac-nota pb-suave">Todavía no se pueden publicar: les falta contenido.</p>
          <div className="ac-lista">
            {cursosEnObras.map((c) => <TarjetaCurso key={c.slug} c={c} />)}
          </div>
        </div></section>
      )}

      <section className="pb-franja"><div className="pb-in">
        <h2 className="dn-h2 ad-titulo">Publicado <span className="ac-cuenta">{guiasPublicadas.length + cursosPublicados.length}</span></h2>
        <p className="ac-nota pb-suave">
          Los cursos publicados y las guías que has publicado desde aquí, por si hay que retirar algo. Las guías antiguas no salen: están publicadas en el propio código.
        </p>
        {guiasPublicadas.length + cursosPublicados.length === 0 ? (
          <p className="ac-nota">Todavía no hay nada publicado.</p>
        ) : (
          <div className="ac-lista">
            {guiasPublicadas.map((g) => <TarjetaGuia key={g.slug} g={g} />)}
            {cursosPublicados.map((c) => <TarjetaCurso key={c.slug} c={c} />)}
          </div>
        )}
      </div></section>
    </>
  );
}
