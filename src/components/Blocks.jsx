// Cada tipo de bloque del contenido se renderiza aquí.
// Estos componentes usan clases Tailwind + tokens KantiA.
// Puedes reemplazar cualquiera por el equivalente de Untitled UI
// (Badges, Tables, Featured icons, Alerts, etc.).

function Heading({ id, children }) {
  return (
    <h2 id={id} className="mb-5 text-2xl font-bold tracking-tight">
      {children}
    </h2>
  );
}

const section = ({ block }) => (
  <section>
    {block.heading && <Heading id={block.id}>{block.heading}</Heading>}
    {block.body && <p className="max-w-2xl leading-relaxed text-ink-2">{block.body}</p>}
  </section>
);

const paragraph = ({ block }) => (
  <p className="mt-4 max-w-2xl leading-relaxed text-ink-2">{block.body}</p>
);

const list = ({ block }) => (
  <ul className="my-4 flex max-w-2xl flex-col gap-2">
    {block.items.map((it, i) => (
      <li key={i} className="relative pl-6 leading-relaxed text-ink-2">
        <span className="absolute left-0 text-kantia-500">—</span>
        {it}
      </li>
    ))}
  </ul>
);

const callout = ({ block }) => {
  const tones = {
    info: "border-kantia-500 bg-kantia-50/60",
    warn: "border-[#d9822b] bg-[#fdf6ee]",
    ok: "border-[#1a9d6e] bg-[#eefaf4]",
  };
  const ctTone = {
    info: "text-kantia-600",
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
        <p className={`mb-1.5 font-mono text-[0.66rem] uppercase tracking-widest ${ctTone[v]}`}>
          {block.title}
        </p>
      )}
      <p className="text-[0.95rem] leading-relaxed text-ink-2">{block.body}</p>
    </div>
  );
};

const steps = ({ block }) => (
  <div className="my-5 flex flex-col gap-3">
    {block.items.map((s, i) => (
      <div key={i} className="flex items-start gap-4 rounded-xl border border-line px-5 py-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-kantia-50 font-mono text-sm font-bold text-kantia-600">
          {i + 1}
        </span>
        <div>
          <h5 className="font-semibold">{s.title}</h5>
          <p className="mt-0.5 text-[0.93rem] text-ink-2">{s.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

const example = ({ block }) => (
  <div className="my-5 max-w-2xl overflow-hidden rounded-xl border border-line">
    <div className="border-b border-line bg-gray-50 px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-wider text-ink-3">
      {block.label || "Ejemplo"}
    </div>
    <div className="px-5 py-4">
      <p className="mb-2 font-semibold text-ink">Tú: “{block.you}”</p>
      <p className="text-[0.93rem] text-ink-2">Arquetipo: {block.them}</p>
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
      {block.items.map((c, i) => (
        <div key={i} className="min-w-[180px] flex-1 rounded-xl border border-line px-4 py-3">
          <p className={`font-semibold ${tone[c.tone]}`}>{c.level}</p>
          <p className="mt-0.5 text-[0.85rem] text-ink-2">{c.desc}</p>
        </div>
      ))}
    </div>
  );
};

const pipeline = ({ block }) => {
  const tone = {
    b: "bg-[#f7efe6] text-[#a06a3a]",
    s: "bg-[#eef0f5] text-[#5b6070]",
    g: "bg-kantia-50 text-kantia-600",
  };
  return (
    <div className="my-5 flex max-w-2xl flex-col gap-2.5">
      {block.layers.map((l, i) => (
        <div key={i} className="flex items-start gap-4 rounded-xl border border-line px-5 py-4">
          <span className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[0.64rem] font-medium uppercase tracking-widest ${tone[l.tone]}`}>
            {l.tag}
          </span>
          <div>
            <h5 className="font-semibold">{l.title}</h5>
            <p className="mt-0.5 text-[0.9rem] text-ink-2">{l.desc}</p>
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
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        {block.cards.map((c, i) => {
          const Icon = (Icons && Icons[c.icon]) || (Icons && Icons.File02) || (() => null);
          return (
            <Link
              key={i}
              to={`/${c.to}`}
              className="group relative rounded-2xl border border-line p-6 transition hover:-translate-y-0.5 hover:border-kantia-200 hover:shadow-[0_8px_30px_rgba(37,99,235,0.08)]"
            >
              {/* Flecha diagonal dentro de un círculo, esquina superior derecha */}
              <span className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full border border-line bg-white text-ink-3 transition group-hover:border-kantia-200 group-hover:bg-kantia-50 group-hover:text-kantia-500">
                <Arrow className="h-4 w-4" />
              </span>

              {/* Ícono arriba */}
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-kantia-50 text-kantia-500">
                <Icon className="h-5 w-5" />
              </span>

              {/* Título */}
              <h3 className="mt-4 text-lg font-bold">{c.title}</h3>

              {/* Versión (o etiqueta) debajo del título */}
              {c.version ? (
                <p className="mt-1 font-mono text-sm text-ink-3">{c.version}</p>
              ) : (
                c.tag && (
                  <span className="mt-2 inline-block rounded-full bg-kantia-50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-kantia-600">
                    {c.tag}
                  </span>
                )
              )}

              {c.desc && <p className="mt-2 text-[0.92rem] text-ink-2">{c.desc}</p>}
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
        <table className="w-full text-sm">
          <thead>
            <tr>
              {block.head.map((h, i) => (
                <th key={i} className="border-b border-line bg-gray-50 px-4 py-2.5 text-left text-[0.82rem] font-semibold">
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
        <p className="mt-2 font-mono text-[0.72rem] text-ink-3">* {block.note}</p>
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
