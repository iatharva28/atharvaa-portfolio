import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  containerClassName?: string;
}

export function Section({ children, className, containerClassName, ...props }: SectionProps) {
  return (
    <section
      className={cn("py-16 sm:py-20 md:py-28 scroll-mt-20", className)}
      {...props}
    >
      <div className={cn("mx-auto max-w-[1200px] px-5 sm:px-8", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
