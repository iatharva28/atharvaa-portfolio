"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { Button } from "@/components/ui/button";
import {
  Github,
  ExternalLink,
} from "lucide-react";
import { PROJECTS } from "@/lib/portfolio/data";
import type { Project } from "@/types/portfolio";

export function Projects() {
  return (
    <Section id="projects" className="border-t border-border/60">
      <SectionHeading
        eyebrow="05 · Projects"
        title="Selected work, end to end."
        description="Quantitative finance, ML infrastructure, and backend systems — each shipped with measurable impact."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((project, idx) => (
          <FadeIn key={project.title} delay={idx * 0.04}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative h-full flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-colors hover:border-foreground/20">
      {/* Image / placeholder — soft radial, no grid */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted/40">
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, var(--accent) 0%, transparent 55%), radial-gradient(circle at 75% 70%, var(--accent) 0%, transparent 55%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-serif text-5xl text-muted-foreground/35 tracking-tight">
            {project.title
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase()}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-2">
          <h3 className="font-serif text-lg sm:text-xl tracking-tight text-foreground leading-tight">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-1.5 mt-auto">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground/80">
            Impact
          </span>
          <p className="text-xs sm:text-[13px] text-foreground/80 leading-relaxed">
            {project.impact}
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border">
          <Button
            asChild
            size="sm"
            variant="ghost"
            className="h-8 px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            variant="ghost"
            className="h-8 px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
