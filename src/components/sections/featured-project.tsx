"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Workflow,
  CheckCircle2,
  TrendingUp,
  Play,
  Github,
  ArrowUpRight,
  Cpu,
} from "lucide-react";
import { FEATURED_PROJECT } from "@/lib/portfolio/data";

export function FeaturedProject() {
  return (
    <Section id="featured" className="border-t border-border/60 bg-muted/30">
      <SectionHeading
        eyebrow="04 · Featured Project"
        title="LLM safety, before production."
        description="A red-teaming and evaluation framework that turns Constitutional AI into a CI/CD gate — so policy violations surface before users do."
      />

      <FadeIn>
        <article className="rounded-2xl border border-border bg-card overflow-hidden">
          {/* Header */}
          <div className="border-b border-border p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-mono text-amber-700 dark:text-amber-400">
                  <span className="h-1 w-1 rounded-full bg-amber-500" />
                  Featured
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-foreground text-balance">
                  {FEATURED_PROJECT.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-pretty">
                  {FEATURED_PROJECT.tagline}
                </p>
              </div>
              <div className="flex sm:flex-col gap-2 sm:shrink-0">
                <Button asChild variant="outline" size="sm" className="h-9">
                  <a
                    href="https://github.com/atharvahonkhambe"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-3.5 w-3.5 mr-1.5" />
                    Code
                  </a>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="h-9 text-muted-foreground"
                >
                  <a href="#video" aria-disabled="true">
                    <Play className="h-3.5 w-3.5 mr-1.5" />
                    Demo
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Body grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
            <FadeIn className="p-6 sm:p-8 bg-card">
              <Block
                icon={<AlertTriangle className="h-4 w-4" />}
                label="Problem"
              >
                <p className="text-sm sm:text-[15px] text-foreground/80 leading-relaxed">
                  {FEATURED_PROJECT.problem}
                </p>
              </Block>
            </FadeIn>

            <FadeIn delay={0.05} className="p-6 sm:p-8 bg-card">
              <Block
                icon={<Workflow className="h-4 w-4" />}
                label="Architecture"
              >
                <p className="text-sm sm:text-[15px] text-foreground/80 leading-relaxed">
                  {FEATURED_PROJECT.architecture}
                </p>
              </Block>
            </FadeIn>

            <FadeIn className="p-6 sm:p-8 bg-card">
              <Block
                icon={<CheckCircle2 className="h-4 w-4" />}
                label="Solution"
              >
                <p className="text-sm sm:text-[15px] text-foreground/80 leading-relaxed">
                  {FEATURED_PROJECT.solution}
                </p>
              </Block>
            </FadeIn>

            <FadeIn delay={0.05} className="p-6 sm:p-8 bg-card">
              <Block
                icon={<TrendingUp className="h-4 w-4" />}
                label="Impact"
              >
                <ul className="flex flex-col gap-2">
                  {FEATURED_PROJECT.impact.map((line, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm sm:text-[15px] text-foreground/80"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-foreground"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </Block>
            </FadeIn>
          </div>

          {/* Footer: tech stack + video placeholder */}
          <div className="border-t border-border p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
                Technologies
              </span>
              <ul className="flex flex-wrap gap-1.5">
                {FEATURED_PROJECT.technologies.map((t) => (
                  <li
                    key={t}
                    className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 text-xs sm:text-[13px] font-mono text-foreground/85"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <VideoPlaceholder title={FEATURED_PROJECT.title} />
          </div>
        </article>
      </FadeIn>
    </Section>
  );
}

function Block({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 h-full">
      <header className="flex items-center gap-2">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background"
          aria-hidden="true"
        >
          {icon}
        </span>
        <h4 className="text-sm font-semibold tracking-tight text-foreground">
          {label}
        </h4>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}

function VideoPlaceholder({ title }: { title: string }) {
  return (
    <div
      id="video"
      className="relative aspect-video w-full rounded-xl border border-dashed border-border bg-muted/40 flex flex-col items-center justify-center gap-2 text-center p-6"
    >
      <span
        className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background"
        aria-hidden="true"
      >
        <Play className="h-4 w-4 text-muted-foreground" />
      </span>
      <p className="text-sm font-medium text-foreground">
        Demo video coming soon
      </p>
      <p className="text-xs text-muted-foreground max-w-xs">
        Video walkthrough of {title} will be embedded here. Layout is ready —
        drop in a URL to activate.
      </p>
    </div>
  );
}
