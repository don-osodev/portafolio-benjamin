"use client";

import Image from "next/image";
import { PERSONAL_INFO } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-16 sm:px-6 lg:px-8">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(37,99,235,0.15),transparent)]" />

      <div className="relative mx-auto w-full max-w-7xl text-center">
        {/* Avatar - small, decorative */}
        <div className="mx-auto mb-8 flex justify-center">
          <div className="relative h-28 w-28 sm:h-32 sm:w-32">
            <div className="absolute -inset-1 rounded-full border border-accent/30" />
            <div className="absolute -inset-3 rounded-full border border-accent/10" />
            <Image
              src="/avatar.png"
              alt="Avatar pixel art"
              fill
              className="pixelated rounded-full object-cover"
              priority
              sizes="96px"
            />
          </div>
        </div>

        {/* Name */}
        <h1 className="animate-fade-in font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95]">
          {PERSONAL_INFO.fullName}
        </h1>

        {/* Title */}
        <p className="animate-fade-in-delay-1 mt-4 font-mono text-sm text-accent sm:text-base">
          {PERSONAL_INFO.title}
        </p>

        {/* Description */}
        <p className="animate-fade-in-delay-2 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {PERSONAL_INFO.description}
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-delay-3 mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
          <a
            href="#proyectos"
            className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-white transition-all hover:bg-blue-500"
          >
            Ver proyectos
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-medium text-foreground transition-all hover:border-muted"
          >
            {PERSONAL_INFO.email}
          </a>
        </div>
      </div>


    </section>
  );
}
