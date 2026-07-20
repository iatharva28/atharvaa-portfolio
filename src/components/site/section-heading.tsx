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
        "flex flex-col gap-3 mb-10 sm:mb-14",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span
          id={id ? `${id}-eyebrow` : undefined}
          className={cn(
            "inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-6 bg-border" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2
        id={id ? `${id}-title` : undefined}
        className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance"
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
