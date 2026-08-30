import { useLocation } from "react-router-dom";
import { SearchLg } from "@untitledui/icons";
import logo from "../assets/logo.png";
import { CONTENT } from "../data/content.js";

// Header fijo (solo desktop). Barra horizontal de ancho completo, ~56px,
// dividida en dos zonas: izquierda (ancho del sidebar) con logo + búsqueda,
// derecha con el breadcrumb de la sección actual.
export default function Header() {
  const { pathname } = useLocation();
  const key = pathname.replace(/^\//, "") || "introduccion";
  const data = CONTENT[key];
  const breadcrumb = data?.breadcrumb || ["Documentación"];

  return (
    <header className="fixed inset-x-0 top-0 z-50 hidden h-14 border-b border-line bg-white md:flex">
      {/* Zona izquierda: ancho del sidebar (logo + lupa) */}
      <div className="flex w-64 shrink-0 items-center justify-between border-r border-line px-6">
        <img src={logo} alt="KantiA" className="h-8 w-auto" />
        <button
          type="button"
          aria-label="Buscar"
          className="grid h-9 w-9 place-items-center rounded-lg text-ink-3 transition hover:bg-gray-50 hover:text-ink"
        >
          <SearchLg className="h-5 w-5" />
        </button>
      </div>

      {/* Zona derecha: breadcrumb centrado verticalmente */}
      <div className="flex flex-1 items-center px-6 lg:px-8">
        <nav className="flex items-center font-mono text-xs tracking-wide text-ink-3">
          {breadcrumb.map((b, i) => {
            const isLast = i === breadcrumb.length - 1;
            return (
              <span key={i} className="flex items-center">
                {i > 0 && <span className="px-1.5 text-ink-3">/</span>}
                {isLast ? (
                  <span className="rounded-full bg-gray-100 px-2.5 py-1 font-medium text-ink-2">
                    {b}
                  </span>
                ) : (
                  <span>{b}</span>
                )}
              </span>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
