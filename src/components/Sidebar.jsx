import { NavLink } from "react-router-dom";
import * as Icons from "@untitledui/icons";

// Sidebar de documentación. Reemplazable por el componente
// "Sidebar navigations" de Untitled UI si quieres el oficial.
// La marca (logo + búsqueda) vive ahora en el header fijo.
export default function Sidebar({ nav, mobileOpen, onNavigate }) {
  return (
    <aside
      className={[
        "border-r border-line bg-white",
        "w-64 shrink-0",
        mobileOpen ? "block" : "hidden",
        // Móvil: overlay bajo la topbar. Desktop: sticky bajo el header fijo
        // (top 56px), con scroll propio para que solo el contenido central
        // desplace la página.
        "fixed inset-x-0 top-[53px] bottom-0 z-30 overflow-y-auto",
        "md:sticky md:inset-auto md:top-14 md:block md:h-[calc(100vh-3.5rem)]",
      ].join(" ")}
    >
      <nav className="px-3 pb-10 pt-6 md:pt-6">
        <ul className="flex flex-col gap-1.5">
          {nav.map((item) => {
            const Icon = Icons[item.icon] || Icons.File02;
            // La introducción vive en la raíz "/"; el resto en "/<id>".
            const isHome = item.id === "introduccion";
            const to = isHome ? "/" : `/${item.id}`;
            return (
              <li key={item.id}>
                <NavLink
                  to={to}
                  end={isHome}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3.5 rounded-lg px-3.5 py-2.5 text-base transition",
                      isActive
                        ? "bg-primary-50 font-semibold text-primary-500"
                        : "text-ink-2 hover:bg-gray-50 hover:text-ink",
                    ].join(" ")
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={[
                          "h-5.5 w-5.5 shrink-0 transition",
                          isActive ? "text-primary-500" : "text-ink-3/80",
                        ].join(" ")}
                      />
                      {item.label}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
