# Portafolio de Benjamín

Portafolio personal construido con Next.js 16, React 19, TypeScript y Tailwind CSS 4.

## 🚀 Tecnologías

- **Next.js 16** - App Router, Server Components, proxy.ts
- **React 19** - React Compiler, nuevos hooks
- **TypeScript** - Tipado estricto
- **Tailwind CSS 4** - Utility-first CSS
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos

## 📁 Estructura

```
src/
├── app/              # App Router
│   ├── api/          # Route handlers
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Estilos globales
├── components/
│   ├── sections/     # Secciones del portafolio
│   └── ui/           # Componentes reutilizables
├── lib/
│   ├── data.ts       # Datos del portafolio
│   └── utils.ts      # Utilidades (cn, etc.)
└── types/
    └── index.ts      # Tipos TypeScript
```

## 🛠️ Scripts

```bash
npm run dev      # Desarrollo con Turbopack
npm run build    # Build de producción
npm run start    # Servir build de producción
npm run lint     # ESLint
```

## 📝 Personalización

Edita `src/lib/data.ts` para modificar:
- Información personal
- Proyectos
- Habilidades
- Links sociales

## 🌐 Deploy

Configurado para static export en Vercel:

```bash
vercel --prod
```

O con Git integration en [vercel.com](https://vercel.com).
