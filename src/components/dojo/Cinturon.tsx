"use client";

import { useEffect, useState } from "react";
import { CINTURON, SECCIONES } from "@/lib/data";
import { useSeccionActiva } from "./useSeccionActiva";

/** Menú del sitio. En el celular es un cinturón: parte suelto y se amarra con un toque o al bajar. */
export function Cinturon() {
  const activa = useSeccionActiva();
  const [amarrado, setAmarrado] = useState(false);

  useEffect(() => {
    const alBajar = () => window.scrollY > 40 && setAmarrado(true);
    alBajar();
    window.addEventListener("scroll", alBajar, { passive: true });
    return () => window.removeEventListener("scroll", alBajar);
  }, []);

  function amarrar() {
    setAmarrado(true);
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(
      () => document.getElementById("proyectos")?.scrollIntoView(),
      quieto ? 0 : 1100
    );
  }

  return (
    <nav
      aria-label="Secciones"
      className="cinturon"
      data-amarrado={amarrado || undefined}
      data-seccion={SECCIONES[activa].id}
      style={{ "--tela": CINTURON.color } as React.CSSProperties}
      onFocusCapture={(e) => {
        if (e.target instanceof HTMLAnchorElement) setAmarrado(true);
      }}
    >
      <span className="tira tira-izq" aria-hidden />
      <span className="tira tira-der" aria-hidden>
        <span className="barra">
          {Array.from({ length: CINTURON.grados }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      </span>
      <span className="nudo" aria-hidden />
      <ul>
        {SECCIONES.map((s, i) => (
          <li key={s.id} style={{ "--i": i } as React.CSSProperties}>
            <a href={`#${s.id}`} aria-current={i === activa ? "true" : undefined}>
              {s.nombre}
            </a>
          </li>
        ))}
      </ul>
      {!amarrado && (
        <button type="button" className="amarrar" onClick={amarrar}>
          Amárrate el cinturón
        </button>
      )}
    </nav>
  );
}
