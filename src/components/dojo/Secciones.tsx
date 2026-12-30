import Image from "next/image";
import Link from "next/link";
import { PARCHES, PERSONAL_INFO, SKILLS } from "@/lib/data";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { Kimono } from "./Kimono";
import { Perchero } from "./Perchero";

const REDES = [
  { nombre: "LinkedIn", href: PERSONAL_INFO.linkedin, Icono: LinkedinIcon },
  { nombre: "GitHub", href: PERSONAL_INFO.github, Icono: GithubIcon },
  { nombre: "Instagram", href: PERSONAL_INFO.instagram, Icono: InstagramIcon },
] as const;

const TAMBIEN = SKILLS.map((s) => s.name).filter(
  (n) => !PARCHES.includes(n)
);

export function Entrada() {
  return (
    <section id="entrada" className="relative flex h-svh min-h-[600px] flex-col overflow-hidden bg-muro sala:bg-transparent">
      <div className="relative z-10 px-5 pt-6 lg:max-w-4xl lg:px-10 lg:pt-32 sala:mt-auto sala:max-w-none sala:pb-14 sala:pt-0 sala:text-white">
        <h1 className="titular text-[15.6vw] sm:text-9xl sala:text-[min(9.4vw,10rem)]">
          Matías Guajardo Donoso
        </h1>
        <p className="mt-3 max-w-[34ch] text-lg leading-snug lg:text-2xl">
          Desarrollador frontend. Hago sitios y apps rápidos con React, TypeScript y Next.js.
        </p>
        <div className="mt-4 flex gap-3">
          <a href="#proyectos" className="boton bg-azul text-white">
            Ver proyectos
          </a>
          <a href="#contacto" className="boton bg-white text-tinta">
            Escríbeme
          </a>
        </div>
      </div>
      <Image
        src="/dojo/personaje.png"
        alt="Matías en pixel art, con kimono blanco"
        width={120}
        height={112}
        priority
        className="pixelated absolute bottom-0 left-1/2 w-[min(112vw,54svh)] max-w-none -translate-x-1/2 lg:left-auto lg:right-10 lg:w-[min(46vw,80svh)] lg:translate-x-0 sala:hidden"
      />
    </section>
  );
}

export function Proyectos() {
  return (
    <section id="proyectos" className="bg-white py-20 lg:py-28 sala:flex sala:min-h-svh sala:flex-col sala:justify-center sala:bg-transparent">
      <div className="sala:ml-auto sala:mr-10 sala:w-[30rem] sala:bg-white sala:py-6">
        <div className="px-5 lg:px-10 sala:px-8">
          <h2 className="titular text-7xl lg:text-8xl sala:text-7xl">Proyectos</h2>
          <p className="mt-2 text-lg">Sitios web y apps móviles reales.</p>
        </div>
        <Perchero />
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="tatami py-20 text-white lg:py-28 sala:flex sala:min-h-svh sala:flex-col sala:justify-center sala:bg-none sala:bg-transparent">
      <div className="px-5 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-10 sala:ml-10 sala:block sala:w-[27rem] sala:bg-noche sala:p-8">
        <div>
          <h2 className="titular text-7xl lg:text-8xl">Stack</h2>
          <p className="mt-2 max-w-[34ch] text-lg">Tecnologías y herramientas que uso día a día.</p>
        </div>
        <div className="relative -mx-5 mt-8 lg:mx-0 lg:mt-0 sala:sr-only">
          <Kimono gi="blanco" className="w-full" />
          <ul className="absolute inset-x-[21%] bottom-[7%] top-[30%] flex flex-wrap content-center items-center justify-center gap-2">
            {PARCHES.map((t) => (
              <li key={t} className="parche">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-[46ch] text-lg leading-normal lg:col-start-1 lg:row-start-2 lg:mt-0 sala:mt-5">
          También trabajo con {TAMBIEN.slice(0, -1).join(", ")} y {TAMBIEN.at(-1)}.
        </p>
      </div>
    </section>
  );
}

export function SobreMi() {
  return (
    <section id="sobre-mi" className="relative overflow-hidden bg-muro py-20 lg:py-28 sala:flex sala:min-h-svh sala:flex-col sala:justify-end sala:bg-transparent sala:pb-14">
      <p aria-hidden className="relieve sala:hidden">
        bdonoso
      </p>
      <div className="relative px-5 lg:grid lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16 lg:px-10 sala:ml-[50vw] sala:mr-10 sala:block sala:bg-white sala:p-8">
        <div className="bg-white p-3 sala:hidden">
          <div className="overflow-hidden bg-azul pt-6">
            <Image
              src="/dojo/personaje.png"
              alt="Retrato de Matías en pixel art"
              width={120}
              height={112}
              className="pixelated mx-auto w-4/5 max-w-none"
            />
          </div>
        </div>
        <div className="mt-8 max-w-[56ch] text-lg leading-normal lg:mt-0 lg:self-end">
          <h2 className="titular text-7xl lg:text-8xl sala:text-7xl">Sobre mí</h2>
          <p className="mt-4">
            Soy un desarrollador apasionado por crear soluciones web que combinan diseño limpio con código de
            alta calidad. Me especializo en el ecosistema React y disfruto trabajando en proyectos que desafían
            mis habilidades.
          </p>
          <p className="mt-4">
            Además, incorporo IA (LLMs) como herramienta de trabajo en mi flujo de programación, para escribir
            código más rápido y con mejor calidad.
          </p>
          <p className="mt-4">Vivo en {PERSONAL_INFO.location}.</p>
        </div>
      </div>
    </section>
  );
}

export function Contacto() {
  return (
    <section id="contacto" className="flex min-h-svh flex-col overflow-hidden bg-noche pt-20 text-white lg:pt-28 sala:justify-center sala:bg-transparent sala:pt-0">
      <div className="px-5 lg:mb-auto lg:px-10 sala:mb-0 sala:ml-10 sala:w-[32rem] sala:bg-noche sala:p-8">
        <h2 className="titular text-7xl lg:text-8xl">¿Hablamos?</h2>
        <p className="mt-2 max-w-[36ch] text-lg">
          Si tienes un proyecto en mente o quieres conversar sobre tecnología, escríbeme.
        </p>
        <a href={`mailto:${PERSONAL_INFO.email}`} className="boton mt-6 bg-white text-tinta">
          {PERSONAL_INFO.email}
        </a>
      </div>
      <Image
        src="/dojo/personaje.png"
        alt=""
        width={120}
        height={112}
        className="pixelated -mb-6 ml-auto mr-5 mt-auto w-52 max-w-none sm:w-96 lg:-mt-40 lg:mr-10 lg:w-[30rem] sala:hidden"
      />
      <div className="meson relative pt-6 sala:ml-10 sala:w-[32rem]">
        <ul className="flex flex-col gap-1 px-5 lg:flex-row lg:gap-10 lg:px-10 sala:gap-7 sala:px-8">
          {REDES.map(({ nombre, href, Icono }) => (
            <li key={nombre}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="red flex min-h-14 items-center gap-3 font-letrero text-4xl font-extrabold"
              >
                <Icono className="size-7" />
                {nombre}
              </a>
            </li>
          ))}
        </ul>
        <footer className="px-5 pb-28 pt-8 text-base lg:px-10 lg:pb-8 sala:px-8">
          © {new Date().getFullYear()} {PERSONAL_INFO.fullName}.{" "}
          <Link href="/clasico" className="font-bold underline underline-offset-4">
            Ver la versión clásica
          </Link>
        </footer>
      </div>
    </section>
  );
}
