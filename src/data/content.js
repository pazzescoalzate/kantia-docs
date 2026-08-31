// ============================================================
//  CONTENIDO DEL MANUAL — KantiA · Usuarios sintéticos
//  Edita aquí los textos. La UI los lee desde este archivo.
//  Cada sección tiene: id, título, ícono (nombre Untitled UI),
//  y bloques. Los tipos de bloque se renderizan en Page.jsx.
// ============================================================

export const NAV = [
  { id: "introduccion", label: "Introducción", icon: "Star01" },
  { id: "usar", label: "Usar", icon: "Cursor02" },
  { id: "construir", label: "Construir", icon: "Tool02" },
  { id: "investigaciones", label: "Investigaciones", icon: "SearchList" },
];

export const CONTENT = {
  // ---------------------------------------------------------
  introduccion: {
    icon: "Star01",
    breadcrumb: ["Documentación", "Introducción"],
    title: "Introducción",
    lede: "Bienvenido a la documentación del sistema de usuarios sintéticos de KantiA Field Services. Aquí encontrarás cómo usarlo, cómo se construyó y cómo mantenerlo.",
    toc: ["Introducción", "Objetivo del manual", "¿Qué es todo esto?", "Los módulos"],
    blocks: [
      {
        type: "section",
        id: "objetivo-del-manual",
        heading: "Objetivo del manual",
        body: "Este manual está pensado para que cualquiera del equipo, o alguien externo que quiera aplicar el método a su producto, pueda entender y usar el sistema sin depender de una sola persona.",
      },
      {
        type: "list",
        items: [
          "Consultar a los usuarios sintéticos antes de tomar una decisión.",
          "Entender cómo se construyeron y por qué son confiables.",
          "Mantenerlos y actualizarlos cuando llega investigación nueva.",
        ],
      },
      {
        type: "section",
        id: "que-es-todo-esto",
        heading: "¿Qué es todo esto?",
        body: "Un usuario sintético es un perfil que simula a un tipo de usuario (el técnico de campo, el supervisor) construido a partir de investigación real. Le puedes preguntar cosas y responde como respondería ese usuario. No es una persona real y no la reemplaza: sirve para explorar y afinar una idea antes de llevarla a campo, cuando el tiempo de los usuarios reales es escaso.",
      },
      {
        type: "callout",
        variant: "info",
        title: "La idea en una línea",
        body: "Es la voz del usuario, construida desde datos reales, disponible para todo el equipo cuando la necesita.",
      },
      {
        type: "cards",
        id: "los-modulos",
        heading: "Los módulos",
        cards: [
          { to: "usar", icon: "Cursor02", title: "Usar", desc: "Preguntarle a un arquetipo y saber si la respuesta sirve. El más usado, empieza aquí.", tag: "Para todo el equipo" },
          { to: "construir", icon: "Tool02", title: "Construir", desc: "Cómo se hacen y cómo actualizarlos, paso a paso.", tag: "Para diseñadores" },
          { to: "investigaciones", icon: "SearchList", title: "Investigaciones", desc: "El catálogo de fuentes que alimentaron a los usuarios.", tag: "Los insumos" },
        ],
      },
    ],
  },

  // ---------------------------------------------------------
  usar: {
    icon: "Cursor02",
    breadcrumb: ["Documentación", "Usar"],
    title: "Preguntarle a un usuario",
    lede: "No necesitas saber cómo se construyó. Solo abrir el arquetipo que te sirve, hacerle una buena pregunta, y saber leer lo que responde para decidir si te sirve.",
    toc: [
      "¿Qué es un arquetipo?",
      "Dónde están",
      "Cómo preguntar bien",
      "Cómo leer la respuesta",
      "Cómo saber si sirve",
      "Si se equivoca",
    ],
    blocks: [
      {
        type: "section",
        id: "que-es-un-arquetipo",
        heading: "¿Qué es un arquetipo aquí?",
        body: "Un usuario simulado: un perfil construido con lo que técnicos y supervisores reales nos han contado en años de investigación. Le preguntas cosas y responde como respondería ese tipo de usuario. No es una persona real y no reemplaza hablar con una, es para explorar y afinar una idea antes de llevarla a campo.",
      },
      {
        type: "callout",
        variant: "info",
        title: "En una línea",
        body: "Es el usuario al que le preguntas «¿esto te serviría?» cuando no tienes a la persona real a la mano.",
      },
      {
        type: "section",
        id: "donde-estan",
        heading: "Dónde están",
        body: "Cada arquetipo vive en un proyecto de Claude. Hoy tenemos dos construidos a fondo y uno solo como contexto:",
      },
      {
        type: "steps",
        items: [
          { title: "Técnico de campo", desc: "El que ejecuta las órdenes en la calle, vive las restricciones reales de campo.", href: "https://claude.ai/project/019e5184-0beb-724c-a01c-8d61fad5d1c8" },
          { title: "Supervisor operativo", desc: "El que coordina las cuadrillas y vigila que todo se cumpla.", href: "https://claude.ai/project/019e51a8-af9f-738d-9ddc-988d4b1cafd4" },
          { title: "Gerente de operaciones", desc: "Solo como contexto, no está construido a fondo. Disponible próximamente." },
        ],
      },
      {
        type: "section",
        id: "como-preguntar-bien",
        heading: "Cómo hacer una buena consulta",
        body: "Responde mejor si le preguntas con una situación concreta. Menos «dame ventajas», más «¿qué harías si...?».",
      },
      {
        type: "example",
        label: "Ejemplo",
        you: "Estás en campo cerrando una orden y la app te pide un dato que no tienes. ¿Qué haces?",
        them: "Responde desde lo que hacen los técnicos reales: buscar una alternativa, llamar al supervisor, dejarlo pendiente, y dice por qué, citando de dónde sale.",
      },
      {
        type: "callout",
        variant: "warn",
        title: "Evita",
        body: "Preguntas que lo obligan a inventar, algo de lo que no hay datos. Si no hay respaldo, dirá «Sin datos», y eso está bien, es honesto.",
      },
      {
        type: "section",
        id: "como-leer-la-respuesta",
        heading: "Cómo leer lo que responde",
        body: "Cada cosa que dice trae una etiqueta de qué tan seguro es. Eso te dice si es un dato firme o una suposición.",
      },
      {
        type: "confidence",
        items: [
          { level: "Alto", tone: "hi", desc: "Palabras literales de un usuario real. Puedes confiar." },
          { level: "Medio", tone: "mid", desc: "Inferido del contexto. Razonable, pero verifica si es clave." },
          { level: "Bajo", tone: "lo", desc: "Supuesto con poco respaldo directo. Trátalo como una pista, no como un hecho." },
          { level: "Sin datos", tone: "lo", desc: "No hay ninguna fuente. El arquetipo se niega a inventar, y eso es correcto: te señala un vacío de investigación." },
        ],
      },
      {
        type: "section",
        id: "como-saber-si-sirve",
        heading: "Cómo saber si la respuesta sirve",
        body: "Una respuesta del arquetipo es útil según para qué la vayas a usar. La regla simple: entre más importante o difícil de revertir sea tu decisión, menos te puedes quedar solo con lo que dijo el arquetipo.",
      },
      {
        type: "list",
        items: [
          "Si la respuesta se apoya en datos de confianza Alta y coincide con lo que ya sabías, sirve para orientarte con tranquilidad.",
          "Si la respuesta es de confianza Media, tómala como una hipótesis: te dice dónde mirar, pero verifícala antes de decidir sobre ella.",
          "Si responde «Sin datos», esa también es una respuesta útil: te está diciendo que ahí hay un vacío de investigación, no que no exista el tema.",
          "Si la decisión es cara o difícil de revertir, usa el arquetipo para saber qué revisar y luego valida con usuarios reales. El arquetipo no es la última palabra.",
        ],
      },
      {
        type: "callout",
        variant: "ok",
        title: "La prueba rápida",
        body: "Pregúntate: ¿esta respuesta la puedo rastrear a una fuente real? Si sí, y la decisión no es de alto riesgo, sirve. Si no, o si el riesgo es alto, vuelve a campo.",
      },
      {
        type: "section",
        id: "si-se-equivoca",
        heading: "¿Y si se equivoca?",
        body: "Puede pasar. El arquetipo es bueno diciéndote dónde hay un problema, pero no qué tan grave es. Para eso sigue el campo. Es un primer filtro, no la última palabra.",
      },
    ],
  },

  // ---------------------------------------------------------
  construir: {
    icon: "Tool02",
    breadcrumb: ["Documentación", "Construir"],
    title: "Construir o actualizar un usuario",
    lede: "Cómo se hace un usuario sintético de principio a fin, y cómo actualizarlo cuando llega investigación nueva. Si quieres aplicar esto a tu propio producto, esto es lo que funciona.",
    toc: [
      "La idea de fondo",
      "Las tres capas",
      "El paso a paso",
      "Convertir un dato a archivo",
      "Cómo procesar una fuente",
      "Cuándo versionar",
      "Recomendaciones",
    ],
    blocks: [
      {
        type: "section",
        id: "la-idea-de-fondo",
        heading: "La idea de fondo",
        body: "El usuario sintético no reemplaza al usuario real. Sirve para refinar una idea antes de ir a campo, cuando el tiempo de las personas reales es escaso. Y solo funciona si está anclado a datos reales: si lo construyes desde tu percepción, la IA te complace y te devuelve lo que quieres oír. Sin datos reales detrás, no es un usuario, es una suposición.",
      },
      {
        type: "section",
        id: "las-tres-capas",
        heading: "Las tres capas",
        body: "Pensamos el dato como algo que va madurando, de crudo a consultable. Cada capa vive en un lugar de la empresa:",
      },
      {
        type: "pipeline",
        layers: [
          { tag: "Bronce", tone: "b", title: "Dato crudo", desc: "Entrevistas, encuestas, pruebas, tal como salieron de campo. Solo se accede con cuenta de la empresa.", href: "https://celsia-my.sharepoint.com/:f:/g/personal/kalzate_enerbit_co/IgAvm4Wf_EROTrzPNUidXk1BAaY5twd-sAjxUrsK3DH2OQ0?e=waXr0B" },
          { tag: "Plata", tone: "s", title: "Estructura", desc: "Los documentos ya ordenados y anónimos, y las señales extraídas de ellos. Solo se accede con cuenta de la empresa.", href: "https://celsia-my.sharepoint.com/:f:/g/personal/kalzate_enerbit_co/IgDVZZEHevUYTb6f0lysRRQgAYplotty0mZIlxFpxSD8nSQ?e=odUWEv" },
          { tag: "Oro", tone: "g", title: "Arquetipo", desc: "El perfil consultable, en los proyectos de Claude. Disponible próximamente." },
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "La regla que sostiene todo",
        body: "Nada entra al perfil sin una fuente real que lo respalde. Si no hay respaldo, se marca «Sin datos». No se rellena con suposiciones.",
      },
      {
        type: "section",
        id: "el-paso-a-paso",
        heading: "El paso a paso",
        body: "Cuando llega una fuente nueva (una entrevista, una prueba) y quieres que el arquetipo la incorpore:",
      },
      {
        type: "steps",
        items: [
          { title: "Guarda la fuente cruda", desc: "La grabación, transcripción o archivo original va a la carpeta Bronce en OneDrive. Nunca se borra ni se edita." },
          { title: "Conviértela a documento estructurado", desc: "Se transcribe y se ordena en un documento anónimo, con las secciones del perfil y marcando las citas textuales. Aquí validas tú, no lo dejes en automático." },
          { title: "Extrae las señales", desc: "Con la herramienta de procesamiento, saca las señales del conjunto de fuentes, separadas por arquetipo, cada una con su nivel de confianza. El prompt exacto está abajo." },
          { title: "Verifica antes de subir", desc: "Contrasta cada cita contra su fuente original. Si algo no coincide o no tiene respaldo, no entra o se marca «Sin datos»." },
          { title: "Actualiza el arquetipo y versiona", desc: "Pega las señales nuevas en el proyecto de Claude. Anota la versión según la regla de más abajo." },
        ],
      },
      {
        type: "section",
        id: "convertir-un-dato-a-archivo",
        heading: "Convertir un dato a archivo procesado",
        body: "Este es el primer procesamiento: tomar una transcripción, una conclusión o notas en crudo y convertirlas en un documento estructurado y anónimo. Copia este prompt, dáselo a cualquier IA junto con el dato crudo, y te devuelve el archivo listo para guardar en la carpeta Plata.",
      },
      {
        type: "example",
        label: "Prompt para convertir a archivo",
        you: "Vas a convertir un dato de investigación en crudo (una transcripción, una conclusión, notas de una sesión) en un documento estructurado y anónimo, listo para archivar. No inventes nada, usa solo lo que está en el texto que te doy. Devuélvelo en Markdown con esta estructura: encabezado (tipo, perfil, fecha, confianza general), nota de anonimización (quita nombres de personas, conserva sistemas y herramientas), y las secciones: Contexto, Motivación, Bloqueos, Workarounds, Definición de éxito, Dimensión emocional, Citas literales (textuales, sin cambiar palabras) y Vacíos. Reglas: no completes lo que el texto no dice (escribe «Sin datos»), las citas van textuales, anonimiza a las personas.",
        them: "Devuelve el archivo .md estructurado y anónimo, listo para guardar en la carpeta Plata de OneDrive.",
      },
      {
        type: "section",
        id: "como-procesar-una-fuente",
        heading: "Cómo procesar una fuente (el prompt)",
        body: "Este es el prompt que le das a la herramienta (NotebookLM, Copilot u otra) junto con las fuentes cargadas, para que extraiga las señales. Se corre por arquetipo:",
      },
      {
        type: "example",
        label: "Prompt de extracción",
        you: "Con base en las fuentes cuyo perfil sea [técnico de campo / supervisor operativo], extrae cuatro señales: 1) Motivación, por qué usa o necesita el producto. 2) Bloqueo, dónde se frustra o se traba. 3) Workaround, cómo resuelve por fuera del producto. 4) Definición de éxito, qué significaría que funcionó. Para cada señal indica el nivel de confianza: Alto si son palabras literales, Medio si es inferido, Bajo si es supuesto. Cita la fuente de cada señal. Si algo no tiene respaldo, responde «Sin datos». No uses conocimiento externo, solo las fuentes cargadas.",
        them: "Devuelve las señales por arquetipo, con su confianza y su fuente, listas para pegar en el perfil.",
      },
      {
        type: "callout",
        variant: "info",
        title: "La herramienta es intercambiable",
        body: "NotebookLM, Copilot o cualquier herramienta similar sirven, porque todas trabajan solo sobre las fuentes que cargas. Lo que no se toca es la fuente en OneDrive: si cambias de herramienta, subes los mismos documentos y sigues.",
      },
      {
        type: "section",
        id: "cuando-versionar",
        heading: "Cuándo crear una versión nueva",
      },
      {
        type: "list",
        items: [
          "Señal nueva o que contradice lo que había: versión nueva, por ejemplo v2.0.",
          "Señal que solo refuerza lo existente: misma versión, sube la confianza.",
          "Si contradice algo: no cambies nada aún, revísalo antes.",
        ],
      },
      {
        type: "section",
        id: "recomendaciones",
        heading: "Recomendaciones (lo que aprendimos)",
        body: "Estas son las reglas que salieron de equivocarnos. Síguelas y te ahorras los tropiezos que tuvimos:",
      },
      {
        type: "list",
        items: [
          "Ancla siempre en datos reales, nunca en tu percepción. Si construyes el usuario desde lo que tú crees, la IA te complace y solo te devuelve lo que quieres oír.",
          "Verifica cada cita contra su fuente original antes de que entre al arquetipo. La IA puede alterar una cita sin querer (inventar una palabra, fusionar frases), y solo lo atrapas si contrastas.",
          "Separa lo que es dato de lo que es interpretación, y ponle a cada uno su nivel de confianza.",
          "Di los vacíos en voz alta. Si no tienes datos de un perfil (por ejemplo, contratistas), déjalo marcado como «Sin datos» en vez de generalizar.",
        ],
      },
      {
        type: "callout",
        variant: "ok",
        title: "La lección de fondo",
        body: "La IA ayuda, pero el criterio humano valida. Nunca al revés.",
      },
    ],
  },
};
