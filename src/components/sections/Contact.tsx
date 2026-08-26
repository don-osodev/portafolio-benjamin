"use client";

import { Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/ui/SocialIcons";

const SOCIAL_LINKS = [
  { name: "GitHub", href: PERSONAL_INFO.github, icon: GithubIcon },
  { name: "LinkedIn", href: PERSONAL_INFO.linkedin, icon: LinkedinIcon },
  { name: "Instagram", href: PERSONAL_INFO.instagram, icon: InstagramIcon },
] as const;

export function Contact() {
  return (
    <Section id="contacto">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          ¿Hablamos?
        </h2>
        <p className="mt-4 text-base text-muted">
          Si tienes un proyecto en mente o quieres conversar sobre tecnología, escríbeme.
        </p>
      </div>

      <div className="mt-10 flex flex-col items-center gap-8">
        {/* Email card */}
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="group flex w-full max-w-lg items-center justify-center gap-3 rounded-3xl border border-border bg-card p-6 text-center transition-all hover:border-accent hover:bg-card-hover sm:p-8"
        >
          <Mail className="h-5 w-5 text-accent sm:h-6 sm:w-6" />
          <span className="text-lg font-display font-semibold text-foreground sm:text-xl md:text-2xl">
            {PERSONAL_INFO.email}
          </span>
        </a>

        {/* Social links */}
        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted transition-all hover:border-accent hover:text-foreground"
                aria-label={link.name}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{link.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
