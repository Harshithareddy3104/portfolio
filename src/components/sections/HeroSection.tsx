"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";
import { OrbitalPortrait } from "@/components/ui/OrbitalPortrait";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltCard3D } from "@/components/ui/TiltCard3D";

const ROLE_TITLES = [
  "Python Full-Stack Developer",
  "Django & React Engineer",
  "AI / ML & NLP Builder",
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_TITLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center pt-28 pb-16 sm:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Hero Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <span className="font-mono text-xs font-medium tracking-wide text-emerald-200">
                Open to Python Full-Stack Developer Roles
              </span>
            </div>

            <p className="mb-2 font-mono text-xs tracking-[0.26em] text-cyan-300/90 uppercase">
              Portfolio // {PROFILE.location}
            </p>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
              Mittapalli{" "}
              <span className="text-gradient-spatial">Harshitha</span>
            </h1>

            <div className="mt-4 flex h-9 items-center gap-3 overflow-hidden">
              <span className="h-[2px] w-7 bg-gradient-to-r from-cyan-400 to-violet-400" />
              <motion.p
                key={roleIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="font-display text-lg font-medium text-cyan-200 sm:text-2xl"
              >
                {ROLE_TITLES[roleIndex]}
              </motion.p>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {PROFILE.tagline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#projects"
                cursorLabel="EXPLORE"
                className="rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_35px_-6px_rgba(34,211,238,0.7)] hover:brightness-110"
              >
                <span>Explore 3D Projects</span>
                <ArrowDownRight className="ml-2 h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                cursorLabel="CONTACT"
                className="glass-panel rounded-full px-7 py-3.5 text-sm font-semibold text-slate-100 hover:border-cyan-400/45 hover:text-cyan-200"
              >
                <Mail className="mr-2 h-4 w-4 text-cyan-300" />
                <span>Connect With Me</span>
              </MagneticButton>
            </div>

            {/* Social & Location Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-cyan-300" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-slate-300 transition hover:border-violet-400/40 hover:text-violet-200"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-violet-300" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="RESUME"
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-cyan-200 transition hover:border-cyan-400/55 hover:bg-cyan-400/20"
              >
                <FileText className="h-3.5 w-3.5 text-cyan-300" />
                <span>Resume</span>
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-emerald-300" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: 3D Tilting Round-Cropped Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="flex items-center justify-center lg:justify-end"
          >
            <OrbitalPortrait />
          </motion.div>
        </div>

        {/* Bottom 3D Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {HERO_METRICS.map((metric) => (
            <TiltCard3D
              key={metric.label}
              maxTilt={6}
              className="rounded-2xl p-5"
            >
              <p className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">
                {metric.label}
              </p>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {metric.value}
                </span>
                <span className="font-mono text-xs text-cyan-300">
                  {metric.suffix}
                </span>
              </div>
            </TiltCard3D>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
