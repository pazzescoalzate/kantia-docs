# Manual · Usuarios sintéticos — KantiA Field Services

Sitio de documentación (React + Vite + Tailwind v4) con el layout clásico de docs:
barra lateral izquierda, contenido central e índice "En esta página" a la derecha.
Responsive: en móvil la barra lateral se colapsa en un menú.

## Requisitos
- Node.js 18+ y npm

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal (normalmente http://localhost:5173).

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
kantia-docs/
├─ index.html               → carga fuentes (DM Sans / DM Mono) y el root
├─ vite.config.js           → plugins React + Tailwind v4
├─ src/
│  ├─ main.jsx              → punto de entrada + router
│  ├─ App.jsx               → layout (sidebar + contenido + TOC) y rutas
│  ├─ index.css            → Tailwind v4 + tokens de marca KantiA
│  ├─ data/
│  │  └─ content.js        → 👈 TODO EL TEXTO DEL MANUAL vive aquí
│  └─ components/
│     ├─ Sidebar.jsx       → menú lateral izquierdo
│     ├─ TableOfContents.jsx → índice derecho con scroll-spy
│     ├─ Page.jsx          → arma cada página
│     └─ Blocks.jsx        → renderiza cada tipo de bloque
```

## Editar contenido

Todo el texto está en **`src/data/content.js`**, separado del diseño.
Para cambiar un texto, agregar un módulo o una sección, edita ese archivo:
no necesitas tocar los componentes.

Cada sección tiene `breadcrumb`, `title`, `lede`, `toc` (índice derecho)
y `blocks`. Tipos de bloque disponibles: `section`, `paragraph`, `list`,
`callout` (variant: info/warn/ok), `steps`, `example`, `confidence`,
`pipeline`, `cards`, `table`.

## Pendientes para completar

1. En `content.js`, sección `usar`: reemplazar los `[link al proyecto]`
   por las URLs reales de los Claude Projects cuando se liberen.
2. En `content.js`, sección `investigaciones`: reemplazar la tabla de
   ejemplo por el listado real de fuentes.

## Untitled UI (opcional)

El proyecto ya usa `@untitledui/icons` para los íconos. Si quieres usar
los componentes oficiales de Untitled UI React (Sidebar navigations,
Badges, Tables, Featured icons), cópialos desde
https://www.untitledui.com/react/components y reemplaza los componentes
equivalentes en `src/components/`. La estructura ya está lista para eso.
