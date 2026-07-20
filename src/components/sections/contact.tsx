"use client";

import * as React from "react";
import { Section } from "@/components/site/section";
import { SectionHeading } from "@/components/site/section-heading";
import { FadeIn } from "@/components/site/fade-in";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useClipboard } from "@/hooks/use-clipboard";
import {
  Mail,
  Copy,
  Check,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  FileText,
  Phone,
} from "lucide-react";
import { PERSON } from "@/lib/portfolio/data";

export function Contact() {
  const { toast } = useToast();
  const { copied, copy } = useClipboard();
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PERSON.email
  )}&su=${encodeURIComponent("Opportunity — Software Engineer")}`;

  const onCopyEmail = async () => {
    const ok = await copy(PERSON.email);
    if (ok) {
      toast({
        title: "Email copied",
        description: PERSON.email,
      });
    } else {
      toast({
        title: "Couldn't copy",
        description: "Please copy the email manually.",
        variant: "destructive",
      });
    }
  };

  return (
    <Section id="contact" className="border-t border-border/60">
      <SectionHeading
        eyebrow="07 · Contact"
        title="Let's talk."
        description="Recruiters — fastest path is email. Copy it, or open a pre-filled Gmail compose."
      />

      <FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Primary contact card */}
          <article className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background"
                  aria-hidden="true"
                >
                  <Mail className="h-4 w-4" />
                </span>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Email
                </h3>
              </div>
              <a
                href={`mailto:${PERSON.email}`}
                className="font-serif text-xl sm:text-2xl font-medium text-foreground hover:underline underline-offset-4 decoration-2 break-all tracking-tight"
              >
                {PERSON.email}
              </a>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={onCopyEmail}
                  variant="outline"
                  size="sm"
                  className="h-9"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 mr-1.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 mr-1.5" />
                      Copy email
                    </>
                  )}
                </Button>
                <Button asChild size="sm" className="h-9">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                    Open in Gmail
                  </a>
                </Button>
                <Button asChild size="sm" variant="ghost" className="h-9">
                  <a href={`mailto:${PERSON.email}`}>
                    <Mail className="h-3.5 w-3.5 mr-1.5" />
                    Default mail app
                  </a>
                </Button>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ContactRow
                icon={<MapPin className="h-4 w-4" />}
                label="Location"
                value={PERSON.location}
              />
              <ContactRow
                icon={<Phone className="h-4 w-4" />}
                label="Phone"
                value={PERSON.phone}
                href={`tel:${PERSON.phone.replace(/\s/g, "")}`}
              />
            </div>
          </article>

          {/* Quick links */}
          <aside className="lg:col-span-5 flex flex-col gap-3">
            <QuickLink
              href={PERSON.resumeUrl}
              download={PERSON.resumeFilename}
              icon={<FileText className="h-4 w-4" />}
              label="Resume"
              sublabel="Download PDF"
              external
            />
            <QuickLink
              href={PERSON.github}
              icon={<Github className="h-4 w-4" />}
              label="GitHub"
              sublabel="Open-source & projects"
              external
            />
            <QuickLink
              href={PERSON.linkedin}
              icon={<Linkedin className="h-4 w-4" />}
              label="LinkedIn"
              sublabel="Professional profile"
              external
            />
            <QuickLink
              href={PERSON.leetcode}
              icon={<Code className="h-4 w-4" />}
              label="LeetCode"
              sublabel="Algorithms & data structures"
              external
            />
          </aside>
        </div>
      </FadeIn>
    </Section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex flex-col gap-1">
      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground/80">
        {label}
      </span>
      <span className="text-sm sm:text-[15px] text-foreground font-medium">
        {value}
      </span>
    </div>
  );

  return (
    <div className="flex items-center gap-3">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-md bg-muted text-muted-foreground shrink-0"
        aria-hidden="true"
      >
        {icon}
      </span>
      {href ? (
        <a href={href} className="hover:underline underline-offset-4">
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}

function QuickLink({
  href,
  icon,
  label,
  sublabel,
  external,
  download,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  external?: boolean;
  download?: string;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download}
      className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5 transition-colors hover:border-foreground/20 hover:bg-muted/40"
    >
      <span
        className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-foreground shrink-0"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="flex flex-col gap-0.5 flex-1">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          {label}
        </span>
        <span className="text-xs text-muted-foreground">{sublabel}</span>
      </div>
      <ExternalLink
        className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

function Code({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
