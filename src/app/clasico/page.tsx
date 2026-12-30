import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Navigation } from "@/components/sections/Navigation";

import { AIScanner } from "@/components/ui/AIScanner";
import { TerminalIA } from "@/components/ui/TerminalIA";

// El portafolio original, tal como era antes del dojo.
export const metadata: Metadata = {
  title: "Matías Guajardo Donoso — Versión clásica",
  alternates: { canonical: "/" },
};

export default function Clasico() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />

      <AIScanner />
      <TerminalIA />
    </>
  );
}
