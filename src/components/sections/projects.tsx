"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { Button } from "@/components/ui/button";
import {
  Github,
  ExternalLink,
  Play,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { PROJECTS } from "@/lib/portfolio/data";
import type { Project } from "@/types/portfolio";

export function Projects() {
  return (
    <Section id="projects" className="border-t border-border/60">
      <SectionHeading
        eyebrow="05 · Projects"
        title="Selected work, end to end."
        description="A mix of LLM infrastructure, multimodal RAG, and quantitative finance systems — each shipped with measurable impact."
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
      {/* Image / placeholder */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted/40">
        <div
          className="absolute inset-0 opacity-50"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-3xl font-semibold text-muted-foreground/40 tracking-tight">
            {project.title
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase()}
          </span>
        </div>
        <div className="absolute top-2.5 left-2.5 inline-flex items-center rounded-md border border-border bg-background/80 backdrop-blur px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
          Project
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-2">
          <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-1.5 mt-auto">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground/80">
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
              className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] font-mono text-muted-foreground"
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
          <Button
            asChild
            size="sm"
            variant="ghost"
            className="h-8 px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <a
              href={project.videoUrl}
              aria-label={`${project.title} demo video (placeholder)`}
            >
              <Play className="h-3.5 w-3.5" />
              Video
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            variant="ghost"
            className="h-8 px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <a
              href={project.caseStudyUrl}
              aria-label={`${project.title} case study (placeholder)`}
            >
              <FileText className="h-3.5 w-3.5" />
              Case Study
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
