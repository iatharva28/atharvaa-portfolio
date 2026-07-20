"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, FileText, Github, Linkedin, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PERSON, STATS } from "@/lib/portfolio/data";

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 sm:pt-36 md:pt-44 pb-16 sm:pb-20 md:pb-28 scroll-mt-20"
      aria-label="Introduction"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card/50 px-3 py-1 text-xs font-mono text-muted-foreground"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {PERSON.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground leading-[1.05] text-balance">
                {PERSON.name}
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl font-medium text-foreground/80 tracking-tight">
                {PERSON.role}
              </p>
              <p className="text-sm sm:text-base md:text-lg font-mono text-muted-foreground tracking-tight">
                {PERSON.focus}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl text-pretty"
            >
              {PERSON.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-2.5"
            >
              <Button asChild size="lg" className="h-11 px-5 font-medium">
                <Link href="#projects">
                  View Projects
                  <ArrowDown className="h-4 w-4 ml-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 px-5 font-medium"
              >
                <a
                  href={PERSON.resumeUrl}
                  download={PERSON.resumeFilename}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="h-4 w-4 mr-1.5" />
                  Download Resume
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="h-11 px-5 font-medium text-muted-foreground hover:text-foreground"
              >
                <a
                  href={PERSON.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <Github className="h-4 w-4 mr-1.5" />
                  GitHub
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="h-11 px-5 font-medium text-muted-foreground hover:text-foreground"
              >
                <a
                  href={PERSON.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="h-4 w-4 mr-1.5" />
                  LinkedIn
                </a>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.dl
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border border border-border rounded-xl overflow-hidden mt-4"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1 p-4 bg-background"
                >
                  <dt className="text-xs sm:text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </dt>
                  <dd className="text-lg sm:text-xl font-semibold tracking-tight text-foreground font-mono">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right: profile placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <ProfileCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProfileCard() {
  return (
    <div className="relative w-full max-w-sm">
      <div className="relative aspect-[4/5] rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.25]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, black 30%, transparent 75%)",
          }}
        />

        {/* Initials avatar */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div className="relative">
            <div className="flex h-32 w-32 sm:h-40 sm:w-40 items-center justify-center rounded-full border border-border bg-background shadow-sm">
              <span className="font-mono text-5xl sm:text-6xl font-semibold tracking-tight text-foreground">
                {PERSON.initials}
              </span>
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white text-xs font-medium border-4 border-background">
              ●
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5 px-6 text-center">
            <p className="text-sm font-semibold tracking-tight text-foreground">
              {PERSON.fullName}
            </p>
            <p className="text-xs font-mono text-muted-foreground">
              {PERSON.role}
            </p>
          </div>
        </div>

        {/* Corner labels — code editor aesthetic */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        </div>
        <div className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          profile.tsx
        </div>
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between font-mono text-[10px] text-muted-foreground/80">
          <span>main</span>
          <span>UTF-8</span>
        </div>
      </div>

      {/* Floating tech chips */}
      <div className="absolute -bottom-4 -left-4 hidden sm:flex flex-col gap-1.5 rounded-lg border border-border bg-card p-2.5 shadow-sm">
        <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Available for roles
        </div>
      </div>
      <div className="absolute -top-4 -right-4 hidden sm:block rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-muted-foreground shadow-sm">
        M.S. CS · IIT Chicago
      </div>
    </div>
  );
}
