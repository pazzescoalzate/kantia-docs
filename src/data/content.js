// ============================================================
//  CONTENIDO DEL MANUAL — KantiA · Usuarios sintéticos
//  Edita aquí los textos. La UI los lee desde este archivo.
//  Cada sección tiene: id, título, ícono (nombre Untitled UI),
//  y bloques. Los tipos de bloque se renderizan en Page.jsx.
// ============================================================

export const NAV = [
  { id: "introduccion", label: "Introducción", icon: "Star01" },
  { id: "usar", label: "Usar", icon: "Cursor02" },
  { id: "metodo", label: "Método", icon: "Lightbulb02" },
  { id: "construir", label: "Construir", icon: "Tool02" },
  { id: "calidad", label: "Calidad", icon: "CheckVerified01" },
  { id: "investigaciones", label: "Investigaciones", icon: "SearchList" },
];

export const CONTENT = {
  // ---------------------------------------------------------
  introduccion: {
    icon: "Star01",
    breadcrumb: ["Documentación", "Introducción"],
    title: "Introducción",
    lede: "Bienvenido a la documentación del sistema de usuarios sintéticos de KantiA Field Services. Aquí encontrarás cómo usarlo, cómo se construyó y cómo mantenerlo.",
    toc: ["Introducción", "Objetivo del manual", "¿Qué es todo esto?", "Los 5 módulos"],
    blocks: [
      {
        type: "section",
        id: "objetivo-del-manual",
        heading: "Objetivo del manual",
        body: "Este manual está pensado para que cualquiera del equipo —o alguien externo que quiera aplicar el método a su producto— pueda entender y usar el sistema sin depender de una sola persona.",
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
        body: "Un usuario sintético es un perfil que simula a un tipo de usuario —el técnico de campo, el supervisor— construido a partir de investigación real. Le puedes preguntar cosas y responde como respondería ese usuario. No es una persona real y no la reemplaza: sirve para explorar y afinar una idea antes de llevarla a campo, cuando el tiempo de los usuarios reales es escaso.",
      },
      {
        type: "callout",
        variant: "info",
        title: "La idea en una línea",
        body: "Es la voz del usuario, construida desde datos reales, disponible para todo el equipo cuando la necesita.",
      },
      {
        type: "cards",
        id: "los-5-modulos",
        heading: "Los 5 módulos",
        cards: [
          { to: "usar", icon: "Cursor02", title: "Usar", desc: "Preguntarle a un arquetipo. El más usado — empieza aquí.", tag: "Para todo el equipo" },
          { to: "metodo", icon: "Lightbulb02", title: "Método", desc: "Cómo se hizo y por qué, con los errores para no repetirlos.", tag: "Para diseñadores" },
          { to: "construir", icon: "Tool02", title: "Construir", desc: "La receta para crear o actualizar un arquetipo.", tag: "Para mantenerlo" },
          { to: "calidad", icon: "CheckVerified01", title: "Calidad", desc: "Cómo aseguramos que lo que responde tiene respaldo real.", tag: "Confianza" },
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
    lede: "No necesitas saber cómo se construyó. Solo abrir el arquetipo que te sirve, hacerle una buena pregunta, y saber leer lo que responde.",
    toc: ["¿Qué es un arquetipo?", "Dónde están", "Cómo preguntar bien", "Cómo leer la respuesta", "Si se equivoca"],
    blocks: [
      {
        type: "section",
        id: "que-es-un-arquetipo",
        heading: "¿Qué es un arquetipo aquí?",
        body: "Un usuario simulado: un perfil construido con lo que técnicos y supervisores reales nos han contado en años de investigación. Le preguntas cosas y responde como respondería ese tipo de usuario. No es una persona real y no reemplaza hablar con una — es para explorar y afinar una idea antes de llevarla a campo.",
      },
      {
        type: "callout",
        variant: "info",
        title: "En una línea",
        body: "Es el usuario al que le preguntas “¿esto te serviría?” cuando no tienes a la persona real a la mano.",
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
          { title: "Técnico de campo", desc: "El que ejecuta las órdenes en la calle. → [link al proyecto]" },
          { title: "Supervisor operativo", desc: "El que coordina y vigila que todo se cumpla. → [link al proyecto]" },
          { title: "Gerente de operaciones", desc: "Solo como contexto — no está construido a fondo, úsalo con cuidado. → [link]" },
        ],
      },
      {
        type: "section",
        id: "como-preguntar-bien",
        heading: "Cómo hacer una buena consulta",
        body: "Responde mejor si le preguntas con una situación concreta. Menos “dame ventajas”, más “¿qué harías si…?”.",
      },
      {
        type: "example",
        label: "Ejemplo",
        you: "Estás en campo cerrando una orden y la app te pide un dato que no tienes. ¿Qué haces?",
        them: "Responde desde lo que hacen los técnicos reales —buscar alternativa, llamar al supervisor, dejarlo pendiente— y dice por qué, citando de dónde sale.",
      },
      {
        type: "callout",
        variant: "warn",
        title: "Evita",
        body: "Preguntas que lo obligan a inventar (algo de lo que no hay datos). Si no hay respaldo, dirá “Sin datos” — y eso está bien, es honesto.",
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
          { level: "Alto", tone: "hi", desc: "Palabras textuales de un usuario real. Puedes confiar." },
          { level: "Medio", tone: "mid", desc: "Deducido del contexto. Razonable, pero verifica si es clave." },
          { level: "Sin datos", tone: "lo", desc: "No hay respaldo. No lo tomes como verdad — ahí falta investigar." },
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Regla de oro",
        body: "Si la decisión es importante o cara de revertir, no te quedes con el arquetipo: úsalo para saber dónde mirar, y valida con usuarios reales.",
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
  metodo: {
    icon: "Lightbulb02",
    breadcrumb: ["Documentación", "Método"],
    title: "Cómo se hizo, y por qué así",
    lede: "Si quieres aplicar esto a tu propio producto, esto es lo que aprendimos. Incluye los errores que cometimos — para que no los repitas.",
    toc: ["La idea de fondo", "El proceso en 3 capas", "Los marcos", "En qué nos equivocamos"],
    blocks: [
      {
        type: "section",
        id: "la-idea-de-fondo",
        heading: "La idea de fondo",
        body: "El usuario sintético no reemplaza al usuario real. Sirve para refinar una idea antes de ir a campo, cuando el tiempo de las personas reales es escaso. Y solo funciona si está anclado a datos reales: si lo construyes desde tu percepción, la IA te complace y te devuelve lo que quieres oír. Sin datos reales detrás, no es un usuario — es una suposición.",
      },
      {
        type: "section",
        id: "el-proceso-en-3-capas",
        heading: "El proceso, en tres capas",
        body: "Pensamos el dato como algo que va madurando: de crudo a consultable.",
      },
      {
        type: "pipeline",
        layers: [
          { tag: "Bronce", tone: "b", title: "Dato crudo", desc: "Entrevistas, encuestas, pruebas — tal como salieron de campo. Viven en OneDrive." },
          { tag: "Plata", tone: "s", title: "Estructura", desc: "Se extraen las señales de cada usuario (qué lo motiva, qué lo bloquea, cómo resuelve, qué es éxito), con un nivel de confianza cada una." },
          { tag: "Oro", tone: "g", title: "Arquetipo", desc: "El perfil consultable, en un proyecto de Claude. Lo que el equipo usa." },
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "La regla que sostiene todo",
        body: "Nada entra al perfil sin una fuente real que lo respalde. Si no hay respaldo, se marca “Sin datos”. No se rellena con suposiciones.",
      },
      {
        type: "section",
        id: "los-marcos",
        heading: "Los marcos que lo respaldan",
      },
      {
        type: "list",
        items: [
          "Alan Cooper — los usuarios se agrupan por lo que quieren lograr y cómo se comportan, no por edad ni cargo. Por eso técnico y supervisor son arquetipos distintos: quieren cosas distintas.",
          "Don Norman — se entiende al usuario en tres niveles: visceral (lo que siente al instante), conductual (cómo usa y qué lo frustra) y reflexivo (cómo la herramienta lo hace verse a sí mismo).",
        ],
      },
      {
        type: "paragraph",
        body: "Hacia adelante hay más capas por sumar (contexto, valores, ética). Esa es la evolución del método, no algo cerrado.",
      },
      {
        type: "section",
        id: "en-que-nos-equivocamos",
        heading: "En qué nos equivocamos",
      },
      {
        type: "callout",
        variant: "warn",
        title: "Error 1 · de origen",
        body: "Al principio construimos el usuario desde nuestro propio criterio, con preguntas que nos dio una IA y respondimos como creíamos. Era un supuesto disfrazado de dato. De ahí nació la regla “nada sin fuente”.",
      },
      {
        type: "callout",
        variant: "warn",
        title: "Error 2 · de proceso",
        body: "Al convertir una fuente, la IA alteró una cita: inventó una palabra y fusionó frases. Se detectó porque el proceso obliga a verificar cada cita contra su fuente original antes de que entre a un arquetipo.",
      },
      {
        type: "paragraph",
        body: "Los dos errores dejan la misma lección: la IA ayuda, pero el criterio humano valida. Nunca al revés.",
      },
    ],
  },

  // ---------------------------------------------------------
  construir: {
    icon: "Tool02",
    breadcrumb: ["Documentación", "Construir"],
    title: "Construir o actualizar un arquetipo",
    lede: "La receta para cuando llega una fuente nueva (una entrevista, una prueba) y quieres que el arquetipo la incorpore.",
    toc: ["Paso a paso", "Cuándo versionar", "Sobre la herramienta"],
    blocks: [
      {
        type: "section",
        id: "paso-a-paso",
        heading: "Paso a paso",
      },
      {
        type: "steps",
        items: [
          { title: "Guarda la fuente cruda", desc: "La grabación, transcripción o archivo original va a OneDrive (Bronce). Nunca se borra ni se edita." },
          { title: "Conviértela a documento estructurado", desc: "Se transcribe y se ordena en un documento anónimo, con las secciones del perfil y marcando las citas textuales. Aquí validas tú — no lo dejes en automático." },
          { title: "Extrae las señales", desc: "Con la herramienta de procesamiento, saca las señales del conjunto de fuentes, separadas por arquetipo (técnico / supervisor), cada una con su nivel de confianza." },
          { title: "Verifica antes de subir", desc: "Contrasta cada cita contra su fuente original. Si algo no coincide o no tiene respaldo, no entra o se marca “Sin datos”." },
          { title: "Actualiza el arquetipo y versiona", desc: "Pega las señales nuevas en el proyecto de Claude. Anota la versión: si es señal nueva sube de versión; si solo refuerza algo, sube su confianza." },
        ],
      },
      {
        type: "section",
        id: "cuando-versionar",
        heading: "Cuándo crear una versión nueva",
      },
      {
        type: "list",
        items: [
          "Señal nueva o que contradice lo que había → versión nueva (ej. v2.0).",
          "Señal que solo refuerza lo existente → misma versión, sube la confianza.",
          "Si contradice algo → no cambies nada aún, revísalo antes.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        id: "sobre-la-herramienta",
        title: "Sobre la herramienta",
        body: "La herramienta de procesamiento (NotebookLM, Copilot u otra) es intercambiable. Lo que no se toca es la fuente en OneDrive: si cambias de herramienta, subes los mismos documentos y sigues.",
      },
    ],
  },

  // ---------------------------------------------------------
  calidad: {
    icon: "CheckVerified01",
    breadcrumb: ["Documentación", "Calidad"],
    title: "Cómo saber que está bien",
    lede: "Lo que hace que un arquetipo sea confiable y no un invento. Si algo de esto no se cumple, no está listo para usarse.",
    toc: ["Todo tiene fuente", "Todo tiene confianza", "Se contrasta con la realidad", "Se dicen los vacíos"],
    blocks: [
      {
        type: "section",
        id: "todo-tiene-fuente",
        heading: "Todo tiene fuente",
        body: "Cada afirmación del arquetipo se puede rastrear a una fuente real. Si alguien pregunta “¿de dónde salió esto?”, siempre hay respuesta. Lo que no tiene respaldo, se marca “Sin datos” — no se disfraza de hallazgo.",
      },
      {
        type: "section",
        id: "todo-tiene-confianza",
        heading: "Todo tiene nivel de confianza",
      },
      {
        type: "confidence",
        items: [
          { level: "Alto", tone: "hi", desc: "Palabras literales del usuario." },
          { level: "Medio", tone: "mid", desc: "Inferido del contexto." },
          { level: "Sin datos", tone: "lo", desc: "Sin respaldo directo." },
        ],
      },
      {
        type: "section",
        id: "se-contrasta-con-la-realidad",
        heading: "Se contrasta contra la realidad",
        body: "Para medir qué tan confiable es un arquetipo, se le hacen las mismas preguntas de una prueba real —a ciegas, sin darle los resultados— y se compara. El hallazgo honesto: el sintético anticipa dónde está el problema, pero no qué tan grave es. Dice dónde mirar; la prueba real mide cuánto duele.",
      },
      {
        type: "section",
        id: "se-dicen-los-vacios",
        heading: "Se dicen los vacíos",
        body: "Un arquetipo honesto declara lo que no sabe. Ejemplo real: no tenemos datos de técnicos contratistas, solo vinculados — así que el arquetipo lo dice en vez de inventarlo.",
      },
      {
        type: "callout",
        variant: "ok",
        title: "La prueba de fuego",
        body: "Un buen usuario sintético es capaz de responder “no sé, no tengo datos de eso”. Ese es el mejor indicador de que está bien construido.",
      },
    ],
  },

  // ---------------------------------------------------------
  investigaciones: {
    icon: "SearchList",
    breadcrumb: ["Documentación", "Investigaciones"],
    title: "Las investigaciones",
    lede: "Todo lo que alimentó a los usuarios sintéticos. Esta es la biblioteca del proyecto — la evidencia detrás de cada arquetipo.",
    toc: ["Catálogo de fuentes", "Dónde vive cada cosa"],
    blocks: [
      {
        type: "section",
        id: "catalogo-de-fuentes",
        heading: "Catálogo de fuentes",
      },
      {
        type: "table",
        head: ["Fuente", "Tipo", "Arquetipo", "Confianza"],
        rows: [
          ["Entrevistas viscerales", "Entrevista", "Técnico y Supervisor", { pill: "Alta", tone: "hi" }],
          ["Encuesta vista de mapa", "Encuesta", "Supervisor", { pill: "Direccional", tone: "mid" }],
          ["Prueba de automatizaciones", "Maze (no moderada)", "Supervisor", { pill: "Direccional", tone: "mid" }],
          ["Formularios dinámicos", "Usabilidad", "Supervisor", { pill: "Alta", tone: "hi" }],
          ["Pruebas de campo", "Observación", "Técnico", { pill: "Alta", tone: "hi" }],
        ],
        note: "Tabla de ejemplo — reemplazar con el listado real.",
      },
      {
        type: "section",
        id: "donde-vive-cada-cosa",
        heading: "Dónde vive cada cosa",
      },
      {
        type: "list",
        items: [
          "Fuentes crudas (grabaciones, transcripciones, archivos) → OneDrive de la empresa.",
          "Documentos estructurados (las fuentes ya ordenadas y anónimas) → OneDrive.",
          "Arquetipos consultables → proyectos de Claude.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Anonimato",
        body: "Las fuentes estructuradas van sin nombres reales. La identidad de los participantes se protege — se usan roles, no personas.",
      },
    ],
  },
};
