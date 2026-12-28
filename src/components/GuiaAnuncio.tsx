import Link from "next/link";
import { HERRAMIENTAS } from "@/lib/herramientas";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import "./guia-anuncio.css";

/**
 * El anuncio de las guías: la llamada a una de las piezas de pago, colocada
 * dentro de una guía gratuita (y, desde el 27-12-2026, al final de cada ficha
 * del diccionario, según su tema). Las guías traen el tráfico de Google; esto es
 * lo que convierte ese tráfico en cuentas y en Premium.
 *
 * Reglas (el detalle, en /admin/guias-instrucciones, bloque «Anuncios»):
 *  · Dos por guía como mínimo: uno «compacto» un poco antes de la mitad y una
 *    «tarjeta» al final, antes del quiz. Mucha gente no llega al final.
 *  · De productos distintos, elegidos por el tema de la guía. Excepción: si hay
 *    un curso del mismo tema exacto, los dos pueden ser de él, con `titulo` distinto.
 *  · Nunca antes de la respuesta: el primero va, como pronto, tras la segunda
 *    sección. Google mide a quien vuelve al buscador porque le recibió un anuncio.
 *  · Siempre con su imagen (`public/anuncios/`) y con un botón que diga qué pasa al pulsarlo.
 *  · El botón lleva a la ficha pública, no al pago: aquí se despierta el
 *    interés; la venta la hace la ficha.
 *  · Nunca se esconde que es de pago: el precio va siempre a la vista.
 *
 * Los textos están comprobados contra el código de cada herramienta
 * (13-11-2026). No añadas una ventaja sin abrir la herramienta y verla.
 */

export type EstadoLector = "premium" | "cuenta" | "anonimo";
export type ProductoAnuncio = "diario" | "portfolio" | "cursos" | "curso-fiscalidad" | "curso-seguridad" | "curso-defi" | "curso-bitcoin" | "premium";

/** Las ilustraciones que hay en `public/anuncios/`: un curso concreto usa la de los cursos. */
type Imagen = "diario" | "portfolio" | "cursos" | "premium";

type Ficha = {
  etiqueta: string;
  titulo: string;
  boton: string;
  /** Página pública que lo explica: adonde va quien aún no lo tiene. */
  destino: string;
  /** La herramienta en sí, para quien ya es Premium. Ausente = no se le enseña nada. */
  dentro?: string;
  botonDentro?: string;
  /** La ilustración de `public/anuncios/`. */
  imagen: Imagen;
};

const destinoDe = (id: string) => {
  const h = HERRAMIENTAS.find((x) => x.id === id);
  return { destino: h?.paginaPublica ?? "/premium", dentro: h?.premiumHref };
};

const FICHAS: Record<ProductoAnuncio, Ficha> = {
  diario: {
    etiqueta: "Diario de Trading",
    titulo: "Lleva la cuenta de tus operaciones sin una sola fórmula",
    boton: "Ver el Diario por dentro",
    botonDentro: "Abrir mi diario",
    imagen: "diario",
    ...destinoDe("diario"),
  },
  portfolio: {
    etiqueta: "Portfolio Adelin",
    titulo: "Mira qué compro yo este ciclo, y a qué precio",
    boton: "Ver mi cartera real",
    botonDentro: "Abrir el Portfolio",
    imagen: "portfolio",
    ...destinoDe("portfolio"),
  },
  cursos: {
    etiqueta: "Cursos con certificado",
    titulo: "Aprende esto paso a paso, con examen y certificado",
    boton: "Ver todos los cursos",
    botonDentro: "Seguir con mis cursos",
    imagen: "cursos",
    ...destinoDe("cursos"),
  },
  // Un curso concreto, para la guía de su mismo tema: «curso de fiscalidad»
  // es la consulta que más impresiones trae al sitio, y la guía es la página
  // que Google enseña para ella. El anuncio genérico de cursos no le decía a
  // nadie, ni a Google, que ese curso existe. Textos comprobados contra
  // scripts/cursos/fiscalidad-cripto-espana/curso.json (16-11-2026).
  "curso-fiscalidad": {
    etiqueta: "Curso de fiscalidad cripto",
    titulo: "De esta guía a tu declaración, paso a paso",
    boton: "Ver el curso de fiscalidad",
    destino: "/cursos/fiscalidad-cripto-espana",
    dentro: "/aula/fiscalidad-cripto-espana",
    botonDentro: "Entrar al curso",
    imagen: "cursos",
  },
  // Tres cursos más, para las fichas del diccionario de su mismo tema
  // (27-12-2026). El titular es el subtítulo de cada curso en el catálogo.
  "curso-seguridad": {
    etiqueta: "Curso Seguridad cripto",
    titulo: "Protege tus criptomonedas desde el primer día",
    boton: "Ver el curso de seguridad",
    destino: "/cursos/seguridad-cripto",
    dentro: "/aula/seguridad-cripto",
    botonDentro: "Entrar al curso",
    imagen: "cursos",
  },
  "curso-defi": {
    etiqueta: "Curso DeFi y stablecoins",
    titulo: "Qué respalda un dólar digital y de dónde sale un rendimiento",
    boton: "Ver el curso de DeFi",
    destino: "/cursos/defi-y-stablecoins",
    dentro: "/aula/defi-y-stablecoins",
    botonDentro: "Entrar al curso",
    imagen: "cursos",
  },
  "curso-bitcoin": {
    etiqueta: "Curso Bitcoin y DCA a largo plazo",
    titulo: "Qué es bitcoin y cómo comprarlo poco a poco, con un plan",
    boton: "Ver el curso de Bitcoin",
    destino: "/cursos/bitcoin-y-dca",
    dentro: "/aula/bitcoin-y-dca",
    botonDentro: "Entrar al curso",
    imagen: "cursos",
  },
  premium: {
    etiqueta: "AdelinBTC Premium",
    titulo: "Todo lo de la academia, en una sola suscripción",
    boton: "Ver qué incluye Premium",
    destino: "/premium",
    imagen: "premium",
  },
};

/**
 * El color de cada pieza, el mismo que en la portada. El anuncio entero va en
 * él: así no se confunde con los apartados blancos de la guía.
 */
const COLOR: Record<ProductoAnuncio, string> = {
  diario: "#0f7490",
  portfolio: "#137a52",
  cursos: "#5642d6",
  "curso-fiscalidad": "#5642d6",
  "curso-seguridad": "#5642d6",
  "curso-defi": "#5642d6",
  "curso-bitcoin": "#5642d6",
  premium: "#b04a08",
};

/**
 * Una franja del color de su pieza: el nombre, el titular y el precio; el
 * botón blanco; y la pegatina a la derecha, `public/anuncios/<imagen>-pegatina.webp`
 * (sin texto ni cifras: una cifra dibujada sería una promesa de rentabilidad;
 * para cambiar una, se sube con OTRO nombre). Sin lista de ventajas: eso lo
 * cuenta la ficha a la que lleva. «compacto» es algo más bajo que «tarjeta».
 */
export default function GuiaAnuncio({
  producto,
  estado,
  variante = "tarjeta",
  titulo,
}: {
  producto: ProductoAnuncio;
  estado: EstadoLector;
  /** «compacto»: a media guía. «tarjeta»: al final, antes del quiz. */
  variante?: "tarjeta" | "compacto";
  /**
   * Titular propio, cuando la guía es del mismo tema que un curso y lo anuncia
   * dos veces: cada uno dice una cosa distinta que el alumno se lleva hecha.
   */
  titulo?: string;
}) {
  const f = FICHAS[producto];
  const esPremium = estado === "premium";

  // A quien ya paga no se le vende: o se le abre la puerta, o nada.
  if (esPremium && !f.dentro) return null;

  const href = esPremium && f.dentro ? f.dentro : f.destino;
  const boton = esPremium && f.botonDentro ? f.botonDentro : f.boton;
  const nota = esPremium ? "Incluido en tu Premium" : `Premium · ${precioEur(PREMIUM_PRICE_EUR)}/mes · sin permanencia`;

  return (
    <aside className={`gan gan--${variante}`} aria-label={f.etiqueta} style={{ background: COLOR[producto] }}>
      <div className="gan-cuerpo">
        <span className="gan-etiqueta">{f.etiqueta}</span>
        <p className="gan-titulo">{titulo ?? f.titulo}</p>
        <span className="gan-nota">{nota}</span>
      </div>
      <Link href={href} className="gan-boton">{boton}</Link>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="gan-figura" src={`/anuncios/${f.imagen}-pegatina.webp`} alt="" width={480} height={480} loading="lazy" decoding="async" />
    </aside>
  );
}
