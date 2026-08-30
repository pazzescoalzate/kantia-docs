import { Link } from "react-router-dom";
import * as Icons from "@untitledui/icons";
import { Blocks } from "./Blocks.jsx";

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function Page({ data }) {
  // Ícono destacado del encabezado (usa el ícono de nav de la sección, por
  // defecto la estrella de "Introducción").
  const HeadIcon = (data.icon && Icons[data.icon]) || Icons.Star01;

  return (
    <article className="mx-auto max-w-3xl">
      {/* Ícono destacado sobre el título */}
      <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-line bg-white text-kantia-500 shadow-[0_1px_3px_rgba(16,24,40,0.1),0_1px_2px_rgba(16,24,40,0.06)]">
        <HeadIcon className="h-6 w-6" />
      </span>

      {/* Título + lede */}
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        {data.title}
      </h1>
      {data.lede && (
        <p className="mt-5 text-xl leading-relaxed text-ink-2">{data.lede}</p>
      )}

      {/* Bloques. Se inserta un divisor punteado sutil antes de cada
          bloque con encabezado (después del intro, entre secciones). */}
      <div className="mt-12">
        {data.blocks.map((block, i) => {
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
  );
}
