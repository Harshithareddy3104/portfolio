"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, Sparkles, ArrowUpRight, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface NavbarProps {
  intensity: "high" | "subtle";
  onToggleIntensity: () => void;
}

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ intensity, onToggleIntensity }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("about");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 160) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 right-0 left-0 z-50 mx-auto max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`flex items-center justify-between rounded-full px-3 py-2 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "glass-panel shadow-[0_14px_40px_-10px_rgba(0,0,0,0.85)]"
            : "border border-white/10 bg-slate-950/35 backdrop-blur-md"
        }`}
      >
        {/* Brand with crisp round-cropped mini avatar */}
        <a
          href="#top"
          data-cursor="HOME"
          className="flex items-center gap-2.5 rounded-full pr-2 transition hover:opacity-90"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-cyan-400/50 ring-2 ring-cyan-400/15">
            <Image
              src={PROFILE.portraitSrc}
              alt={PROFILE.name}
              fill
              sizes="36px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-slate-100">
              {PROFILE.shortName}
              <span className="text-cyan-400">.dev</span>
            </span>
            <span className="font-mono text-[10px] tracking-wider text-slate-400">
              PYTHON FULL-STACK
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id && scrolled;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-cursor="GO"
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? "bg-cyan-400/15 text-cyan-200 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.35)]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleIntensity}
            data-cursor="3D FX"
            title="Toggle 3D WebGL particle density"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200 sm:inline-flex"
          >
            <Sparkles className="h-3 w-3 text-cyan-300" />
            <span>3D: {intensity === "high" ? "MAX" : "CALM"}</span>
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="RESUME"
            className="hidden items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20 sm:inline-flex"
          >
            <FileText className="h-3 w-3 text-cyan-300" />
            <span>Resume</span>
          </a>

          <MagneticButton
            href="#contact"
            cursorLabel="HIRE"
            className="hidden rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_0_24px_-4px_rgba(34,211,238,0.65)] hover:brightness-110 sm:inline-flex"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
          </MagneticButton>

          <button
            type="button"
            aria-label="Toggle mobile menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen ? (
        <div className="glass-panel mt-2 flex flex-col gap-1 rounded-3xl p-3 md:hidden">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-cyan-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-1 flex items-center justify-between rounded-2xl border border-cyan-400/25 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-cyan-300" />
              Resume (PDF)
            </span>
            <ArrowUpRight className="h-4 w-4 text-cyan-300" />
          </a>
          <button
            type="button"
            onClick={() => {
              onToggleIntensity();
              setMobileOpen(false);
            }}
            className="mt-1 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs text-slate-300"
          >
            <span>3D Graphics Mode</span>
            <span className="text-cyan-300">{intensity.toUpperCase()}</span>
          </button>
        </div>
      ) : null}
    </header>
  );
}
