/**
 * El sorteo de las preguntas de un examen.
 *
 * Antes se barajaba el banco entero y se cogían las primeras. Con eso, un
 * examen final podía salir sin una sola pregunta de un módulo, y dos alumnos
 * hacían exámenes de pesos muy distintos. Ahora las preguntas **se reparten
 * por grupos** y, dentro de cada grupo, salen al azar:
 *
 *  · En el examen de un módulo, un grupo por lección, todas con el mismo peso:
 *    sale algo de cada una.
 *  · En el examen final, un grupo por módulo, con el peso de sus lecciones: un
 *    módulo de cuatro lecciones aporta más que uno de tres.
 *  · Al repetir un examen, dentro de cada grupo salen primero las preguntas
 *    que no estaban en el intento anterior (`vistas`).
 *
 * El cupo de cada grupo se calcula por restos mayores y nunca pasa de las
 * preguntas que el grupo tiene: lo que un grupo no puede dar lo dan los demás.
 *
 * Función pura, sin importar nada de la web a propósito: el azar le llega por
 * `barajar`, y así se puede probar sola. Quién es cada grupo lo decide
 * `abrirIntento` (cursos-examen.ts).
 */
export function sortear<T extends { id: string }>(
  banco: T[],
  cuantas: number,
  { grupoDe, peso = () => 1, vistas, barajar }: {
    /** A qué grupo pertenece una pregunta: su lección o su módulo. */
    grupoDe: (pregunta: T) => string;
    /** Cuánto pesa un grupo en el reparto. Sin él, todos igual. */
    peso?: (grupo: string) => number;
    /** Las preguntas del intento anterior: salen las últimas de su grupo. */
    vistas?: ReadonlySet<string>;
    barajar: <U>(lista: U[]) => U[];
  },
): T[] {
  const total = Math.max(0, Math.min(cuantas, banco.length));

  // Por grupos; dentro de cada uno, al azar y con las no vistas delante.
  const porGrupo = new Map<string, T[]>();
  for (const p of barajar(banco)) {
    const g = grupoDe(p);
    const lista = porGrupo.get(g);
    if (lista) lista.push(p);
    else porGrupo.set(g, [p]);
  }
  // El orden de los grupos también es al azar: es el que deshace los empates.
  const grupos = barajar([...porGrupo]).map(([clave, lista]) => ({
    lista: vistas ? [...lista.filter((p) => !vistas.has(p.id)), ...lista.filter((p) => vistas.has(p.id))] : lista,
    peso: Math.max(0, peso(clave)),
    ideal: 0,
    cupo: 0,
  }));

  const pesoTotal = grupos.reduce((t, g) => t + g.peso, 0);
  let quedan = total;
  for (const g of grupos) {
    g.ideal = pesoTotal > 0 ? (total * g.peso) / pesoTotal : total / grupos.length;
    g.cupo = Math.min(g.lista.length, Math.floor(g.ideal));
    quedan -= g.cupo;
  }
  // Lo que falta: primero a los restos mayores y, después, a quien le quede sitio.
  const porResto = [...grupos].sort((a, b) => (b.ideal - Math.floor(b.ideal)) - (a.ideal - Math.floor(a.ideal)));
  while (quedan > 0) {
    let repartido = false;
    for (const g of porResto) {
      if (quedan === 0) break;
      if (g.cupo < g.lista.length) {
        g.cupo += 1;
        quedan -= 1;
        repartido = true;
      }
    }
    if (!repartido) break;
  }

  return barajar(grupos.flatMap((g) => g.lista.slice(0, g.cupo)));
}
