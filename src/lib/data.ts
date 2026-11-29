import type { Project, Skill } from "@/types";

export const PERSONAL_INFO = {
  name: "Matías",
  fullName: "Matías Guajardo Donoso",
  title: "Desarrollador Frontend",
  description:
    "Construyo experiencias web modernas, rápidas y accesibles. Especializado en React, TypeScript y Next.js. Uso IA (LLMs) como herramienta de programación para desarrollar más rápido y con mejor calidad.",
  email: "bdonosodev@gmail.com",
  location: "Chile",
  github: "https://github.com/bcodedonoso",
  linkedin: "https://www.linkedin.com/in/matiasguajardodonoso/",
  instagram: "https://www.instagram.com/aracnojitsu/",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "filo-el-teorico",
    title: "Filo el Teórico",
    description:
      "Plataforma para preparar el examen teórico de licencia clase B en Chile. El Libro para la Conducción capítulo por capítulo, simulacros de 35 preguntas con tiempo, corrección con explicación y progreso guardado. Login con Google.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Google OAuth"],
    liveUrl: "https://filoelteorico.cl/",
    image: "/projects/filo-el-teorico.jpg",
  },
  {
    id: "kila-web",
    title: "KILA Central — Sitio web",
    description:
      "Sitio de la escuela de artes marciales KILA Central: programas, horario, planes y contacto. Incluye panel de administración para gestionar clases, alumnos y asistencia con QR.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    liveUrl: "https://www.kilacollective.cl/",
    image: "/projects/kila-web.jpg",
  },
  {
    id: "kila-app",
    title: "KILA Central — App",
    description:
      "App móvil (iOS y Android) para los alumnos de KILA Central: horario y reserva de clases, agenda, compra de planes, credencial con QR para el check-in, notificaciones push y panel de administración. En pruebas.",
    tags: ["Expo", "React Native", "TypeScript", "Supabase"],
    image: "/projects/kila-app.jpg",
  },
  {
    id: "maitta",
    title: "Maitta",
    description:
      "App gratuita para la comunidad de BJJ en Chile (iOS y Android): registro de entrenos con racha semanal, open mats de academias verificadas con reserva de cupos, graduaciones validadas por profes e historias para Instagram. En desarrollo.",
    tags: ["Expo", "React Native", "TypeScript", "Supabase"],
    image: "/projects/maitta.jpg",
  },
  {
    id: "karen-journalist",
    title: "Karen Journalist",
    description:
      "Blog / portafolio editorial con CMS completo. Editor WYSIWYG con Tiptap, autenticación, almacenamiento de imágenes en Supabase Storage, PWA instalable y modo oscuro.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Tiptap"],
    liveUrl: "https://www.karenjournalist.cl/",
    image: "/projects/karen-journalist.png",
  },
  {
    id: "master-sushi",
    title: "Master Brunch",
    description:
      "Plataforma de pedidos online + sistema de gestión para restaurante. Menú digital con carrito persistente, caja con pago mixto y delivery, apps PWA por sección (Caja, Cocina, Admin) y dashboard de ventas con gráficos.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Zod"],
    liveUrl: "https://master-sushi-ten.vercel.app/",
    image: "/projects/master-sushi.png",
  },
  {
    id: "kong-tattoo",
    title: "Kong Tattoo",
    description:
      "Sitio para estudio de tatuajes con agendamiento de horas, tienda online y panel de administración con blog y CMS (Supabase).",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Tiptap"],
    liveUrl: "https://www.kongtatus.cl/",
    image: "/projects/kong-tattoo.png",
  },
  {
    id: "litoral-acustica",
    title: "Litoral Acústica",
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

export const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Vercel",
] as const;
