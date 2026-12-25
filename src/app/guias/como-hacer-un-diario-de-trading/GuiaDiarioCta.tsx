import Link from "next/link";
import BotonGuia from "@/components/guias/BotonGuia";

/**
 * Las llamadas al Diario de Trading dentro de la guía «Cómo hacer un diario de
 * trading» (11-11-2026, pedidas por el admin: quien llega aquí tiene que saber
 * que existe el Diario, y registrarse).
 *
 * Cuatro, todas en el azul del Diario:
 *   · «aviso»: una línea bajo el hero, para que se sepa desde arriba.
 *   · «banner»: tras los 5 pasos, una franja con sus botones.
 *   · «escaparate»: en «Dónde llevarlo», lo que hace el Diario y dos
 *     cifras de ejemplo de las que calcula.
 *   · «cierre»: tras el quiz, la última llamada, a todo lo ancho.
 *
 * El botón depende de quién mira: con Premium abre su diario; con cuenta sin
 * Premium va al pago; sin cuenta, a crear la cuenta gratis (y de ahí vuelve a
 * la ficha del Diario). Nunca se esconde que el Diario es de Premium.
 *
 * Todo lo que se promete aquí lo hace la herramienta de verdad
 * (src/components/trading/): no añadas nada sin comprobarlo antes. El Diario
 * calcula y enseña cifras; no da avisos ni consejos en frases, así que aquí
 * no se promete ninguno.
 */

export type EstadoLector = "premium" | "cuenta" | "anonimo";

const FICHA = "/herramientas/diario";
const REGISTRO = `/register?next=${encodeURIComponent(FICHA)}`;

/** Lo que hace el Diario, sin adornos. Revisado contra el código el 18-11-2026. */
const HACE = [
  "Calcula solo tu win rate, tus múltiplos de R y tu esperanza con cada operación",
  "Curva de capital, calendario y desglose por par, estrategia, día y hora",
  "Cruza cómo te sientes cada día con lo que ganas o pierdes",
  "Mide tu riesgo en % de la cuenta y marca cada operación que pasa del 2 %",
  "Compara lo que planeaste con lo que hiciste: objetivo conseguido y pérdida frente al stop",
];

/**
 * Dos cifras de «Riesgo y ejecución» tal como salen en la pestaña Análisis
 * (TjAnalysis.tsx: mismos nombres y mismas frases), con valores de ejemplo.
 */
const EJEMPLOS = [
  { nombre: "Objetivo conseguido", texto: "62 % del objetivo te llevas de media en tus ganadoras." },
  { nombre: "Pérdida frente al stop", texto: "1,00×: pierdes lo que planeaste, ni un dólar más." },
];

/** La acción principal. Con cuenta, /api/checkout lleva al pago y vuelve solo. */
function Boton({ estado, precio }: { estado: EstadoLector; precio: string }) {
  if (estado === "premium") return <BotonGuia href="/dashboard/trading">Abrir mi diario</BotonGuia>;
  if (estado === "cuenta") return <BotonGuia href="/api/checkout" prefetch={false}>Empezar mi diario · {precio}/mes</BotonGuia>;
  return <BotonGuia href={REGISTRO}>Crear mi cuenta gratis</BotonGuia>;
}

function Secundario({ estado }: { estado: EstadoLector }) {
  if (estado === "premium") return null;
  return <BotonGuia href={FICHA} tipo="linea">Ver el Diario por dentro</BotonGuia>;
}

/** La letra pequeña, siempre a la vista: qué es gratis y qué es de pago. */
function Nota({ estado, precio }: { estado: EstadoLector; precio: string }) {
  if (estado === "premium") return <p className="dtg-cta-nota">Ya lo tienes incluido en tu Premium.</p>;
  return (
    <p className="dtg-cta-nota">
      La cuenta es gratis y sin tarjeta. El Diario va con Premium: {precio} al mes, sin permanencia, junto al
      Portfolio Adelin y todos los cursos.
    </p>
  );
}

export default function GuiaDiarioCta({ variante, estado, precio }: {
  variante: "aviso" | "banner" | "escaparate" | "cierre";
  estado: EstadoLector;
  precio: string;
}) {
  if (variante === "aviso") {
    return (
      <p className="dtg-cta-aviso">
        ¿Prefieres que las cuentas se hagan solas?{" "}
        <Link href={estado === "premium" ? "/dashboard/trading" : FICHA}>Conoce el Diario de Trading de la academia</Link>
      </p>
    );
  }

  if (variante === "banner") {
    return (
      <aside className="dtg-cta" aria-label="El Diario de Trading de la academia">
        <p className="dtg-cta-ey">Hazlo con el Diario de la academia</p>
        <p className="dtg-cta-t">Estos cinco pasos, hechos solos desde el primer día</p>
        <p>Apuntas cada operación en un minuto. El Diario calcula las cifras y te enseña dónde ganas, dónde pierdes y si cumples tu plan.</p>
        <div className="dtg-cta-acciones">
          <Boton estado={estado} precio={precio} />
          <Secundario estado={estado} />
        </div>
      </aside>
    );
  }

  if (variante === "escaparate") {
    return (
      <aside className="dtg-cta" aria-label="El Diario de Trading por dentro">
        <p className="dtg-cta-ey">La herramienta de la academia</p>
        <h3 className="dtg-cta-t">Tu diario de trading, con las cuentas ya hechas</h3>
        <p>
          El Diario de Trading de AdelinBTC Academy hace todo lo que explica esta guía sin una sola fórmula. Tú
          apuntas la operación y él pone las cifras al momento: tu acierto, tu esperanza, tu riesgo y cuánto te
          alejas de tu plan. Son cálculos sobre tus propios datos, no una IA que se lo imagina.
        </p>
        <ul className="dtg-cta-hace">
          {HACE.map(h => <li key={h}>{h}</li>)}
        </ul>
        <div className="dtg-cta-ejemplos" aria-hidden="true">
          {EJEMPLOS.map(e => <p key={e.nombre}><b>{e.nombre}</b>{e.texto}</p>)}
        </div>
        <div className="dtg-cta-acciones">
          <Boton estado={estado} precio={precio} />
          <Secundario estado={estado} />
        </div>
        <Nota estado={estado} precio={precio} />
      </aside>
    );
  }

  return (
    <aside className="dtg-cta dtg-cta--cierre" aria-label="Empieza tu diario">
      <p className="dtg-cta-ey">Ya sabes cómo hacerlo</p>
      <h2 className="dtg-cta-t">Tu próxima operación, ya en tu diario</h2>
      <p>
        {estado === "premium"
          ? "Ya sabes cómo hacer un diario de trading, y el tuyo te espera. Apunta la próxima operación y deja que las cifras hablen."
          : "Ya sabes cómo hacer un diario de trading. Crea tu cuenta y empieza a llevarlo con el Diario de la academia: las cifras se calculan solas desde la primera operación."}
      </p>
      <div className="dtg-cta-acciones">
        <Boton estado={estado} precio={precio} />
        <Secundario estado={estado} />
      </div>
      <Nota estado={estado} precio={precio} />
    </aside>
  );
}
