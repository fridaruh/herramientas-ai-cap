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
    eyebrow: "Anthropic · Referencia 2026",
    headline: ["CLAUDE", "CAPACIDADES", "Y API"],
    sub: "Familia de modelos Fable / Opus / Sonnet / Haiku para texto, código, visión, agentes, computer use y browser use. Disponible vía Claude API, Amazon Bedrock, Google Cloud y Microsoft Foundry.",
    tags: ["Multimodal (texto + imagen)", "Computer Use", "Claude Code", "1M tokens contexto", "Constitutional AI"],
    shapes: [
      { type: "square", size: "w-60 h-60", color: "bg-[#B8E04A]", position: "-top-16 left-[calc(100%-140px)]", rotation: "rotate-[18deg]" },
      { type: "circle", size: "w-40 h-40", color: "bg-[#0052E0]", position: "top-[20%] -left-16" },
      { type: "rect", size: "w-52 h-36", color: "bg-[#FFE600]", position: "-bottom-10 left-[calc(100%-120px)]", rotation: "-rotate-[14deg]" },
      { type: "square", size: "w-40 h-40", color: "bg-[#4CAF50]", position: "-bottom-6 -left-14", rotation: "rotate-[28deg]" },
    ],
    sections: [
      {
        label: "01 — Familia de modelos",
        title: "Cuatro niveles: Fable, Opus, Sonnet, Haiku",
        desc: 'Cada tier resuelve una necesidad distinta. No hay "el mejor" en abstracto: hay el más adecuado para cada tarea y presupuesto.',
        cards: [
          { tag: "Punto de partida · Agentes", name: "Claude Opus 5.5", desc: "Lanzado el 22 de septiembre de 2026. Rinde al nivel de Fable 5.1 en la mayoría de tareas y es el modelo recomendado para empezar. Terminal-Bench 4.0: 66.4%, OSWorld 2.1: 81.8%. Precio: $4/$20 por millón de tokens, 20% menos que Opus 5.", badges: ["claude-opus-5-5", "1M ctx", "128K output", "Adaptive thinking"], variant: "hi" },
          { tag: "Nuevo · Sep 2026", name: "Claude Sonnet 5.5", desc: "Lanzado el 28 de septiembre de 2026. Output 30%+ más rápido que Sonnet 5 y hasta 30% menos costo por tarea (menos tokens y tool calls). Terminal-Bench 4.0: 70.6%, OSWorld 2.1: 80.1%. Precio: $2/$10 por millón de tokens.", badges: ["claude-sonnet-5-5", "1M ctx", "128K output"] },
          { tag: "Velocidad · Costo bajo", name: "Claude Haiku 4.5", desc: "El modelo más rápido y económico. Para tareas de alto volumen, chatbots y pipelines donde la latencia importa. Precio: $1/$5 por millón de tokens. Retiro previsto a partir del 15 de octubre de 2026; Anthropic anunció que Haiku 5.5 llegará en las próximas semanas.", badges: ["claude-haiku-4-5", "200K ctx", "64K output"] },
          { tag: "Frontier · Sep 2026", name: "Claude Fable 5.1", desc: "El modelo más capaz disponible públicamente, lanzado el 1 de septiembre de 2026. Mismo modelo que Mythos 5.1 con salvaguardas distintas. ~25% más barato que Fable 5. Precio: $10/$50 por millón de tokens. Requiere retención de datos de 30 días.", badges: ["claude-fable-5-1", "1M ctx", "128K output"], style: "bg-[#0a0a12] border-[#1e1e2e]", tagStyle: "text-[#0040b0]" },
        ],
      },
      {
        label: "02 — Capacidades principales",
        title: "Lo que Claude puede hacer",
        desc: "Todos los modelos soportan texto e imagen de entrada, salida de texto, multilingüe y visión. Lo que varía es la profundidad de razonamiento, el contexto y las capacidades agénticas.",
        cards: [
          { tag: "Core", name: "Texto y razonamiento", desc: "Chat, análisis, escritura, resumen, Q&A sobre documentos. Adaptive thinking en los modelos 5.x: el modelo ajusta cuánto pensar según la dificultad, con un parámetro de effort para controlar profundidad vs. costo.", badges: ["Messages API", "Adaptive thinking", "Effort"] },
          { tag: "Coding", name: "Claude Code", desc: "Coding agéntico en terminal, apps de escritorio, web e IDEs (VS Code, JetBrains). Background tasks vía GitHub Actions. Para edición multi-archivo, debugging de repos completos y tareas de largo alcance.", badges: ["CLI", "Desktop", "Web", "VS Code", "JetBrains"] },
          { tag: "Visión", name: "Análisis de imágenes y PDFs", desc: "Hasta 600 imágenes por request (100 en modelos de 200K). Los modelos 4.7 y posteriores leen imágenes en alta resolución: hasta 2,576px en el lado largo. Análisis de diagramas, documentos visuales, OCR.", badges: ["Imágenes", "PDFs", "Diagramas"] },
          { tag: "Agentes", name: "Computer Use y Browser Use", desc: "Claude ve la pantalla, mueve el cursor, hace clic y escribe como un humano. GA desde agosto 2026 con el nuevo computer toolset (varias acciones por turno, zoom). Nueva herramienta de browser use que controla un navegador hospedado. Opus 5.5: 81.8% en OSWorld 2.1.", badges: ["Opus 5.5", "Sonnet 5.5", "GA ago 2026"], variant: "hi2" },
          { tag: "API Features", name: "Tool use, MCP y Skills", desc: "Function calling, parallel tool use, MCP connector, Files API, Agent Skills, memory tool, code execution y Managed Agents para agentes hospedados. Prompt caching con hasta 90% de ahorro en lecturas de caché.", badges: ["Tool use", "MCP", "Agent Skills", "Memory"] },
          { tag: "Seguridad", name: "Constitutional AI", desc: "El enfoque diferenciador de Anthropic. Claude está entrenado con principios de seguridad explícitos, con honestidad y calibración como métricas de entrenamiento. Modelos frontier como Mythos se ofrecen solo vía programas de acceso confiable.", badges: ["Safety-first", "Honesty training"] },
        ],
      },
      {
        label: "03 — Endpoints de API",
        title: "Referencia técnica",
        desc: "La API de Claude usa la arquitectura Messages. Compatible con Amazon Bedrock, Google Cloud y Microsoft Foundry usando los mismos IDs de modelo.",
        table: {
          headers: ["Endpoint / Recurso", "Qué hace", "Estado", "Cuándo usarlo"],
          rows: [
            { endpoint: "/v1/messages", what: "Chat y razonamiento", status: "ga", when: "El endpoint principal. Conversación, análisis, coding, visión." },
            { endpoint: "/v1/messages (streaming)", what: "Respuesta en streaming", status: "ga", when: "UX más fluida, respuestas largas, agentes en tiempo real." },
            { endpoint: "Message Batches API", what: "Procesamiento batch", status: "ga", when: "50% de ahorro en costo. Para tareas asíncronas masivas. Hasta 300K tokens de output (beta)." },
            { endpoint: "Tool use", what: "Function calling", status: "ga", when: "Conectar Claude a herramientas externas, APIs, bases de datos." },
            { endpoint: "Adaptive thinking", what: "Razonamiento profundo", status: "ga", when: "Problemas complejos. Controla profundidad y costo con el parámetro effort." },
            { endpoint: "Computer Use", what: "Agente de GUI", status: "ga", when: "Automatizar tareas en interfaces gráficas sin API disponible." },
            { endpoint: "Prompt caching", what: "Caché de contexto", status: "ga", when: "Hasta 90% de ahorro cuando se reutiliza el mismo contexto largo." },
            { endpoint: "MCP Connector", what: "Model Context Protocol", status: "beta", when: "Conectar Claude a servidores MCP remotos. Google Drive, GitHub, etc." },
            { endpoint: "Files API", what: "Documentos persistentes", status: "ga", when: "Subir documentos una vez y referenciarlos en múltiples llamadas." },
            { endpoint: "Managed Agents", what: "Agentes hospedados", status: "ga", when: "Correr agentes en un sandbox administrado por Anthropic, sin montar tu propia infraestructura." },
          ],
        },
      },
    ],
    stripe: "CLAUDE ES EL MODELO DE REFERENCIA PARA CODING AGÉNTICO Y COMPUTER USE. DIFERENCIADOR: HONESTIDAD CALIBRADA Y CONSTITUTIONAL AI.",
    decisions: [
      { question: "¿Tu tarea es de coding complejo?", answer: "Claude Opus 5.5", note: "El punto de partida recomendado para la mayoría de workloads. Claude Code para repos completos y tareas de largo alcance." },
      { question: "¿Necesitas volumen a buen precio?", answer: "Claude Sonnet 5.5", note: "30%+ más rápido que Sonnet 5 y hasta 30% menos costo por tarea. $2/$10 por millón de tokens." },
      { question: "¿Manejas contextos muy largos?", answer: "1M tokens", note: "Fable 5.1, Opus 5.5 y Sonnet 5.5 soportan 1M de contexto por defecto y 128K de output." },
      { question: "¿Necesitas agente autónomo de GUI?", answer: "Computer Use", note: "Ver pantalla + hacer clic. GA desde agosto 2026. Para flujos sin API disponible." },
    ],
    footerLabel: "Anthropic · Claude API · Referencia 2026",
    footerLink: { text: "platform.claude.com/docs →", href: "https://platform.claude.com/docs" },
  },
  {
    id: "gemini",
    name: "Gemini",
    heroBg: "#00060f",
    eyebrow: "Google DeepMind · Referencia 2026",
    headline: ["GEMINI", "CAPACIDADES", "Y API"],
    sub: "La familia de modelos más multimodal del mercado: texto, imagen, audio, video, código y robótica en una arquitectura nativa. Integrado con el ecosistema Google.",
    tags: ["Multimodal nativo", "1M tokens contexto", "Live API (voz en tiempo real)", "Computer Use", "Google Search integrado"],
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
        desc: "Gemini 3.x es la generación actual. Flash avanza más rápido (3.8 desde septiembre 2026) mientras Pro sigue en 3.1. Live para voz en tiempo real, Nano Banana para imagen y Omni / Veo para video.",
        cards: [
          { tag: "Más potente · Razonamiento", name: "Gemini 3.1 Pro", desc: "Modelo flagship de Google, en preview desde febrero 2026. 1M tokens de contexto y 65K de salida. 77.1% verificado en ARC-AGI-2. Precio: $2/$12 por millón de tokens (hasta 200K). Gemini 3.5 Pro fue anunciado en I/O pero aún no se lanza.", badges: ["gemini-3.1-pro-preview", "1M ctx", "Thinking", "Deep Think"], variant: "hi" },
          { tag: "Velocidad · Volumen", name: "Gemini 3.8 Flash", desc: "El modelo de producción más reciente, GA desde el 2 de septiembre de 2026. 1M tokens de contexto. 73.7% en DeepSWE. Precio promocional: $0.75/$3.75 por millón de tokens hasta fin de 2026. Soporta Computer Use y grounding.", badges: ["gemini-3.8-flash", "1M ctx", "GA sep 2026"] },
          { tag: "Tiempo real · Voz", name: "Gemini 3.8 Live", desc: "Modelo de voz en tiempo real, GA desde septiembre 2026. Variante Extended Thinking #1 en el Speech to Speech Quality Index de Artificial Analysis. Detecta automáticamente 97 idiomas en plena conversación. Function calling y Search grounding.", badges: ["gemini-3.8-live", "Audio + Video", "Tool use"] },
          { tag: "Imágenes", name: "Nano Banana 2 · Pro", desc: "Generación y edición de imágenes nativa en la API. Nano Banana 2 genera de 0.5K a 4K con grounding en Google Search; Nano Banana Pro razona antes de generar y renderiza texto con precisión. Ambos GA desde mayo 2026.", badges: ["gemini-3.1-flash-image", "gemini-3-pro-image", "Hasta 4K"] },
        ],
      },
      {
        label: "02 — Capacidades diferenciadoras",
        title: "Lo que Gemini tiene que otros no",
        desc: "Gemini es el único con multimodalidad nativa completa: texto, imagen, audio, video y código procesados en el mismo modelo, sin pipelines.",
        cards: [
          { tag: "Diferenciador #1", name: "Multimodalidad nativa real", desc: 'No es "añadido encima." El mismo modelo procesa texto, imágenes, audio, video, código y PDFs en una sola llamada. Permite casos como video-to-code, análisis de diagramas técnicos y comprensión de video largo.', badges: ["Texto", "Imagen", "Audio", "Video", "Código", "PDF"], variant: "hi2" },
          { tag: "Diferenciador #2", name: "Grounding con Google Search y Maps", desc: "Integración nativa con Google Search, Google Maps y URL context en tiempo real. 5,000 requests gratis al mes, luego $14 por cada 1,000. Disponible en 3.8 Flash, 3.5 Flash-Lite y 3.1 Pro.", badges: ["Search", "Maps", "URL context"] },
          { tag: "Diferenciador #3", name: "Computer Use", desc: "Ya no es un modelo aparte: es una herramienta dentro de Gemini 3.8 Flash, 3.5 Flash y 3.5 Flash-Lite. Controla navegador, móvil y escritorio. En preview desde junio 2026.", badges: ["Browser", "Mobile", "Desktop", "Preview"] },
          { tag: "Video", name: "Gemini Omni Flash + Veo 3.1", desc: "Omni Flash (GA agosto 2026) genera clips de 3–10 s extensibles a 40 s con audio, a ~$0.10/s en 720p. Veo 3.1 genera video con audio nativo hasta 4K.", badges: ["gemini-omni-1.1-flash", "Veo 3.1", "Audio nativo"] },
          { tag: "Razonamiento extremo", name: "Gemini 3.1 Deep Think", desc: "Modo de razonamiento sobre 3.1 Pro. 84.6% en ARC-AGI-2 y 3455 Elo en Codeforces. Disponible en la app de Gemini para suscriptores Ultra; en la API solo por acceso anticipado.", badges: ["Ultra", "Early access API"] },
          { tag: "Contexto largo", name: "1M tokens", desc: "Gemini 3.8 Flash, 3.5 Flash-Lite y 3.1 Pro soportan 1,048,576 tokens de entrada y 65,536 de salida. Ideal para análisis de repositorios, documentos masivos y video de larga duración. Live e imagen usan contextos menores.", badges: ["1M input tokens", "Video largo", "Repo completo"] },
        ],
      },
      {
        label: "03 — Endpoints de API",
        title: "Referencia técnica",
        desc: "Acceso vía Google AI Studio (desarrollo), Gemini API directa y Vertex AI (producción empresarial).",
        table: {
          headers: ["Endpoint / Recurso", "Qué hace", "Estado", "Cuándo usarlo"],
          rows: [
            { endpoint: "generateContent", what: "Texto, visión, código", status: "ga", when: "El endpoint principal. Multimodal, function calling, structured outputs." },
            { endpoint: "streamGenerateContent", what: "Streaming", status: "ga", when: "Respuestas en tiempo real, UX fluida." },
            { endpoint: "Live API", what: "Voz y video en tiempo real", status: "ga", when: "Agentes de voz conversacionales, traducción simultánea. WebSocket con ephemeral tokens." },
            { endpoint: "Nano Banana (imagen)", what: "Generación de imagen", status: "ga", when: "Crear y editar imágenes desde texto, hasta 4K, con grounding en Search." },
            { endpoint: "Omni / Veo API", what: "Generación de video", status: "ga", when: "Omni Flash GA para clips con audio; Veo 3.1 sigue en preview." },
            { endpoint: "Embeddings API", what: "Embeddings multimodales", status: "ga", when: "Gemini Embedding 2 mapea texto, imagen, video, audio y PDF a un espacio unificado." },
            { endpoint: "Grounding", what: "Google Search y Maps", status: "ga", when: "Cuando las respuestas deben basarse en información actual y verificada." },
            { endpoint: "Computer Use", what: "Herramienta en Gemini 3.x", status: "beta", when: "Automatización de navegador, móvil y escritorio. En preview." },
            { endpoint: "Deep Research", what: "Agente de investigación", status: "beta", when: "Multi-paso, con Search, code execution, MCP y File Search. Vía Interactions API en background." },
          ],
        },
      },
    ],
    stripe: "EL DIFERENCIADOR DE GEMINI ES MULTIMODALIDAD NATIVA REAL. TEXTO, IMAGEN, AUDIO Y VIDEO EN UN SOLO MODELO. SIN PIPELINES.",
    stripeBg: "#001a33",
    decisions: [
      { question: "¿Necesitas procesar video largo?", answer: "Gemini 3.1 Pro", note: "1M tokens de contexto y multimodalidad nativa para entender video, audio y documentos en una sola llamada." },
      { question: "¿Tu equipo vive en Google Workspace?", answer: "Integración nativa", note: "Gmail, Docs, Sheets, Drive con Gemini integrado. Sin fricción de adopción para equipos Google." },
      { question: "¿Quieres voz conversacional en tiempo real?", answer: "Gemini 3.8 Live", note: "#1 en calidad speech-to-speech (Extended Thinking), 97 idiomas autodetectados, herramientas integradas." },
      { question: "¿Necesitas embeddings de imagen o audio?", answer: "Gemini Embedding 2", note: "Mapea texto, imagen, video, audio y PDF al mismo espacio. Para RAG multimodal." },
    ],
    footerLabel: "Google DeepMind · Gemini API · Referencia 2026",
    footerLink: { text: "ai.google.dev →", href: "https://ai.google.dev/gemini-api/docs" },
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    heroBg: "#030d0a",
    eyebrow: "OpenAI · Referencia 2026",
    headline: ["CHATGPT", "CAPACIDADES", "Y API"],
    sub: "Familia GPT-6 (Astra, Sol, Luna) para texto, código, visión, voz e imagen. Disponible en ChatGPT, Codex y la OpenAI API con la Responses API como interfaz principal.",
    tags: ["GPT-6", "1M tokens contexto", "Codex", "Voz en tiempo real", "Responses API"],
    shapes: [
      { type: "circle", size: "w-60 h-60", color: "bg-[#10A37F]", position: "-top-16 left-[calc(100%-140px)]" },
      { type: "square", size: "w-44 h-44", color: "bg-[#FFE600]", position: "top-[18%] -left-16", rotation: "rotate-[16deg]" },
      { type: "rect", size: "w-48 h-32", color: "bg-[#0052E0]", position: "-bottom-8 left-[calc(100%-120px)]", rotation: "-rotate-[12deg]" },
      { type: "square", size: "w-36 h-36", color: "bg-[#B8E04A]", position: "-bottom-8 -left-12", rotation: "rotate-[30deg]" },
    ],
    sections: [
      {
        label: "01 — Familia de modelos",
        title: "GPT-6: Astra, Sol y Luna",
        desc: "GPT-6 reemplazó los nombres mini/nano por tres tiers. Astra para máxima capacidad, Sol para coding y agentes, Luna para volumen. Los tres con 1M de contexto y 128K de salida.",
        cards: [
          { tag: "Más potente · Flagship", name: "GPT-6 Astra", desc: "Lanzado el 3 de septiembre de 2026. El modelo más capaz de OpenAI, con reasoning effort hasta \"max\". HealthBench Professional 64.7 (vs 60.5 de GPT-5.6 Sol). Robustez ante prompt injection indirecto de 99.79%. Precio: $10/$50 por millón de tokens.", badges: ["gpt-6-astra", "1M ctx", "128K output", "Reasoning"], variant: "hi" },
          { tag: "Coding · Agentes", name: "GPT-6 Sol", desc: "Lanzado el 22 de septiembre de 2026. Enfocado en coding y trabajo agéntico; es el modelo que corre Codex. Precio: $2/$10 por millón de tokens, 50% menos que el precio promocional de GPT-5.6.", badges: ["gpt-6-sol", "1M ctx", "Codex"] },
          { tag: "Velocidad · Costo bajo", name: "GPT-6 Luna", desc: "El modelo más barato para alto volumen: $0.10/$0.50 por millón de tokens. Gratis en la app de escritorio de ChatGPT para planes Free y Go. Para chatbots, clasificación y pipelines.", badges: ["gpt-6-luna", "1M ctx"] },
          { tag: "Open-weight", name: "gpt-oss", desc: "Modelos de pesos abiertos bajo licencia Apache 2.0. gpt-oss-120b (117B parámetros, 5.1B activos) corre en una sola H100; gpt-oss-20b para hardware más modesto. 131K de contexto.", badges: ["gpt-oss-120b", "gpt-oss-20b", "Apache 2.0"], style: "bg-[#0a0a12] border-[#1e1e2e]", tagStyle: "text-[#0040b0]" },
        ],
      },
      {
        label: "02 — Capacidades principales",
        title: "Lo que ChatGPT puede hacer",
        desc: "Más allá del chat: coding agéntico con Codex, voz full-duplex, generación de imagen y agentes con herramientas integradas. Sora fue descontinuado en 2026.",
        cards: [
          { tag: "Coding", name: "Codex", desc: "Agente de coding en web, CLI, extensión de IDE e iOS, impulsado por GPT-6 Sol y Luna. Soporta MCP con OAuth, voz y dashboard de uso. Para tareas de largo alcance en repos completos.", badges: ["CLI", "IDE", "Web", "iOS"], variant: "hi2" },
          { tag: "Voz", name: "gpt-live-1 y Realtime", desc: "gpt-live-1 (GA septiembre 2026) escucha y habla al mismo tiempo y delega trabajo a modelos de backend, a $0.05/min. gpt-realtime-2.1 mejora reconocimiento alfanumérico, ruido e interrupciones.", badges: ["Full-duplex", "gpt-realtime-2.1"] },
          { tag: "Imágenes", name: "gpt-image-2.5", desc: "Nueva generación de imagen lanzada el 8 de septiembre de 2026: Sunburst (el más capaz) y Flare. Niveles de calidad nuevos \"xhigh\" y \"max\". Disponible en ChatGPT y la Images API.", badges: ["Sunburst", "Flare", "Edición"] },
          { tag: "Research", name: "Deep Research y Agent mode", desc: "Investigación multi-paso con fuentes citadas. Deep Research puede conectarse a cualquier servidor MCP o app. Agent mode ejecuta tareas en un entorno propio con navegador.", badges: ["Multi-paso", "MCP", "Citas"] },
          { tag: "Ecosistema", name: "Apps en ChatGPT", desc: "Apps SDK construido sobre MCP para llevar apps de terceros dentro de ChatGPT. Developer mode para conectar servidores MCP propios. Conectores a Drive, Gmail, Slack y más.", badges: ["Apps SDK", "MCP", "Conectores"] },
          { tag: "Planes", name: "Free, Go, Plus, Pro, Business", desc: "Free $0, Go $8/mes, Plus $20/mes, Pro desde $100/mes (5x o 20x el uso de Plus), Business desde $20/usuario/mes. Plus incluye Sol y Luna; Pro agrega Astra.", badges: ["Free", "Go", "Plus", "Pro", "Business"] },
        ],
      },
      {
        label: "03 — Endpoints de API",
        title: "Referencia técnica",
        desc: "La Responses API es la interfaz recomendada. Chat Completions sigue soportada pero no se recomienda para proyectos nuevos. La Assistants API se apagó en agosto 2026.",
        table: {
          headers: ["Endpoint / Recurso", "Qué hace", "Estado", "Cuándo usarlo"],
          rows: [
            { endpoint: "/v1/responses", what: "Texto, visión, herramientas", status: "ga", when: "El endpoint principal. Conversación con estado, tool use y herramientas integradas." },
            { endpoint: "/v1/chat/completions", what: "Chat clásico", status: "ga", when: "Integraciones existentes. Para proyectos nuevos, usar Responses." },
            { endpoint: "Batch API", what: "Procesamiento batch", status: "ga", when: "50% de ahorro en costo. Para tareas asíncronas masivas." },
            { endpoint: "Realtime API", what: "Voz en tiempo real", status: "ga", when: "Agentes de voz de baja latencia con gpt-realtime-2.1." },
            { endpoint: "Agents API", what: "Agentes administrados", status: "beta", when: "Correr agentes sobre el harness de Codex administrado por OpenAI." },
            { endpoint: "Built-in tools", what: "Web search, file search, MCP, computer use", status: "ga", when: "Dar al modelo búsqueda web, RAG, servidores MCP remotos o control de computadora sin montar infraestructura." },
            { endpoint: "Images API", what: "Generación y edición de imagen", status: "ga", when: "Crear y editar imágenes con gpt-image-2.5." },
            { endpoint: "Audio API", what: "TTS y transcripción", status: "ga", when: "Texto a voz y transcripción con gpt-transcribe." },
            { endpoint: "Embeddings API", what: "Embeddings de texto", status: "ga", when: "Búsqueda semántica y RAG con text-embedding-3-small / large." },
          ],
        },
      },
    ],
    stripe: "CHATGPT ES LA PLATAFORMA DE IA MÁS USADA. GPT-6 CUBRE DESDE VOLUMEN BARATO HASTA RAZONAMIENTO MÁXIMO CON LA MISMA API.",
    stripeBg: "#00261c",
    decisions: [
      { question: "¿Necesitas máxima capacidad de razonamiento?", answer: "GPT-6 Astra", note: "El modelo más capaz de OpenAI, con reasoning effort hasta \"max\" y 1M de contexto." },
      { question: "¿Tu tarea es de coding o agentes?", answer: "GPT-6 Sol + Codex", note: "Sol está optimizado para coding agéntico a $2/$10. Codex lo usa en CLI, IDE y web." },
      { question: "¿Necesitas volumen a costo mínimo?", answer: "GPT-6 Luna", note: "$0.10/$0.50 por millón de tokens con 1M de contexto. Para pipelines y chatbots masivos." },
      { question: "¿Quieres correr el modelo en tu infraestructura?", answer: "gpt-oss", note: "Pesos abiertos Apache 2.0. gpt-oss-120b corre en una sola GPU H100." },
    ],
    footerLabel: "OpenAI · ChatGPT y API · Referencia 2026",
    footerLink: { text: "developers.openai.com →", href: "https://developers.openai.com/api/docs" },
  },
  {
    id: "perplexity",
    name: "Perplexity",
    heroBg: "#08050f",
    eyebrow: "Perplexity AI · Referencia 2026",
    headline: ["PERPLEXITY", "CAPACIDADES", "Y AGENT API"],
    sub: "Motor de búsqueda con IA que responde con fuentes citadas en tiempo real. Vía API: acceso a búsqueda web grounded para developers. No es un LLM genérico: es búsqueda + razonamiento + citas.",
    tags: ["Búsqueda en tiempo real", "Citas verificables", "Agent API", "Perplexity Computer", "Projects colaborativos"],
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
          { tag: "Organización", name: "Projects (antes Spaces)", desc: "Áreas de trabajo persistentes donde organizas investigaciones por tema. Spaces cambió de nombre a Projects en agosto 2026. Agrega notas, sube documentos y colabora con tu equipo. Los documentos internos se buscan junto con el contenido web. Hasta 500 archivos en Enterprise.", badges: ["Colaborativo", "Búsqueda interna", "PDFs, Word, Excel"] },
          { tag: "Automatización", name: "Tasks (búsquedas programadas)", desc: "Configura una búsqueda para que corra automáticamente: diario, semanal, mensual. Define el prompt, el formato de salida y recibe la notificación cuando esté lista. Para briefings de mercado, monitoreo de competencia.", badges: ["Diario / Semanal", "Proactivo"] },
          { tag: "Browser con IA", name: "Comet Browser", desc: "Navegador basado en Chromium con IA integrada en cada página. Resumir artículos, chatear con el contenido de cualquier web, reservar vuelos, gestionar email, llenar formularios. Gratuito, con selector de modelo propio.", badges: ["Free", "Windows · Mac", "Selector de modelo"] },
          { tag: "Agente", name: "Perplexity Computer", desc: "Agente que ejecuta tareas de principio a fin con niveles de esfuerzo Light, Standard, High o Ultra. Usa GPT-6 Astra en tareas complejas, funciona por email, dentro de Microsoft 365 y localmente en PCs con GPU NVIDIA. Skills Marketplace desde septiembre 2026.", badges: ["Effort levels", "Microsoft 365", "Skills"] },
        ],
      },
      {
        label: "02 — API para developers",
        title: "Búsqueda grounded como servicio",
        desc: "Perplexity está migrando a sus developers de Sonar Chat Completions (soporte terminado el 27 de septiembre de 2026) a la Agent API: un solo endpoint con búsqueda grounded y modelos de varios proveedores.",
        cards: [
          { tag: "Endpoint principal", name: "Agent API", desc: "Un solo endpoint para modelos de Anthropic (Claude Opus 5.5, Fable 5.1), OpenAI (GPT-6 Sol, Luna), Google (Gemini 3.8 Flash), xAI (Grok 4.7) y abiertos, con búsqueda web integrada. Presets fast / low / medium / high / xhigh, router automático y prompt caching.", badges: ["Multi-proveedor", "Presets", "Router"], variant: "hi2" },
          { tag: "Búsqueda pura", name: "Search API", desc: "Acceso directo al índice de búsqueda de Perplexity: resultados rankeados, texto completo de páginas, filtrado por dominio, búsqueda multi-query. Fast Search desde $1 por cada 1,000 requests. Para developers que quieren los building blocks de búsqueda sin el LLM.", badges: ["Domain filtering", "Fast Search", "Multi-query"] },
          { tag: "Modelos disponibles", name: "Multi-modelo", desc: "Perplexity es agnóstico: en Pro puedes elegir entre Sonar 2, GPT-5.6 Terra, Claude Sonnet 5, Gemini 3.7 Flash, Grok 4.6, Kimi K3 y más. Max agrega GPT-5.6 Sol y Claude Opus 5. Model Council (Max) compara de 2 a 8 modelos en paralelo.", badges: ["Sonar 2", "GPT-5.6", "Claude 5", "Gemini 3.7"] },
          { tag: "Conectores", name: "Gmail · Slack · Google Drive", desc: "Connectors que traen contexto en vivo desde tus apps directamente al chat. Gmail, Slack, Google Drive disponibles. Memoria del usuario que mejora con el tiempo. SEC data para análisis financiero.", badges: ["Gmail", "Slack", "Google Drive", "SEC data"] },
        ],
      },
      {
        label: "03 — Endpoints de API",
        title: "Referencia técnica Perplexity API",
        table: {
          headers: ["Modelo / Endpoint", "Qué hace", "Estado", "Cuándo usarlo"],
          rows: [
            { endpoint: "Agent API", what: "Búsqueda + modelos multi-proveedor", status: "ga", when: "El endpoint recomendado. Reemplaza a Sonar Chat Completions con presets de esfuerzo." },
            { endpoint: "sonar-pro", what: "Search + reasoning multi-paso", status: "ga", when: "Se sigue aceptando pero se convierte a Agent API (preset fast)." },
            { endpoint: "sonar", what: "Search rápido y económico", status: "ga", when: "Preguntas directas, alta frecuencia. Se convierte a Agent API (preset fast)." },
            { endpoint: "sonar-deep-research", what: "Investigación profunda", status: "ga", when: "Reportes exhaustivos multi-fuente. Equivale al preset high de Agent API." },
            { endpoint: "Embeddings API", what: "Embeddings", status: "ga", when: "Búsqueda semántica y RAG sobre tus propios datos. GA desde febrero 2026." },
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
      { question: "¿Tu equipo hace research intensivo?", answer: "Projects + Tasks", note: "Organiza proyectos de investigación, automatiza briefings recurrentes, busca en documentos internos y web simultáneamente." },
      { question: "¿Quieres search grounded en tu app?", answer: "Agent API", note: "Para dar a tu LLM acceso a búsqueda web en tiempo real sin construir tu propio crawler. Más rápido y más barato que hacerlo tú." },
      { question: "¿Necesitas comparar varios modelos?", answer: "Model Council", note: "De 2 a 8 modelos (OpenAI, Anthropic, Gemini, open-source) respondiendo la misma query en paralelo. Disponible en Max." },
    ],
    footerLabel: "Perplexity AI · Agent API · Referencia 2026",
    footerLink: { text: "docs.perplexity.ai →", href: "https://docs.perplexity.ai" },
  },
  {
    id: "notebooklm",
    name: "Gemini Notebook",
    heroBg: "#050a00",
    eyebrow: "Google · Antes NotebookLM · Referencia 2026",
    headline: ["GEMINI", "NOTEBOOK"],
    sub: "NotebookLM ahora se llama Gemini Notebook (julio 2026). Asistente de investigación que trabaja solo con tus fuentes. Lo que lo diferencia de todo lo demás: convierte tus documentos en podcasts, guías de estudio, líneas de tiempo y debates — sin mezclar con información externa.",
    tags: ["Audio Overview (podcasts)", "Fuentes propias solamente", "Hasta 600 fuentes por notebook", "Gemini 3.5", "Gratis con cuenta Google"],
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
        desc: "Audio Overview es la función más única de Gemini Notebook y lo que lo hizo viral. No es text-to-speech: es una conversación entre dos hosts que discuten el contenido con contexto, preguntas y banter natural.",
        cards: [
          { tag: "Función estrella", name: "Audio Overview", desc: 'Sube tus documentos, haz clic en "Generate." Dos hosts de IA discuten el contenido: resumen, conexiones entre temas, preguntas, contexto. El resultado suena a podcast real de 6–20 min. Descargable, compartible, en 80+ idiomas.', badges: ["Deep Dive", "Brief", "Critique", "Debate", "80+ idiomas"], variant: "hi" },
          { tag: "Formato Deep Dive", name: "Conversación en profundidad", desc: "El formato original. Dos hosts desempacan el tema con profundidad y preguntas. Duración: 6–15 minutos. Para comprensión completa de documentos densos. Puedes unirte a la conversación e interrumpir en tiempo real.", badges: ["6–15 min", "Interactivo"] },
          { tag: "Formatos adicionales", name: "Brief · Critique · Debate", desc: "Brief: resumen de 1–2 min de los puntos clave. Critique: revisión con feedback constructivo sobre tus fuentes. Debate: dos hosts con perspectivas opuestas. Cada formato tiene control de duración: más corto, default o más largo (solo inglés).", badges: ["1–2 min (Brief)", "Crítica", "Perspectivas opuestas"] },
          { tag: "Video Overview", name: "Cinematic · Explainer · Short", desc: "Transforma tus fuentes en video. Cinematic (solo inglés) con animaciones powered by Gemini 3, Nano Banana Pro y Veo 3. Explainer y Short (~60 s) en 50+ idiomas. Estilos: Whiteboard, Watercolor, Anime, Kawaii y personalizados.", badges: ["Cinematic", "Explainer", "Short", "50+ idiomas"] },
        ],
      },
      {
        label: "02 — Más capacidades",
        title: "Un notebook que entiende tus fuentes",
        desc: "Más allá de los podcasts, Gemini Notebook es un asistente de investigación que responde preguntas, extrae citas y genera estructuras de aprendizaje basadas exclusivamente en lo que tú subiste.",
        cards: [
          { tag: "Q&A sobre tus docs", name: "Chat con citaciones profundas", desc: "Pregunta cualquier cosa sobre tus fuentes. Gemini Notebook responde con citas que enlazan directamente al fragmento original del documento. Puedes elegir qué fuentes incluir en cada respuesta para mayor precisión.", badges: ["Citas directas al doc", "Selección de fuentes"] },
          { tag: "Studio", name: "Reportes, flashcards, infografías", desc: "Genera con un clic: reportes, flashcards, quizzes, mapas mentales, infografías, slide decks y tablas de datos. El chat también produce gráficas (PNG/SVG) y documentos (PDF, DOCX, Markdown).", badges: ["Reports", "Flashcards", "Quiz", "Infographic", "Slides"] },
          { tag: "Fuentes admitidas", name: "De 50 a 600 fuentes", desc: "PDFs, Google Docs, Google Slides, URLs, YouTube videos, archivos de texto, imágenes. 50 fuentes por notebook en el plan gratuito, 100 en Plus, 300 en Pro y hasta 600 en Ultra. Cada respuesta se fundamenta únicamente en lo que subiste — sin mezclar con web ni conocimiento del modelo.", badges: ["PDF", "Google Docs", "YouTube", "URLs", "Imágenes"] },
          { tag: "Colaboración", name: "Notebooks compartidos", desc: "Comparte con acceso completo o solo de chat. Featured Notebooks de autores, publicaciones y ONGs sobre temas específicos. Para equipos: cada miembro puede hacer preguntas sobre las mismas fuentes sin acceso de edición.", badges: ["Acceso completo o chat", "Featured notebooks"] },
          { tag: "Nuevo · Gemini 3.5", name: "Deep Research y computadora en la nube", desc: "Desde junio 2026 corre sobre Gemini 3.5 y Antigravity: cada notebook tiene una computadora segura en la nube para escribir y ejecutar código. Deep Research busca fuentes nuevas para tu notebook. Primero en Ultra, llegando a Pro.", badges: ["Gemini 3.5", "Antigravity", "Deep Research"] },
          { tag: "Precios", name: "Gratis con límites generosos", desc: "Gratis: 100 notebooks, 50 chats/día, 3 Audio y 3 Video Overviews/día, 10 Deep Research/mes. Plus, Pro y Ultra suben los límites hasta 5,000 chats y 200 Audio Overviews al día. Disponible en Google One y Workspace.", badges: ["Free", "Plus", "Pro", "Ultra"], variant: "hi2" },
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
    stripe: "GEMINI NOTEBOOK ES LA ÚNICA HERRAMIENTA QUE CONVIERTE TUS DOCUMENTOS EN PODCAST DE DOS PERSONAS. EN 1 CLIC. GRATIS.",
    stripeBg: "#001a00",
    decisions: [
      { question: "¿Tienes documentos densos que digerir?", answer: "Audio Overview", note: "Un paper de 80 páginas → podcast de 15 min. Deep Dive te da el resumen + contexto + preguntas clave mientras caminas." },
      { question: "¿Trabajas con info confidencial?", answer: "Sin búsqueda web", note: "Gemini Notebook responde con base en lo que subiste. No mezcla con internet. Más controlable para información sensible que un LLM con web access." },
      { question: "¿Quieres preparar material de formación?", answer: "Study Guide + Quiz", note: "Sube el contenido del curso, genera guía de estudio, preguntas de examen con respuestas y podcast introductorio en un clic." },
      { question: "¿Tu equipo necesita compartir investigación?", answer: "Notebooks compartidos", note: "Comparte el notebook con acceso de chat. Cada miembro hace sus preguntas sobre las mismas fuentes sin editar el material." },
    ],
    footerLabel: "Google · Gemini Notebook · Referencia 2026",
    footerLink: { text: "notebook.google →", href: "https://notebook.google" },
  },
];
