import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import TableOfContents from "./components/TableOfContents.jsx";
import Page from "./components/Page.jsx";
import InvestigacionesIndex from "./components/InvestigacionesIndex.jsx";
import InvestigacionDetalle from "./components/InvestigacionDetalle.jsx";
import { CONTENT, NAV } from "./data/content.js";
import { Menu02, XClose } from "@untitledui/icons";
import logo from "./assets/logo.png";

function DocPage() {
  const { section } = useParams();
  const key = section || "introduccion";
  const data = CONTENT[key];

  if (!data) return <Navigate to="/" replace />;

  return (
    <div className="mx-auto flex max-w-[1400px] gap-0">
      {/* Contenido central */}
      <main className="min-w-0 flex-1 px-6 py-14 md:px-16 lg:px-20">
        <Page data={data} />
      </main>
      {/* Índice derecho (En esta página) */}
      <TableOfContents items={data.toc} />
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-ink">
      {/* Header fijo (desktop) */}
      <Header />

      {/* Barra superior solo móvil */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-white/90 px-5 py-3 backdrop-blur md:hidden">
        <img src={logo} alt="KantiA" className="h-7 w-auto" />
        <button onClick={() => setMobileOpen((v) => !v)} aria-label="Menú" className="grid h-9 w-9 place-items-center rounded-lg hover:bg-gray-50">
          {mobileOpen ? <XClose className="h-6 w-6" /> : <Menu02 className="h-6 w-6" />}
        </button>
      </div>

      {/* En desktop se compensa la altura del header fijo (56px) */}
      <div className="flex md:pt-14">
        <Sidebar
          nav={NAV}
          mobileOpen={mobileOpen}
          onNavigate={() => setMobileOpen(false)}
        />
        <div className="min-w-0 flex-1">
          <Routes>
            {/* La introducción vive en la raíz */}
            <Route path="/" element={<DocPage />} />
            {/* Ruta antigua: redirige a "/" para no romper enlaces guardados */}
            <Route path="/introduccion" element={<Navigate to="/" replace />} />
            {/* Investigaciones: catálogo (índice) + página propia por id */}
            <Route path="/investigaciones" element={<InvestigacionesIndex />} />
            <Route path="/investigaciones/:id" element={<InvestigacionDetalle />} />
            <Route path="/:section" element={<DocPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
