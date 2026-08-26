import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Navigation } from "@/components/sections/Navigation";

import { AIScanner } from "@/components/ui/AIScanner";
import { TerminalIA } from "@/components/ui/TerminalIA";

export default function Home() {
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
