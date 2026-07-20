"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { Brain, Server, Cloud, Database, GitBranch, Cpu, LineChart } from "lucide-react";
import { ABOUT_PARAGRAPHS } from "@/lib/portfolio/data";

const FOCUS_AREAS = [
  { label: "Software Engineering", icon: GitBranch },
  { label: "Backend Systems", icon: Server },
  { label: "Distributed Systems", icon: Database },
  { label: "Cloud Infrastructure", icon: Cloud },
  { label: "Machine Learning", icon: Brain },
  { label: "Quantitative Systems", icon: LineChart },
  { label: "Performance & Latency", icon: Cpu },
];

export function About() {
  return (
    <Section id="about" className="border-t border-border/60">
      <SectionHeading
        eyebrow="01 · About"
        title="Production systems across backend, data, ML, and quant."
        description="Distributed services, real-time pipelines, ML infrastructure, and quantitative tooling — built for reliability, performance, and clean architecture."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 flex flex-col gap-5">
          {ABOUT_PARAGRAPHS.map((para, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <p className="text-base sm:text-lg leading-relaxed text-foreground/85 text-pretty">
                {para}
              </p>
            </FadeIn>
          ))}
        </div>

        <FadeIn as="div" delay={0.1} className="lg:col-span-5">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground mb-5">
              Focus areas
            </h3>
            <ul className="flex flex-col gap-2.5">
              {FOCUS_AREAS.map((area) => (
                <li
                  key={area.label}
                  className="flex items-center gap-3 text-sm sm:text-base text-foreground"
                >
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground"
                    aria-hidden="true"
                  >
                    <area.icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium">{area.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Currently
              </p>
              <p className="text-sm text-foreground/85 leading-relaxed">
                Open to Software Engineer, Backend, ML Infrastructure, and
                Quant Developer roles — open to relocation.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
