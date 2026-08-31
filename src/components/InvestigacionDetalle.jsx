import { useMemo } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import * as Icons from "@untitledui/icons";
import { ArrowLeft } from "@untitledui/icons";
import { Blocks } from "./Blocks.jsx";
import TableOfContents from "./TableOfContents.jsx";
import { INVESTIGACIONES } from "../data/investigaciones.js";

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Página propia de una investigación (/investigaciones/:id).
// Usa el MISMO layout, componentes (Page/Blocks) y estilos que el resto
// de la documentación, para que se vea idéntica.
export default function InvestigacionDetalle() {
  const { id } = useParams();
  const inv = INVESTIGACIONES.find((x) => x.id === id);

  // Índice lateral: secciones internas (bloques type:"section" con id).
  const toc = useMemo(
    () =>
      inv
        ? inv.blocks
            .filter((b) => b.type === "section" && b.id && b.heading)
            .map((b) => ({ label: b.heading, id: b.id }))
        : [],
    [inv]
  );

  // id inexistente → volver al índice.
  if (!inv) return <Navigate to="/investigaciones" replace />;

  return (
    <div className="mx-auto flex max-w-[1400px] gap-0">
      <main className="min-w-0 flex-1 px-6 py-14 md:px-16 lg:px-20">
        <article className="mx-auto max-w-3xl">
          {/* Volver al catálogo */}
          <Link
            to="/investigaciones"
            className="inline-flex items-center gap-1.5 text-small font-medium text-primary-500 transition hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a investigaciones
          </Link>

          {/* Título + metadato (fecha · perfil) */}
          <h1 className="mt-5 text-h1 tracking-tight">{inv.titulo}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-primary-50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-primary-600">
              {inv.perfil}
            </span>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-ink-3">
              {inv.fecha}
            </span>
          </div>

          {/* Bloques de detalle, mismo render que los demás módulos */}
          <div className="mt-12">
            {inv.blocks.map((block, i) => {
              const Renderer = Blocks[block.type];
              if (!Renderer) return null;
              const hasHeading = Boolean(block.heading);
              return (
                <div key={i}>
                  {hasHeading && (
                    <hr className="my-10 border-0 border-t border-dashed border-line" />
                  )}
                  <Renderer block={block} slugify={slugify} Icons={Icons} Link={Link} />
                </div>
              );
            })}
          </div>
        </article>
      </main>

      {/* Índice derecho "En esta página" con las secciones internas */}
      <TableOfContents items={toc} />
    </div>
  );
}
