import { ArrowRight } from "lucide-react";
import Tecla from "@/components/cuaderno/Tecla";
import { HERRAMIENTAS } from "@/lib/herramientas";
import { PREMIUM_PRICE_EUR, precioEur } from "@/lib/stripe";
import "./guia-anuncio.css";

/**
 * El anuncio de las guías: la llamada a una de las piezas de pago, colocada
 * dentro de una guía gratuita. Las guías traen el tráfico de Google; esto es
 * lo que convierte ese tráfico en cuentas y en Premium.
 *
 * Reglas (el detalle, en /admin/guias-instrucciones, bloque «Anuncios»):
 *  · Dos por guía como mínimo: uno «compacto» un poco antes de la mitad y una
 *    «tarjeta» al final, antes del quiz. Mucha gente no llega al final.
 *  · De productos distintos, elegidos por el tema de la guía.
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
export type ProductoAnuncio = "diario" | "portfolio" | "cursos" | "curso-fiscalidad" | "premium";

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
  premium: {
    etiqueta: "AdelinBTC Premium",
    titulo: "Todo lo de la academia, en una sola suscripción",
    boton: "Ver qué incluye Premium",
    destino: "/premium",
    imagen: "premium",
  },
};

/**
 * La imagen de cada anuncio: una PEGATINA del cuaderno por pieza (fondo
 * transparente, borde blanco troquelado), en
 * `public/anuncios/<imagen>-pegatina.webp`. Pedidas con el prompt base de
 * ESTILO.md el 30-11-2026; sustituyen a las fotos del diseño antiguo. No
 * llevan texto ni cifras: el titular lo pone el anuncio, y una cifra dibujada
 * sería una promesa de rentabilidad. Para cambiar una, se sube con OTRO
 * nombre (el navegador guarda la anterior por nombre) y se cambia aquí.
 */
function Figura({ imagen }: { imagen: Imagen }) {
  return (
    <div className="gan-figura" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/anuncios/${imagen}-pegatina.webp`} alt="" width={480} height={480} loading="lazy" decoding="async" />
    </div>
  );
}

/**
 * El color de cada pieza (ESTILO.md, «Cada sección, su color»): el Diario es
 * azul, el Portfolio menta, los cursos lila y Premium el naranja de la marca.
 * El anuncio entero va en el pastel de su color, para que no se confunda con
 * la hoja blanca de la guía; el botón es siempre la tecla naranja.
 */
// Sobre menta, cielo, amarillo y naranja el texto va en tinta (naranja, 30-11-2026: en blanco no se leía); sobre los demás, en blanco.
const TINTA_ENCIMA = new Set(["menta", "cielo", "amarillo", "naranja"]);

const COLOR: Record<ProductoAnuncio, string> = {
  diario: "azul",
  portfolio: "menta",
  cursos: "lila",
  "curso-fiscalidad": "lila",
  premium: "naranja",
};

/**
 * Rehecho el 30-11-2026 (pedido por el admin: «no pueden ser tan anchos, más
 * directos»). Una franja estrecha, centrada (como mucho 760 px), en el pastel
 * de su pieza: la pegatina a la izquierda, saliéndose un poco del borde; el
 * nombre de la pieza, el titular y el precio en medio; y la tecla naranja.
 * Sin párrafo ni lista de ventajas: eso lo cuenta la ficha a la que lleva.
 * «tarjeta» (al final) solo es un poco más grande que «compacto».
 */
export default function GuiaAnuncio({
  producto,
  estado,
  variante = "tarjeta",
}: {
  producto: ProductoAnuncio;
  estado: EstadoLector;
  /** «compacto»: a media guía. «tarjeta»: al final, antes del quiz. */
  variante?: "tarjeta" | "compacto";
}) {
  const f = FICHAS[producto];
  const esPremium = estado === "premium";

  // A quien ya paga no se le vende: o se le abre la puerta, o nada.
  if (esPremium && !f.dentro) return null;

  const href = esPremium && f.dentro ? f.dentro : f.destino;
  const boton = esPremium && f.botonDentro ? f.botonDentro : f.boton;
  const nota = esPremium ? "Incluido en tu Premium" : `Premium · ${precioEur(PREMIUM_PRICE_EUR)}/mes · sin permanencia`;
  const color = COLOR[producto];

  return (
    <aside
      className={`gan gan--${producto} gan--${variante}`}
      aria-label={f.etiqueta}
      style={{ "--c": `var(--${color})`, "--o": `var(--${color}-o)`, "--s": `var(--${color}-s)`, "--t": TINTA_ENCIMA.has(color) ? "var(--tinta)" : "#fff" } as React.CSSProperties}
    >
      <div className="gan-tarjeta">
        <Figura imagen={f.imagen} />
        <div className="gan-cuerpo">
          <span className="gan-etiqueta">{f.etiqueta}</span>
          <p className="gan-titulo">{f.titulo}</p>
          <span className="gan-nota">{nota}</span>
        </div>
        <Tecla href={href} color="naranja" className="gan-boton">
          {boton} <ArrowRight size={18} strokeWidth={2.8} aria-hidden="true" />
        </Tecla>
      </div>
    </aside>
  );
}
