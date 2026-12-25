/**
 * El índice de las páginas de instrucciones (/admin/guias-instrucciones y
 * /admin/seo-instrucciones): va en la franja de arriba y salta a cada bloque.
 * Los textos y los destinos los pone cada página.
 */
export default function IndiceApuntes({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <nav className="agi-indice" aria-label="Índice">
      <ol>
        {items.map(([id, texto], i) => (
          <li key={id}>
            <a href={`#${id}`}><span>{i + 1}</span> {texto}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
