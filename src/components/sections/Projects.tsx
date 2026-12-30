"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <Section id="proyectos">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Proyectos
        </h2>
        <p className="mt-4 text-base text-muted">
          Tiendas online, sitios con panel y dos apps en la App Store.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {PROJECTS.map((project) => {
          return (
            <article
              key={project.id}
              role={project.liveUrl ? "link" : undefined}
              tabIndex={project.liveUrl ? 0 : undefined}
              onClick={(e) => {
                if (!project.liveUrl) return;
                if ((e.target as HTMLElement).closest("a")) return;
                window.open(project.liveUrl, "_blank", "noopener,noreferrer");
              }}
              onKeyDown={(e) => {
                if (!project.liveUrl || e.key !== "Enter") return;
                window.open(project.liveUrl, "_blank", "noopener,noreferrer");
              }}
              className={cn(
                "group flex flex-col overflow-hidden rounded-3xl bg-card transition-all duration-300",
                "hover:bg-card-hover hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,99,235,0.1)]",
                project.liveUrl && "cursor-pointer"
              )}
            >
              {/* Project image */}
              {project.image && (
                <div className="relative h-48 w-full overflow-hidden bg-[#0f0f0f] sm:h-56">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#1f1f1f] px-3 py-1 text-[11px] font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-4 border-t border-border pt-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Código
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {project.liveUrl.includes("apps.apple.com") ? "App Store" : "Visitar"}
                    </a>
                  )}
                  {project.playUrl && (
                    <a
                      href={project.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Google Play
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
