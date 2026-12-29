"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard is blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase">
            05 // Let&apos;s Connect
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to Build <span className="text-gradient-spatial">Together</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.15fr]">
          {/* Direct Contact Card */}
          <TiltCard3D maxTilt={5} className="flex flex-col justify-between p-7 sm:p-8">
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-cyan-400/50">
                  <Image
                    src={PROFILE.portraitSrc}
                    alt={PROFILE.name}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {PROFILE.name}
                  </h3>
                  <p className="font-mono text-xs text-emerald-300">
                    Available for Full-Stack &amp; AI/ML Opportunities
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email")}
                  data-cursor="COPY"
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-left transition hover:border-cyan-400/40 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                    <span className="truncate font-mono text-xs text-slate-200 sm:text-sm">
                      {PROFILE.email}
                    </span>
                  </div>
                  <span className="ml-2 inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-cyan-300">
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, "phone")}
                  data-cursor="COPY"
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-left transition hover:border-violet-400/40 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-violet-300" />
                    <span className="font-mono text-xs text-slate-200 sm:text-sm">
                      {PROFILE.phone}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-violet-300">
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </span>
                </button>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span className="font-mono text-xs text-slate-200 sm:text-sm">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
              >
                <LinkedInIcon className="h-4 w-4 text-cyan-300" />
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-violet-400/40 hover:text-violet-200"
              >
                <GitHubIcon className="h-4 w-4 text-violet-300" />
                GitHub
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="RESUME"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-2.5 text-xs font-medium text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
              >
                <FileText className="h-4 w-4 text-cyan-300" />
                Resume
              </a>
            </div>
          </TiltCard3D>

          {/* Interactive Message Composer */}
          <TiltCard3D maxTilt={4} className="p-7 sm:p-8">
            <form onSubmit={handleSubmit} className="flex h-full flex-col justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Send a Direct Message
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Hiring for Python Full-Stack, Django, React, or AI/ML? Drop a quick note.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] text-slate-400 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Founder"
                      className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] text-slate-400 uppercase"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] text-slate-400 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, team, or project..."
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <MagneticButton
                  type="submit"
                  cursorLabel="SEND"
                  className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_-6px_rgba(34,211,238,0.65)] hover:brightness-110"
                >
                  <Send className="mr-2 h-4 w-4" />
                  <span>Compose Email</span>
                </MagneticButton>

                {submitted ? (
                  <span className="font-mono text-xs text-emerald-300">
                    Opening your email client...
                  </span>
                ) : null}
              </div>
            </form>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
