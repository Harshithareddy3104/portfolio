"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Brain, Layers, ShieldCheck, Terminal, Sparkles } from "lucide-react";
import { PROFILE, SOFT_SKILLS } from "@/data/portfolio";
import { TiltCard3D } from "@/components/ui/TiltCard3D";

const PILLARS = [
  {
    icon: Layers,
    title: "Full-Stack Web Engineering",
    desc: "Responsive React & TypeScript interfaces backed by Django, REST APIs, MySQL, and SQLite.",
    accent: "text-cyan-300",
    spot: "rgba(34, 211, 238, 0.16)",
  },
  {
    icon: Brain,
    title: "Deep Learning & NLP",
    desc: "End-to-end model workflows using LSTM & GRU architectures for customer sentiment intelligence.",
    accent: "text-violet-300",
    spot: "rgba(139, 92, 246, 0.18)",
  },
  {
    icon: ShieldCheck,
    title: "Fraud Detection & ML",
    desc: "Applied Machine Learning pipelines solving real-world classification and anomaly challenges.",
    accent: "text-emerald-300",
    spot: "rgba(52, 211, 153, 0.16)",
  },
  {
    icon: Terminal,
    title: "Modern Dev Workflows",
    desc: "Clean architecture, Git/GitHub collaboration, Power BI analytics, and prompt engineering.",
    accent: "text-sky-300",
    spot: "rgba(56, 189, 248, 0.16)",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-3"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase">
            01 // Profile Overview
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Bridging <span className="text-gradient-spatial">Full-Stack Systems</span> &amp; AI
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Professional Summary Glass Card with Round Portrait Badge */}
          <TiltCard3D
            maxTilt={5}
            cursorLabel="PROFILE"
            className="flex flex-col justify-between p-7 sm:p-9"
          >
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-cyan-400/55 shadow-[0_0_25px_-4px_rgba(34,211,238,0.5)]">
                  <Image
                    src={PROFILE.portraitSrc}
                    alt={`${PROFILE.name} round avatar`}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {PROFILE.name}
                  </h3>
                  <p className="font-mono text-xs text-cyan-300">
                    {PROFILE.role} · {PROFILE.location}
                  </p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-slate-300/95">
                {PROFILE.summary}
              </p>
            </div>

            {/* Soft Skills Strip */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                <span>Core Strengths &amp; Soft Skills</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard3D>

          {/* 4 Capability Pillars */}
          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <TiltCard3D
                  key={pillar.title}
                  spotlightColor={pillar.spot}
                  maxTilt={7}
                  className="p-6"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <Icon className={`h-5 w-5 ${pillar.accent}`} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                    {pillar.desc}
                  </p>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
