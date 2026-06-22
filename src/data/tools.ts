export interface GeoShape {
  type: "square" | "circle" | "rect";
  size: string;
  color: string;
  position: string;
  rotation?: string;
}

export interface Card {
  tag: string;
  name: string;
  desc: string;
  badges: string[];
  variant?: "hi" | "hi2";
  style?: string;
  tagStyle?: string;
}

export interface TableRow {
  endpoint: string;
  what: string;
  status: "ga" | "beta" | "free" | "plus";
  when: string;
}

export interface Section {
  label: string;
  title: string;
  desc?: string;
  cards?: Card[];
  table?: { headers: string[]; rows: TableRow[] };
}

export interface DecisionCell {
  question: string;
  answer: string;
  note: string;
}

export interface Tool {
  id: string;
  name: string;
  heroBg: string;
  eyebrow: string;
  headline: string[];
  sub: string;
  tags: string[];
  shapes: GeoShape[];
  sections: Section[];
  stripe: string;
  stripeBg?: string;
  decisions: DecisionCell[];
  footerLabel: string;
  footerLink: { text: string; href: string };
}

export const tools: Tool[] = [
  {
    id: "claude",
    name: "Claude",
    heroBg: "#0a0e0a",
    eyebrow: "Anthropic · Referencia 2025–2026",
    headline: ["CLAUDE", "CAPACIDADES", "Y API"],
    sub: "Familia de modelos Opus / Sonnet / Haiku para texto, código, visión, agentes y computer use. Disponible vía API, Amazon Bedrock, Vertex AI y Microsoft Foundry.",
    tags: ["Multimodal (texto + imagen)", "Computer Use", "Claude Code", "200K tokens contexto", "Constitutional AI"],
    shapes: [
      { type: "square", size: "w-60 h-60", color: "bg-[#B8E04A]", position: "-top-16 left-[calc(100%-140px)]", rotation: "rotate-[18deg]" },
      { type: "circle", size: "w-40 h-40", color: "bg-[#0052E0]", position: "top-[20%] -left-16" },
      { type: "rect", size: "w-52 h-36", color: "bg-[#FFE600]", position: "-bottom-10 left-[calc(100%-120px)]", rotation: "-rotate-[14deg]" },
      { type: "square", size: "w-40 h-40", color: "bg-[#4CAF50]", position: "-bottom-6 -left-14", rotation: "rotate-[28deg]" },
    ],
    sections: [
      {
        label: "01 — Familia de modelos",
        title: "Tres niveles: Opus, Sonnet, Haiku",
        desc: 'Cada tier resuelve una necesidad distinta. No hay "el mejor" en abstracto: hay el más adecuado para cada tarea y presupuesto.',
        cards: [
          { tag: "Más potente · Agentes", name: "Claude Opus 4.8", desc: "El modelo más capaz de Anthropic para razonamiento complejo, coding de largo alcance y trabajo autónomo. Precio: $5/$25 por millón de tokens. En Claude Code, pide las preguntas correctas y atrapa sus propios errores.", badges: ["claude-opus-4-8", "200K ctx", "Extended thinking"], variant: "hi" },
          { tag: "Balance · Producción", name: "Claude Sonnet 4.6", desc: "El modelo de producción por defecto para la mayoría de casos. Balance entre capacidad, velocidad y costo. SWE-bench 72.7% en coding. Disponible en plan gratuito y Pro.", badges: ["claude-sonnet-4-6", "200K ctx"] },
          { tag: "Velocidad · Costo bajo", name: "Claude Haiku 4.5", desc: "El modelo más rápido y económico. Para tareas de alto volumen, chatbots, pipelines de procesamiento y casos donde la latencia importa. Primer Haiku con Computer Use.", badges: ["claude-haiku-4-5", "200K ctx", "Computer Use"] },
          { tag: "Frontier · Jun 2026", name: "Claude Fable 5", desc: "El modelo más avanzado de Anthropic disponible públicamente, anunciado el 9 de junio de 2026. Disponible vía API, Bedrock, Vertex AI y Microsoft Foundry. Para workloads que necesitan máxima capacidad.", badges: ["claude-fable-5", "GA jun 2026"], style: "bg-[#0a0a12] border-[#1e1e2e]", tagStyle: "text-[#0040b0]" },
        ],
      },
      {
        label: "02 — Capacidades principales",
        title: "Lo que Claude puede hacer",
        desc: "Todos los modelos soportan texto e imagen de entrada, salida de texto, multilingüe y visión. Lo que varía es la profundidad de razonamiento y las capacidades agénticas.",
        cards: [
          { tag: "Core", name: "Texto y razonamiento", desc: "Chat, análisis, escritura, resumen, Q&A sobre documentos. Extended thinking para razonamiento profundo en problemas complejos. Adaptive thinking ajusta automáticamente cuánto pensar según la dificultad.", badges: ["Messages API", "Extended thinking"] },
          { tag: "Coding", name: "Claude Code", desc: "CLI para coding agéntico. Integración nativa con VS Code y JetBrains. Background tasks vía GitHub Actions. Para edición multi-archivo, debugging de repos completos y tareas de largo alcance. GA desde 2025.", badges: ["CLI", "VS Code", "JetBrains", "GitHub Actions"] },
          { tag: "Visión", name: "Análisis de imágenes y PDFs", desc: "Todos los modelos actuales soportan imagen de entrada. Opus 4.7+ soporta imágenes hasta 2,576px en el lado largo (~3.75 MP). Análisis de diagramas, estructuras químicas, documentos visuales, OCR.", badges: ["Imágenes", "PDFs", "Diagramas"] },
          { tag: "Agentes", name: "Computer Use", desc: "Claude ve la pantalla, mueve el cursor, hace clic y escribe como un humano. Sin APIs específicas de OS. Loop: percepción (screenshot) → razonamiento → acción. Para pasos sensibles pide confirmación. Disponible desde Haiku 4.5.", badges: ["Opus 4.x", "Sonnet 4.x", "Haiku 4.5"], variant: "hi2" },
          { tag: "API Features", name: "Tool use y MCP", desc: "Function calling, parallel tool use, MCP connector para servidores externos, Files API para documentos persistentes, Code Execution Tool, caché de prompts hasta 1 hora. Prompt caching con hasta 90% de ahorro.", badges: ["Tool use", "MCP", "Files API", "Prompt caching"] },
          { tag: "Seguridad", name: "Constitutional AI", desc: "El enfoque diferenciador de Anthropic. Claude está entrenado con principios de seguridad explícitos. Resultados 4x menos probables de dejar pasar errores de código sin señalarlos (Opus 4.8 vs 4.7). Honestidad y calibración como métricas de entrenamiento.", badges: ["Safety-first", "Honesty training"] },
        ],
      },
      {
        label: "03 — Endpoints de API",
        title: "Referencia técnica",
        desc: "La API de Claude usa la arquitectura Messages. Compatible con Amazon Bedrock y Vertex AI usando los mismos IDs de modelo.",
        table: {
          headers: ["Endpoint / Recurso", "Qué hace", "Estado", "Cuándo usarlo"],
          rows: [
            { endpoint: "/v1/messages", what: "Chat y razonamiento", status: "ga", when: "El endpoint principal. Conversación, análisis, coding, visión." },
            { endpoint: "/v1/messages (streaming)", what: "Respuesta en streaming", status: "ga", when: "UX más fluida, respuestas largas, agentes en tiempo real." },
            { endpoint: "Message Batches API", what: "Procesamiento batch", status: "ga", when: "Hasta 50% de ahorro en costo. Para tareas asíncronas masivas." },
            { endpoint: "Tool use", what: "Function calling", status: "ga", when: "Conectar Claude a herramientas externas, APIs, bases de datos." },
            { endpoint: "Extended thinking", what: "Razonamiento profundo", status: "ga", when: "Problemas complejos donde vale la pena esperar más tiempo." },
            { endpoint: "Computer Use", what: "Agente de GUI", status: "beta", when: "Automatizar tareas en interfaces gráficas sin API disponible." },
            { endpoint: "Prompt caching", what: "Caché de contexto", status: "ga", when: "Hasta 90% de ahorro cuando se reutiliza el mismo contexto largo." },
            { endpoint: "MCP Connector", what: "Model Context Protocol", status: "ga", when: "Conectar Claude a servidores MCP externos. Google Drive, GitHub, etc." },
            { endpoint: "Files API", what: "Documentos persistentes", status: "ga", when: "Subir documentos una vez y referenciarlos en múltiples llamadas." },
          ],
        },
      },
    ],
    stripe: "CLAUDE ES EL MODELO DE REFERENCIA PARA CODING AGÉNTICO Y COMPUTER USE. DIFERENCIADOR: HONESTIDAD CALIBRADA Y CONSTITUTIONAL AI.",
    decisions: [
      { question: "¿Tu tarea es de coding complejo?", answer: "Claude Opus 4.8", note: "Líder en SWE-bench. Claude Code para repos completos y tareas de largo alcance con aprobación por pasos." },
      { question: "¿Necesitas agente autónomo de GUI?", answer: "Computer Use", note: "Ver pantalla + hacer clic. Para flujos sin API disponible. Desde Haiku 4.5 en adelante." },
      { question: "¿Manejas contextos muy largos?", answer: "200K tokens", note: "Todos los modelos Claude soportan 200K. Batch API permite hasta 300K output tokens." },
      { question: "¿La seguridad y honestidad son críticas?", answer: "Constitutional AI", note: "Entrenado explícitamente en principios de honestidad. 4x menos probabilidad de dejar pasar errores sin señalarlos." },
    ],
    footerLabel: "Anthropic · Claude API · Referencia 2025–2026",
    footerLink: { text: "docs.anthropic.com →", href: "https://docs.anthropic.com" },
  },
  {
    id: "gemini",
    name: "Gemini",
    heroBg: "#00060f",
    eyebrow: "Google DeepMind · Referencia 2025",
    headline: ["GEMINI", "CAPACIDADES", "Y API"],
    sub: "La familia de modelos más multimodal del mercado: texto, imagen, audio, video, código y robótica en una arquitectura nativa. Integrado con el ecosistema Google.",
    tags: ["Multimodal nativo", "1M tokens contexto", "Live API (voz en tiempo real)", "Computer Use (Project Mariner)", "Google Search integrado"],
    shapes: [
      { type: "circle", size: "w-64 h-64", color: "bg-[#4285F4]", position: "-top-18 left-[calc(100%-150px)]" },
      { type: "square", size: "w-44 h-44", color: "bg-[#FFE600]", position: "-top-10 -left-16", rotation: "rotate-[22deg]" },
      { type: "rect", size: "w-40 h-52", color: "bg-[#34A853]", position: "-bottom-8 -left-14", rotation: "-rotate-[8deg]" },
      { type: "circle", size: "w-36 h-36", color: "bg-[#EA4335]", position: "-bottom-10 left-[calc(100%-100px)]" },
    ],
    sections: [
      {
        label: "01 — Familia de modelos",
        title: "Pro, Flash, Flash-Lite y especializados",
        desc: "Gemini 2.5 es la generación actual. Pro para razonamiento profundo, Flash para velocidad y volumen, Live para voz en tiempo real, Imagen para generación visual.",
        cards: [
          { tag: "Más potente · Razonamiento", name: "Gemini 2.5 Pro", desc: 'Modelo flagship de Google. 1M tokens de contexto (2M en horizonte). Razonamiento "Thinking" integrado con presupuesto ajustable. Líder en WebDev Arena, MMMU (84%), VideoMME (84.8%).', badges: ["gemini-2.5-pro", "1M ctx", "Thinking", "Deep Think"], variant: "hi" },
          { tag: "Velocidad · Volumen", name: "Gemini 2.5 Flash", desc: "El modelo de producción para alta velocidad y costo eficiente. 20–30% más eficiente en tokens que versiones anteriores. Misma multimodalidad que Pro. Para chatbots, pipelines, tareas en tiempo real.", badges: ["gemini-2.5-flash", "1M ctx"] },
          { tag: "Tiempo real · Voz", name: "Gemini Live API", desc: "Modelo de voz en tiempo real con latencia menor a 1 segundo. Streaming de audio y video. Affective Dialogue (detecta emoción en la voz), Proactive Audio (ignora conversaciones de fondo), 30 voces HD en 24 idiomas.", badges: ["gemini-live-2.5-flash", "Audio + Video", "Tool use"] },
          { tag: "Imágenes", name: "Gemini Imagen 3", desc: "Generación y edición de imágenes de alta fidelidad. Nativo en la API. Imagen 3 para calidad, variantes Turbo para volumen. También disponible Imagen para video con Veo 2.", badges: ["imagen-3.0", "Edición nativa"] },
        ],
      },
      {
        label: "02 — Capacidades diferenciadoras",
        title: "Lo que Gemini tiene que otros no",
        desc: "Gemini 2.5 es el único modelo con multimodalidad nativa completa: texto, imagen, audio, video y código procesados en el mismo modelo, sin pipelines.",
        cards: [
          { tag: "Diferenciador #1", name: "Multimodalidad nativa real", desc: 'No es "añadido encima." El mismo modelo procesa texto, imágenes, audio, video, código y PDFs en una sola llamada. Permite casos como video-to-code, análisis de diagramas técnicos y comprensión de video de 60 min sin subtítulos.', badges: ["Texto", "Imagen", "Audio", "Video", "Código", "PDF"], variant: "hi2" },
          { tag: "Diferenciador #2", name: "Grounding con Google Search", desc: "Integración nativa con Google Search en tiempo real. El modelo puede buscar y fundamentar respuestas en información actual sin prompt engineering adicional. Disponible en Gemini API y Vertex AI.", badges: ["Grounding", "Tiempo real"] },
          { tag: "Diferenciador #3", name: "Computer Use (Project Mariner)", desc: "Capacidades de computer use disponibles en Gemini API y Vertex AI. Empresas como Automation Anywhere y UiPath ya lo integran. Protección activa contra prompt injection indirecto en tool use.", badges: ["Project Mariner", "Vertex AI"] },
          { tag: "Ecosistema Google", name: "Integración profunda", desc: "Integrado en Gmail, Docs, Sheets, Android, Google AI Studio y Vertex AI. Vertex AI RAG Engine para RAG empresarial. Para equipos ya en Google Workspace, Gemini reduce la fricción de adopción.", badges: ["Vertex AI", "Google AI Studio", "Google Workspace"] },
          { tag: "Audio avanzado", name: "Live API + TTS", desc: "Live API para agentes de voz conversacionales con <1s de latencia. Text-to-speech en 2.5 Pro y Flash con control de tono, acento y estilo. 30 voces HD, 24 idiomas. Affective Dialogue detecta emoción en la voz del usuario.", badges: ["Live API", "TTS controlable", "Affective dialogue"] },
          { tag: "Contexto largo", name: "1M tokens", desc: "Gemini 2.5 Pro y Flash soportan 1,048,576 tokens de entrada y 65,536 de salida. El más grande del mercado junto con GPT-4.1. Ideal para análisis de repositorios, documentos masivos y video de larga duración.", badges: ["1M input tokens", "Video largo", "Repo completo"] },
        ],
      },
      {
        label: "03 — Endpoints de API",
        title: "Referencia técnica",
        desc: "Acceso vía Google AI Studio (desarrollo), Gemini API directa y Vertex AI (producción empresarial).",
        table: {
          headers: ["Endpoint / Recurso", "Qué hace", "Estado", "Cuándo usarlo"],
          rows: [
            { endpoint: "generateContent", what: "Texto, visión, código", status: "ga", when: "El endpoint principal. Multimodal, función calling, structured outputs." },
            { endpoint: "streamGenerateContent", what: "Streaming", status: "ga", when: "Respuestas en tiempo real, UX fluida." },
            { endpoint: "Live API", what: "Voz y video en tiempo real", status: "ga", when: "Agentes de voz conversacionales, traducción simultánea, robots." },
            { endpoint: "Imagen API", what: "Generación de imagen", status: "ga", when: "Crear y editar imágenes desde texto. Vía Gemini API o Vertex AI." },
            { endpoint: "Veo API", what: "Generación de video", status: "beta", when: "Generar video desde texto o imagen con audio nativo." },
            { endpoint: "Embeddings API", what: "Embeddings multimodales", status: "ga", when: "El único embedding multimodal que mapea texto, imagen, video y audio a un espacio unificado." },
            { endpoint: "Grounding", what: "Google Search en tiempo real", status: "ga", when: "Cuando las respuestas deben basarse en información actual y verificada." },
            { endpoint: "Computer Use", what: "Project Mariner", status: "beta", when: "Automatización de GUI. Aún en expansión con empresas de automatización." },
            { endpoint: "Deep Research", what: "Investigación colaborativa", status: "beta", when: "Multi-paso, planificación colaborativa, soporte MCP. Disponible vía Gemini app y API." },
          ],
        },
      },
    ],
    stripe: "EL DIFERENCIADOR DE GEMINI ES MULTIMODALIDAD NATIVA REAL. TEXTO, IMAGEN, AUDIO Y VIDEO EN UN SOLO MODELO. SIN PIPELINES.",
    stripeBg: "#001a33",
    decisions: [
      { question: "¿Necesitas procesar video largo?", answer: "Gemini 2.5 Pro", note: "Único modelo que procesa 60 min de video sin subtítulos con comprensión real. VideoMME 84.8%." },
      { question: "¿Tu equipo vive en Google Workspace?", answer: "Integración nativa", note: "Gmail, Docs, Sheets, Drive con Gemini integrado. Sin fricción de adopción para equipos Google." },
      { question: "¿Quieres voz conversacional <1s latencia?", answer: "Live API", note: "Affective Dialogue, Proactive Audio, 30 voces HD, herramientas integradas. Para agentes de voz en producción." },
      { question: "¿Necesitas embeddings de imagen o audio?", answer: "Multimodal Embeddings", note: "El único embedding que mapea texto, imagen, video y audio al mismo espacio. Para RAG multimodal." },
    ],
    footerLabel: "Google DeepMind · Gemini API · Referencia 2025",
    footerLink: { text: "ai.google.dev →", href: "https://ai.google.dev/gemini-api/docs" },
  },
  {
    id: "perplexity",
    name: "Perplexity",
    heroBg: "#08050f",
    eyebrow: "Perplexity AI · Referencia 2025–2026",
    headline: ["PERPLEXITY", "CAPACIDADES", "Y SONAR API"],
    sub: "Motor de búsqueda con IA que responde con fuentes citadas en tiempo real. Vía API: acceso a búsqueda web grounded para developers. No es un LLM genérico: es búsqueda + razonamiento + citas.",
    tags: ["Búsqueda en tiempo real", "Citas verificables", "Sonar API", "Pro Search (multi-paso)", "Spaces colaborativos"],
    shapes: [
      { type: "square", size: "w-60 h-60", color: "bg-[#7C3AED]", position: "-top-14 left-[calc(100%-130px)]", rotation: "rotate-[14deg]" },
      { type: "circle", size: "w-40 h-40", color: "bg-[#FFE600]", position: "top-[22%] -left-14" },
      { type: "rect", size: "w-44 h-32", color: "bg-[#0052E0]", position: "-bottom-6 -left-14", rotation: "-rotate-[10deg]" },
      { type: "square", size: "w-44 h-44", color: "bg-[#EC4899]", position: "-bottom-12 left-[calc(100%-110px)]", rotation: "rotate-[28deg]" },
    ],
    sections: [
      {
        label: "01 — Qué es Perplexity (y qué no es)",
        title: "Motor de búsqueda grounded, no chatbot",
        desc: "La diferencia clave: Perplexity no responde desde memoria de entrenamiento. Busca en tiempo real y cita la fuente de cada afirmación. Para research verificable, es más confiable que un LLM genérico.",
        cards: [
          { tag: "Capacidad central", name: "Búsqueda con respuesta citada", desc: "Cada respuesta incluye citas numeradas con enlace al artículo original. Puedes verificar cada afirmación. Sonar Pro alcanzó F-score 0.858 en SimpleQA benchmark de factualidad, por encima de competidores.", badges: ["Tiempo real", "Citas verificables", "300+ fuentes/query"], variant: "hi" },
          { tag: "Research profundo", name: "Pro Search (multi-paso)", desc: "Divide tu pregunta en sub-queries, busca múltiples fuentes por cada una y sintetiza un informe estructurado. Lo que manualmente tomaría medio día, Pro Search lo hace en 30–90 segundos. 300+ búsquedas Pro/día en plan Pro.", badges: ["Multi-step reasoning", "Real-time thought streaming"] },
          { tag: "Organización", name: "Spaces", desc: "Áreas de trabajo persistentes donde organizas investigaciones por tema. Agrega notas, sube documentos y colabora con tu equipo. Los documentos internos se buscan junto con el contenido web. Hasta 500 archivos en Enterprise.", badges: ["Colaborativo", "Búsqueda interna", "PDFs, Word, Excel"] },
          { tag: "Automatización", name: "Tasks (búsquedas programadas)", desc: "Configura una búsqueda para que corra automáticamente: diario, semanal, mensual. Define el prompt, el formato de salida y recibe la notificación cuando esté lista. Para briefings de mercado, monitoreo de competencia.", badges: ["Diario / Semanal", "Proactivo"] },
          { tag: "Browser con IA", name: "Comet Browser", desc: "Navegador basado en Chromium con IA integrada en cada página. Resumir artículos, chatear con el contenido de cualquier web, reservar vuelos, gestionar email, llenar formularios. Gratuito desde octubre 2025. +800 integraciones de apps.", badges: ["Free", "Windows · Mac · iOS", "800+ apps"] },
          { tag: "Multimodal", name: "Imágenes y archivos", desc: "Sube PDFs, Word, Excel, imágenes y archivos de código. Perplexity los analiza junto con búsqueda web. Búsqueda de imágenes, generación de imágenes (plan Pro). Análisis de documentos de hasta 50 páginas probado con precisión.", badges: ["PDF · Word · Excel", "Image search", "Image gen (Pro)"] },
        ],
      },
      {
        label: "02 — Sonar API para developers",
        title: "Búsqueda grounded como servicio",
        desc: "La Sonar API da acceso directo a la infraestructura de búsqueda de Perplexity: cientos de miles de millones de páginas web, con resultados rankeados, filtrado de dominio y extracción de contenido.",
        cards: [
          { tag: "Modelo principal", name: "Sonar Pro", desc: "El modelo de búsqueda más potente de Perplexity. Multi-step reasoning automático con orquestación de herramientas. Streaming en tiempo real de los pasos de razonamiento. Compatible con structured outputs JSON.", badges: ["sonar-pro", "Multi-step", "Tool use"], variant: "hi2" },
          { tag: "Búsqueda pura", name: "Search API", desc: "Acceso directo al índice de búsqueda de Perplexity: resultados rankeados, texto completo de páginas, filtrado por dominio, búsqueda multi-query. Para developers que quieren los building blocks de búsqueda sin el LLM.", badges: ["Domain filtering", "Full page text", "Multi-query"] },
          { tag: "Modelos disponibles", name: "Multi-modelo", desc: "Perplexity es agnóstico: en Pro puedes elegir entre Sonar (propio), GPT-5.x, Claude 4.6, Gemini 3.1 Pro y DeepSeek R1 1776. Model Council compara varios en paralelo para la misma query.", badges: ["Sonar", "GPT-5.x", "Claude 4.6", "Gemini 3.1"] },
          { tag: "Conectores", name: "Gmail · Slack · Google Drive", desc: "Connectors que traen contexto en vivo desde tus apps directamente al chat. Gmail, Slack, Google Drive disponibles. Memoria del usuario que mejora con el tiempo. SEC data para análisis financiero.", badges: ["Gmail", "Slack", "Google Drive", "SEC data"] },
        ],
      },
      {
        label: "03 — Endpoints de API",
        title: "Referencia técnica Sonar API",
        table: {
          headers: ["Modelo / Endpoint", "Qué hace", "Estado", "Cuándo usarlo"],
          rows: [
            { endpoint: "sonar-pro", what: "Search + reasoning multi-paso", status: "ga", when: "Research profundo, preguntas complejas que requieren múltiples fuentes." },
            { endpoint: "sonar", what: "Search rápido y económico", status: "ga", when: "Preguntas directas, alta frecuencia, pipelines de bajo costo." },
            { endpoint: "sonar-reasoning-pro", what: "Search + razonamiento profundo", status: "ga", when: "Preguntas que requieren razonamiento extendido y búsqueda. Streaming de pensamiento." },
            { endpoint: "Search API", what: "Índice de búsqueda puro", status: "ga", when: "Cuando quieres los resultados sin respuesta generada. Building block para tu propio LLM." },
            { endpoint: "Structured outputs", what: "JSON en todos los modelos", status: "ga", when: "Para integrar resultados de búsqueda en apps con schema fijo." },
            { endpoint: "Domain filtering", what: "Filtrar fuentes", status: "ga", when: "Limitar búsqueda a dominios específicos (.gov, .edu, fuentes propias)." },
            { endpoint: "Internal Knowledge Search", what: "Documentos propios + web", status: "plus", when: "Buscar simultáneamente en web y en documentos internos subidos." },
          ],
        },
      },
    ],
    stripe: "PERPLEXITY NO ES UN CHATBOT. ES BÚSQUEDA + RAZONAMIENTO + CITAS. LA DIFERENCIA: PUEDES VERIFICAR CADA AFIRMACIÓN CON UN CLIC.",
    stripeBg: "#1a0a1a",
    decisions: [
      { question: "¿Necesitas información actual y verificable?", answer: "Pro Search", note: "Busca en tiempo real, cita la fuente. Para research que necesitas verificar, Perplexity supera a cualquier LLM con corte de conocimiento." },
      { question: "¿Tu equipo hace research intensivo?", answer: "Spaces + Tasks", note: "Organiza proyectos de investigación, automatiza briefings recurrentes, busca en documentos internos y web simultáneamente." },
      { question: "¿Quieres search grounded en tu app?", answer: "Sonar API", note: "Para dar a tu LLM acceso a búsqueda web en tiempo real sin construir tu propio crawler. Más rápido y más barato que hacerlo tú." },
      { question: "¿Necesitas comparar varios modelos?", answer: "Model Council", note: "GPT-5.x, Claude 4.6 y Gemini 3.1 respondiendo la misma query en paralelo. Para queries donde quieres perspectiva múltiple." },
    ],
    footerLabel: "Perplexity AI · Sonar API · Referencia 2025–2026",
    footerLink: { text: "docs.perplexity.ai →", href: "https://docs.perplexity.ai" },
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    heroBg: "#050a00",
    eyebrow: "Google · Referencia 2025–2026",
    headline: ["NOTEBOOKLM", "CAPACIDADES"],
    sub: "Asistente de investigación que trabaja solo con tus fuentes. Lo que lo diferencia de todo lo demás: convierte tus documentos en podcasts, guías de estudio, líneas de tiempo y debates — sin mezclar con información externa.",
    tags: ["Audio Overview (podcasts)", "Fuentes propias solamente", "50 fuentes por notebook", "80+ idiomas", "Gratis con cuenta Google"],
    shapes: [
      { type: "circle", size: "w-60 h-60", color: "bg-[#16A34A]", position: "-top-16 left-[calc(100%-140px)]" },
      { type: "square", size: "w-48 h-48", color: "bg-[#FFE600]", position: "-top-12 -left-16", rotation: "rotate-[20deg]" },
      { type: "rect", size: "w-36 h-48", color: "bg-[#0052E0]", position: "-bottom-8 -left-14", rotation: "-rotate-[14deg]" },
      { type: "circle", size: "w-40 h-40", color: "bg-[#F97316]", position: "-bottom-12 left-[calc(100%-100px)]" },
    ],
    sections: [
      {
        label: "01 — El caso de uso que lo define",
        title: "Tus documentos se convierten en podcast",
        desc: "Audio Overview es la función más única de NotebookLM y lo que lo hizo viral. No es text-to-speech: es una conversación entre dos hosts que discuten el contenido con contexto, preguntas y banter natural.",
        cards: [
          { tag: "Función estrella", name: "Audio Overview", desc: 'Sube tus documentos, haz clic en "Generate." Dos hosts de IA discuten el contenido: resumen, conexiones entre temas, preguntas, contexto. El resultado suena a podcast real de 6–20 min. Descargable, compartible, en 80+ idiomas.', badges: ["Deep Dive", "Brief", "Critique", "Debate", "80+ idiomas"], variant: "hi" },
          { tag: "Formato Deep Dive", name: "Conversación en profundidad", desc: "El formato original. Dos hosts desempacan el tema con profundidad y preguntas. Duración: 6–15 minutos. Para comprensión completa de documentos densos. Puedes unirte a la conversación e interrumpir en tiempo real.", badges: ["6–15 min", "Interactivo"] },
          { tag: "Formatos adicionales", name: "Brief · Critique · Debate", desc: "Brief: resumen de 1–2 min de los puntos clave. Critique: revisión con feedback constructivo sobre tus fuentes. Debate: dos hosts con perspectivas opuestas. Lanzados en septiembre 2025. Cada formato tiene control de duración.", badges: ["1–2 min (Brief)", "Crítica", "Perspectivas opuestas"] },
          { tag: "Video Overview", name: "Presentaciones visuales", desc: "Transforma tus fuentes en presentaciones en formato video con diagramas e imágenes generadas por IA. Cinematic Video Overviews con animaciones dinámicas, powered by Gemini 3 y Veo 3. Desde marzo 2026.", badges: ["Slides + narración", "Gemini 3 + Veo 3"] },
        ],
      },
      {
        label: "02 — Más capacidades",
        title: "Un notebook que entiende tus fuentes",
        desc: "Más allá de los podcasts, NotebookLM es un asistente de investigación que responde preguntas, extrae citas y genera estructuras de aprendizaje basadas exclusivamente en lo que tú subiste.",
        cards: [
          { tag: "Q&A sobre tus docs", name: "Chat con citaciones profundas", desc: "Pregunta cualquier cosa sobre tus fuentes. NotebookLM responde con citas que enlazan directamente al fragmento original del documento. Puedes elegir qué fuentes incluir en cada respuesta para mayor precisión.", badges: ["Citas directas al doc", "Selección de fuentes"] },
          { tag: "Formatos de output", name: "Guías de estudio, FAQs, timelines", desc: "Genera automáticamente: guías de estudio para examen, FAQs, tabla de contenidos, líneas de tiempo, briefings ejecutivos y cuestionarios con respuestas. Un clic, tu documento estructurado.", badges: ["Study guide", "FAQ", "Timeline", "Briefing", "Quiz"] },
          { tag: "Fuentes admitidas", name: "50 fuentes por notebook", desc: "PDFs, Google Docs, Google Slides, URLs, YouTube videos, archivos de texto, imágenes. Hasta 50 fuentes por notebook. Cada respuesta se fundamenta únicamente en lo que subiste — sin mezclar con web ni conocimiento del modelo.", badges: ["PDF", "Google Docs", "YouTube", "URLs", "Imágenes"] },
          { tag: "Colaboración", name: "Notebooks compartidos", desc: "Comparte con acceso completo o solo de chat. Featured Notebooks de autores, publicaciones y ONGs sobre temas específicos. Para equipos: cada miembro puede hacer preguntas sobre las mismas fuentes sin acceso de edición.", badges: ["Acceso completo o chat", "Featured notebooks"] },
          { tag: "Privacidad", name: "Solo tus fuentes, nada más", desc: "NotebookLM no mezcla tus documentos con conocimiento general ni búsqueda web. Es una ventaja para análisis de información confidencial: el modelo no tiene acceso a internet para complementar.", badges: ["Sin búsqueda web", "Solo tus docs"] },
          { tag: "Precios", name: "Gratis con límites generosos", desc: "Gratis: 50 notebooks, 50 chats/día, 3 Audio Overviews/día, 10 reports/día. NotebookLM Plus: 5x más Audio Overviews, procesamiento más rápido (Gemini Pro), notebooks ilimitados. Disponible en Google One y Workspace.", badges: ["Free", "Plus", "Google Workspace"], variant: "hi2" },
        ],
      },
      {
        label: "03 — Casos de uso reales",
        title: "Para qué lo usa la gente",
        table: {
          headers: ["Caso de uso", "Cómo se aplica", "Formato recomendado"],
          rows: [
            { endpoint: "Preparar examen o defensa de tesis", what: "Sube el material de estudio, pide quiz con respuestas y guía de estudio. Escucha el Audio Overview mientras corres o transportas.", status: "ga", when: "Deep Dive + Study Guide" },
            { endpoint: "Digerir papers académicos", what: "Sube 5–20 papers. Pide que identifique patrones y contradicciones. Audio Overview para entender antes de leer en detalle.", status: "ga", when: "Deep Dive + FAQ" },
            { endpoint: "Preparar reunión ejecutiva", what: "Sube los reportes y documentos relevantes. Pide un briefing ejecutivo en 3 min. Brief audio para escuchar en el carro.", status: "ga", when: "Brief + Briefing doc" },
            { endpoint: "Análisis de documentos legales", what: "Sube el contrato. Pregunta sobre cláusulas específicas con citas directas al texto. Compara dos contratos subiendo ambos.", status: "ga", when: "Q&A con citas" },
            { endpoint: "Crear contenido de aprendizaje", what: "Sube tu material de curso. Genera podcast de introducción para estudiantes, guía de estudio y FAQ con respuestas automáticas.", status: "ga", when: "Deep Dive + Study Guide + FAQ" },
            { endpoint: "Research de mercado", what: "Sube reportes de industria, artículos, transcripts. Pide timeline de eventos, identificar tendencias y briefing.", status: "ga", when: "Timeline + Briefing" },
            { endpoint: "Diarios, notas personales", what: "Sube entradas de diario, el modelo extrae patrones emocionales y temas recurrentes. Genera podcast reflexivo.", status: "ga", when: "Deep Dive personalizado" },
          ],
        },
      },
    ],
    stripe: "NOTEBOOKLM ES LA ÚNICA HERRAMIENTA QUE CONVIERTE TUS DOCUMENTOS EN PODCAST DE DOS PERSONAS. EN 1 CLIC. GRATIS.",
    stripeBg: "#001a00",
    decisions: [
      { question: "¿Tienes documentos densos que digerir?", answer: "Audio Overview", note: "Un paper de 80 páginas → podcast de 15 min. Deep Dive te da el resumen + contexto + preguntas clave mientras caminas." },
      { question: "¿Trabajas con info confidencial?", answer: "Sin búsqueda web", note: "NotebookLM solo usa lo que subiste. No mezcla con internet. Más controlable para información sensible que un LLM con web access." },
      { question: "¿Quieres preparar material de formación?", answer: "Study Guide + Quiz", note: "Sube el contenido del curso, genera guía de estudio, preguntas de examen con respuestas y podcast introductorio en un clic." },
      { question: "¿Tu equipo necesita compartir investigación?", answer: "Notebooks compartidos", note: "Comparte el notebook con acceso de chat. Cada miembro hace sus preguntas sobre las mismas fuentes sin editar el material." },
    ],
    footerLabel: "Google · NotebookLM · Referencia 2025–2026",
    footerLink: { text: "notebooklm.google.com →", href: "https://notebooklm.google.com" },
  },
];
