// Cada tipo de bloque del contenido se renderiza aquí.
// Estos componentes usan clases Tailwind + tokens del sistema de diseño.
// Color: escala `primary-*`. Tipografía: escala `text-h2/h3/small` + cuerpo
// heredado (16px / 1.6 / 400) definido en index.css.

function Heading({ id, children }) {
  return (
    <h2 id={id} className="mb-5 text-h2 tracking-tight">
      {children}
    </h2>
  );
}

const section = ({ block }) => (
  <section>
    {block.heading && <Heading id={block.id}>{block.heading}</Heading>}
    {block.body && <p className="max-w-2xl text-ink-2">{block.body}</p>}
  </section>
);

const paragraph = ({ block }) => (
  <p className="mt-4 max-w-2xl text-ink-2">{block.body}</p>
);

const list = ({ block }) => (
  <div className="my-4 max-w-2xl">
    {block.title && (
      <p className="mb-2 font-semibold text-ink">{block.title}</p>
    )}
    {/* Lista real con viñeta redonda (disc). Marcador en azul suave;
        espacio entre bullet y texto (pl) y entre items (space-y). */}
    <ul className="list-disc space-y-2 pl-5 text-ink-2 marker:text-primary-400">
      {block.items.map((it, i) => (
        <li key={i} className="pl-1.5">
          {it}
        </li>
      ))}
    </ul>
  </div>
);

const callout = ({ block }) => {
  const tones = {
    info: "border-primary-500 bg-primary-50/60",
    warn: "border-[#d9822b] bg-[#fdf6ee]",
    ok: "border-[#1a9d6e] bg-[#eefaf4]",
  };
  const ctTone = {
    info: "text-primary-600",
    warn: "text-[#d9822b]",
    ok: "text-[#1a9d6e]",
  };
  const v = block.variant || "info";
  return (
    <div
      id={block.id}
      className={`my-6 max-w-2xl rounded-r-xl border-l-[3px] px-5 py-4 ${tones[v]}`}
    >
      {block.title && (
        <p className={`mb-1.5 font-mono text-small uppercase tracking-widest ${ctTone[v]}`}>
          {block.title}
        </p>
      )}
      <p className="text-ink-2">{block.body}</p>
    </div>
  );
};

const steps = ({ block, Icons }) => {
  const Arrow = (Icons && Icons.ArrowUpRight) || (() => null);
  return (
    <div className="my-5 flex flex-col gap-3">
      {block.items.map((s, i) => (
        <div key={i} className="flex items-start gap-4 rounded-xl border border-line px-5 py-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary-50 font-mono text-small font-semibold text-primary-600">
            {i + 1}
          </span>
          <div className="min-w-0">
            <h5 className="font-semibold">{s.title}</h5>
            <p className="mt-0.5 text-ink-2">{s.desc}</p>
            {s.href && (
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-primary-200 bg-white px-3 py-1.5 text-small font-medium text-primary-600 transition hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              >
                Abrir arquetipo
                <Arrow className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const example = ({ block }) => (
  <div className="my-5 max-w-2xl overflow-hidden rounded-xl border border-line">
    <div className="border-b border-line bg-gray-50 px-4 py-2.5 font-mono text-small uppercase tracking-wider text-ink-3">
      {block.label || "Ejemplo"}
    </div>
    <div className="px-5 py-4">
      <p className="mb-2 font-semibold text-ink">Tú: “{block.you}”</p>
      <p className="text-ink-2">Arquetipo: {block.them}</p>
    </div>
  </div>
);

const confidence = ({ block }) => {
  const tone = {
    hi: "text-[#1a9d6e]",
    mid: "text-[#d9822b]",
    lo: "text-ink-3",
  };
  return (
    <div className="my-5 flex flex-wrap gap-3">
      {block.items.map((c, i) => {
        // "Sin datos" no es un nivel de confianza sino la respuesta honesta
        // cuando no hay respaldo: se distingue con borde punteado y fondo tenue.
        const isNoData = c.level === "Sin datos";
        return (
          <div
            key={i}
            className={[
              "min-w-[180px] flex-1 rounded-xl border px-4 py-3",
              isNoData ? "border-dashed bg-gray-50/60" : "border-line",
            ].join(" ")}
          >
            <p className={`font-semibold ${tone[c.tone]}`}>{c.level}</p>
            <p className="mt-0.5 text-ink-2">{c.desc}</p>
          </div>
        );
      })}
    </div>
  );
};

const pipeline = ({ block, Icons }) => {
  const tone = {
    b: "bg-[#f7efe6] text-[#a06a3a]",
    s: "bg-[#eef0f5] text-[#5b6070]",
    g: "bg-primary-50 text-primary-600",
  };
  // Botón/enlace por capa, coherente con el color de cada capa.
  const btnTone = {
    b: "border-[#e3d3c0] text-[#a06a3a] hover:bg-[#f7efe6] focus-visible:ring-[#a06a3a]/40",
    s: "border-[#d7dbe4] text-[#5b6070] hover:bg-[#eef0f5] focus-visible:ring-[#5b6070]/40",
    g: "border-primary-200 text-primary-600 hover:bg-primary-50 focus-visible:ring-primary-500/40",
  };
  const Folder = (Icons && Icons.Folder) || (() => null);
  const ExternalLink = (Icons && Icons.LinkExternal01) || (() => null);
  return (
    <div className="my-5 flex max-w-2xl flex-col gap-2.5">
      {block.layers.map((l, i) => (
        <div key={i} className="flex items-start gap-4 rounded-xl border border-line px-5 py-4">
          <span className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[0.64rem] font-medium uppercase tracking-widest ${tone[l.tone]}`}>
            {l.tag}
          </span>
          <div className="min-w-0">
            <h5 className="font-semibold">{l.title}</h5>
            <p className="mt-0.5 text-ink-2">{l.desc}</p>
            {l.href && (
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2.5 inline-flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-small font-medium transition focus-visible:outline-none focus-visible:ring-2 ${btnTone[l.tone]}`}
              >
                <Folder className="h-4 w-4" />
                Abrir carpeta
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const cards = ({ block, Icons, Link }) => {
  const Arrow = (Icons && Icons.ArrowUpRight) || (() => null);

  return (
    <section>
      {block.heading && <Heading id={block.id}>{block.heading}</Heading>}

      {/* Grilla de 2 columnas. La primera card ("Usar") abarca toda la fila
          con sm:col-span-2; su diseño interno es idéntico al de las demás.
          En móvil (1 columna) todas se apilan. */}
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        {block.cards.map((c, i) => {
          const Icon = (Icons && Icons[c.icon]) || (Icons && Icons.File02) || (() => null);
          return (
            <Link
              key={i}
              to={`/${c.to}`}
              className={[
                "group relative rounded-2xl border border-line p-6 transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-[0_8px_30px_color-mix(in_srgb,var(--color-primary-500)_12%,transparent)]",
                i === 0 ? "sm:col-span-2" : "",
              ].join(" ")}
            >
              {/* Flecha diagonal dentro de un círculo, esquina superior derecha */}
              <span className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full border border-line bg-white text-ink-3 transition group-hover:border-primary-200 group-hover:bg-primary-50 group-hover:text-primary-500">
                <Arrow className="h-4 w-4" />
              </span>

              {/* Ícono arriba */}
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary-500">
                <Icon className="h-5 w-5" />
              </span>

              {/* Título */}
              <h3 className="mt-4 text-h3">{c.title}</h3>

              {/* Versión (o etiqueta) debajo del título */}
              {c.version ? (
                <p className="mt-1 font-mono text-small text-ink-3">{c.version}</p>
              ) : (
                c.tag && (
                  <span className="mt-2 inline-block rounded-full bg-primary-50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-primary-600">
                    {c.tag}
                  </span>
                )
              )}

              {c.desc && <p className="mt-2 text-ink-2">{c.desc}</p>}
            </Link>
          );
        })}
      </div>
    </section>
  );
};

const table = ({ block }) => {
  const tone = {
    hi: "text-[#1a9d6e] bg-[#eefaf4]",
    mid: "text-[#d9822b] bg-[#fdf6ee]",
    lo: "text-ink-3 bg-gray-100",
  };
  return (
    <div className="my-5">
      <div className="overflow-hidden rounded-xl border border-line">
        <table className="w-full text-small">
          <thead>
            <tr>
              {block.head.map((h, i) => (
                <th key={i} className="border-b border-line bg-gray-50 px-4 py-2.5 text-left font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className="border-b border-line px-4 py-2.5 text-ink-2 last:border-0">
                    {typeof cell === "object" && cell.pill ? (
                      <span className={`rounded-full px-2 py-0.5 font-mono text-[0.66rem] ${tone[cell.tone]}`}>
                        {cell.pill}
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note && (
        <p className="mt-2 font-mono text-small text-ink-3">* {block.note}</p>
      )}
    </div>
  );
};

export const Blocks = {
  section,
  paragraph,
  list,
  callout,
  steps,
  example,
  confidence,
  pipeline,
  cards,
  table,
};
