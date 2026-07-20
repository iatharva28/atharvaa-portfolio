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
      className="relative pt-20 sm:pt-24 md:pt-28 pb-10 sm:pb-14 md:pb-16 scroll-mt-20"
      aria-label="Introduction"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 self-start text-sm text-muted-foreground"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PERSON.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.98] tracking-[-0.025em] text-foreground text-balance">
                {PERSON.name}
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl font-medium text-foreground tracking-[-0.01em]">
                {PERSON.role}
              </p>
              <p className="text-sm sm:text-base text-muted-foreground tracking-tight max-w-xl">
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
              className="flex flex-wrap gap-3 mt-4"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline gap-2 rounded-lg border border-border bg-card px-4 py-2.5"
                >
                  <dd className="font-serif text-2xl tracking-tight text-foreground">
                    {stat.value}
                  </dd>
                  <dt className="text-xs sm:text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </dt>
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
        {/* Subtle paper-grain background instead of grid */}
        <div
          className="absolute inset-0 opacity-40"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 20%, var(--accent) 0%, transparent 45%), radial-gradient(circle at 80% 80%, var(--accent) 0%, transparent 50%)",
          }}
        />

        {/* Initials avatar — serif, no code-editor chrome */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
          <div className="flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center rounded-full border border-border bg-background/60 backdrop-blur-sm">
            <span className="font-serif text-6xl sm:text-7xl tracking-tight text-foreground">
              {PERSON.initials}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5 px-6 text-center">
            <p className="text-sm font-semibold tracking-tight text-foreground">
              {PERSON.fullName}
            </p>
            <p className="text-xs text-muted-foreground">
              {PERSON.role}
            </p>
          </div>
        </div>
      </div>

      {/* Single status chip — no mono, no "developer vibes" */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 sm:left-4 sm:translate-x-0 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Available for roles
        </div>
      </div>
    </div>
  );
}
