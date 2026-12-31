import Link from "next/link";
import { PERSONAL_INFO, SKILLS, SOBRE_MI, TECH_STACK } from "@/lib/data";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { Bug, Kimono, Personaje } from "./Kimono";
import { Perchero } from "./Perchero";
import { Visitas } from "./Visitas";

const REDES = [
  { nombre: "LinkedIn", href: PERSONAL_INFO.linkedin, Icono: LinkedinIcon },
  { nombre: "GitHub", href: PERSONAL_INFO.github, Icono: GithubIcon },
  { nombre: "Instagram", href: PERSONAL_INFO.instagram, Icono: InstagramIcon },
] as const;

const TAMBIEN = SKILLS.map((s) => s.name).filter(
  (n) => !TECH_STACK.includes(n)
);

export function Entrada() {
  return (
    <section id="entrada" className="relative flex h-svh min-h-[600px] flex-col overflow-hidden bg-muro bajo:min-h-80 sala:bg-transparent">
      <div className="relative z-10 px-5 pt-6 lg:max-w-4xl lg:px-10 lg:pt-32 sala:mt-auto sala:max-w-none sala:pb-14 sala:pt-0 sala:text-white">
        <h1 className="titular text-[15.6vw] sm:text-9xl bajo:text-5xl sala:text-[min(9.4vw,10rem)]">
          Matías Guajardo Donoso
        </h1>
        <p className="mt-3 max-w-[34ch] text-lg leading-snug lg:text-2xl">
          Desarrollador full stack. Hago tiendas online, sitios con panel propio y apps móviles.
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
      <Personaje
        titulo="Matías en pixel art, con kimono blanco"
        className="absolute bottom-0 left-1/2 w-[min(112vw,54svh)] max-w-none -translate-x-1/2 bajo:left-auto bajo:right-5 bajo:w-[86svh] bajo:translate-x-0 lg:left-auto lg:right-10 lg:w-[min(46vw,80svh)] lg:translate-x-0 sala:hidden"
      />
      {/* En celular el minijuego se ofrece aquí, al lado de la cabeza; en computador, en Sobre mí */}
      <Link
        href="/juego"
        className="absolute bottom-[calc(min(112vw,54svh)*0.56)] right-3 z-10 flex flex-col items-center bajo:bottom-[42svh] bajo:right-[calc(86svh+1.5rem)] lg:hidden"
      >
        <Bug className="w-12 [animation-duration:1.6s] motion-safe:animate-bounce bajo:hidden" />
        <span className="boton bg-tinta text-white">Jugar</span>
      </Link>
    </section>
  );
}

export function Proyectos() {
  return (
    <section id="proyectos" className="bg-white py-14 lg:py-28 sala:flex sala:min-h-svh sala:flex-col sala:justify-center sala:bg-transparent">
      <div className="sala:ml-auto sala:mr-10 sala:w-[30rem] sala:bg-white sala:py-6">
        <div className="px-5 lg:px-10 sala:px-8">
          <h2 className="titular text-7xl lg:text-8xl sala:text-7xl">Proyectos</h2>
          <p className="mt-2 text-lg">Tiendas online, sitios con panel y dos apps en la App Store.</p>
        </div>
        <Perchero />
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="tatami py-14 text-white lg:py-28 sala:flex sala:min-h-svh sala:flex-col sala:justify-center sala:bg-none sala:bg-transparent">
      <div className="px-5 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-10 sala:ml-10 sala:block sala:w-[27rem] sala:bg-noche sala:p-8">
        <div>
          <h2 className="titular text-7xl lg:text-8xl">Stack</h2>
          <p className="mt-2 max-w-[34ch] text-lg">Tecnologías y herramientas que uso día a día.</p>
        </div>
        <div className="relative -mx-5 mt-8 sm:mx-auto sm:max-w-md lg:mx-0 lg:mt-0 lg:max-w-none sala:sr-only">
          <Kimono gi="blanco" className="w-full" />
          <ul className="absolute inset-x-[21%] bottom-[7%] top-[30%] flex flex-wrap content-center items-center justify-center gap-2">
            {TECH_STACK.map((t) => (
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
    <section id="sobre-mi" className="relative overflow-hidden bg-muro py-14 lg:py-28 sala:flex sala:min-h-svh sala:flex-col sala:justify-end sala:bg-transparent sala:pb-14">
      <p aria-hidden className="relieve bajo:hidden sala:hidden">
        bdonoso
      </p>
      <div className="relative grid grid-cols-[7rem_1fr] items-end gap-x-4 px-5 text-lg leading-normal lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-stretch lg:gap-16 lg:px-10 sala:ml-[50vw] sala:mr-10 sala:block sala:bg-white sala:p-8">
        <div className="bg-white p-1.5 lg:p-3 sala:hidden">
          <div className="overflow-hidden bg-azul pt-2 lg:pt-6">
            <Personaje
              titulo="Retrato de Matías en pixel art"
              className="-mx-[10%] w-[120%] max-w-none lg:mx-auto lg:w-4/5"
            />
          </div>
        </div>
        <div className="contents lg:block lg:max-w-[56ch] lg:self-end">
          <h2 className="titular text-7xl lg:text-8xl sala:text-7xl">Sobre mí</h2>
          {SOBRE_MI.map((p) => (
            <p key={p} className="col-span-2 mt-4">
              {p}
            </p>
          ))}
          <p className="col-span-2 mt-4">Vivo en {PERSONAL_INFO.location}.</p>
          <p className="mt-6 hidden lg:block">
            <Link href="/juego" className="boton bg-azul text-white">
              Jugar al minijuego
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Contacto() {
  return (
    <section id="contacto" className="flex min-h-svh flex-col overflow-hidden bg-noche pt-14 text-white lg:pt-28 sala:justify-center sala:bg-transparent sala:pt-0">
      <div className="px-5 lg:mb-auto lg:px-10 sala:mb-0 sala:ml-10 sala:w-[32rem] sala:bg-noche sala:p-8">
        <h2 className="titular text-[min(4.5rem,21vw)] lg:text-8xl">¿Hablamos?</h2>
        <p className="mt-2 max-w-[36ch] text-lg">
          Si tienes un proyecto en mente o quieres conversar sobre tecnología, escríbeme.
        </p>
        <a href={`mailto:${PERSONAL_INFO.email}`} className="boton mt-6 bg-white text-tinta">
          {PERSONAL_INFO.email}
        </a>
      </div>
      <Personaje
        className="-mb-6 ml-auto mr-5 mt-auto w-52 max-w-none pt-8 sm:w-96 lg:-mt-40 lg:pt-0 lg:mr-10 lg:w-[30rem] sala:hidden"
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
          <Visitas />
        </footer>
      </div>
    </section>
  );
}
