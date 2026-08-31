// ============================================================
//  INVESTIGACIONES — CONTENIDO PROFUNDIZADO
//  Cada investigación es una unidad con: id, titulo, descripcion
//  (para la card), fecha, perfil y blocks (el detalle completo).
//
//  La página índice muestra las cards; cada card abre su página
//  propia en /investigaciones/:id con todo el detalle.
//
//  Sin "ver reporte completo": todo el detalle vive aquí.
//  La "Dimensión emocional" conserva su nota de síntesis por validar.
// ============================================================

// ---- PÁGINA ÍNDICE (catálogo) ----
export const INVESTIGACIONES_INDEX = {
  breadcrumb: ["Documentación", "Investigaciones"],
  title: "Las investigaciones",
  lede: "Todo lo que alimentó a los usuarios sintéticos. Cada tarjeta abre el detalle completo de una investigación: qué buscábamos, cómo se hizo, qué encontramos y qué quedó por fuera. Ordenadas de la más reciente a la más antigua, muestran cómo evolucionó el producto de enerBit a KantiA.",
};

// ---- DETALLE DE CADA INVESTIGACIÓN ----
export const INVESTIGACIONES = [
  // ========== 1. AUTOMATIZACIONES ==========
  {
    id: "automatizaciones",
    titulo: "Automatizaciones",
    descripcion: "¿El módulo de automatizaciones de órdenes es usable? Prueba en Maze con supervisores.",
    fecha: "Julio 2026",
    perfil: "Supervisor operativo",
    blocks: [
      { type: "section", id: "que-buscabamos", heading: "Qué buscábamos responder",
        body: "El módulo de automatizaciones permite que, al pasar algo con una orden (por ejemplo, que se finalice), el sistema haga una acción sola: enviar un correo, generar un PDF. La pregunta era directa: ¿un supervisor puede crear, editar y revisar estas automatizaciones sin ayuda? ¿El diseño se entiende solo?" },
      { type: "section", id: "como-se-hizo", heading: "Cómo se hizo",
        body: "Prueba de usabilidad no moderada en Maze, sobre un prototipo. Los participantes hicieron tres tareas por su cuenta, sin un moderador guiándolos: crear una automatización, editar y desactivar una existente, y revisar el historial de eventos. Se midió éxito, tiempo, misclicks (clics fuera de ruta) y facilidad percibida." },
      { type: "section", id: "a-quien", heading: "A quién",
        body: "4 supervisores operativos (n=3 por tarea tras un abandono temprano). Muestra pequeña: los resultados son direccionales y cualitativos, orientan la iteración, no la cierran estadísticamente." },
      { type: "section", id: "resultados", heading: "Resultados por tarea" },
      { type: "confidence", items: [
        { level: "Crear, 75%", tone: "hi", desc: "éxito 3 de 4, facilidad 4.3 sobre 7" },
        { level: "Editar y desactivar, 66.7%", tone: "mid", desc: "éxito 2 de 3, facilidad 3.0 sobre 7, la peor percibida" },
        { level: "Ver eventos, 66.7%", tone: "mid", desc: "éxito 2 de 3, facilidad 4.0 sobre 7" },
      ]},
      { type: "section", id: "hallazgos", heading: "Qué encontramos" },
      { type: "list", items: [
        "El flujo, una vez dentro, funciona: la arquitectura base del módulo es correcta.",
        "La fricción está en un solo punto, la pantalla-lista: ahí conviven sin jerarquía el menú de tres puntos (editar), la pestaña de eventos (ver) y el toggle Activa (desactivar), y ninguna comunica su función.",
        "Los usuarios caen en la trampa de crear: al no encontrar cómo editar o ver eventos, terminan repitiendo el flujo de crear.",
        "La percepción es más amable que el comportamiento: dijeron que era fácil, pero hubo abandonos y atascos largos. Hay que apoyarse en lo observado, no solo en lo declarado.",
      ]},
      { type: "section", id: "recomendaciones", heading: "Recomendaciones" },
      { type: "list", items: [
        "Toggle «Activa» como control de estado legible: etiqueta Activa e Inactiva, para que se entienda como la forma de desactivar sin borrar.",
        "Elevar el historial de eventos a un acceso claro: hoy es una pestaña tenue, y es donde el usuario confirma que su automatización se ejecutó.",
        "Cortar la trampa de crear: al editar, abrir la automatización existente con sus datos cargados y anunciarlo, para que editar no se confunda con crear una nueva.",
        "Reducir el ruido de la lista: que solo lo accionable parezca accionable.",
      ]},
      { type: "callout", variant: "info", title: "Conclusión",
        body: "El diseño funciona como base validada. No hay que rehacer flujos, sino resolver el descubrimiento en la pantalla-lista, el único cuello de botella real y compartido por las tres tareas. No está listo para producción, pero está a una iteración de estarlo." },
    ],
  },

  // ========== 2. FORMULARIOS DINÁMICOS ==========
  {
    id: "formularios-dinamicos",
    titulo: "Formularios dinámicos",
    descripcion: "¿El módulo de formularios es fácil de usar y aporta valor real a los supervisores?",
    fecha: "Junio 2026",
    perfil: "Supervisor operativo",
    blocks: [
      { type: "section", id: "que-buscabamos", heading: "Qué buscábamos responder",
        body: "Se validó la versión QA del módulo de formularios dinámicos. La pregunta tenía dos partes: ¿es fácil de usar? y ¿aporta valor real para los supervisores de campo? La distinción importaba: un módulo puede ser valioso y aun así difícil de usar." },
      { type: "section", id: "como-se-hizo", heading: "Cómo se hizo",
        body: "Validación de usabilidad de la versión QA del módulo, con entrevistas donde cada supervisor intentaba crear un formulario mientras se observaba dónde se trababa y qué decía. Se registró el sentimiento de cada participante además de su desempeño." },
      { type: "section", id: "a-quien", heading: "A quién",
        body: "4 supervisores entrevistados: Kathe (positivo con reservas), Carlos (muy positivo), Alex (positivo crítico) y Aníbal (muy positivo articulado)." },
      { type: "callout", variant: "info", title: "Resumen",
        body: "El módulo funciona y aporta valor: los 4 lograron crear un formulario y los 4 ven utilidad real. Pero llegar al resultado requirió guía constante. Los problemas no son conceptuales, entienden qué es y para qué sirve, sino de claridad de interfaz: labels confusos, opciones poco descubribles y un condicional que necesita andamiaje." },
      { type: "section", id: "hallazgos", heading: "Qué encontramos" },
      { type: "list", items: [
        "El valor del módulo NO está en duda: 4 de 4 ven utilidad, 2 con intención de uso inmediato.",
        "La facilidad de uso SÍ está en duda: ninguno completó sin guía. La fricción es operativa, no conceptual.",
        "Renombrar «placeholder» y otros labels confusos: los 4 tuvieron problema con ese término, 3 propusieron el mismo cambio (texto de ayuda o guía).",
        "Hacer descubribles los elementos del editor: funciones valiosas que los usuarios no encuentran solos (panel de tipos de campo, botón de nueva sección, edición del nombre del formulario).",
        "Mejorar la lógica condicional: entienden su valor pero luchan con la configuración. Falta lógica compuesta (varias condiciones).",
        "Un bug bloqueante en el componente «tipo lista» al editar.",
        "Gaps esperados en field services: captura directa desde la cámara, escaneo de QR y códigos de barra, duplicar campos, plantilla base para no arrancar de cero.",
      ]},
      { type: "callout", variant: "warn", title: "Recomendación",
        body: "Pulir antes de escalar. La base es sólida, pero soltar la versión actual a más usuarios sin ajustar nomenclatura y descubribilidad generaría tickets de soporte evitables." },
    ],
  },

  // ========== 3. VISTA DE MAPA ==========
  {
    id: "vista-de-mapa",
    titulo: "Vista de mapa",
    descripcion: "¿Vale la pena desarrollar una nueva vista de mapa para las órdenes? Encuesta de preferencia.",
    fecha: "Junio 2026",
    perfil: "Supervisor operativo",
    blocks: [
      { type: "section", id: "que-buscabamos", heading: "Qué buscábamos responder",
        body: "El equipo evaluaba si valía la pena desarrollar una nueva vista de mapa para las órdenes. Ya existían vista de lista y calendario, más un mapa de consulta que casi no se usaba. La pregunta de fondo: ¿el dolor real está en «ver un mapa», o en otra cosa que el mapa no resuelve?" },
      { type: "section", id: "como-se-hizo", heading: "Cómo se hizo",
        body: "Encuesta de preferencia revelada: en vez de preguntar si el mapa «gusta», se puso a los supervisores a elegir cuando debían renunciar a algo (una sola mejora, una sola vista). Eso revela qué priorizan de verdad, no lo que suena bien. Contrastaba una hipótesis previa de los usuarios sintéticos y del análisis de mercado." },
      { type: "section", id: "a-quien", heading: "A quién",
        body: "9 supervisores. Señal direccional, no estadística: con esta muestra el valor está en el patrón, no en los porcentajes exactos." },
      { type: "section", id: "hallazgos", heading: "Qué encontramos" },
      { type: "list", items: [
        "Cuando deben elegir una sola mejora, solo 1 de 9 pide un mapa. Los otros 8 piden monitoreo en vivo (avisos de atraso), agrupación por cercanía y resumen de carga por zona.",
        "El mapa actual se usa poco o nada (6 de 9), y 3 ni sabían que existía. La razón no es rechazo a la idea, sino que el que hay se queda corto.",
        "Lo único unánime (9 de 9): lo mejor para repartir es las dos cosas, agrupar automáticamente y verlas en el mapa. El mapa se valora como capa de visualización sobre la agrupación, no como función autónoma.",
      ]},
      { type: "callout", variant: "info", title: "Lectura para producto",
        body: "Invertir en una vista de mapa por sí sola subentregaría valor. El dolor real está en agrupar por cercanía y monitorear el avance en vivo. El mapa es deseable como superficie de esas capacidades, no como el entregable en sí." },
      { type: "callout", variant: "warn", title: "Límite de esta fuente",
        body: "n=9, direccional. La pregunta que ofrecía el mapa lo daba siempre como parte de «las dos cosas», así que no se puede aislar cuánto pesa el mapa por sí mismo. Algunos dolores (acceso a edificios, horarios) son externos al producto." },
    ],
  },

  // ========== 4. DIMENSIÓN EMOCIONAL ==========
  {
    id: "dimension-emocional",
    titulo: "Dimensión emocional",
    descripcion: "Cómo se sienten el técnico y el supervisor en los momentos de error, logro y presión.",
    fecha: "Julio 2026",
    perfil: "Técnico y supervisor",
    blocks: [
      { type: "callout", variant: "warn", title: "Nota, síntesis pendiente de validar",
        body: "Este consolidado se sintetizó a partir de las 5 entrevistas individuales, aún no tiene un reporte transversal propio. Revísalo antes de darlo por cerrado." },
      { type: "section", id: "que-buscabamos", heading: "Qué buscábamos responder",
        body: "Las investigaciones anteriores cubrían bien qué hacen los usuarios y qué los traba, pero poco de qué sienten. Esta ronda buscaba cerrar ese vacío: cómo se siente el técnico y el supervisor en los momentos de error, de logro y de presión. No qué opinan del producto, sino cómo lo viven." },
      { type: "section", id: "como-se-hizo", heading: "Cómo se hizo",
        body: "Entrevistas no estructuradas, guiadas por preguntas emocionales sobre frustración, éxito y la relación personal con la tecnología y el cambio. En vez de tareas, conversación abierta para dejar salir lo emocional." },
      { type: "section", id: "a-quien", heading: "A quién",
        body: "5 sesiones: 2 técnicos, 2 supervisores y 1 mixta (un supervisor con perfil muy técnico). Todos vinculados." },
      { type: "section", id: "hallazgos", heading: "Qué encontramos" },
      { type: "list", items: [
        "Supervisor, pérdida de visibilidad: cuando el sistema se cae se siente ciego, incómodo, maluco. Impotencia por no poder ayudar a los técnicos, con las cuadrillas presionando.",
        "Técnico, la autonomía como alivio: resolver solo en campo produce una sensación muy bacana. Depender de otro lo estanca. Rechazo al papel, no vuelve ni a palo.",
        "Ambos, relación con el cambio: baja ansiedad ante la marca, pero la virtualidad (Teams) dio duro a los de perfil más operativo. Los vinculados observados son tecnófilos.",
        "Cómo se ven a sí mismos: la herramienta los hace sentir más eficientes y tecnológicos. El reconocimiento es asimétrico, no te premian por los logros, solo se notan los fracasos.",
      ]},
      { type: "callout", variant: "info", title: "Por qué importa",
        body: "Saber lo que sienten cambia decisiones de diseño: ante una caída, el supervisor no necesita un mensaje de error, necesita saber qué hacer mientras tanto. Vacío honesto: todas las fuentes son vinculados, no hay datos de contratistas." },
    ],
  },

  // ========== 5. MÓDULO PRISMA ==========
  {
    id: "modulo-prisma",
    titulo: "Módulo Prisma",
    descripcion: "Cómo usan y qué mejorarían del módulo Prisma para consultar y programar órdenes.",
    fecha: "Abril 2025",
    perfil: "Supervisores",
    blocks: [
      { type: "section", id: "que-buscabamos", heading: "Qué buscábamos responder",
        body: "Prisma es el módulo para consultar y programar órdenes de servicio. La pregunta: cómo lo usan de verdad en su día a día, qué valoran y qué mejorarían. Entender el uso real, no el esperado." },
      { type: "section", id: "como-se-hizo", heading: "Cómo se hizo",
        body: "Entrevistas individuales sobre el uso del módulo. Se recogió, por cada persona, lo que funciona, lo que se puede mejorar y sus ideas propias, y luego se cruzaron para encontrar patrones comunes." },
      { type: "section", id: "a-quien", heading: "A quién",
        body: "Aníbal y Carlos (uso diario) y Diego Alejandro (uso semanal). Los tres consideran Prisma clave para ver órdenes futuras." },
      { type: "section", id: "hallazgos", heading: "Qué encontramos" },
      { type: "list", items: [
        "Lo que funciona: consulta rápida de órdenes por zona, técnico y dirección, programación a futuro, colores que ayudan a ver pendientes. Prefieren Prisma sobre otros tableros por su practicidad.",
        "Filtros insuficientes: solo por departamento. Faltan ciudad, tipo de orden, rango de fechas y dirección.",
        "Acciones limitadas: no se puede cancelar ni editar órdenes directamente desde Prisma.",
        "Detalle incompleto: no muestra hora real de inicio y fin, ni quién creó la orden, ni el medidor asignado.",
        "Problemas de visualización: el «+ tantas» oculta órdenes, no hay continuidad semanal al cambiar de mes, y la carga es lenta.",
      ]},
      { type: "section", id: "recomendaciones", heading: "Recomendaciones" },
      { type: "list", items: [
        "Filtros: incluir por ciudad, tipo de orden, rango de fechas y dirección específica.",
        "Acciones: permitir edición y cancelación directa desde Prisma.",
        "Detalle: mostrar hora real de inicio y fin, creador de la orden, motivo y medidor asignado.",
        "Visualización: ampliar órdenes visibles sin «+ tantas», mostrar continuidad semanal al cambiar de mes, auto-actualización sin refrescar.",
        "Rendimiento: optimizar tiempos de carga.",
      ]},
      { type: "callout", variant: "info", title: "Conclusión",
        body: "Prisma ya es una herramienta clave, pero está limitada en filtros, acciones y visualización. Con mejoras en control operativo, accesibilidad a la información y eficiencia visual, puede volverse un módulo mucho más potente." },
    ],
  },

  // ========== 6. SESIÓN GRUPAL ==========
  {
    id: "sesion-grupal",
    titulo: "Sesión grupal, Ópera y Prisma",
    descripcion: "Validación del aplicativo con roles de decisión y registro (gerencia y análisis).",
    fecha: "Abril 2025",
    perfil: "Gerente y analista",
    blocks: [
      { type: "section", id: "que-buscabamos", heading: "Qué buscábamos responder",
        body: "Validar el aplicativo con los roles de decisión y registro: cómo lo ven quienes coordinan la operación y quienes crean y programan las órdenes. Entender el salto de valor frente a cómo trabajaban antes." },
      { type: "section", id: "como-se-hizo", heading: "Cómo se hizo",
        body: "Sesión grupal con recorrido por el aplicativo, recogiendo contexto de cómo trabajaban antes del sistema, hallazgos de uso, cosas positivas y puntos a mejorar." },
      { type: "section", id: "a-quien", heading: "A quién",
        body: "El gerente de operaciones (responsable de toda la operación de la comercializadora) y el analista de registro de fronteras (recibe peticiones, crea y programa órdenes, da instrucciones a técnicos)." },
      { type: "section", id: "contexto", heading: "Cómo trabajaban antes",
        body: "El proceso anterior era completamente manual: formularios impresos que no siempre quedaban diligenciados, la programación de visitas en un Google Sheets público, coordinación con técnicos por WhatsApp. No había trazabilidad de materiales ni de visitas repetidas, y los errores de campo eran difíciles de rastrear." },
      { type: "section", id: "hallazgos", heading: "Qué encontramos" },
      { type: "list", items: [
        "Órdenes priorizadas por hora de creación y no de actividad, lo que desordena al técnico en campo.",
        "No se puede eliminar una orden de servicio no ejecutada.",
        "El campo Dirección se usa mal porque la lista no muestra el nombre del cliente.",
        "Buscador sensible a mayúsculas y minúsculas, lo que genera confusión.",
        "Sin exportación a PDF, sin tipos de orden diferenciados, sin notificaciones automáticas al crear una orden.",
        "Errores difíciles de rastrear: no hay medidores disponibles, factor múltiplo mal registrado sin corrección retroactiva.",
      ]},
      { type: "callout", variant: "ok", title: "Lo positivo del producto",
        body: "Percepción general muy positiva, muy intuitivo y fácil de usarlo. El salto de valor, de operación manual a información trazable, es reconocido. La trazabilidad se ve como el mayor diferenciador. Equipo receptivo y con disposición al cambio." },
      { type: "callout", variant: "warn", title: "Límite de esta sesión",
        body: "Faltó el perfil técnico de campo, que es el usuario más intensivo del app móvil. Casi toda la retroalimentación de ese perfil llegó a través de un intermediario, lo que introduce sesgo." },
    ],
  },

  // ========== 7. FORMULARIO PRELIMINAR ==========
  {
    id: "formulario-preliminar",
    titulo: "Formulario preliminar",
    descripcion: "¿Los usuarios comprenden el formulario y agregan los elementos correctamente?",
    fecha: "Febrero 2025",
    perfil: "Técnico y supervisor",
    blocks: [
      { type: "section", id: "que-buscabamos", heading: "Qué buscábamos responder",
        body: "Evaluar la claridad y comprensión del nuevo formulario. En concreto: ¿los usuarios identifican correctamente cuándo un elemento es un gabinete y cuándo es individual? ¿Comprenden la estructura del formulario y cómo agregar elementos adicionales?" },
      { type: "section", id: "como-se-hizo", heading: "Cómo se hizo",
        body: "Prueba de usabilidad remota. Cada participante intentaba completar tareas concretas (agregar gabinete, transformador, medidores, revisar sección de actividades) mientras se observaba dónde dudaba y qué comentaba." },
      { type: "section", id: "a-quien", heading: "A quién",
        body: "Varios participantes de perfil técnico y de supervisión: Aníbal, Diego A, Carlos, Bladimir, Diego Alej y Alex." },
      { type: "section", id: "hallazgos", heading: "Qué encontramos" },
      { type: "list", items: [
        "La mayoría completó las tareas de agregar gabinete, transformador, medidores y revisar actividades, varias al 100%.",
        "Fricciones de nomenclatura: términos como referencia, anclado o modo planta generan dudas sobre qué dato ingresar.",
        "Necesidad de validaciones condicionales y ayuda contextual: los campos que solo aplican a ciertos casos deberían mostrarse según corresponda.",
        "La percepción positiva convive con fricciones reales: hay que apoyarse en lo observado, no solo en lo declarado.",
      ]},
      { type: "callout", variant: "info", title: "Recomendación",
        body: "Simplificar el lenguaje técnico, estandarizar e incluir ayudas contextuales como tooltips o ejemplos. Validar campos obligatorios con opciones en lugar de texto libre donde sea posible." },
    ],
  },

  // ========== 8. VISITA A CAMPO ==========
  {
    id: "visita-a-campo",
    titulo: "Visita a campo",
    descripcion: "Validar el formulario preliminar en terreno real y entender las condiciones de campo.",
    fecha: "Febrero 2025",
    perfil: "Técnico de campo",
    blocks: [
      { type: "section", id: "que-buscabamos", heading: "Qué buscábamos responder",
        body: "Validar el formulario preliminar en terreno real y entender las condiciones físicas donde se usa: cómo son los gabinetes, los medidores, las medidas semidirectas. Ver si lo que funciona en pantalla funciona en la calle." },
      { type: "section", id: "como-se-hizo", heading: "Cómo se hizo",
        body: "Prueba de usabilidad semi-estructurada, presencial, con visita a campo. Se acompañó al técnico en sitio, se registró el uso del formulario en condiciones reales y se documentó con registro fotográfico (medidor, TC, cable control, gabinetes)." },
      { type: "section", id: "a-quien", heading: "A quién",
        body: "Técnicos del sector eléctrico y electrónico, en Cali, Valle del Cauca, los días 6 y 7 de febrero de 2025." },
      { type: "section", id: "hallazgos", heading: "Qué encontramos" },
      { type: "list", items: [
        "Diferenciar gabinete e individual resultó complicado por la ubicación de esa sección en el formulario. El 70% completó la tarea.",
        "Modificar la cantidad de gabinetes sí fue claro. El 100% completó la tarea.",
        "En campo, los gabinetes no siempre contienen la misma cantidad de medidores que su capacidad. En medidas semidirectas cada medidor se encuentra de forma individual.",
        "Observaciones de terreno: la telemetría lleva tiempo, a veces la caja viene sin normalizar, los materiales de la previa deben mantenerse, la generación de diagramas no está funcionando.",
      ]},
      { type: "callout", variant: "info", title: "Aporte de esta investigación",
        body: "Es la base de campo del proyecto. Conectó el formulario con la realidad física y dejó registro fotográfico. Fundamenta por qué la investigación de campo es insustituible: hay cosas que solo se ven estando ahí." },
    ],
  },
];
