import type { Viewport } from "next";
import { Cinturon } from "@/components/dojo/Cinturon";
import { FUENTES } from "@/components/dojo/fuentes";
import { Sala } from "@/components/dojo/Sala";
import { Contacto, Entrada, Proyectos, SobreMi, Stack } from "@/components/dojo/Secciones";
import { cn } from "@/lib/utils";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e6eae7",
};

export default function Home() {
  return (
    <div className={cn(FUENTES, "dojo bg-muro font-texto text-tinta")}>
      <Sala />
      <main>
        <Entrada />
        <Proyectos />
        <Stack />
        <SobreMi />
        <Contacto />
      </main>
      <Cinturon />
    </div>
  );
}
