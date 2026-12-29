"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Cpu, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { ProjectModal } from "@/components/ui/ProjectModal";

const ACCENT_STYLES = {
  cyan: {
    pill: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
    spot: "rgba(34, 211, 238, 0.18)",
    check: "text-cyan-300",
    btn: "from-cyan-400 to-sky-400",
  },
  violet: {
    pill: "border-violet-400/30 bg-violet-400/10 text-violet-200",
    spot: "rgba(139, 92, 246, 0.2)",
    check: "text-violet-300",
    btn: "from-violet-400 to-fuchsia-400",
  },
  emerald: {
    pill: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
    spot: "rgba(52, 211, 153, 0.18)",
    check: "text-emerald-300",
    btn: "from-emerald-400 to-teal-400",
  },
};

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase">
              03 // Featured Builds
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Production &amp; <span className="text-gradient-spatial">AI/ML Projects</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Click any project card to inspect its 3-layer architecture and interact with an embedded live UI simulation.
          </p>
        </motion.div>

        {/* 3 Flagship Project Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => {
            const style = ACCENT_STYLES[project.accent];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="flex"
              >
                <TiltCard3D
                  spotlightColor={style.spot}
                  maxTilt={7}
                  cursorLabel="VIEW"
                  onClick={() => setActiveProject(project)}
                  className="flex w-full cursor-pointer flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${style.pill}`}
                      >
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-400">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {project.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.check}`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveProject(project);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${style.btn} px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Inspect &amp; Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        data-cursor="CODE"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>

        {/* Applied ML & Fraud Detection Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-8"
        >
          <TiltCard3D maxTilt={3} className="p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/15">
                  <Cpu className="h-6 w-6 text-violet-300" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-violet-300 uppercase">
                    Additional ML Specialization
                  </p>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Fraud Detection &amp; End-to-End Machine Learning Workflows
                  </h3>
                  <p className="mt-1 text-sm text-slate-300/90">
                    Hands-on experience building Machine Learning &amp; Fraud Detection models alongside Deep Learning NLP pipelines, data cleaning, training, and Django deployment.
                  </p>
                </div>
              </div>
              <a
                href={PROFILE.fraudDetectionRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CODE"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-5 py-2.5 font-mono text-xs font-medium text-violet-200 transition hover:bg-violet-500/25"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>View Fraud Detection Repo</span>
              </a>
            </div>
          </TiltCard3D>
        </motion.div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
