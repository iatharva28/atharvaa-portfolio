"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { Briefcase, MapPin } from "lucide-react";
import { EXPERIENCE } from "@/lib/portfolio/data";

export function Experience() {
  return (
    <Section id="experience" className="border-t border-border/60">
      <SectionHeading
        eyebrow="03 · Experience"
        title="Roles, impact, and the systems I shipped."
        description="Five years building production software — from founding-engineer data platforms to enterprise LLM inference infrastructure."
      />

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-border"
          aria-hidden="true"
        />

        <ol className="flex flex-col gap-8 sm:gap-10">
          {EXPERIENCE.map((item, idx) => (
            <FadeIn as="li" key={`${item.company}-${idx}`} delay={idx * 0.04}>
              <div className="relative pl-8 sm:pl-12">
                {/* Node */}
                <span
                  className="absolute left-0 top-1.5 flex h-3.5 w-3.5 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 border-background bg-foreground text-background"
                  aria-hidden="true"
                >
                  <Briefcase className="hidden sm:block h-3 w-3" />
                </span>

                <article className="group rounded-2xl border border-border bg-card p-5 sm:p-7 transition-colors hover:border-foreground/20">
                  <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                        {item.role}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-muted-foreground">
                        {item.company}
                        {item.location && (
                          <span className="inline-flex items-center gap-1 ml-2 text-xs text-muted-foreground/80">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {item.location}
                          </span>
                        )}
                      </p>
                    </div>
                    <span className="self-start inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 text-xs font-mono text-muted-foreground whitespace-nowrap">
                      {item.duration}
                    </span>
                  </header>

                  <ul className="flex flex-col gap-2.5 mb-5">
                    {item.achievements.map((a, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-sm sm:text-[15px] text-foreground/80 leading-relaxed"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60"
                          aria-hidden="true"
                        />
                        <span className="text-pretty">{a}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col gap-4">
                    {item.metrics && item.metrics.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-border border border-border rounded-lg overflow-hidden">
                        {item.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="flex flex-col gap-0.5 p-3 bg-background"
                          >
                            <span className="text-base sm:text-lg font-semibold font-mono tracking-tight text-foreground">
                              {m.value}
                            </span>
                            <span className="text-[11px] sm:text-xs text-muted-foreground leading-tight">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] sm:text-xs font-mono text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            </FadeIn>
          ))}
        </ol>
      </div>
    </Section>
  );
}
