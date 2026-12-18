"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { Cpu, Code2, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function OrbitalPortrait() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 16, ry: px * 16 });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={frameRef}
      data-cursor="HARSHITHA"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[360px] sm:w-[360px]"
      style={{ perspective: "1000px" }}
    >
      {/* Ambient radial aura behind round portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/30 via-violet-500/25 to-emerald-400/25 blur-3xl"
      />

      {/* 3D Tilting Orbital Assembly */}
      <div
        className="relative flex h-full w-full items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Outer dashed orbital ring */}
        <div
          aria-hidden="true"
          className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed border-cyan-400/35"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.95)]" />
        </div>

        {/* Counter-rotating violet ring */}
        <div
          aria-hidden="true"
          className="animate-orbit-reverse absolute inset-5 rounded-full border border-violet-400/35"
        >
          <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.9)]" />
          <span className="absolute bottom-3 left-6 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
        </div>

        {/* Conic luminous bezel */}
        <div
          className="relative h-[220px] w-[220px] rounded-full bg-gradient-to-tr from-cyan-400 via-violet-500 to-emerald-400 p-[3px] shadow-[0_0_55px_-10px_rgba(34,211,238,0.55)] sm:h-[256px] sm:w-[256px]"
          style={{ transform: "translateZ(26px)" }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-full bg-[#070b18] ring-4 ring-[#04060d]/85">
            <Image
              src={PROFILE.portraitSrc}
              alt={`${PROFILE.name} portrait`}
              fill
              priority
              sizes="(max-width: 640px) 220px, 256px"
              className="object-cover object-top transition-transform duration-500 hover:scale-105"
            />
            {/* Subtle edge vignette so round photo blends harmoniously into dark spatial UI */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_26px_rgba(4,6,13,0.55)]"
            />
          </div>
        </div>

        {/* Floating 3D Z-lifted Tech Badges around perimeter */}
        <div
          className="animate-float-slow glass-panel absolute -top-1 -right-1 flex items-center gap-2 rounded-full px-3.5 py-1.5 shadow-lg sm:right-0"
          style={{ transform: "translateZ(48px)" }}
        >
          <Code2 className="h-3.5 w-3.5 text-cyan-300" />
          <span className="font-mono text-[11px] font-medium text-slate-100">
            Python · Django
          </span>
        </div>

        <div
          className="animate-float-slow glass-panel absolute bottom-3 -left-3 flex items-center gap-2 rounded-full px-3.5 py-1.5 shadow-lg sm:-left-4"
          style={{ transform: "translateZ(52px)", animationDelay: "1.2s" }}
        >
          <Cpu className="h-3.5 w-3.5 text-violet-300" />
          <span className="font-mono text-[11px] font-medium text-slate-100">
            AI / ML · NLP
          </span>
        </div>

        <div
          className="animate-float-slow glass-panel absolute -bottom-2 right-3 flex items-center gap-1.5 rounded-full px-3 py-1 shadow-lg"
          style={{ transform: "translateZ(42px)", animationDelay: "2.1s" }}
        >
          <Sparkles className="h-3 w-3 text-emerald-300" />
          <span className="font-mono text-[10px] font-medium text-emerald-200">
            React · TS
          </span>
        </div>
      </div>
    </div>
  );
}
