import { useEffect, useState } from "react";
import { Menu02 } from "@untitledui/icons";

// Índice "En esta página" (columna derecha). Se oculta en pantallas
// medianas hacia abajo. Resalta la sección visible con scroll-spy.
function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function TableOfContents({ items = [] }) {
  const [active, setActive] = useState("");

  // Cada item puede ser un string (se slugifica) o un objeto {label, id}.
  const entries = items.map((it) =>
    typeof it === "string" ? { label: it, id: slugify(it) } : it
  );

  useEffect(() => {
    const ids = entries.map((e) => e.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (!entries.length) return null;

  return (
    <aside className="hidden w-60 shrink-0 py-14 pr-8 xl:block">
      <div className="sticky top-20">
        <p className="mb-4 flex items-center gap-2 text-small font-medium text-ink-2">
          <Menu02 className="h-4 w-4 text-ink-3" />
          En esta página
        </p>
        <ul className="flex flex-col gap-1.5 border-l border-line">
          {entries.map((entry) => {
            const isActive = active === entry.id;
            return (
              <li key={entry.id}>
                <a
                  href={`#${entry.id}`}
                  className={[
                    "-ml-px block border-l-2 py-1 pl-4 text-sm transition",
                    isActive
                      ? "border-primary-500 font-semibold text-primary-500"
                      : "border-transparent text-ink-3 hover:border-line hover:text-ink",
                  ].join(" ")}
                >
                  {entry.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
