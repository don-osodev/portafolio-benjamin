import type { Metadata } from "next";
import { FUENTES } from "@/components/dojo/fuentes";
import { Juego } from "@/components/dojo/Juego";
import { cn } from "@/lib/utils";

export { viewport } from "../page";

export const metadata: Metadata = {
  title: "Camino al negro — Minijuego de Matías Guajardo Donoso",
  description: "Atrapa tecnologías, esquiva los bugs y sube de cinturón blanco a negro. Para celular y computador.",
  alternates: { canonical: "/juego" },
};

export default function PaginaJuego() {
  return (
    <div className={cn(FUENTES, "dojo font-texto text-tinta")}>
      <Juego />
    </div>
  );
}
