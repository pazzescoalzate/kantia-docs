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

  useEffect(() => {
    const ids = items.map(slugify);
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

  if (!items.length) return null;

  return (
    <aside className="hidden w-60 shrink-0 py-14 pr-8 xl:block">
      <div className="sticky top-20">
        <p className="mb-4 flex items-center gap-2 text-[0.8rem] font-semibold text-ink-2">
          <Menu02 className="h-4 w-4 text-ink-3" />
          En esta página
        </p>
        <ul className="flex flex-col gap-1.5 border-l border-line">
          {items.map((item) => {
            const id = slugify(item);
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={[
                    "-ml-px block border-l-2 py-1 pl-4 text-sm transition",
                    isActive
                      ? "border-kantia-500 font-semibold text-kantia-600"
                      : "border-transparent text-ink-3 hover:border-line hover:text-ink",
                  ].join(" ")}
                >
                  {item}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
