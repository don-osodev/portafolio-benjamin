"use client";

import { SKILLS, SKILL_CATEGORIES } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export function Skills() {
  const categories = Object.keys(SKILL_CATEGORIES) as Array<
    keyof typeof SKILL_CATEGORIES
  >;

  return (
    <Section id="habilidades">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Habilidades
        </h2>
        <p className="mt-4 text-base text-muted">
          Tecnologías y herramientas que uso día a día.
        </p>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const skillsInCategory = SKILLS.filter(
            (skill) => skill.category === category
          );

          return (
            <div key={category}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                {SKILL_CATEGORIES[category]}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {skillsInCategory.map((skill) => (
                  <span
                    key={skill.name}
                    className={cn(
                      "border border-border px-2 py-1 text-xs font-mono text-foreground transition-colors hover:border-foreground"
                    )}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
