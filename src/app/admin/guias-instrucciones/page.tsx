import Link from "next/link";
import IndiceApuntes from "../IndiceApuntes";
import "../apuntes.css";

/**
 * /admin/guias-instrucciones · La fuente de verdad de cómo se hace una guía.
 * AGENTS.md manda aquí antes de escribir una sola línea de una guía.
 *
 * Reescrita el 13-11-2026 con el objetivo a la vista: las guías son la puerta
 * de entrada desde Google y tienen que convertir esa visita en cuenta y en
 * Premium. Todo lo de SEO que no es propio de una guía vive en
 * /admin/seo-instrucciones, para no tener dos versiones de lo mismo.
 */

const INDICE = [
  ["objetivo", "Para qué sirve una guía"],
  ["tema", "Antes de escribir"],
  ["flujo", "El flujo, paso a paso"],
  ["anatomia", "Anatomía de una guía"],
  ["escritura", "Cómo se escribe"],
  ["anuncios", "Anuncios internos"],
  ["interactivos", "Piezas interactivas"],
  ["cuenta", "Cuenta, quiz y logro"],
  ["tecnica", "Arquitectura técnica"],
  ["diseno", "Diseño"],
  ["seo", "El SEO que lleva puesto"],
  ["checklist", "Lista de cierre"],
  ["despues", "Después de publicar"],
  ["revision", "Revisar una guía a fondo"],
] as const;

function Seccion({ id, n, titulo, children }: { id: string; n: string; titulo: string; children: React.ReactNode }) {
  return (
    <section className="agi-section" id={id}>
      <h2 className="agi-section-title">
        <span className="agi-section-num">{n}</span>
        {titulo}
      </h2>
      {children}
    </section>
  );
}

function Paso({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
  return (
    <div className="agi-step">
      <div className="agi-step-num">{n}</div>
      <div>
        <strong>{titulo}</strong>
        <p>{children}</p>
      </div>
    </div>
  );
}

function Punto({ children }: { children: React.ReactNode }) {
  return (
    <label className="agi-check-item">
      <input type="checkbox" readOnly />
      <span>{children}</span>
    </label>
  );
}

export default function GuiasInstruccionesPage() {
  return (
    <>
      <section className="pb-franja pb-franja--tinta ad-hero">
        <div className="pb-in">
          <h1 className="dn-h1">Cómo se hace una guía</h1>
          <p className="dn-sub agi-entradilla">
                Las guías son gratuitas y son lo que Google enseña de la academia. Cada una tiene dos trabajos: responder
                mejor que nadie a lo que alguien ha buscado, y presentarle, sin estorbar, lo que la academia vende. Léelo
                entero antes de empezar una guía nueva.
          </p>
          <p className="dn-sub">Referencia interna · fuente de verdad</p>
          <IndiceApuntes items={INDICE} />
        </div>
      </section>

      <div className="pb-franja agi agi--guias">
      <div className="pb-in">

      <Seccion id="objetivo" n="01" titulo="Para qué sirve una guía">
        <div className="agi-card">
          <p>
            La academia vive de tres piezas de pago: el <strong>Diario de Trading</strong>, el{" "}
            <strong>Portfolio Adelin</strong> y los <strong>Cursos</strong>. Nadie busca esas piezas en Google: busca
            «qué es XRP» o «cómo declarar criptomonedas». <strong>La guía es la respuesta a esa búsqueda, y el camino
            hacia lo demás.</strong>
          </p>
          <div className="agi-embudo">
            <div><b>1 · Google</b><span>Alguien busca una duda concreta</span></div>
            <div><b>2 · La guía</b><span>La resuelve entera, gratis y sin cuenta</span></div>
            <div><b>3 · La cuenta</b><span>El quiz y su logro piden registrarse</span></div>
            <div><b>4 · Premium</b><span>Dos anuncios le enseñan la pieza que le encaja</span></div>
          </div>
          <p>
            El orden no se negocia: <strong>primero se gana la visita, después se le ofrece algo</strong>. Una guía que
            vende antes de responder pierde al lector y, con él, la posición en Google.
          </p>
        </div>
        <div className="agi-card">
          <p><strong>Una guía está bien hecha si cumple las cuatro:</strong></p>
          <ul className="agi-list">
            <li><strong>Responde</strong> a una búsqueda real, y la respuesta está en el primer párrafo.</li>
            <li><strong>Aporta algo propio</strong> que no está en las diez primeras de Google: una herramienta, un dato contrastado, un ejemplo con números, la experiencia de quien opera.</li>
            <li><strong>Es de fiar</strong>: cada cifra con su fuente y su fecha, y los riesgos contados sin maquillaje. Todo el contenido de la academia es de dinero, y Google le aplica su listón más alto.</li>
            <li><strong>Lleva a algún sitio</strong>: al diccionario, a otra guía, a la cuenta gratuita y a una pieza de pago.</li>
          </ul>
        </div>
      </Seccion>

      <Seccion id="tema" n="02" titulo="Antes de escribir">
        <div className="agi-card">
          <p><strong>El tema.</strong> Sale de <code>GUIAS-PENDIENTES.md</code> o lo da el admin. Temática única: criptomonedas y su ecosistema.</p>
          <p><strong>La búsqueda.</strong> Antes de proponer nada se decide <strong>una</strong> consulta principal, escrita como la escribiría una persona («qué es render», «cómo declarar criptomonedas en España»), y se miran los primeros resultados de Google para esa consulta: qué responden, qué formato tienen y qué les falta. Lo que les falta es la guía. El método completo está en <Link href="/admin/seo-instrucciones#metodo">SEO, bloque «El método»</Link>.</p>
          <p><strong>🔴 Las búsquedas reales, antes del esquema</strong> (28-12-2026). Con la consulta principal no basta: la mayoría llega por preguntas más largas («tengo que declarar criptomonedas si no he vendido»). Se sacan con <code>npm run busquedas -- &quot;tema&quot;</code> y con Search Console, y se eligen <strong>ocho como mínimo</strong>. Cada una se apunta en <code>scripts/busquedas-guias.json</code> con el sitio de la guía donde se contesta: el <code>id</code> de un apartado o una pregunta frecuente. <strong>Que se mencione de pasada no cuenta.</strong> <code>npm run check</code> no deja subir la guía sin su lista.</p>
          <p>Reglas para elegirlas, aprendidas al comparar las guías con lo que se busca:</p>
          <ul className="agi-list">
            <li><strong>Lo que más se busca va en un apartado</strong>, y lo suelto, en las preguntas frecuentes. El esquema sale de la lista, no al revés.</li>
            <li><strong>Con las palabras del que busca.</strong> La gente escribe «cómo declarar criptomonedas», no «fiscalidad» ni «hechos imponibles». Eso manda en el título, el H1 y los H2.</li>
            <li><strong>En una moneda se miran siempre</strong> estas, y se contestan las que salgan en su lista: «¿es buena inversión?», «¿es fiable o segura?», «¿puede subir?» o «¿llegará a X?», «¿por qué baja?», «X vs Y», «¿se puede minar?», «¿da staking?», «¿cómo se compra en España?», «¿cómo se saca el dinero?» y «¿qué paga a Hacienda?».</li>
            <li><strong>Las de precio se contestan sin pronóstico</strong>: qué tendría que pasar, la cuenta de lo que valdría la red entera a ese precio y qué lo frena. Nunca una cifra a futuro ni un «sí».</li>
            <li><strong>Lo que se descarta, con motivo</strong>: otro país, otra cosa con el mismo nombre, o algo que contesta mejor otra guía (y entonces se enlaza).</li>
          </ul>
          <p><strong>Las fuentes.</strong> Se investiga antes de escribir. Por orden de peso: documentación oficial del proyecto y supervisores (ESMA, CNMV, AEAT, BOE), datos en cadena y exploradores, estudios con su año, y prensa especializada solo para hechos. Cada cifra que entre en la guía lleva su fuente y su fecha en el propio texto.</p>
        </div>
        <div className="agi-card">
          <p><strong>Lo que se le pregunta al admin antes de empezar</strong>, si no lo ha dicho:</p>
          <ul className="agi-list">
            <li>La consulta principal, si no está clara, y a quién va dirigida (quien empieza o quien ya opera).</li>
            <li>La <strong>foto de portada</strong>: toda guía lleva la suya.</li>
            <li>Qué pieza de pago encaja mejor con el tema, si hay duda (ver «Anuncios internos»).</li>
          </ul>
          <p className="agi-note">Ya no se pregunta si la guía es gratis o de pago: desde el 31-10-2026 <strong>todas son gratuitas</strong> y se leen enteras sin cuenta.</p>
        </div>
      </Seccion>

      <Seccion id="flujo" n="03" titulo="El flujo, paso a paso">
        <div className="agi-steps">
          <Paso n={1} titulo="Tema, consulta y fuentes">Se cierra la consulta principal, se saca la lista de búsquedas reales, se miran los resultados de Google y se reúnen las fuentes. Sin esto no se escribe.</Paso>
          <Paso n={2} titulo="Esquema">Las secciones, en el orden en que el lector se hace las preguntas, con la pieza interactiva de cada una y dónde van los dos anuncios. El admin lo ve antes de que se escriba el cuerpo.</Paso>
          <Paso n={3} titulo="Términos del diccionario">Toda palabra técnica se enlaza al diccionario en su primera aparición. Las que no existan se crean ahora, con una definición buena (<code>PLANTILLA-DICCIONARIO.md</code>). Es una regla intocable y no espera a que nadie la pida.</Paso>
          <Paso n={4} titulo="Construcción">Su <code>page.tsx</code>, su <code>[slug].css</code>, sus piezas interactivas y su quiz, con el contenido completo: nada de esqueletos ni textos de relleno.</Paso>
          <Paso n={5} titulo="Auditoría SEO">Al terminar se ejecuta siempre <code>AUDITORIA-SEO.md</code> entero, sin preguntar (pedido por el admin el 14-11-2026). El borrador queda listo para publicar, con SEO y todo, a falta solo de la portada.</Paso>
          <Paso n={6} titulo="Alta como borrador">Se da de alta en <code>BORRADORES</code> (<code>src/lib/guides.ts</code>), con su consulta y la fecha de su auditoría, y se despliega. <strong>Nunca directamente en <code>GUIDES</code></strong>. Desplegada así, solo la ve el admin: no sale en listados ni en el sitemap, y su URL da 404 a los demás.</Paso>
          <Paso n={7} titulo="Publicación, por el admin">El admin la revisa en <Link href="/admin/acciones">Acciones</Link> y pulsa «Publicar». Desde ese momento es pública e indexable, sin desplegar nada. Publicar es siempre un gesto suyo.</Paso>
          <Paso n={8} titulo="Ascenso">En la siguiente sesión, la guía ya publicada se mueve de <code>BORRADORES</code> al final de <code>GUIDES</code>. Con eso entra en la vitrina de Logros. El buscador de guías ya la enseña desde que se publica (<code>/api/guias/publicadas</code>).</Paso>
          <Paso n={9} titulo="Seguimiento">A las dos y a las seis semanas se mira en Analítica y en Search Console cómo va (bloque 13).</Paso>
        </div>
      </Seccion>

      <Seccion id="anatomia" n="04" titulo="Anatomía de una guía">
        <p className="agi-section-intro">El orden de los bloques, de arriba abajo. Es el mismo en todas, para que el lector y Google sepan siempre dónde está cada cosa.</p>
        <div className="agi-tabla-envoltura">
          <table className="agi-tabla">
            <thead><tr><th>Bloque</th><th>Qué lleva</th><th>Por qué</th></tr></thead>
            <tbody>
              <tr><td><strong>Hero</strong></td><td>Un solo H1 con la consulta dentro, y debajo <strong>la respuesta en dos o tres frases</strong>. Dificultad, minutos de lectura y fecha de última revisión.</td><td>Quien llega de Google decide en segundos si se queda. La respuesta va antes que cualquier adorno.</td></tr>
              <tr><td><strong>Índice</strong></td><td>Siempre el componente común <code>{"<GuiaIndice slug={SLUG} secciones={SECCIONES} />"}</code>, justo después del <code>{"</header>"}</code> de la guía: el camino de apartados con lo leído marcado, la marca «Lo he leído» al final de cada apartado (la pone el componente solo), el botón flotante con el progreso y el aviso para seguir donde se quedó el alumno. El progreso se guarda en su navegador y, si tiene cuenta, en Supabase (tabla <code>guia_lectura</code>, <code>scripts/create-guia-lectura.sql</code>), así que le sigue de un dispositivo a otro. Nunca un índice escrito a mano. Por eso cada sección lleva su <code>id</code>, igual que en <code>SECCIONES</code>, y su contenido dentro de <code>.gbc-gc</code>.</td><td>Deja saltar a lo que uno busca, y Google usa esos saltos para llevar al lector al punto exacto.</td></tr>
              <tr><td><strong>Secciones</strong></td><td>Cada una responde a una pregunta. H2 escrito como la pregunta o como su respuesta, nunca un rótulo vacío («Introducción», «Términos clave», «El problema») y con el nombre del tema cuando no quede forzado. <strong>Cada sección es un <code>{"<GuiaSeccion id n color rotulo titulo enUnaLinea>"}</code></strong>, nunca un <code>{"<section>"}</code> escrito a mano: el componente pone el <code>{"<h2>"}</code>, el color, el número y el cierre.</td><td>Google puede posicionar una sección suelta, no solo la página entera.</td></tr>
              <tr><td><strong>«En una línea»</strong></td><td>El resumen de la sección en una sola frase, en la prop <code>enUnaLinea</code>. <strong>Obligatorio en todas las secciones de contenido</strong>; solo se omite en la de preguntas frecuentes. Una frase completa, con el dato que importa, que se entienda sin haber leído la sección.</td><td>Es lo que se lleva quien lee en diagonal, y lo que el admin pidió destacar el 03-12-2026.</td></tr>
              <tr><td><strong>Pieza interactiva</strong></td><td>Dentro de la sección que explica, nunca como relleno entre dos. <strong>Siempre dentro de <code>{"<Practica titulo=\"…\">"}</code></strong> (<code>src/components/guias/Practica.tsx</code>): el bloque azul noche con su rótulo «Ejercicio práctico». Su CSS propio solo coloca lo de dentro, en piezas blancas; con <code>hoja</code>, todo el contenido va sobre una sola hoja blanca. Lo que quede suelto sobre el azul noche se escribe en claro.</td><td>Es lo que una guía tiene y un artículo no. Y retiene.</td></tr>
              <tr><td><strong>Anuncio 1</strong></td><td><strong>Obligatorio.</strong> Formato «compacto», un poco antes de la mitad de la guía y nunca antes de la segunda sección. Con su imagen y su botón.</td><td>Mucha gente no llega al final: si el único anuncio está abajo, la mayoría no lo ve nunca.</td></tr>
              <tr><td><strong>Riesgos</strong></td><td>Una sección propia con lo que puede salir mal.</td><td>Es contenido de dinero: callar los riesgos resta confianza al lector y a Google.</td></tr>
              <tr><td><strong>Preguntas frecuentes</strong></td><td><strong>Obligatorio.</strong> El último apartado de contenido: <code>titulo=&quot;Preguntas frecuentes sobre …&quot;</code>, sin «En una línea», con <strong>cinco como mínimo</strong>. Cada una es un <code>{"<h3>"}</code> escrito como se busca, y la respuesta va en la primera frase, visible sin pulsar nada.</td><td>Ahí se contestan las búsquedas largas que no dan para un apartado. Nueve guías publicadas no lo tenían (28-12-2026).</td></tr>
              <tr><td><strong>Anuncio 2</strong></td><td><strong>Obligatorio.</strong> Formato «tarjeta», el grande, después de todo el contenido y antes del quiz. De una pieza distinta a la del primero; si hay un curso del mismo tema exacto (la guía de fiscalidad y su curso), los dos pueden ser de ese curso, cada uno con su <code>titulo</code>.</td><td>Quien ha llegado hasta aquí es quien más probablemente quiere seguir.</td></tr>
              <tr><td><strong>Quiz</strong></td><td>Con cuenta. Sin sesión, la invitación a registrarse con el nombre del logro.</td><td>Es el paso de visitante a usuario registrado.</td></tr>
              <tr><td><strong>Cierre fijo</strong></td><td><code>GuiasRelacionadas</code> → interacciones → <code>Footer</code>.</td><td>Las relacionadas son el único enlace que unas guías reciben de otras.</td></tr>
            </tbody>
          </table>
        </div>
        <div className="agi-card agi-card--mono">
          {`<GuiaSeccion id="que-es" n={1} color="cielo" rotulo="Lo básico" titulo="Qué es … y quién está detrás" enUnaLinea="…">…</GuiaSeccion>`}<br />
          {`<GuiaAnuncio producto="…" variante="compacto" estado={…} />   {/* un poco antes de la mitad */}`}<br />
          {`…`}<br />
          {`<GuiaAnuncio producto="…" estado={…} />   {/* el grande, antes del quiz */}`}<br />
          {`<section id="quiz" className="gbc-section">…</section>`}<br />
          {`<GuiaFinal slug={SLUG}><GuideInteractions … /></GuiaFinal>   {/* cierre y recomendadas, justo tras el quiz */}`}<br />
          {`<Footer />`}
        </div>
        <div className="agi-card">
          <p className="agi-warning"><strong>Lo que Google lee es lo que sale del servidor.</strong> El texto que solo aparece al pulsar, girar una tarjeta o mover un control dentro de un componente de cliente puede no contar. La explicación completa va siempre escrita en la sección; la pieza interactiva la refuerza, no la sustituye.</p>
        </div>
      </Seccion>

      <Seccion id="escritura" n="05" titulo="Cómo se escribe">
        <div className="agi-card">
          <ul className="agi-list">
            <li><strong>La respuesta, primero.</strong> Cada sección abre con la respuesta y luego la desarrolla. Nada de «en este apartado veremos».</li>
            <li><strong>Para alguien listo que no sabe del tema.</strong> Frases cortas, un ejemplo con números en cuanto aparece una idea abstracta, y cada palabra técnica enlazada al diccionario la primera vez.</li>
            <li><strong>🔴 Enseñar la fuente, no solo citarla.</strong> Lo importante (el anuncio oficial, el dato del explorador, la tabla de DefiLlama, la cita de una persona) va con su captura real, sacada con la skill <code>capturas-guia</code>: tres como mínimo por guía. Es una de las piezas principales, no un adorno.</li>
            <li><strong>Algo propio en cada guía.</strong> Un cálculo, una comparación, un caso real, un dato verificado en cadena. Resumir lo que ya dicen otros no posiciona: Google lo dice así en su guía oficial.</li>
            <li><strong>Cifras con fuente y fecha</strong> en el propio texto («a noviembre de 2026, según…»). Una cifra sin fecha envejece en silencio. Se leen en la fuente primaria (la propia cadena, la documentación oficial) el día en que se escribe o se revisa la guía, y en la cabecera del <code>page.tsx</code> se apunta qué caduca y de dónde sale, para la siguiente revisión.</li>
            <li><strong>Sin promesas.</strong> Ni rentabilidades, ni «la mejor», ni «seguro». Se cuenta lo que es, lo que puede salir mal y para quién no es.</li>
            <li><strong>Sin relleno.</strong> No hay número mágico de palabras: Google no lo tiene. La guía dura lo que tarda en responder bien.</li>
            <li><strong>Sin emojis</strong> en títulos ni cuerpo. Los iconos, de Lucide.</li>
            <li><strong>Ángulo hispanohablante</strong>: euros, ejemplos y normativa que le sirvan a quien lee desde España o América.</li>
          </ul>
        </div>
      </Seccion>

      <Seccion id="anuncios" n="06" titulo="Anuncios internos">
        <div className="agi-card">
          <p>
            Son las llamadas a las piezas de pago dentro de una guía. Se hacen con un solo componente,{" "}
            <code>GuiaAnuncio</code> (<code>src/components/GuiaAnuncio.tsx</code>), para que todas las guías vendan con
            la misma voz y los mismos textos comprobados.
          </p>
          <div className="agi-card agi-card--mono">
            {`import GuiaAnuncio from "@/components/GuiaAnuncio";`}<br /><br />
            {`<GuiaAnuncio`}<br />
            {`  producto="diario"            // diario · portfolio · cursos · premium`}<br />
            {`  variante="compacto"          // compacto (a media guía) · tarjeta (al final, por defecto)`}<br />
            {`  estado={isPremium ? "premium" : isRegistered ? "cuenta" : "anonimo"}`}<br />
            {`/>`}
          </div>
        </div>

        <div className="agi-subsection">
          <h3 className="agi-subsection-title">Qué pieza encaja con cada tema</h3>
          <div className="agi-tabla-envoltura">
            <table className="agi-tabla">
              <thead><tr><th>Si la guía va de…</th><th>Se anuncia</th><th>Porque el lector se pregunta…</th></tr></thead>
              <tbody>
                <tr><td>Operar: trading, futuros, exchanges, gestión del riesgo</td><td><strong>Diario de Trading</strong> (<code>diario</code>)</td><td>«¿Y cómo sé si lo estoy haciendo bien?»</td></tr>
                <tr><td>Una criptomoneda o un proyecto concreto</td><td><strong>Portfolio Adelin</strong> (<code>portfolio</code>)</td><td>«¿Y tú qué compras?»</td></tr>
                <tr><td>Conceptos básicos: blockchain, wallets, seguridad</td><td><strong>Cursos</strong> (<code>cursos</code>)</td><td>«¿Por dónde sigo aprendiendo?»</td></tr>
                <tr><td>Temas transversales: fiscalidad, regulación</td><td><strong>Premium</strong> (<code>premium</code>)</td><td>«¿Qué más tiene esta academia?»</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="agi-subsection">
          <h3 className="agi-subsection-title">Las reglas</h3>
          <div className="agi-card">
            <ul className="agi-list">
              <li><strong>Nunca antes de la respuesta.</strong> El primero va, como pronto, después de la segunda sección. Ni en el hero ni justo debajo.</li>
              <li><strong>Dos como mínimo, en todas las guías</strong> (pedido por el admin el 13-11-2026): un «compacto» un poco antes de la mitad y una «tarjeta» al final, antes del quiz. Es por quien no lee el artículo entero. De piezas distintas, para no repetir el mismo mensaje.</li>
              <li><strong>Siempre con imagen y con un botón que se vea.</strong> Nada de franjas de una línea: el anuncio lleva su imagen, un titular y un botón que dice qué pasa al pulsarlo. La imagen la pone el componente: una pegatina del cuaderno por pieza (<code>{"public/anuncios/<pieza>-pegatina.webp"}</code>), sin texto ni cifras dentro. El anuncio es una franja del color fuerte de su pieza, entre dos apartados, con el titular, el precio y el botón: sin párrafo ni lista de ventajas.</li>
              <li><strong>Un tercero solo si la guía es muy larga</strong> (más de diez secciones), y nunca dos seguidos sin al menos dos secciones entre ellos.</li>
              <li><strong>El botón lleva a la ficha pública</strong> de la pieza, no al pago. La guía despierta el interés; la ficha explica y vende.</li>
              <li><strong>El precio, siempre a la vista.</strong> Nunca se esconde que es de pago. El componente lo saca de <code>PREMIUM_PRICE_EUR</code>.</li>
              <li><strong>A quien ya es Premium no se le vende</strong>: ve el mismo anuncio, pero con el botón que le abre su herramienta y «Incluido en tu Premium». El de Premium en sí no se le enseña. Lo decide el componente con <code>estado</code>.</li>
              <li><strong>Ni ventanas emergentes, ni barras que tapen el texto, ni cuentas atrás.</strong> Google penaliza lo que se interpone entre el lector y el contenido.</li>
              <li><strong>No se promete lo que la pieza no hace.</strong> Los textos del componente están comprobados contra el código. Para cambiarlos o añadir una ventaja, primero se abre la herramienta y se comprueba.</li>
              <li><strong>Nunca rentabilidades.</strong> El Portfolio enseña la cartera real, también lo que va en pérdidas; no se anuncia como una forma de ganar.</li>
            </ul>
          </div>
          <div className="agi-card">
            <p><strong>Además del componente</strong>, la mejor llamada es una frase dentro del propio texto, donde ya se habla del problema, con un enlace normal a la ficha: «…estas cuentas las hace solo el <em>Diario de Trading</em> de la academia». El ancla es el nombre de la pieza, nunca «pincha aquí».</p>
            <p className="agi-note">La guía del diario de trading tiene sus propias llamadas (<code>GuiaDiarioCta</code>), más grandes, porque la guía entera trata de lo que hace esa pieza. Es la excepción, no el modelo.</p>
          </div>
        </div>
      </Seccion>

      <Seccion id="interactivos" n="07" titulo="Piezas interactivas">
        <p className="agi-section-intro">Se elige la que ayuda a entender, no la que adorna. Las compartidas ya existen; las propias de un tema se crean dentro de la carpeta de la guía.</p>
        <div className="agi-components-grid">
          <div className="agi-comp-card">
            <div className="agi-comp-name">Quiz de la guía</div>
            <div className="agi-comp-desc">Un componente por guía (<code>Guide…Quiz.tsx</code>, en su carpeta). Cinco preguntas que obligan a haber entendido, no a recordar una palabra. Guarda la nota y, con todas acertadas, desbloquea el logro.</div>
            <div className="agi-comp-rule">Obligatorio. Con cinco preguntas, el logro pide 5 de 5.</div>
          </div>
          <div className="agi-comp-card">
            <div className="agi-comp-name">GuideFlipCards</div>
            <div className="agi-comp-desc">Tarjetas que se giran (rehechas el 30-11-2026): por delante, ficha de color con su número o aviso, el concepto y un gancho corto; por detrás, la idea en una frase y dos matices. Datos: <code>{"{ titulo, frente, idea, puntos: [a, b] }"}</code>, con <code>{"**así**"}</code> lo que va en negrita. <code>{'tipo="concepto" | "riesgo" | "paso"'}</code>.</div>
            <div className="agi-comp-rule">Textos cortos: la idea, 8-12 palabras; cada matiz, 15 como mucho. Nunca párrafos ni «Haz clic para girar».</div>
            <div className="agi-comp-rule">Lo importante va también en el texto: el reverso puede no leerlo Google.</div>
          </div>
          <div className="agi-comp-card">
            <div className="agi-comp-name">GuideSpotlightCards</div>
            <div className="agi-comp-desc">Tarjetas con foco al pasar el ratón, para listas cortas de usos, actores o características.</div>
            <div className="agi-comp-rule">De tres a seis tarjetas. Con más, una tabla.</div>
          </div>
          <div className="agi-comp-card">
            <div className="agi-comp-name">GuideHeroStats · GuideAnimatedStat</div>
            <div className="agi-comp-desc">Cifras destacadas, en el hero o dentro de una sección. Cada cifra, con su fuente y su fecha cerca.</div>
            <div className="agi-comp-rule">Solo cifras que se puedan sostener dentro de un año, o con su fecha bien visible.</div>
          </div>
          <div className="agi-comp-card">
            <div className="agi-comp-name">Gráficas (Recharts)</div>
            <div className="agi-comp-desc">Línea, barras o área. Si los datos son reales, con su fuente; si son un ejemplo, se dice: «datos orientativos».</div>
            <div className="agi-comp-rule">Un solo eje y una idea por gráfica.</div>
          </div>
          <div className="agi-comp-card">
            <div className="agi-comp-name">Calculadora o simulador propio</div>
            <div className="agi-comp-desc">Cuando el tema tiene una cuenta que el lector querría hacer con sus números (como <code>GuideDiarioCalc</code>). Es lo que más diferencia una guía de las de la competencia.</div>
            <div className="agi-comp-rule">Solo si la cuenta es útil de verdad. El resultado se explica en texto debajo.</div>
          </div>
          <div className="agi-comp-card">
            <div className="agi-comp-name">GuideVideoEmbed</div>
            <div className="agi-comp-desc">Un vídeo del canal, en modo de privacidad mejorada. Se carga solo al pulsar.</div>
            <div className="agi-comp-rule">Solo vídeos propios que traten justo ese tema.</div>
          </div>
        </div>
        <div className="agi-card">
          <p>Librerías instaladas: <strong>Recharts</strong> (gráficas), <strong>Framer Motion</strong> (animaciones de entrada) y <strong>Lucide</strong> (iconos). No se añade una dependencia para una sola guía sin preguntarlo antes.</p>
        </div>
      </Seccion>

      <Seccion id="cuenta" n="08" titulo="Cuenta, quiz y logro">
        <div className="agi-card">
          <p><strong>Toda guía se lee entera sin cuenta ni pago</strong>, piezas interactivas incluidas. Es lo mismo que ve Google, que entra sin sesión.</p>
          <ul className="agi-list">
            <li><strong>Lo único que pide cuenta gratuita es el quiz</strong>: guarda la nota y da el logro, y para eso hay que saber de quién es.</li>
            <li>En el <code>page.tsx</code>: <code>{"{isRegistered ? <GuideXxxQuiz /> : <GuideQuizCuenta slug={SLUG} />}"}</code> dentro de <code>section#quiz</code>. Nada más depende de la sesión, salvo el <code>estado</code> de los mini anuncios.</li>
            <li><code>GuideQuizCuenta</code> invita a registrarse con el nombre del logro y devuelve a la guía después.</li>
          </ul>
        </div>
        <div className="agi-card">
          <ul className="agi-list">
            <li>La nota se guarda en <code>guide_quiz_completions</code> por <code>/api/guide-quiz-completion</code>, que valida el <code>slug</code> contra <code>GUIDES</code>.</li>
            <li>El logro se define en el código: campos <code>badge</code> (nombre) y <code>badgeId</code> (<code>guide-[tema]</code>) de la guía en <code>GUIDES</code>. Aparece solo en Logros.</li>
            <li>Se desbloquea al acertar el quiz entero: el quiz llama a <code>saveGuideBadge(badgeId)</code>, que lo guarda en <code>user_badges</code> y lanza el aviso.</li>
          </ul>
        </div>
      </Seccion>

      <Seccion id="tecnica" n="09" titulo="Arquitectura técnica">
        <div className="agi-card">
          <p className="agi-warning"><strong>Una guía es código, no una fila en la base de datos.</strong> Cada guía es un componente propio en <code>src/app/guias/[slug]/</code>, y el catálogo es el array <code>GUIDES</code> de <code>src/lib/guides.ts</code>. Publicar no toca Supabase.</p>
          <div className="agi-code-row"><span className="agi-code-path">src/app/guias/[slug]/page.tsx</span><span>La guía. Componente de servidor.</span></div>
          <div className="agi-code-row"><span className="agi-code-path">src/app/guias/[slug]/[slug].css</span><span>Sus estilos propios. <strong>Nunca</strong> en <code>guias.css</code> ni en <code>globals.css</code>.</span></div>
          <div className="agi-code-row"><span className="agi-code-path">src/app/guias/[slug]/Guide…Quiz.tsx</span><span>Su quiz y sus piezas propias.</span></div>
          <div className="agi-code-row"><span className="agi-code-path">src/app/guias/guias.css</span><span>Solo lo que comparten todas (<code>gbc-</code>, <code>gan-</code>).</span></div>
          <div className="agi-code-row"><span className="agi-code-path">public/guias/[slug].webp</span><span>La portada: WebP, 1.600 px de ancho, calidad 82.</span></div>
          <div className="agi-code-row"><span className="agi-code-path">src/lib/guides.ts</span><span>El alta: primero en <code>BORRADORES</code>; tras publicarla el admin, al final de <code>GUIDES</code>.</span></div>
        </div>
        <div className="agi-card agi-card--mono">
          <div className="agi-table-def">
            <div className="agi-table-name">GuideMeta · campos de GUIDES</div>
            <div className="agi-table-fields">slug · title · shortTitle · description · difficulty (básico | intermedio | avanzado) · sections · badge · badgeId · readTime · color · topics[] · tags[] · muro (null: se lee entera) · portada · imagenPropia?</div>
          </div>
        </div>
        <div className="agi-card">
          <p>De <code>GUIDES</code> sale todo lo demás, solo: el listado <code>/guias</code>, la portada, el sitemap, las guías relacionadas, los logros y la validación de las rutas del quiz.</p>
          <p>En Supabase solo hay <strong>lo que hace cada usuario</strong>, y se llena solo: <code>guide_likes</code>, <code>guide_saves</code>, <code>guide_shares</code>, <code>guide_quiz_completions</code> y <code>user_badges</code>. Las visitas las cuenta la medición de toda la web; la guía no añade nada para eso.</p>
        </div>
      </Seccion>

      <Seccion id="diseno" n="10" titulo="Diseño">
        <div className="agi-card">
          <p><strong>Todas las guías comparten un solo diseño, «Capítulos a color»</strong> (elegido por el admin en diciembre de 2026). Sale de un único sitio, <code>src/app/guias/guias.css</code>, y de las piezas de <code>src/components/guias/</code>: un cambio ahí cambia todas las guías a la vez, y una guía nueva lo hereda sola. El <code>[slug].css</code> de cada guía solo coloca lo de dentro de sus propias gráficas y ejercicios.</p>
          <p>Es un diseño recto y limpio: <strong>sin texto inclinado ni escrito a mano, sin rotulador ni trazos dibujados, sin cantos gruesos ni brillos</strong>. Lo importante de un párrafo se marca con <code>{"<strong>"}</code>.</p>
        </div>
        <div className="agi-palette agi-palette--4col">
          <div className="agi-swatch" style={{ "--muestra": "#1d1b33" } as React.CSSProperties}>
            <span className="agi-swatch-name">Azul noche</span>
            <span className="agi-swatch-var">--noche · --noche-2</span>
            <span className="agi-swatch-use">La cabecera, el índice, los ejercicios, la cabecera de las tablas y el cierre.</span>
          </div>
          <div className="agi-swatch" style={{ "--muestra": "#5642d6" } as React.CSSProperties}>
            <span className="agi-swatch-name">Violeta</span>
            <span className="agi-swatch-var">--violeta</span>
            <span className="agi-swatch-use">Enlaces, la opción elegida, los deslizadores y el quiz.</span>
          </div>
          <div className="agi-swatch" style={{ "--muestra": "var(--amarillo)" } as React.CSSProperties}>
            <span className="agi-swatch-name">Amarillo</span>
            <span className="agi-swatch-var">--amarillo</span>
            <span className="agi-swatch-use">La segunda parte del titular, el botón principal y lo ya leído.</span>
          </div>
          <div className="agi-swatch" style={{ "--muestra": "linear-gradient(90deg, #0f7490 20%, #5642d6 20% 40%, #137a52 40% 60%, #b04a08 60% 80%, #b8334b 80%)" } as React.CSSProperties}>
            <span className="agi-swatch-name">Los cinco de los apartados</span>
            <span className="agi-swatch-var">cielo · lila · menta · amarillo · coral</span>
            <span className="agi-swatch-use">La cabecera de cada apartado y su «En una línea». El coral, solo para riesgos.</span>
          </div>
        </div>
        <div className="agi-card">
          <ul className="agi-list">
            <li><strong>Base</strong>: todo cuelga de <code>.gbc-wrap</code>. Las piezas comunes están en <code>src/app/guias/guias.css</code>; lo propio de cada guía, en su <code>[slug].css</code> con su prefijo.</li>
            <li><strong>Cabecera</strong>: sin antetítulo. El H1 en dos partes, la segunda en amarillo (<code>gbc-hero-gold</code>); la respuesta (<code>gbc-respuesta</code>), la fecha de revisión (<code>gbc-revisado</code>) y, si las hay, las cifras (<code>GuideHeroStats</code>). <strong>El texto ocupa todo el ancho</strong>, sin huecos a la derecha. Las dos partes del titular se leen seguidas: si la primera no acaba en «?», la segunda empieza en minúscula o va tras dos puntos.</li>
            <li><strong>Índice</strong>: <code>GuiaIndice</code>, justo después del <code>{"</header>"}</code>. El nivel, los minutos y el logro los lee de <code>guides.ts</code>.</li>
            <li><strong>El apartado: <code>{"<GuiaSeccion>"}</code></strong> (<code>src/components/guias/GuiaSeccion.tsx</code>). Una tarjeta blanca con la cabecera a color. También el glosario y las preguntas. Sus reglas:
              <ul className="agi-list">
                <li><strong>Un color por apartado</strong> (<code>cielo</code>, <code>lila</code>, <code>menta</code>, <code>amarillo</code>, <code>coral</code>): dos seguidos nunca llevan el mismo, y <code>coral</code> se guarda para el de riesgos.</li>
                <li><strong>El número</strong> (<code>n</code>), empezando por 1 y sin contar el quiz.</li>
                <li><strong>«En una línea»</strong>: la conclusión del apartado, en un bloque de su color.</li>
                <li><strong>Pegatinas: solo si el admin las pide</strong> (27-12-2026; antes eran obligatorias entre 2 y 4). De una guía nueva se le entrega solo el prompt de la portada, con el logo; ni pegatinas, ni historias, ni hilos sin que los pida. Si las hay, van en la cabecera del apartado, con la prop <code>pegatina</code>, ligadas a lo que cuenta y nunca en uno de riesgos, errores, dinero o con el descargo.</li>
              </ul>
            </li>
            <li><strong>Avisos y notas: <code>{"<GuiaNota>"}</code></strong> (<code>src/components/guias/GuiaNota.tsx</code>): un bloque en pastel, justo debajo del párrafo que comenta y a todo el ancho. Amarillo una nota o un dato, coral un riesgo o un error, menta lo que está bien. El descargo es siempre <code>DisclaimerRiesgo</code>.</li>
            <li><strong>Listas de datos: <code>{"<PanelDatos color rotulo titulo>"}</code></strong> (<code>src/components/guias/PanelDatos.tsx</code>). La hoja es blanca, así que ninguna lista va en tarjetas blancas sueltas, que se camuflan.</li>
            <li><strong>Tarjetas en pastel, cada una de un color</strong> (pedido por el admin el 03-12-2026): la lista lleva la clase <code>gbc-pasteles</code>, que da a cada tarjeta su terna <code>--c</code>, <code>--c-o</code> y <code>--c-s</code>; la tarjeta se pinta con <code>var(--c-s)</code>.</li>
            <li><strong>Ejercicios: <code>{"<Practica titulo>"}</code></strong>, el bloque azul noche. Con <code>hoja</code>, el contenido va sobre una hoja blanca.</li>
            <li><strong>Tablas y gráficas</strong>: la tabla, en <code>gbc-tabla-caja</code>, con su desplazamiento lateral propio. Las gráficas, en <code>gbc-chart-wrap</code>, con los hex de la paleta (Recharts no entiende <code>var()</code> en todos sus props).</li>
            <li><strong>Botones: <code>{"<BotonGuia>"}</code></strong> (<code>src/components/guias/BotonGuia.tsx</code>): amarillo el principal, y <code>{'tipo="opcion"'}</code>, <code>noche</code> o <code>linea</code>. Un conmutador («Bitcoin | Monero») son botones <code>opcion</code> con <code>aria-pressed</code>. Uno principal por bloque.</li>
            <li><strong>Letra</strong>: nada por debajo de 15 px. El color <code>-o</code> es para texto sobre pastel; sobre azul noche, blanco.</li>
            <li><strong>Cifras</strong>: en la letra de titulares, con números tabulares. Verde y rojo (<code>--sube</code>, <code>--baja</code>) <strong>solo en cifras con signo</strong>.</li>
            <li><strong>Otras piezas comunes</strong>: <code>GuideFlipCards</code> (tarjetas que giran), <code>GuideSpotlightCards</code>, <code>GuiaCaptura</code>, <code>GuiaCita</code>, <code>GuiaAnuncio</code>, <code>GuiaFinal</code> y <code>GuiasRelacionadas</code>.</li>
            <li><strong>Piezas comunes, nunca copiadas</strong> (pedido por el admin el 30-11-2026): lo que se repite en las guías es un componente o una regla de <code>guias.css</code>. Si una guía nueva necesita algo que otra ya tiene, se saca a común en vez de copiarlo.</li>
            <li><strong>Sonidos</strong> (<code>src/lib/sonidos.ts</code>): los botones hacen su clic solos y las tarjetas suenan al girar. El quiz suena <code>acierto</code> o <code>fallo</code> al comprobar, y <code>logro</code> con el confeti al acertarlo entero. Nada suena sin que la persona haga algo.</li>
            <li><strong>Nada anclado arriba</strong>: lo único que acompaña al bajar es el botón flotante de <code>GuiaIndice</code>, abajo a la derecha, con el progreso de lectura (pedido por el admin el 30-11-2026).</li>
            <li><strong>Nada de etiquetas «Gratis»</strong> (30-11-2026): todas las guías son gratuitas.</li>
            <li><strong>El quiz y su logro</strong> (30-11-2026): empieza directamente con el quiz, sin título a la vista (el <code>&lt;h2&gt;</code> va con <code>sr-only</code>). <strong>Cada guía nueva añade su icono</strong> en <code>GUIDE_BADGE_ICON_BY_SLUG</code> (<code>src/lib/logros.tsx</code>), y el icono tiene que decir lo que dice el nombre del logro: nunca el trofeo genérico.</li>
            <li><strong>Móvil</strong>: se comprueba a 360 px. Tablas y gráficas con su propio desplazamiento lateral; la página nunca se desborda.</li>
            <li><strong>Movimiento</strong>: nada que parpadee y siempre con su <code>prefers-reduced-motion</code>. Las cifras que cuentan salen ya escritas en el HTML.</li>
            <li><strong>Sin emojis</strong>, sin negro puro, sin dorados ni brillos.</li>
          </ul>
        </div>
        <div className="agi-card">
          <div className="agi-diff-row"><span className="agi-diff-badge agi-diff--basic">Básico</span><span>Primera vez que se toca el tema.</span></div>
          <div className="agi-diff-row"><span className="agi-diff-badge agi-diff--intermediate">Intermedio</span><span>Pide haber leído las básicas o tener nociones.</span></div>
          <div className="agi-diff-row"><span className="agi-diff-badge agi-diff--advanced">Avanzado</span><span>Conceptos técnicos a fondo.</span></div>
        </div>
      </Seccion>

      <Seccion id="seo" n="11" titulo="El SEO que lleva puesto">
        <div className="agi-card">
          <p>Una guía es un componente propio, así que nada se pone solo. Estas cuatro cosas van a mano en cada guía, y <code>npm run check</code> cancela el <code>push</code> si falta alguna de las tres primeras. <strong>Todo lo demás de SEO</strong> (cómo clasifica Google, el método, los datos estructurados, lo prohibido) está en <Link href="/admin/seo-instrucciones">SEO</Link>.</p>
        </div>
        <div className="agi-card agi-card--mono">
          <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>
{`export const metadata = metadatosGuia("tu-slug", {  // src/lib/redes.ts: pone la portada al compartir
  alternates: { canonical: "/guias/tu-slug" },   // 1 · relativa, y nunca en un layout
  title: "…",                                     // 4 · la consulta delante, 48 caracteres
  description: "…",                               //     160 caracteres
  openGraph: { title: "…", description: "…", type: "article" },
});

<GuideBreadcrumbJsonLd slug={SLUG} />             // 2 · Article + migas, dentro del return`}
          </pre>
        </div>
        <div className="agi-card">
          <ul className="agi-list">
            <li><strong>1 · Canónica</strong> en su <code>metadata</code>, en ruta relativa. Jamás en un <code>layout.tsx</code>: la heredarían todas las rutas hijas.</li>
            <li><strong>2 · <code>GuideBreadcrumbJsonLd</code></strong>: emite el <code>Article</code> y las migas. El nombre lo saca de <code>GUIDES</code>, que es el que se ve en <code>/guias</code>: el dato estructurado tiene que coincidir con lo visible.</li>
            <li><strong>3 · El alta en <code>guides.ts</code></strong> (<code>BORRADORES</code>, y después <code>GUIDES</code>): el sitemap sale de ahí, no de la carpeta. Sin su entrada, la guía es invisible para Google.</li>
            <li><strong>4 · Título y descripción</strong>: el layout añade « | AdelinBTC» (12 caracteres), así que al título le quedan 48 antes de que Google lo corte en una pantalla normal. La consulta, delante.</li>
          </ul>
        </div>
      </Seccion>

      <Seccion id="checklist" n="12" titulo="Lista de cierre">
        <div className="agi-checklist">
          <Punto>🔴 <strong>Lista de búsquedas reales</strong> en <code>scripts/busquedas-guias.json</code>: ocho como mínimo, cada una con el apartado o la pregunta que la contesta</Punto>
          <Punto><strong>Preguntas frecuentes</strong>: cinco como mínimo, escritas como se buscan y contestadas en la primera frase</Punto>
          <Punto><strong>Ninguna frase entre comillas sin su fuente</strong>: una cita que no se encuentra en el original se quita</Punto>
          <Punto><strong>Fecha de revisión</strong> igual en la página («Revisada el…») y en <code>revisadaEl</code> de <code>guides.ts</code>: va al mapa del sitio y le dice a Google que vuelva a leerla. Se cambia solo cuando cambia el contenido</Punto>
          <Punto><strong>Consulta principal</strong> decidida y resultados de Google revisados antes de escribir</Punto>
          <Punto>Slug corto y descriptivo, y comprobado contra los <code>Disallow</code> de <code>robots.ts</code></Punto>
          <Punto><strong>Respuesta en el primer párrafo</strong>, con la consulta en el H1</Punto>
          <Punto>Cada H2 es una pregunta o su respuesta; un solo H1</Punto>
          <Punto>Cada sección es un <code>GuiaSeccion</code> con su color (sin repetir el de la anterior) y su <strong>«En una línea»</strong></Punto>
          <Punto>Pegatinas, solo si el admin las ha pedido</Punto>
          <Punto>Listas de datos en <code>PanelDatos</code>, tarjetas con <code>gbc-pasteles</code> (ninguna en blanco puro) e interactivos en <code>Practica</code></Punto>
          <Punto>Al menos <strong>una cosa propia</strong> que no esté en los primeros resultados</Punto>
          <Punto><strong>🔴 Capturas reales de las fuentes clave, tres como mínimo</strong> (skill <code>capturas-guia</code>, con <code>GuiaCaptura</code>): el aviso oficial, el explorador, el dato de DefiLlama. Sin ellas la guía no está terminada, y <code>npm run check</code> no la deja subir</Punto>
          <Punto>Cada cifra con su <strong>fuente y su fecha</strong>, releída en la fuente primaria; sección de riesgos escrita, con cifras</Punto>
          <Punto><strong>Términos técnicos enlazados al diccionario</strong> en su primera aparición; los que faltaban, creados</Punto>
          <Punto>Enlaces a otras guías donde el texto ya las menciona, con destino comprobado</Punto>
          <Punto><strong>Dos anuncios</strong>: uno compacto antes de la mitad y la tarjeta antes del quiz, de piezas distintas, ninguno antes de la segunda sección</Punto>
          <Punto>Quiz de cinco preguntas, envuelto con <code>GuideQuizCuenta</code> para quien no tiene sesión</Punto>
          <Punto>Logro con nombre y <code>badgeId</code> <code>guide-[tema]</code></Punto>
          <Punto>Su <code>[slug].css</code> propio; nada nuevo en <code>guias.css</code> ni en <code>globals.css</code></Punto>
          <Punto>Portada del cuaderno en <code>public/guias/[slug]-cuaderno.webp</code> y su ruta en <code>portada</code>: la antigua 3D naranja no vale</Punto>
          <Punto>Cierre fijo: <code>GuiasRelacionadas</code> → interacciones → <code>Footer</code></Punto>
          <Punto>Canónica, <code>GuideBreadcrumbJsonLd</code>, título de 48 y descripción de 160</Punto>
          <Punto>Lo esencial está en el HTML del servidor, no solo dentro de una pieza interactiva</Punto>
          <Punto>Probada sin sesión (se lee entera, el quiz pide cuenta) y con sesión (el quiz guarda)</Punto>
          <Punto><code>npm run check &amp;&amp; npx tsc --noEmit</code> en verde</Punto>
          <Punto><strong>Auditoría SEO hecha</strong> entera (Fases 0 a 17), con su informe</Punto>
          <Punto>Dada de alta en <code>BORRADORES</code>, con <code>lista</code>, <code>consulta</code> y <code>auditada</code>. <strong>La publica el admin</strong> desde Acciones</Punto>
        </div>
      </Seccion>

      <Seccion id="despues" n="13" titulo="Después de publicar">
        <div className="agi-card">
          <p><strong>Qué mirar, y cuándo.</strong> Google tarda: lo normal es que una guía nueva se mueva durante semanas.</p>
          <ul className="agi-list">
            <li><strong>A los dos o tres días</strong>: que está indexada (Search Console, Inspección de URL).</li>
            <li><strong>A las dos semanas</strong>: en <Link href="/admin">Analítica</Link>, sus visitas en «Páginas más vistas» y en «Páginas de entrada», y de qué canal llegan.</li>
            <li><strong>A las seis semanas</strong>: en Search Console, con qué consultas aparece y en qué posición. Si sale entre los puestos 5 y 20 para una consulta, se refuerza la sección que la responde. Y las consultas nuevas que aparezcan se añaden a su lista de búsquedas y se contestan.</li>
            <li><strong>Cada seis meses</strong>, o cuando cambie el proyecto o la norma: se revisan las cifras y se actualiza la fecha de revisión solo si se ha cambiado algo de verdad.</li>
          </ul>
        </div>
        <div className="agi-card">
          <p><strong>Qué se toca para cada cambio:</strong></p>
          <ul className="agi-list">
            <li><strong>Título, descripción, dificultad, minutos, temas</strong>: su objeto en <code>GUIDES</code>.</li>
            <li><strong>Contenido o piezas</strong>: su <code>page.tsx</code> y sus componentes. Reescribir media guía es publicar otra página en la misma URL: se vuelve a ofrecer la auditoría SEO.</li>
            <li><strong>Portada</strong>: el archivo en <code>public/guias/</code> y el campo <code>portada</code>.</li>
            <li><strong>Retirar una guía</strong>: si aún está en <code>BORRADORES</code>, «Volver a borrador» en Acciones. Si ya está en <code>GUIDES</code>, se quita de <code>GUIDES</code> y se borra su carpeta entera. Si Google ya la conocía, su URL se da de alta en <code>src/lib/retiradas.ts</code> para que responda 410.</li>
          </ul>
          <p className="agi-note">No hay panel para editar guías: se gestionan en el código. Las cifras de uso (me gusta, guardados, compartidos y notas del quiz) están en Supabase, por <code>guide_slug</code>.</p>
        </div>
      </Seccion>

      <Seccion id="revision" n="14" titulo="Revisar una guía a fondo">
        <p className="agi-section-intro">El método con el que se rehízo la guía de Cardano el 03-12-2026, que el admin fijó como listón. Se aplica a cada borrador antes de publicarlo y a cada guía publicada cuando le toca revisión. El modelo es <code>src/app/guias/cardano/</code>.</p>
        <div className="agi-steps">
          <Paso n={1} titulo="Releer las reglas de hoy, no las del día en que se escribió">Este panel, el de SEO y <code>AUDITORIA-SEO.md</code>, enteros. Después, la guía pieza a pieza contra ellos: un borrador auditado antes de una regla nueva no la cumple.</Paso>
          <Paso n={2} titulo="Hacer la hoja de datos, y sacar sus capturas">Se lista cada cifra, fecha y afirmación comprobable de la guía y se vuelve a leer, una a una, en su fuente primaria: la propia cadena (su explorador o su API pública), la documentación oficial, CoinGecko para precio y puesto, DefiLlama para el dinero en aplicaciones, la consulta de la DGT para lo fiscal. Lo que sostiene un cálculo se contrasta por dos vías. Lo que no se pueda comprobar se quita o se dice que es una estimación. <strong>Y de las fuentes que sostienen lo más importante se sacan capturas reales</strong> con la skill <code>capturas-guia</code> (tres como mínimo) y se colocan en la guía con <code>GuiaCaptura</code>: una de las claves principales de una guía, decidida por el admin el 19-12-2026 tras olvidarse en cinco guías seguidas.</Paso>
          <Paso n={3} titulo="Leer a los rivales y apuntar lo que callan">Primero, <code>npm run busquedas</code>: se lee la guía con esa lista delante y se marca qué contesta de verdad y qué solo menciona. Después, los cinco primeros resultados en español para la consulta. La lista de lo que ninguno cuenta es el temario de lo que la guía añade.</Paso>
          <Paso n={4} titulo="Rehacer la estructura">La respuesta arriba; una pregunta por sección; el paso a paso de lo que el lector va a hacer; «desde España» con Hacienda cuando hay dinero de por medio; los riesgos con sus cifras; y las preguntas frecuentes, visibles, al final.</Paso>
          <Paso n={5} titulo="Poner la cuenta que nadie hace">Un cálculo propio con los datos de la hoja, con su ejemplo en números. Todo rendimiento va con lo que lo recorta: la emisión que lo paga, la comisión y el precio. La calculadora parte de las mismas cifras que el texto.</Paso>
          <Paso n={6} titulo="Pasar el diccionario">Se enlazan los términos que existen y los que faltan se crean como ficha detallada, cada una con dos enlaces entrantes desde fichas que ya la nombran. Los que se explican en la propia frase se le listan al admin como candidatos.</Paso>
          <Paso n={7} titulo="Vestirla con las piezas comunes"><code>GuiaSeccion</code> en cada sección, <code>PanelDatos</code> y <code>gbc-pasteles</code> para los datos, <code>Practica</code> para lo que se toca, <code>GuiaNota</code> para los avisos y <code>{"<strong>"}</code> sobre lo importante. Y su imagen: <strong>si el campo <code>portada</code> no acaba en <code>-cuaderno.webp</code>, es la miniatura antigua (3D naranja) y la guía no está lista</strong>. En la misma revisión se le da al admin el prompt de la portada del cuaderno (<code>ESTILO.md</code>), con el logo del proyecto en PNG; nunca se da por terminada con la portada vieja (pasó con Chainlink el 06-12-2026).</Paso>
          <Paso n={8} titulo="Poner al día lo que cuelga del texto">El quiz (que pregunte por las cifras nuevas), las constantes de las piezas interactivas, y en el catálogo: secciones, minutos, descripción, temas y <code>auditada</code>. En la cabecera del <code>page.tsx</code>, qué caduca y de dónde sale cada cifra.</Paso>
          <Paso n={9} titulo="Auditar y cerrar">Las Fases 0 a 17, los tres guardarraíles al final, <code>check:seo</code> también sobre cada ficha nueva, y <code>TAREAS.md</code> al día.</Paso>
          <Paso n={10} titulo="Contárselo al admin sin adornos">Qué estaba mal y cómo queda, qué no se pudo comprobar, qué se dejó fuera y por qué, y qué le toca a él: desplegar y publicar. No se le pide que escriba nada.</Paso>
        </div>
      </Seccion>
      </div>
      </div>
    </>
  );
}
