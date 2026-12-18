"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <div className="relative h-8 w-8 overflow-hidden rounded-full border border-cyan-400/45">
            <Image
              src={PROFILE.portraitSrc}
              alt={PROFILE.name}
              fill
              sizes="32px"
              className="object-cover object-top"
            />
          </div>
          <p className="font-mono text-xs text-slate-400">
            © 2026 {PROFILE.name} · Built with Next.js, Three.js &amp; Spatial UI
          </p>
        </div>

        <MagneticButton
          href="#top"
          cursorLabel="TOP"
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-slate-300 hover:border-cyan-400/45 hover:text-cyan-200"
        >
          <span>Back to Top</span>
          <ArrowUp className="ml-1.5 h-3.5 w-3.5" />
        </MagneticButton>
      </div>
    </footer>
  );
}
