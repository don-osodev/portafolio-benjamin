"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Kimono } from "./Kimono";

/** Un kimono por proyecto. Tocar uno (o deslizar las fichas) cambia de proyecto. */
export function Perchero() {
  const [activo, setActivo] = useState(0);
  const fichas = useRef<HTMLOListElement>(null);
  const percha = useRef<HTMLDivElement>(null);

  function elegir(i: number) {
    const lista = fichas.current;
    const ficha = lista?.children[i] as HTMLElement | undefined;
    if (lista && ficha) lista.scrollTo({ left: ficha.offsetLeft - lista.offsetLeft, behavior: "smooth" });
  }

  // La sala 3D avisa qué kimono se tocó, y se entera de cuál está elegido.
  useEffect(() => {
    const alElegir = (e: Event) => elegir((e as CustomEvent<number>).detail);
    window.addEventListener("dojo:elegir", alElegir);
    return () => window.removeEventListener("dojo:elegir", alElegir);
  }, []);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("dojo:proyecto", { detail: activo }));
  }, [activo]);

  function alDeslizar() {
    const lista = fichas.current;
    if (!lista) return;
    const paso = (lista.children[1] as HTMLElement).offsetLeft - (lista.children[0] as HTMLElement).offsetLeft;
    const alFinal = lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 4;
    const i = alFinal ? PROJECTS.length - 1 : Math.round(lista.scrollLeft / paso);
    if (i === activo) return;
    setActivo(i);
    const gi = percha.current?.children[i] as HTMLElement | undefined;
    if (gi) {
      percha.current?.scrollTo({
        left: gi.offsetLeft - percha.current.offsetLeft - percha.current.clientWidth / 2 + gi.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }

  return (
    <>
      <p className="mt-3 px-5 text-lg font-bold lg:px-10 sala:hidden">
        Proyecto {activo + 1} de {PROJECTS.length}
      </p>
      <div className="percha mt-2 sala:mt-1">
        <div ref={percha} className="sin-barra relative flex gap-1 overflow-x-auto px-3 pb-3 lg:px-6 sala:gap-1.5 sala:px-8">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => elegir(i)}
              aria-label={`Ver ${p.title}`}
              aria-pressed={i === activo}
              className="gancho shrink-0"
            >
              <Kimono gi={p.gi} parche={p.parche} className="w-24 lg:w-28 sala:w-12" />
            </button>
          ))}
        </div>
      </div>

      <ol
        ref={fichas}
        onScroll={alDeslizar}
        className="sin-barra mt-2 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 lg:scroll-px-10 lg:gap-8 lg:px-10 sala:scroll-px-8 sala:px-8"
      >
        {PROJECTS.map((p, i) => (
          <li
            key={p.id}
            className={cn("ficha w-[85vw] max-w-md shrink-0 snap-start sala:w-[26rem]", i !== activo && "ficha-lejos")}
          >
            <article>
              {p.image && (
                <div className="relative aspect-[5/4] overflow-hidden bg-noche lg:aspect-[16/10] sala:aspect-[2/1]">
                  <picture>
                    {/* En celular se muestra la versión celular del proyecto, que sí se alcanza a leer */}
                    <source media="(max-width: 63.99rem)" srcSet={`/projects/movil/${p.id}.jpg`} />
                    <Image
                      src={p.image}
                      alt={`Pantalla de ${p.title}`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1023px) 85vw, 448px"
                    />
                  </picture>
                </div>
              )}
              <h3 className="mt-4 font-letrero text-4xl font-extrabold leading-none">{p.title}</h3>
              <p className="mt-3 text-base leading-normal">{p.description}</p>
              <p className="mt-3 text-base text-tinta-suave">{p.tags.join(", ")}</p>
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton mt-4 bg-azul text-white"
                >
                  {p.liveUrl.includes("apps.apple.com") ? "App Store" : `Visitar ${p.title.split(" — ")[0]}`}
                </a>
              )}
              {p.playUrl && (
                <a href={p.playUrl} target="_blank" rel="noopener noreferrer" className="boton ml-3 mt-4 bg-azul text-white">
                  Google Play
                </a>
              )}
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}
