import type { Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { Cinturon } from "@/components/dojo/Cinturon";
import { Sala } from "@/components/dojo/Sala";
import { Contacto, Entrada, Proyectos, SobreMi, Stack } from "@/components/dojo/Secciones";
import { cn } from "@/lib/utils";

const texto = Sofia_Sans({ variable: "--fuente-texto", subsets: ["latin"] });
const letrero = Sofia_Sans_Extra_Condensed({ variable: "--fuente-letrero", subsets: ["latin"], weight: "800" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e6eae7",
};

export default function Home() {
  return (
    <div className={cn(texto.variable, letrero.variable, "dojo bg-muro font-texto text-tinta")}>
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
