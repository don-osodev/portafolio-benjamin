"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { PERSONAL_INFO, TECH_STACK } from "@/lib/data";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="sobre-mi">
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Main card — About */}
        <div className="lg:col-span-3 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            {/* Badge avatar */}
            <div className="flex-shrink-0">
              <div className="relative h-32 w-32 overflow-hidden rounded-2xl sm:h-40 sm:w-40">
                <Image
                  src="/badge.png"
                  alt="Credencial"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
            </div>

            {/* Text */}
            <div className="flex-1">
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Sobre mí
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  Soy un desarrollador apasionado por crear soluciones web que combinan
                  diseño limpio con código de alta calidad. Me especializo en el
                  ecosistema React y disfruto trabajando en proyectos que desafían mis
                  habilidades.
                </p>
                <p>
                  Además, incorporo IA (LLMs) como herramienta de trabajo en mi flujo de
                  programación, para escribir código más rápido y con mejor calidad.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted">
                <MapPin className="h-4 w-4" />
                <span className="font-mono">{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Side cards */}
        <div className="flex flex-col gap-8 lg:col-span-2">
          {/* Tech Stack */}
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
              Tech Stack
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#1f1f1f] px-3 py-1 text-xs font-mono text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Stats / Info */}
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
              Enfoque
            </h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-sm text-foreground">Frontend moderno</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-sm text-foreground">Arquitectura full-stack</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-sm text-foreground">TypeScript estricto</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-sm text-foreground">UI/UX accesible</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
