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
        description="Languages, frameworks, platforms, and infrastructure I use to ship systems end-to-end."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-2xl overflow-hidden">
        {SKILL_CATEGORIES.map((category, idx) => (
          <FadeIn key={category.title} delay={idx * 0.03}>
            <article className="group h-full bg-card p-6 sm:p-7 transition-colors hover:bg-secondary/40">
              <header className="mb-5 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-lg sm:text-xl tracking-tight text-foreground">
                  {category.title}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground/70 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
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
        {/* Filler cells — keep the grid flush on lg (10 items → fill 2 to reach 12 = 4 full rows) */}
        <div className="hidden lg:block bg-background" aria-hidden="true" />
        <div className="hidden lg:block bg-background" aria-hidden="true" />
      </div>
    </Section>
  );
}
