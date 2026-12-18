# Herramientas de IA · Referencia de capacidades

Sitio de una sola página que resume y compara las capacidades, modelos y endpoints de API de varias herramientas de IA, con un diseño editorial y navegación por pestañas. Es una referencia informativa en español, pensada como material de consulta rápida.

Herramientas documentadas en el sitio:

- **Claude** (Anthropic)
- **Gemini** (Google DeepMind)
- **ChatGPT** (OpenAI)
- **Perplexity** (Perplexity AI)
- **Gemini Notebook** (Google, antes NotebookLM)

Cada pestaña presenta una sección hero, familias de modelos, capacidades principales, una tabla de endpoints/recursos de API y una guía de "cuándo usarlo".

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org/) 5
- [Tailwind CSS](https://tailwindcss.com) 4 (vía `@tailwindcss/postcss`)
- Fuentes `Barlow` y `Barlow Condensed` cargadas con `next/font/google`
- ESLint 9 con `eslint-config-next`

> Nota: este proyecto usa una versión de Next.js con cambios importantes respecto a versiones previas. Antes de escribir código, consulta las guías incluidas en `node_modules/next/dist/docs/` (ver `AGENTS.md`).

## Estructura del repositorio

```
.
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Layout raíz, fuentes y metadata (lang="es")
│   │   ├── page.tsx          # Página principal con la navegación por pestañas
│   │   ├── globals.css       # Tema de Tailwind (colores, tipografías) y estilos base
│   │   └── favicon.ico
│   ├── components/
│   │   ├── ToolPage.tsx      # Renderiza una herramienta: hero, secciones, tablas, decisiones
│   │   ├── GeoShapes.tsx     # Formas geométricas decorativas del hero
│   │   └── FridaFooter.tsx   # Pie de página con la autoría y enlaces
│   └── data/
│       └── tools.ts          # Contenido del sitio: todas las herramientas, modelos y tablas
├── public/                   # SVGs estáticos
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── postcss.config.mjs
├── AGENTS.md / CLAUDE.md     # Instrucciones para agentes que trabajen en el repo
└── package.json
```

Todo el contenido mostrado (herramientas, descripciones de modelos, badges, tablas de endpoints y recomendaciones) vive en `src/data/tools.ts`. Para editar o agregar una herramienta, se modifica ese archivo siguiendo las interfaces `Tool`, `Section`, `Card` y `TableRow` definidas ahí; los componentes se encargan de renderizarlo automáticamente.

## Requisitos

- Node.js 20 o superior (según `@types/node`)
- npm (u otro gestor compatible: yarn, pnpm, bun)

## Instalación y ejecución local

```bash
# Instalar dependencias
npm install

# Levantar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Scripts disponibles

| Script          | Qué hace                                      |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Servidor de desarrollo (`next dev`)           |
| `npm run build` | Build de producción (`next build`)            |
| `npm run start` | Sirve el build de producción (`next start`)   |
| `npm run lint`  | Ejecuta ESLint                                |

## Variables de entorno

Este proyecto no requiere variables de entorno para funcionar: es un sitio estático basado en contenido local, sin backend ni servicios externos. El `.gitignore` ya ignora los archivos `.env*` por si se agregaran en el futuro.

## Despliegue

Al ser una app de Next.js, puede desplegarse en cualquier plataforma que soporte Next.js (por ejemplo [Vercel](https://vercel.com)). El flujo habitual es:

```bash
npm run build
npm run start
```

## Autoría

Sitio creado por Frida Ruh. El pie de página del sitio incluye sus enlaces públicos.
