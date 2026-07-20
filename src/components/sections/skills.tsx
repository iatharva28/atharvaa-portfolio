"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { SKILL_CATEGORIES } from "@/lib/portfolio/data";

export function Skills() {
  return (
    <Section id="skills" className="border-t border-border/60">
      <SectionHeading
        eyebrow="02 · Skills & Tech Stack"
        title="Tools I reach for in production."
        description="A categorized view of the languages, frameworks, platforms, and infrastructure I use to ship AI/ML systems end-to-end."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {SKILL_CATEGORIES.map((category, idx) => (
          <FadeIn key={category.title} delay={idx * 0.04}>
            <article className="group h-full rounded-2xl border border-border bg-card p-5 sm:p-6 transition-colors hover:border-foreground/20">
              <header className="flex items-center gap-3 mb-4">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-foreground"
                  aria-hidden="true"
                >
                  <category.icon className="h-4 w-4" />
                </span>
                <h3 className="text-sm sm:text-base font-semibold tracking-tight text-foreground">
                  {category.title}
                </h3>
              </header>
              <ul className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 text-xs sm:text-[13px] font-medium text-foreground/85 transition-colors hover:border-foreground/30 hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
