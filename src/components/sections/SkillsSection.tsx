"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SkillConstellation3D } from "@/components/three/SkillConstellation3D";
import { TiltCard3D } from "@/components/ui/TiltCard3D";

const ACCENT_MAP: Record<string, { badge: string; dot: string; spot: string }> = {
  cyan: {
    badge: "border-cyan-400/25 bg-cyan-400/10 text-cyan-200 hover:border-cyan-300/60",
    dot: "bg-cyan-400",
    spot: "rgba(34, 211, 238, 0.16)",
  },
  violet: {
    badge: "border-violet-400/25 bg-violet-400/10 text-violet-200 hover:border-violet-300/60",
    dot: "bg-violet-400",
    spot: "rgba(139, 92, 246, 0.18)",
  },
  emerald: {
    badge: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200 hover:border-emerald-300/60",
    dot: "bg-emerald-400",
    spot: "rgba(52, 211, 153, 0.16)",
  },
};

export function SkillsSection() {
  const [selected, setSelected] = useState<string>("all");

  const visibleCategories =
    selected === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selected);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase">
              02 // Technical Matrix
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Skills &amp; <span className="text-gradient-spatial">3D Stack Orbit</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelected("all")}
              data-cursor="FILTER"
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                selected === "all"
                  ? "bg-cyan-400 text-slate-950 font-semibold shadow-[0_0_18px_rgba(34,211,238,0.5)]"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40"
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelected(cat.id)}
                data-cursor="FILTER"
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                  selected === cat.id
                    ? "bg-cyan-400 text-slate-950 font-semibold shadow-[0_0_18px_rgba(34,211,238,0.5)]"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.3fr]">
          {/* Interactive 3D WebGL Constellation */}
          <SkillConstellation3D />

          {/* Skill Categories Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {visibleCategories.map((cat) => {
              const style = ACCENT_MAP[cat.accent] ?? ACCENT_MAP.cyan;
              return (
                <TiltCard3D
                  key={cat.id}
                  spotlightColor={style.spot}
                  maxTilt={6}
                  className="p-6"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
                      <h3 className="font-display text-lg font-semibold text-white">
                        {cat.label}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {cat.items.length} tools
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full border px-3 py-1 font-mono text-xs transition ${style.badge}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
