"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/site/fade-in";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <FadeIn
      className={cn(
        "flex flex-col gap-2.5 mb-6 sm:mb-8",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span
          id={id ? `${id}-eyebrow` : undefined}
          className={cn(
            "inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-5 bg-accent-warm/60" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2
        id={id ? `${id}-title` : undefined}
        className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl text-pretty",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
}
