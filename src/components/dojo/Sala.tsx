"use client";

import { useEffect, useRef } from "react";

// Se ejecuta antes del primer pintado para que la portada no parpadee de clara a oscura.
const PREPARAR = `if(matchMedia("(min-width:64rem)").matches&&window.WebGL2RenderingContext)document.documentElement.dataset.sala=""`;

/** Sala 3D detrás de la página. Solo en pantallas grandes; si falla, queda la versión simple. */
export function Sala() {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const raiz = document.documentElement;
    const grande = matchMedia("(min-width: 64rem)");
    let destruir: (() => void) | undefined;
    let vigente = true;

    function sinSala() {
      destruir?.();
      destruir = undefined;
      delete raiz.dataset.sala;
    }

    async function montar() {
      if (!grande.matches || !canvas) return sinSala();
      if (destruir) return;
      raiz.dataset.sala = "";
      try {
        const { crearEscena } = await import("./escena");
        const fin = await crearEscena(canvas, location.search.includes("3d"));
        if (!vigente) return fin();
        destruir = fin;
        canvas.dataset.lista = "";
      } catch (error) {
        console.warn("Sala 3D no disponible, queda la versión simple.", error);
        if (vigente) sinSala();
      }
    }

    montar();
    grande.addEventListener("change", montar);
    canvas?.addEventListener("webglcontextlost", sinSala);
    canvas?.addEventListener("dojo:lento", sinSala);
    return () => {
      vigente = false;
      grande.removeEventListener("change", montar);
      canvas?.removeEventListener("webglcontextlost", sinSala);
      canvas?.removeEventListener("dojo:lento", sinSala);
      sinSala();
    };
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PREPARAR }} />
      <canvas ref={lienzo} aria-hidden className="sala-lienzo" />
    </>
  );
}
