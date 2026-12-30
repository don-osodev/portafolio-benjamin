import { useEffect, useState } from "react";
import { SECCIONES } from "@/lib/data";

/** Índice de la sección que cruza el centro de la pantalla. */
export function useSeccionActiva() {
  const [activa, setActiva] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setActiva(SECCIONES.findIndex((s) => s.id === e.target.id));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    SECCIONES.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return activa;
}
