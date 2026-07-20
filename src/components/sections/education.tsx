"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/lib/portfolio/data";

export function Education() {
  return (
    <Section id="education" className="border-t border-border/60">
      <SectionHeading
        eyebrow="06 · Education"
        title="Foundations in computer science."
        description="Graduate and undergraduate coursework spanning distributed systems, machine learning, data engineering, and statistical modeling."
      />

      <div className="relative">
        <div
          className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-border"
          aria-hidden="true"
        />

        <ol className="flex flex-col gap-6 sm:gap-8">
          {EDUCATION.map((item, idx) => (
            <FadeIn as="li" key={`${item.institution}-${idx}`} delay={idx * 0.05}>
              <div className="relative pl-8 sm:pl-12">
                <span
                  className="absolute left-0 top-1.5 flex h-3.5 w-3.5 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 border-background bg-foreground text-background"
                  aria-hidden="true"
                >
                  <GraduationCap className="hidden sm:block h-3 w-3" />
                </span>

                <article className="rounded-2xl border border-border bg-card p-5 sm:p-7 transition-colors hover:border-foreground/20">
                  <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-muted-foreground">
                        {item.institution}
                      </p>
                    </div>
                    <span className="self-start inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 text-xs font-mono text-muted-foreground whitespace-nowrap">
                      {item.duration}
                    </span>
                  </header>

                  {item.details && (
                    <p className="text-xs sm:text-sm font-mono text-foreground/80 mb-4">
                      {item.details}
                    </p>
                  )}

                  {item.coursework && (
                    <div className="flex flex-col gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground/80">
                        Relevant coursework
                      </span>
                      <ul className="flex flex-wrap gap-1.5">
                        {item.coursework.map((c) => (
                          <li
                            key={c}
                            className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] sm:text-xs font-mono text-muted-foreground"
                          >
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </div>
            </FadeIn>
          ))}
        </ol>
      </div>
    </Section>
  );
}
