"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { ACHIEVEMENTS } from "@/lib/portfolio/data";

export function Achievements() {
  return (
    <Section id="achievements" className="border-t border-border/60">
      <SectionHeading
        eyebrow="08 · Achievements"
        title="Beyond the day job."
        description="Open-source work, competitive programming, research contributions, and recognition that rounds out the engineering profile."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {ACHIEVEMENTS.map((item, idx) => (
          <FadeIn key={item.title} delay={idx * 0.05}>
            <article className="group h-full flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6 transition-colors hover:border-foreground/20">
              <header className="flex items-center justify-between mb-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background"
                  aria-hidden="true"
                >
                  <item.icon className="h-4 w-4" />
                </span>
                {item.metric && (
                  <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-tight text-muted-foreground">
                    {item.metric}
                  </span>
                )}
              </header>
              <h3 className="text-sm sm:text-base font-semibold tracking-tight text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed text-pretty">
                {item.description}
              </p>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
