"use client";

import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { Button } from "@/components/ui/button";
import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/portfolio/data";

export function Certifications() {
  return (
    <Section id="certifications" className="border-t border-border/60 bg-muted/30">
      <SectionHeading
        eyebrow="07 · Certifications"
        title="Credentials, verified."
        description="Cloud architecture, deep learning, Kubernetes, and ML credentials — click through to verify each one."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {CERTIFICATIONS.map((cert, idx) => (
          <FadeIn key={cert.name} delay={idx * 0.04}>
            <article className="group h-full flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6 transition-colors hover:border-foreground/20">
              <header className="flex items-start gap-3 mb-4">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground"
                  aria-hidden="true"
                >
                  <Award className="h-4 w-4" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-sm sm:text-[15px] font-semibold tracking-tight text-foreground leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {cert.issuer}
                    {cert.year && (
                      <span className="font-mono text-muted-foreground/80 ml-1.5">
                        · {cert.year}
                      </span>
                    )}
                  </p>
                </div>
              </header>

              <div className="mt-auto pt-3 border-t border-border">
                <Button
                  asChild
                  size="sm"
                  variant="ghost"
                  className="h-8 px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cert.name} credential`}
                  >
                    <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                    View credential
                  </a>
                </Button>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
