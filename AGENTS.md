<!-- From: /home/benjamin/portafolio-benjamin/AGENTS.md -->
# AGENTS.md — Portafolio de Matías Guajardo Donoso

Archivo de referencia para agentes de código que trabajen en este proyecto.

---

## Visión general del proyecto

Este es el **portafolio personal estático** de **Matías Guajardo Donoso** (bdonoso.dev), construido con Next.js 16, React 19, TypeScript y Tailwind CSS 4.

La portada es un **dojo de jiu-jitsu** con cinco secciones: **Entrada, Proyectos, Stack, Sobre mí y Contacto**.

- **Escritorio (≥ 64rem con WebGL2)**: sala 3D en `three`. El lienzo va fijo detrás y la cámara avanza con el scroll. Mientras está activa, `<html>` lleva `data-sala` y las clases usan la variante `sala:`.
- **Celular, o si el 3D falla**: la misma página sin 3D, con el kimono y el cinturón como menú.

Otras rutas: **`/clasico`** es el portafolio original (tema oscuro, AIScanner y TerminalIA) y debe seguir viéndose igual; **`/planes`** es una página aparte.

El contenido del portafolio (información personal, proyectos, habilidades) se centraliza en `src/lib/data.ts`. Para personalizar el sitio, edita ese archivo.

- **Idioma del sitio**: Español
- **Idioma de la interfaz**: Español
- **Output**: Static export (`dist/`)
- **Despliegue previsto**: Vercel (o cualquier hosting estático)

---

## Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| Next.js | 16.5.3 | App Router, static export |
| React | 19.2.4 | UI con Server Components por defecto |
| TypeScript | ^5 | Tipado estricto (`strict: true`) |
| Tailwind CSS | 4 | Estilos via `@import "tailwindcss"` y `@theme inline` |
| three | ^0.188.0 | Sala 3D de la portada (se carga aparte, solo en escritorio) |
| Framer Motion | ^12.40.0 | Animaciones de `/clasico` |
| Lucide React | ^1.17.0 | Iconos (`lucide-react`) |
| clsx + tailwind-merge | latest | Utilidad `cn()` para clases condicionales |

### Fuentes

Cargadas desde Google Fonts vía `next/font/google`. La portada usa `Sofia_Sans` y `Sofia_Sans_Extra_Condensed` (en `page.tsx`). `/clasico` y `/planes` usan:
- `Space_Grotesk` → variable `--font-display`
- `Geist` → variable `--font-geist-sans` (body)
- `JetBrains_Mono` → variable `--font-jetbrains-mono` (mono)

Registradas en `@theme inline` en `src/app/globals.css` como `--font-display`, `--font-body` y `--font-mono`.

> **Advertencia**: Esta es Next.js 16 con React 19. Hay cambios importantes respecto a versiones anteriores. Presta atención a los avisos de deprecación.

---

## Estructura de directorios

```
src/
├── app/
│   ├── api/health/route.ts   # Health check API (force-static)
│   ├── layout.tsx            # Root layout con fuentes y metadata SEO
│   ├── page.tsx              # Portada: el dojo
│   ├── clasico/page.tsx      # Portafolio original
│   ├── planes/               # Página de planes
│   ├── globals.css           # Estilos globales, Tailwind v4, tema oscuro, animaciones CSS
│   └── favicon.ico
├── components/
│   ├── dojo/                 # Portada: Secciones, Perchero, Cinturon, Kimono, Sala (monta el 3D) y escena.ts (la sala)
│   ├── sections/             # Secciones de /clasico (Hero, About, Projects, Skills, Contact, Footer, Navigation)
│   └── ui/                   # Componentes reutilizables (Container, Section, Badge, SocialIcons, AIScanner, TerminalIA)
├── lib/
│   ├── kimono.ts             # Kimono y personaje en píxeles, usados en SVG y en 3D
│   ├── data.ts               # Datos del portafolio (info personal, proyectos, habilidades, tech stack)
│   └── utils.ts              # Utilidad `cn()` para combinar clases de Tailwind
└── types/
    └── index.ts              # Tipos TypeScript (Project, Skill, SocialLink)

public/                       # Assets estáticos (avatar.png, badge.png, imágenes de proyectos en /projects/)
proxy.ts                      # Middleware con headers de seguridad (ver nota abajo)
next.config.ts                # Configuración con output: "export", distDir: "dist", images.unoptimized: true
```

### Nota sobre `proxy.ts`

El archivo `proxy.ts` define una función middleware que añade headers de seguridad (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`), pero **no está activo** como middleware de Next.js. No existe `middleware.ts` en la raíz ni está referenciado en la configuración de build. Si se necesita activar, debe renombrarse/importarse como `middleware.ts` según la convención de Next.js.

---

## Comandos de build y desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build de producción (static export a dist/)
npm run build

# Servir build de producción (requiere build previo)
npm run start

# Linting con ESLint
npm run lint
```

### Configuración de build

- `output: "export"` → genera archivos estáticos en `dist/`.
- `images.unoptimized: true` → requerido para static export.
- `distDir: "dist"` → carpeta de salida personalizada.

---

## Guía de estilo y patrones

### Tailwind CSS v4

El proyecto usa Tailwind CSS 4 con la nueva sintaxis:

```css
/* globals.css */
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-accent: var(--accent);
  --color-muted: var(--muted);
  --color-border: var(--border);
  --color-card: var(--card);
  --color-card-hover: var(--card-hover);
  --font-display: var(--font-space-grotesk);
  --font-body: var(--font-geist-sans);
  --font-mono: var(--font-jetbrains-mono);
}
```

- **No uses `@tailwind` directives** (obsoleto en v4).
- **No uses `var()` en `className`** para colores dinámicos. Usa las utilidades de Tailwind directamente.
- Los colores de `:root` (`#0a0a0a`, `#fafafa`, etc.) son de `/clasico` y `/planes`. Los del dojo son `noche`, `azul`, `muro`, `tatami` y `tinta`. No hay modo claro/oscuro.
- El cinturón es morado y sin grados (`CINTURON` en `data.ts`).

### Utilidad `cn()`

Siempre usa `cn()` para combinar clases condicionalmente:

```tsx
import { cn } from "@/lib/utils";

className={cn("base-class", condition && "conditional-class", className)}
```

### Server Components vs Client Components

- **Server Components por defecto**: Solo se usa `"use client"` cuando se necesita estado, efectos o APIs del navegador.
- Todas las secciones (`Hero`, `About`, `Projects`, `Contact`, `Navigation`) y los widgets (`AIScanner`, `TerminalIA`) son Client Components porque usan estado local, efectos o eventos del DOM.
- `Footer` no usa estado ni efectos, pero puede seguir siendo Server Component.

### Animaciones

- **CSS puro**: El proyecto define animaciones personalizadas en `globals.css` (`@keyframes fadeIn`, clases `.animate-fade-in`, `.animate-fade-in-delay-1`, etc.) usadas en el Hero para la secuencia de entrada.
- **Framer Motion**: Disponible en dependencias. Se puede usar con el patrón `whileInView` + `viewport={{ once: true }}` para animaciones al scroll si se agregan en el futuro.

### Clases utilitarias del proyecto

- `.pixelated` → `image-rendering: pixelated` para el avatar en estilo pixel art.
- `.animate-fade-in` y variantes con delay → animaciones de entrada secuencial.

---

## Arquitectura de componentes

### Secciones de `/clasico`

1. **Navigation** — barra fija superior con links a Proyectos, Sobre mí, Contacto. Cambia de estilo al hacer scroll. Menú hamburguesa en móvil.
2. **Hero** — pantalla completa con avatar pixel art, nombre, título, descripción y CTAs.
3. **About** — grid con tarjeta principal de bio + tarjetas laterales de Tech Stack y Enfoque.
4. **Projects** — grid de proyectos. El primer proyecto (`index === 0`) es destacado (`sm:col-span-2 lg:col-span-2 lg:row-span-2`).
5. **Contact** — CTA de email + links sociales (GitHub, LinkedIn, Instagram).
6. **Footer** — copyright con año dinámico.

### Widgets flotantes

- **AIScanner** — botón fijo inferior izquierdo. Usa `localStorage` para recordar si ya se escaneó. Animación de línea de escaneo con `requestAnimationFrame`.
- **TerminalIA** — botón fijo inferior derecho que abre una terminal simulada. Comandos predefinidos: `help`, `quien-es`, `proyectos`, `skills`, `contacto`, `experiencia`, `clear`. Efecto de tipeo letra por letra.

### Sección no activa

- **Skills** (`src/components/sections/Skills.tsx`) existe en el repositorio pero **no está importada ni renderizada** en ninguna página.

---

## Testing

**No hay framework de testing configurado** en este proyecto. Si necesitas agregar tests, considera Vitest + React Testing Library como opciones compatibles con el stack.

---

## Seguridad

- El sitio es completamente estático y no maneja autenticación ni datos de usuario.
- No almacenes datos sensibles en este repositorio.
- La API route `src/app/api/health/route.ts` está marcada como `force-static` para compatibilidad con static export.
- `proxy.ts` contiene headers de seguridad, pero no está activo (ver sección de estructura).

---

## Personalización rápida

Para modificar el contenido del portafolio **sin tocar componentes**, edita únicamente:

- `src/lib/data.ts` — información personal, proyectos, habilidades, links sociales, tech stack.
- `src/app/layout.tsx` — metadata SEO (título, descripción, keywords, OpenGraph, viewport).

Los proyectos se definen como objetos `Project` con `id`, `title`, `description`, `tags`, y opcionalmente `githubUrl`, `liveUrl`, `image`.

Las habilidades se definen como objetos `Skill` con `name` y `category` (`"frontend"`, `"backend"`, `"tools"`, `"other"`).

---

## Notas para agentes

- Este es un proyecto estático. **No uses APIs del servidor** que requieran runtime de Node.js (como acceso a filesystem o variables de entorno secretas en build time).
- El contenido está en español; mantén el idioma al agregar nuevas secciones o texto.
- No agregues dependencias innecesarias; el stack está diseñado para ser ligero.
- Para revisar el 3D en un navegador sin tarjeta gráfica, abre `/?3d`.
- En `/clasico`, si agregas una sección, sigue el patrón de usar `<Section id="...">` de `src/components/ui/Section.tsx` para consistencia de padding y contenedor.
