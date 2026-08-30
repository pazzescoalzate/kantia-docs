import { useLocation } from "react-router-dom";
import { ChevronRight } from "@untitledui/icons";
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
      {/* Zona izquierda: ancho del sidebar (logo) */}
      <div className="flex w-64 shrink-0 items-center border-r border-line px-6">
        <img src={logo} alt="KantiA" className="h-8 w-auto" />
      </div>

      {/* Zona derecha: breadcrumb centrado verticalmente */}
      <div className="flex flex-1 items-center px-6 lg:px-8">
        <nav className="flex items-center text-lg">
          {breadcrumb.map((b, i) => {
            const isLast = i === breadcrumb.length - 1;
            return (
              <span key={i} className="flex items-center">
                {i > 0 && (
                  <ChevronRight className="mx-2.5 h-5 w-5 text-ink-3/40" />
                )}
                {isLast ? (
                  <span className="font-semibold text-primary-500">{b}</span>
                ) : (
                  <span className="font-medium text-ink-2">{b}</span>
                )}
              </span>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
