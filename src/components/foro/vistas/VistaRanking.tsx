import Link from "next/link";
import AvatarUsuario from "@/components/AvatarUsuario";
import Boton from "@/components/foro/Boton";
import MarcoForo from "@/components/foro/MarcoForo";
import { NIVELES } from "@/lib/foro/limites";
import type { FilaRanking, RankingForo } from "@/lib/foro/tipos";
import "@/app/foro/ranking.css";

/**
 * El ranking del foro (FORO.md §10.4): quién ayuda más.
 *
 * Arriba, el podio del mes: es el que motiva, porque se reinicia cada día 1 y
 * alguien nuevo puede ganarlo. Debajo, las tres tablas de siempre. Ninguna
 * fila enlaza a ningún sitio: en el foro no hay perfiles.
 *
 * El podio son tres columnas; las tablas, listas separadas por una línea; y los
 * niveles, una franja de menos a más.
 */

const Foto = ({ f, className }: { f: FilaRanking; className: string }) => (
  <AvatarUsuario avatar={f.avatar} inicial={f.alias.slice(0, 1).toUpperCase()} className={className} />
);

/** Una fila de tabla: el puesto (pegatina en los tres primeros), la foto, el alias y la cifra. */
function Fila({ f }: { f: FilaRanking }) {
  return (
    <li>
      <span className="fr-puesto">{f.posicion}</span>
      <Foto f={f} className="fo-foto" />
      <span className="fr-quien">
        <b>{f.alias}</b>
        <small>{f.nivel}</small>
      </span>
      <span className="fr-cifra">{f.cifra}</span>
    </li>
  );
}

function Tabla({ titulo, nota, filas }: { titulo: string; nota: string; filas: FilaRanking[] }) {
  return (
    <section className="fr-tabla" aria-label={titulo}>
      <h3>{titulo}</h3>
      <p>{nota}</p>
      {filas.length === 0 ? (
        <p className="fr-nadie">Todavía no hay nadie aquí.</p>
      ) : (
        <ol className="fr-lista">
          {filas.slice(0, 10).map((f) => <Fila key={f.posicion} f={f} />)}
        </ol>
      )}
    </section>
  );
}

export default function VistaRanking({ ranking: r, conSesion }: { ranking: RankingForo; conSesion: boolean }) {
  const [primero, segundo, tercero] = r.puntosDelMes;
  const podio = [primero, segundo, tercero].filter((f): f is FilaRanking => Boolean(f));
  const resto = r.puntosDelMes.slice(3, 10);

  return (
    <MarcoForo conSesion={conSesion} sitio="ranking">
      <h1 className="fo-titulo">Quién <span className="fo-color">ayuda</span> más</h1>
      <p className="fo-entradilla">
        Los puntos se ganan cuando eligen tu respuesta y cuando otros la valoran, no por publicar mucho.
      </p>

      <section className="fr-mes" aria-labelledby="fr-mes-titulo">
        <div className="fr-mes-cab">
          <h2 id="fr-mes-titulo" className="fo-seccion-titulo">Este mes</h2>
          <span>Se reinicia el día 1.</span>
        </div>

        {podio.length === 0 ? (
          <div className="fr-vacio">
            <p><b>El mes acaba de empezar.</b> Responde a una pregunta y estrena el podio.</p>
            <Boton href="/foro">Ver las preguntas</Boton>
          </div>
        ) : (
          <>
            <ol className="fr-podio">
              {podio.map((f) => (
                <li key={f.posicion}>
                  <span className="fr-podio-puesto">{f.posicion}º</span>
                  <Foto f={f} className="fo-foto" />
                  <b>{f.alias}</b>
                  <small>{f.nivel}</small>
                  <span className="fr-podio-puntos">{f.cifra} puntos</span>
                </li>
              ))}
            </ol>
            {resto.length > 0 && (
              <ol className="fr-lista" start={4}>
                {resto.map((f) => <Fila key={f.posicion} f={f} />)}
              </ol>
            )}
          </>
        )}
      </section>

      <section className="fr-siempre" aria-labelledby="fr-siempre-titulo">
        <h2 id="fr-siempre-titulo" className="fo-seccion-titulo">De siempre</h2>
        <div className="fr-tablas">
          <Tabla titulo="Más puntos" nota="Los de toda la vida" filas={r.puntosDeSiempre} />
          <Tabla titulo="Respuestas elegidas" nota="Las que resolvieron la duda" filas={r.ganadoras} />
          <Tabla titulo="Gracias recibidas" nota="En las preguntas que hicieron" filas={r.gracias} />
        </div>
      </section>

      <section className="fr-niveles" aria-labelledby="fr-niveles-titulo">
        <h2 id="fr-niveles-titulo" className="fo-seccion-titulo">Niveles</h2>
        <ol>
          {[...NIVELES].reverse().map((n) => (
            <li key={n.nombre}><b>{n.nombre}</b> desde {n.desde} puntos</li>
          ))}
        </ol>
        <p>
          El nivel se ve junto a tu alias y no da ventajas: es un reconocimiento. Si prefieres no aparecer en el
          ranking, puedes pedirlo desde <Link href="/foro/mio">lo tuyo en el foro</Link>; seguirás ganando puntos.
        </p>
      </section>
    </MarcoForo>
  );
}
