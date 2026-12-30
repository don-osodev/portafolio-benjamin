import type { Project, Skill } from "@/types";

export const PERSONAL_INFO = {
  name: "Matías",
  fullName: "Matías Guajardo Donoso",
  title: "Desarrollador Full Stack",
  description:
    "Hago tiendas online, sitios con panel de administración y apps móviles, desde el diseño hasta la base de datos. Trabajo con React, Next.js, React Native y Supabase.",
  email: "bdonosodev@gmail.com",
  location: "Chile",
  github: "https://github.com/don-osodev",
  linkedin: "https://www.linkedin.com/in/matiasguajardodonoso/",
  instagram: "https://www.instagram.com/aracnojitsu/",
} as const;

// Texto de "Sobre mí", el mismo en el dojo y en la versión clásica.
export const SOBRE_MI = [
  "Soy desarrollador full stack: diseño la interfaz, programo el servidor y armo la base de datos. He hecho tiendas con pago en línea, sitios que cada cliente administra desde su propio panel y dos apps que ya están en la App Store.",
  "Varios de mis proyectos son para la comunidad del jiu-jitsu, que también practico: los sitios y las apps de Maitta y de KILA Central.",
  "Uso IA (LLMs) como herramienta de trabajo para programar más rápido y con mejor calidad.",
] as const;

// Cinturón que se ve en el sitio: morado, sin grados (cada grado es una cinta blanca).
export const CINTURON = { color: "#5b2c8c", grados: 0 } as const;

// Orden de las secciones: lo usan el menú y el recorrido de la cámara.
export const SECCIONES = [
  { id: "entrada", nombre: "Inicio" },
  { id: "proyectos", nombre: "Proyectos" },
  { id: "stack", nombre: "Stack" },
  { id: "sobre-mi", nombre: "Sobre mí" },
  { id: "contacto", nombre: "Contacto" },
] as const;

export const PROJECTS: Project[] = [
  {
    id: "filo-el-teorico",
    title: "Filo el Teórico",
    gi: "blanco",
    parche: "#1d4ed8",
    description:
      "Plataforma para preparar el examen teórico de licencia clase B en Chile. El Libro para la Conducción capítulo por capítulo, simulacros de 35 preguntas con tiempo, corrección con explicación y progreso guardado. Login con Google.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Google OAuth"],
    liveUrl: "https://filoelteorico.cl/",
    image: "/projects/filo-el-teorico.jpg",
  },
  {
    id: "kila-web",
    title: "KILA Central — Sitio web",
    gi: "negro",
    parche: "#e8502f",
    description:
      "Sitio de la escuela de artes marciales KILA Central: programas, horario, planes y contacto. Incluye panel de administración para gestionar clases, alumnos y asistencia.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    liveUrl: "https://www.kilacollective.cl/",
    image: "/projects/kila-web.jpg",
  },
  {
    id: "kila-app",
    title: "KILA Central — App",
    gi: "azul",
    parche: "#6bb35b",
    description:
      "App móvil para los alumnos de KILA Central: horario y reserva de clases, agenda, compra de planes, credencial de alumno, notificaciones push y panel de administración. Disponible en la App Store y en Google Play.",
    tags: ["Expo", "React Native", "TypeScript", "Supabase"],
    liveUrl: "https://apps.apple.com/cl/app/kila-collective/id6832151445",
    playUrl: "https://play.google.com/store/apps/details?id=com.kilacollective.app",
    image: "/projects/kila-app.jpg",
  },
  {
    id: "maitta-web",
    title: "Maitta — Sitio web",
    gi: "negro",
    parche: "#ffffff",
    description:
      "Página de la app Maitta: presenta cada función con ejemplos y avanza por los colores de los cinturones, de blanco a negro. Incluye un armador para probar cómo quedaría tu historia de Instagram y un personaje que sigue el cursor con los ojos.",
    tags: ["Next.js", "React", "TypeScript", "CSS"],
    liveUrl: "https://maitta.cl/",
    image: "/projects/maitta-web.jpg",
  },
  {
    id: "maitta",
    title: "Maitta — App",
    gi: "blanco",
    parche: "#d8432b",
    description:
      "App gratuita para la comunidad de BJJ en Chile: registro de entrenos con racha semanal, open mats de academias verificadas con reserva de cupos, graduaciones validadas por profes e historias para Instagram. Disponible en la App Store y pronto en Google Play.",
    tags: ["Expo", "React Native", "TypeScript", "Supabase"],
    liveUrl: "https://apps.apple.com/cl/app/maitta/id6835021414",
    image: "/projects/maitta.jpg",
  },
  {
    id: "karen-journalist",
    title: "Karen Journalist",
    gi: "negro",
    parche: "#f472a0",
    description:
      "Blog / portafolio editorial con CMS completo. Editor WYSIWYG con Tiptap, autenticación, almacenamiento de imágenes en Supabase Storage, PWA instalable y modo oscuro.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Tiptap"],
    liveUrl: "https://www.karenjournalist.cl/",
    image: "/projects/karen-journalist.png",
  },
  {
    id: "montier-coffee",
    title: "Montier Coffee",
    gi: "blanco",
    parche: "#7c834f",
    description:
      "Tienda online de café de especialidad tostado en Chile. Catálogo con ficha de cada café, carrito, envío calculado por región, pago con Flow, correos de confirmación y panel de administración para productos y pedidos.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Flow"],
    liveUrl: "https://www.montiercoffee.cl/",
    image: "/projects/montier-coffee.jpg",
  },
  {
    id: "kong-tattoo",
    title: "Kong Tattoo",
    gi: "azul",
    parche: "#c3372e",
    description:
      "Sitio para estudio de tatuajes con agendamiento de horas, tienda online y panel de administración con blog y CMS (Supabase).",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Tiptap"],
    liveUrl: "https://www.kongtatus.cl/",
    image: "/projects/kong-tattoo.png",
  },
  {
    id: "litoral-acustica",
    title: "Litoral Acústica",
    gi: "blanco",
    parche: "#b86b32",
    description:
      "Tienda online de paneles acústicos de madera maciza hechos a mano. Catálogo de productos, cotizador, carrito de compras y checkout con Flow.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Flow"],
    liveUrl: "https://www.litoralacustica.cl/",
    image: "/projects/litoral-acustica.png",
  },
];

export const SKILLS: Skill[] = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS3", category: "frontend" },
  { name: "AI-Assisted Development", category: "other" },
  { name: "Prompt Engineering", category: "other" },
  { name: "Node.js", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "GraphQL", category: "backend" },
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Vercel", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Linux", category: "tools" },
];

export const SKILL_CATEGORIES = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Herramientas",
  other: "IA para programar",
} as const;

// También son los parches del kimono en la sección Stack.
export const TECH_STACK: string[] = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Vercel",
  "Supabase",
  "React Native",
];
