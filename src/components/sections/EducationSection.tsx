"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { TiltCard3D } from "@/components/ui/TiltCard3D";

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase">
            04 // Academic &amp; Credentials
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Education &amp; <span className="text-gradient-spatial">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr]">
          {/* Education Timeline */}
          <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-violet-500 before:to-emerald-400">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] h-3.5 w-3.5 rounded-full border-2 border-[#04060d] bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.9)]"
                />
                <TiltCard3D maxTilt={5} className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                      <GraduationCap className="h-4 w-4" />
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-0.5 font-mono text-xs font-medium text-emerald-200">
                      {edu.score}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold text-white sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-violet-200/90">
                    {edu.institution}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90 sm:text-sm">
                    {edu.highlight}
                  </p>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="flex flex-col gap-4">
            <div className="mb-1 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-violet-300 uppercase">
              <Award className="h-4 w-4" />
              <span>Verified Training &amp; Certificates</span>
            </div>

            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <TiltCard3D
                  spotlightColor="rgba(139, 92, 246, 0.2)"
                  maxTilt={7}
                  cursorLabel="CERT"
                  className="p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10">
                        <ShieldCheck className="h-5 w-5 text-cyan-300" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                          {cert.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-slate-400">
                          {cert.focus}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-1 font-mono text-[10px] font-medium text-violet-200">
                      {cert.badge}
                    </span>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
