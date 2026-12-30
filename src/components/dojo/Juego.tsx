"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CINTURONES, GRADOS, VIDAS, crearPartida, paso, type Partida } from "@/lib/juego";
import { cn } from "@/lib/utils";
import { Kimono } from "./Kimono";
import { crearLienzo } from "./lienzo";

type Fase = "inicio" | "jugando" | "pausa" | "gano" | "perdio";

const segundos = (s: number) => s.toFixed(1).replace(".", ",");

/** Guarda el tiempo si es el mejor y devuelve el mejor. Sin almacenamiento, el mejor es el actual. */
function mejorTiempo(tiempo: number) {
  try {
    const mejor = Math.min(tiempo, Number(localStorage.getItem("dojo:mejor")) || Infinity);
    localStorage.setItem("dojo:mejor", String(mejor));
    return mejor;
  } catch {
    return tiempo;
  }
}

export function Juego() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lienzo = useRef<ReturnType<typeof crearLienzo>>(null);
  const partida = useRef<Partida>(null);
  const [fase, setFase] = useState<Fase>("inicio");
  const [marcador, setMarcador] = useState({ cinturon: 0, grados: 0, vidas: VIDAS });
  const [tiempos, setTiempos] = useState({ este: 0, mejor: 0 });
  const jugando = fase === "jugando";
  const cinturon = CINTURONES[marcador.cinturon];

  function empezar() {
    if (!lienzo.current) return;
    partida.current = crearPartida(lienzo.current.medir(), lienzo.current.anchos());
    setMarcador({ cinturon: 0, grados: 0, vidas: VIDAS });
    setFase("jugando");
  }

  function mover(e: React.PointerEvent) {
    const p = partida.current;
    if (jugando && p && lienzo.current) p.destino = lienzo.current.aCampo(e.clientX, p.ancho);
  }

  // El tamaño puede cambiar en cualquier momento: al girar el celular o al esconderse la barra del navegador
  useEffect(() => {
    const canvas = canvasRef.current!;
    lienzo.current ??= crearLienzo(canvas);
    const ajustar = () => {
      const ancho = lienzo.current!.medir();
      const p = (partida.current ??= crearPartida(ancho, []));
      p.x *= ancho / p.ancho;
      p.destino *= ancho / p.ancho;
      p.ancho = ancho;
      if (!jugando && !p.tiempo) p.cosas = lienzo.current!.muestra(ancho);
      lienzo.current!.dibujar(p, jugando);
    };
    let vigente = true;
    document.fonts.ready.then(() => vigente && ajustar());
    const observador = new ResizeObserver(ajustar);
    observador.observe(canvas);
    return () => {
      vigente = false;
      observador.disconnect();
    };
  }, [jugando]);

  useEffect(() => {
    if (!jugando) return;
    const p = partida.current!;
    let direccion = 0;
    let antes = performance.now();
    let cuadro = requestAnimationFrame(function avanzar(ahora) {
      const dt = Math.min(0.05, Math.max(0, (ahora - antes) / 1000));
      antes = ahora;
      if (direccion) p.destino = p.x + direccion * 60;
      const { vidas, grados } = p;
      paso(p, dt);
      lienzo.current!.dibujar(p, true);
      if (p.vidas < vidas) navigator.vibrate?.(80);
      if (p.vidas !== vidas || p.grados !== grados) {
        setMarcador({ cinturon: p.cinturon, grados: p.grados, vidas: p.vidas });
      }
      if (!p.fin) {
        cuadro = requestAnimationFrame(avanzar);
        return;
      }
      p.camina = false;
      p.golpe = 0;
      if (p.fin === "gano") setTiempos({ este: p.tiempo, mejor: mejorTiempo(p.tiempo) });
      setFase(p.fin);
    });

    const pausar = () => setFase("pausa");
    const tecla = (e: KeyboardEvent) => {
      const lado = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 }[e.key];
      if (e.type === "keydown" && e.key === "Escape") return pausar();
      if (!lado) return;
      e.preventDefault();
      if (e.type === "keydown") direccion = lado;
      else if (direccion === lado) {
        direccion = 0;
        p.destino = p.x;
      }
    };
    addEventListener("keydown", tecla);
    addEventListener("keyup", tecla);
    addEventListener("blur", pausar);
    document.addEventListener("visibilitychange", pausar);
    return () => {
      cancelAnimationFrame(cuadro);
      removeEventListener("keydown", tecla);
      removeEventListener("keyup", tecla);
      removeEventListener("blur", pausar);
      document.removeEventListener("visibilitychange", pausar);
    };
  }, [jugando]);

  const grados = `${marcador.grados} ${marcador.grados === 1 ? "grado" : "grados"}`;

  return (
    <main
      className={cn("fixed inset-0 select-none overflow-hidden", jugando && "touch-none")}
      onPointerDown={mover}
      onPointerMove={mover}
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full font-letrero" />

      <div className="relative">
        {/* El cinturón que llevas, con sus grados en la punta */}
        <div
          className={cn(
            "flex items-stretch justify-between pl-5 pt-[env(safe-area-inset-top)] transition-colors duration-300 lg:pl-10",
            marcador.cinturon ? "text-white" : "text-tinta"
          )}
          style={{ background: cinturon.color }}
        >
          <p role="status" className="py-3 font-letrero text-3xl font-extrabold leading-none bajo:py-1.5">
            Cinturón {cinturon.nombre}
            <span className="sr-only">, {grados}</span>
          </p>
          <div
            aria-hidden
            className={cn("mr-5 flex w-32 justify-evenly lg:mr-10", cinturon.nombre === "negro" ? "bg-[#d3222a]" : "bg-[#0d0e12]")}
          >
            {Array.from({ length: GRADOS }, (_, i) => (
              <i key={i} className={cn("w-2.5", i < marcador.grados || fase === "gano" ? "bg-white" : "bg-white/15")} />
            ))}
          </div>
        </div>

        {jugando && (
          <div className="flex items-center justify-between px-5 pt-2 lg:px-10">
            <button type="button" className="min-h-11 pr-4 text-lg font-bold" onClick={() => setFase("pausa")}>
              Pausa
            </button>
            <p className="flex gap-1.5">
              <span className="sr-only">Te quedan {marcador.vidas} vidas</span>
              {Array.from({ length: VIDAS }, (_, i) => (
                <Kimono key={i} gi="azul" className={cn("w-9", i >= marcador.vidas && "opacity-20")} />
              ))}
            </p>
          </div>
        )}
      </div>

      {!jugando && (
        <div className="relative px-5 pt-6 bajo:max-w-[22rem] bajo:pt-3 lg:max-w-3xl lg:px-10 lg:pt-14">
          {fase === "inicio" && (
            <>
              <h1 className="titular text-7xl bajo:text-4xl lg:text-9xl">Camino al negro</h1>
              <p className="mt-3 max-w-[36ch] text-lg leading-snug bajo:mt-1 bajo:text-base lg:text-2xl">
                Atrapa cuatro tecnologías y subes de cinturón. Al tercer bug, pierdes.{" "}
                <span className="pointer-fine:hidden">Desliza el dedo para moverte.</span>
                <span className="hidden pointer-fine:inline">Muévete con el mouse o las flechas.</span>
              </p>
            </>
          )}
          {fase === "pausa" && <h1 className="titular text-7xl bajo:text-4xl lg:text-9xl">Pausa</h1>}
          {fase === "perdio" && (
            <>
              <h1 className="titular text-7xl bajo:text-4xl lg:text-9xl">Te sometieron</h1>
              <p className="mt-3 max-w-[36ch] text-lg leading-snug bajo:mt-1 bajo:text-base lg:text-2xl">
                Tres bugs te ganaron. Llegaste a cinturón {cinturon.nombre} {marcador.grados ? `con ${grados}` : "sin grados"}.
              </p>
            </>
          )}
          {fase === "gano" && (
            <>
              <h1 className="titular text-7xl bajo:text-4xl lg:text-9xl">Eres cinturón negro</h1>
              <p className="mt-3 max-w-[36ch] text-lg leading-snug bajo:mt-1 bajo:text-base lg:text-2xl">
                Lo lograste en {segundos(tiempos.este)} segundos.{" "}
                {tiempos.este > tiempos.mejor ? `Tu mejor tiempo es ${segundos(tiempos.mejor)}.` : "Es tu mejor tiempo."}
              </p>
            </>
          )}
          <div className="mt-4 flex flex-wrap gap-3 bajo:mt-2">
            <button
              key={fase}
              type="button"
              autoFocus={fase !== "inicio"}
              className="boton bg-azul text-white"
              onClick={fase === "pausa" ? () => setFase("jugando") : empezar}
            >
              {fase === "inicio" ? "Empezar" : fase === "pausa" ? "Seguir" : "Otra ronda"}
            </button>
            <Link href="/" className="boton bg-white text-tinta">
              Salir
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
