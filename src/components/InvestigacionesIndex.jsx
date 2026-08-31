import { Link } from "react-router-dom";
import * as Icons from "@untitledui/icons";
import { INVESTIGACIONES, INVESTIGACIONES_INDEX } from "../data/investigaciones.js";

// Página índice del catálogo de investigaciones (/investigaciones).
// Reutiliza el mismo layout (main + max-w-3xl) y el estilo de card de los
// módulos de la Introducción. Solo muestra las cards, no el detalle.
export default function InvestigacionesIndex() {
  const HeadIcon = Icons.SearchList || Icons.File02;
  const Arrow = Icons.ArrowUpRight || (() => null);
  const { title, lede } = INVESTIGACIONES_INDEX;

  return (
    <div className="mx-auto flex max-w-[1400px] gap-0">
      <main className="min-w-0 flex-1 px-6 py-14 md:px-16 lg:px-20">
        <article className="mx-auto max-w-3xl">
          {/* Ícono destacado sobre el título (igual que el resto de páginas) */}
          <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-line bg-white text-primary-500 shadow-[0_1px_3px_rgba(16,24,40,0.1),0_1px_2px_rgba(16,24,40,0.06)]">
            <HeadIcon className="h-6 w-6" />
          </span>

          <h1 className="text-h1 tracking-tight">{title}</h1>
          <p className="mt-5 text-base leading-[1.6] text-ink-2">{lede}</p>

          {/* Catálogo: una card clicable por investigación */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {INVESTIGACIONES.map((inv, i) => {
              const nn = String(i + 1).padStart(2, "0");
              return (
                <Link
                  key={inv.id}
                  to={`/investigaciones/${inv.id}`}
                  className="group relative rounded-2xl border border-line p-6 transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-[0_8px_30px_color-mix(in_srgb,var(--color-primary-500)_12%,transparent)]"
                >
                  {/* Flecha diagonal en la esquina superior derecha */}
                  <span className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full border border-line bg-white text-ink-3 transition group-hover:border-primary-200 group-hover:bg-primary-50 group-hover:text-primary-500">
                    <Arrow className="h-4 w-4" />
                  </span>

                  {/* Número de la investigación */}
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 font-mono text-base font-semibold text-primary-600">
                    {nn}
                  </span>

                  <h3 className="mt-4 text-h3">{inv.titulo}</h3>
                  <p className="mt-2 text-ink-2">{inv.descripcion}</p>

                  {/* Fecha y perfil como etiquetas */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-primary-50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-primary-600">
                      {inv.perfil}
                    </span>
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-ink-3">
                      {inv.fecha}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </article>
      </main>
    </div>
  );
}
