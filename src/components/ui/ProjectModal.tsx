"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Layers,
  Sparkles,
  Plus,
  Search,
  Star,
  Send,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const SAMPLE_MOVIES = [
  { title: "Interstellar", year: 2014, rating: 8.7, genre: "Sci-Fi" },
  { title: "Inception", year: 2010, rating: 8.8, genre: "Thriller" },
  { title: "Dune: Part Two", year: 2024, rating: 8.5, genre: "Sci-Fi" },
  { title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action" },
  { title: "Spider-Verse", year: 2023, rating: 8.6, genre: "Animation" },
];

const POSITIVE_WORDS = [
  "clean",
  "great",
  "amazing",
  "helpful",
  "comfortable",
  "excellent",
  "friendly",
  "love",
  "spacious",
  "delicious",
  "wonderful",
  "best",
];
const NEGATIVE_WORDS = [
  "dirty",
  "bad",
  "rude",
  "noisy",
  "terrible",
  "poor",
  "slow",
  "broken",
  "worst",
  "disappointing",
  "smell",
  "cold",
];

function InteractiveProjectSandbox({ slug }: { slug: string }) {
  // Expense Tracker state
  const [expenses, setExpenses] = useState([
    { id: 1, title: "Cloud Hosting", category: "Tech", amount: 480 },
    { id: 2, title: "Groceries & Cafe", category: "Daily", amount: 650 },
    { id: 3, title: "Books & Courses", category: "Learning", amount: 890 },
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [newAmount, setNewAmount] = useState("");

  // Movie Search state
  const [movieQuery, setMovieQuery] = useState("");
  const [minRating, setMinRating] = useState(8.5);
  const [sortBy, setSortBy] = useState<"rating" | "year">("rating");

  // Sentiment Analysis state
  const [reviewText, setReviewText] = useState(
    "The room was spotless and comfortable, and the staff were wonderfully helpful!"
  );

  if (slug === "expense-tracker") {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const addExpense = () => {
      const amt = Number(newAmount);
      if (!newTitle.trim() || !amt || amt <= 0) return;
      setExpenses((prev) => [
        { id: Date.now(), title: newTitle.trim(), category: "Custom", amount: amt },
        ...prev,
      ]);
      setNewTitle("");
      setNewAmount("");
    };

    return (
      <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/75 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] text-cyan-300 uppercase">
            Interactive Ledger Preview
          </span>
          <span className="font-mono text-xs font-semibold text-emerald-300">
            Total: ₹{total.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="mb-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Expense title..."
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
          />
          <input
            type="number"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            placeholder="₹ Amount"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none sm:w-28"
          />
          <button
            type="button"
            onClick={addExpense}
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>
        <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
          {expenses.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 text-xs"
            >
              <span className="text-slate-200">{item.title}</span>
              <span className="font-mono text-cyan-300">₹{item.amount}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "movie-search") {
    const filtered = SAMPLE_MOVIES.filter(
      (m) =>
        m.title.toLowerCase().includes(movieQuery.toLowerCase()) &&
        m.rating >= minRating
    ).sort((a, b) => (sortBy === "rating" ? b.rating - a.rating : b.year - a.year));

    return (
      <div className="rounded-2xl border border-violet-400/20 bg-slate-950/75 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-violet-300 uppercase">
            Interactive Search &amp; Filter UI
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSortBy(sortBy === "rating" ? "year" : "rating")}
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-violet-400/50"
            >
              Sort: {sortBy === "rating" ? "Rating" : "Release Year"}
            </button>
            <button
              type="button"
              onClick={() => setMinRating(minRating === 8.5 ? 8.8 : 8.5)}
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-violet-200 hover:border-violet-400/50"
            >
              Rating ≥ {minRating}
            </button>
          </div>
        </div>
        <div className="relative mb-3">
          <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={movieQuery}
            onChange={(e) => setMovieQuery(e.target.value)}
            placeholder="Search movies (e.g. Dune, Inception)..."
            className="w-full rounded-xl border border-white/10 bg-white/5 py-1.5 pr-3 pl-8 text-xs text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {filtered.map((m) => (
            <div
              key={m.title}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 text-xs"
            >
              <div>
                <p className="font-medium text-white">{m.title}</p>
                <p className="font-mono text-[10px] text-slate-400">
                  {m.genre} · {m.year}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-0.5 font-mono text-[11px] text-violet-200">
                <Star className="h-3 w-3 fill-violet-300 text-violet-300" />
                {m.rating}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Hotel Review Sentiment Analysis interactive NLP demo
  const tokens = reviewText.toLowerCase().split(/\W+/);
  const posHits = tokens.filter((t) => POSITIVE_WORDS.includes(t)).length;
  const negHits = tokens.filter((t) => NEGATIVE_WORDS.includes(t)).length;
  const score = Math.max(
    8,
    Math.min(97, Math.round(55 + posHits * 16 - negHits * 19))
  );
  const label =
    score >= 62 ? "Positive Sentiment" : score <= 42 ? "Negative Sentiment" : "Neutral / Mixed";

  return (
    <div className="rounded-2xl border border-emerald-400/20 bg-slate-950/75 p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] text-emerald-300 uppercase">
          NLP Sentiment Pipeline Simulation
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300">
          <Send className="h-3 w-3 text-emerald-300" /> LSTM / GRU Demo
        </span>
      </div>
      <textarea
        rows={2}
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
        placeholder="Type a hotel review to test simulated polarity..."
        className="w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-white placeholder:text-slate-500 focus:border-emerald-400/60 focus:outline-none"
      />
      <div className="mt-3 flex items-center justify-between gap-4">
        <span
          className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
            score >= 62
              ? "bg-emerald-400/20 text-emerald-200"
              : score <= 42
              ? "bg-rose-400/20 text-rose-200"
              : "bg-amber-400/20 text-amber-200"
          }`}
        >
          {label} ({score}%)
        </span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-400 transition-all duration-300"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9980] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-cyan-200">
              <Sparkles className="h-3 w-3" />
              {project.category}
            </span>

            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-slate-400">{project.subtitle}</p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {project.summary}
            </p>

            {/* Architecture Layers */}
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-300 uppercase">
                <Layers className="h-3.5 w-3.5" />
                <span>System Architecture</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {project.architecture.map((arch) => (
                  <div
                    key={arch.layer}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                  >
                    <p className="font-mono text-[11px] font-semibold text-white">
                      {arch.layer}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {arch.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive UI Sandbox */}
            <div className="mt-6">
              <InteractiveProjectSandbox slug={project.slug} />
            </div>

            {/* Tech Stack & Action */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub Repo</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
