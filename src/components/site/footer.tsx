"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { NAV_LINKS, PERSON, SOCIAL_LINKS } from "@/lib/portfolio/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <Link
              href="#home"
              className="flex items-center gap-2.5 self-start"
              aria-label={`${PERSON.name} — back to top`}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background font-mono text-sm font-semibold"
                aria-hidden="true"
              >
                {PERSON.initials}
              </span>
              <span className="text-sm font-medium tracking-tight text-foreground">
                {PERSON.name}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm text-pretty">
              {PERSON.role} — {PERSON.focus}
            </p>
            <p className="text-xs text-muted-foreground/80 font-mono">
              {PERSON.location}
            </p>
          </div>

          {/* Nav */}
          <nav
            className="md:col-span-4 flex flex-col gap-3"
            aria-label="Footer"
          >
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
              Sections
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
              Elsewhere
            </h3>
            <ul className="flex flex-col gap-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <link.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} {PERSON.fullName}. Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <link.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href="#home"
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Back to top"
            >
              Back to top
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
