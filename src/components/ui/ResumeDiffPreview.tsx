"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface DiffRoleItem {
  id: "sde" | "hr" | "pm";
  label: string;
  roleTitle: string;
  beforeScore: number;
  afterScore: number;
  beforeIssues: string[];
  beforeSegments: Array<{ text: string; weak?: boolean }>;
  afterSegments: Array<{ text: string; strong?: boolean }>;
  plainCopy: string;
  matchedChips: string[];
}

const DIFF_ROLES: DiffRoleItem[] = [
  {
    id: "sde",
    label: "SDE / AI Engineer",
    roleTitle: "Software & AI Systems",
    beforeScore: 54,
    afterScore: 94,
    beforeIssues: ["Vague verb", "No latency or scale metric", "Missing PyTorch / CUDA"],
    beforeSegments: [
      { text: "Worked on ", weak: true },
      { text: "improving backend model serving speed and " },
      { text: "fixed memory issues", weak: true },
      { text: " for the internal AI chat tool." },
    ],
    afterSegments: [
      { text: "Engineered ", strong: true },
      { text: "async request batching and " },
      { text: "PagedAttention KV-cache", strong: true },
      { text: " eviction in " },
      { text: "PyTorch / CUDA", strong: true },
      { text: ", boosting throughput by " },
      { text: "65%", strong: true },
      { text: " and cutting P99 latency by " },
      { text: "43%", strong: true },
      { text: "." },
    ],
    plainCopy:
      "Engineered async request batching and PagedAttention KV-cache eviction in PyTorch / CUDA, boosting throughput by 65% and cutting P99 latency by 43%.",
    matchedChips: ["PyTorch / CUDA", "PagedAttention", "65% Throughput", "43% Lower P99"],
  },
  {
    id: "hr",
    label: "HR & Talent",
    roleTitle: "Talent Acquisition & People Ops",
    beforeScore: 52,
    afterScore: 93,
    beforeIssues: ["Passive phrasing", "No hiring volume or time-to-fill", "Missing Workday HRIS"],
    beforeSegments: [
      { text: "Responsible for ", weak: true },
      { text: "hiring coordination, scheduling interviews, and " },
      { text: "handling onboarding paperwork", weak: true },
      { text: " for new employees." },
    ],
    afterSegments: [
      { text: "Spearheaded ", strong: true },
      { text: "full-cycle " },
      { text: "Talent Acquisition", strong: true },
      { text: " and " },
      { text: "Workday HRIS", strong: true },
      { text: " onboarding across " },
      { text: "45+ hires/quarter", strong: true },
      { text: ", cutting time-to-fill by " },
      { text: "28%", strong: true },
      { text: " and lifting 90-day retention to " },
      { text: "94%", strong: true },
      { text: "." },
    ],
    plainCopy:
      "Spearheaded full-cycle Talent Acquisition and Workday HRIS onboarding across 45+ hires/quarter, cutting time-to-fill by 28% and lifting 90-day retention to 94%.",
    matchedChips: ["Talent Acquisition", "Workday HRIS", "28% Faster Hiring", "94% Retention"],
  },
  {
    id: "pm",
    label: "Product / Strategy",
    roleTitle: "Product Management & Growth",
    beforeScore: 56,
    afterScore: 95,
    beforeIssues: ["No experimentation proof", "Missing revenue/activation KPI", "Generic ownership"],
    beforeSegments: [
      { text: "Helped engineering and design ", weak: true },
      { text: "update the signup flow and " },
      { text: "talked to customers", weak: true },
      { text: " to gather feature requests." },
    ],
    afterSegments: [
      { text: "Launched ", strong: true },
      { text: "self-serve onboarding overhaul using " },
      { text: "RICE Prioritization", strong: true },
      { text: " and " },
      { text: "A/B Experimentation", strong: true },
      { text: ", lifting Day-14 activation by " },
      { text: "+24%", strong: true },
      { text: " and driving " },
      { text: "$1.4M ARR", strong: true },
      { text: "." },
    ],
    plainCopy:
      "Launched self-serve onboarding overhaul using RICE Prioritization and A/B Experimentation, lifting Day-14 activation by +24% and driving $1.4M ARR.",
    matchedChips: ["RICE Prioritization", "A/B Experimentation", "+24% Activation", "$1.4M ARR"],
  },
];

interface ResumeDiffPreviewProps {
  sampleLoaded?: boolean;
  samplePulseKey?: number;
}

export function ResumeDiffPreview({
  sampleLoaded = false,
  samplePulseKey = 0,
}: ResumeDiffPreviewProps) {
  const [selectedRoleId, setSelectedRoleId] = useState<"sde" | "hr" | "pm">("sde");
  const [mobileSide, setMobileSide] = useState<"after" | "before">("after");
  const [copied, setCopied] = useState(false);

  const activeRole =
    DIFF_ROLES.find((r) => r.id === selectedRoleId) ?? DIFF_ROLES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeRole.plainCopy);
    } catch {
      // ignore clipboard errors in restricted browsers
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div id="ats-diff-preview" className="max-w-5xl mx-auto mt-10 text-left scroll-mt-24">
      <motion.div
        key={samplePulseKey}
        initial={samplePulseKey > 0 ? { scale: 0.985, borderColor: "rgba(255,0,127,0.85)" } : false}
        animate={{ scale: 1, borderColor: sampleLoaded ? "rgba(255,0,127,0.45)" : "rgba(255,255,255,0.1)" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`relative rounded-3xl bg-black/85 backdrop-blur-2xl border p-5 sm:p-7 overflow-hidden transition-shadow duration-500 ${
          sampleLoaded
            ? "border-[#FF007F]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_65px_rgba(255,0,127,0.18)]"
            : "border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_60px_rgba(0,0,0,0.9)]"
        }`}
      >
        {/* Top pink-to-crimson luminous hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#FF007F]/65 to-transparent"
        />

        {/* One-shot scan sweep when "Try Sample Resume" is clicked */}
        {samplePulseKey > 0 && (
          <motion.div
            key={`sweep-${samplePulseKey}`}
            aria-hidden="true"
            initial={{ x: "-120%", opacity: 0.95 }}
            animate={{ x: "220%", opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#FF007F]/22 to-transparent z-20"
          />
        )}

        {/* Header + Role Switcher Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#FF007F]">
                <Sparkles className="w-3 h-3" />
                Instant Before / After Resume Rewrite
              </span>
              {sampleLoaded && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FF007F]/20 border border-[#FF007F]/50 text-white"
                >
                  <CheckCircle2 className="w-3 h-3 text-[#FF007F]" />
                  Sample Resume Loaded
                </motion.span>
              )}
            </div>
            <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-white font-display">
              See how HireReady.AI turns vague bullets into interview-winning proof
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select sample role"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/[0.04] border border-white/10 self-start md:self-auto"
          >
            {DIFF_ROLES.map((role) => {
              const active = role.id === selectedRoleId;
              return (
                <button
                  key={role.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setSelectedRoleId(role.id);
                    setCopied(false);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active ? "text-white" : "text-[#9CA3AF] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="diffRoleTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF007F] to-[#E11D48] shadow-[0_0_18px_rgba(255,0,127,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{role.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Before/After Toggle */}
        <div className="md:hidden flex items-center justify-center gap-1.5 mt-4 p-1 rounded-full bg-white/[0.04] border border-white/10 w-fit mx-auto">
          {(["before", "after"] as const).map((side) => (
            <button
              key={side}
              type="button"
              onClick={() => setMobileSide(side)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                mobileSide === side
                  ? side === "after"
                    ? "bg-gradient-to-r from-[#FF007F] to-[#E11D48] text-white"
                    : "bg-white/15 text-white"
                  : "text-[#9CA3AF]"
              }`}
            >
              {side === "before"
                ? `Before (${activeRole.beforeScore}%)`
                : `After (${activeRole.afterScore}%)`}
            </button>
          ))}
        </div>

        {/* Diff Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* BEFORE PANEL */}
            <div
              className={`${
                mobileSide === "before" ? "block" : "hidden md:block"
              } rounded-2xl bg-black/75 border border-white/10 p-5 flex flex-col justify-between gap-4`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                    <AlertCircle className="w-3.5 h-3.5 text-[#E11D48]" />
                    Before · Generic Bullet
                  </span>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#E11D48]/15 text-[#F43F5E] border border-[#E11D48]/40">
                    {activeRole.beforeScore}% ATS Match
                  </span>
                </div>

                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {activeRole.beforeSegments.map((seg, i) =>
                    seg.weak ? (
                      <span
                        key={i}
                        className="px-1 py-0.5 rounded bg-[#E11D48]/15 text-[#F43F5E] line-through decoration-[#E11D48]/70"
                      >
                        {seg.text}
                      </span>
                    ) : (
                      <span key={i}>{seg.text}</span>
                    )
                  )}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                {activeRole.beforeIssues.map((issue) => (
                  <span
                    key={issue}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E11D48]/10 border border-[#E11D48]/30 text-[#F43F5E]"
                  >
                    ✕ {issue}
                  </span>
                ))}
              </div>
            </div>

            {/* AFTER PANEL */}
            <div
              className={`${
                mobileSide === "after" ? "block" : "hidden md:block"
              } rounded-2xl bg-gradient-to-br from-[#FF007F]/[0.09] via-black/90 to-[#E11D48]/[0.08] border border-[#FF007F]/45 p-5 flex flex-col justify-between gap-4 shadow-[0_0_32px_rgba(255,0,127,0.14)]`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-white font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF007F]" />
                    After · HireReady.AI Rewrite
                  </span>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FF007F]/20 text-[#FF007F] border border-[#FF007F]/50 shadow-[0_0_14px_rgba(255,0,127,0.3)]">
                    {activeRole.afterScore}% ATS Match
                  </span>
                </div>

                <p className="text-sm text-[#D1D5DB] leading-relaxed">
                  {activeRole.afterSegments.map((seg, i) =>
                    seg.strong ? (
                      <span
                        key={i}
                        className="px-1 py-0.5 rounded bg-[#FF007F]/20 border border-[#FF007F]/40 text-white font-semibold"
                      >
                        {seg.text}
                      </span>
                    ) : (
                      <span key={i}>{seg.text}</span>
                    )
                  )}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                {activeRole.matchedChips.map((chip) => (
                  <span
                    key={chip}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FF007F]/15 border border-[#FF007F]/35 text-white"
                  >
                    ✓ {chip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Action Row */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-[#9CA3AF]">
            Track: <span className="text-white font-semibold">{activeRole.roleTitle}</span> ·{" "}
            <span className="text-[#FF007F] font-semibold">
              +{activeRole.afterScore - activeRole.beforeScore}% ATS Lift
            </span>
          </span>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/15 text-white inline-flex items-center gap-1.5 btn-tactile cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#FF007F]" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#FF007F]" />
                  Copy Rewritten Bullet
                </>
              )}
            </button>

            <Link
              href="/workspace"
              className="px-5 py-2 rounded-full text-xs font-extrabold bg-gradient-to-r from-[#FF007F] to-[#E11D48] text-white shadow-[0_0_22px_rgba(255,0,127,0.4)] btn-hover inline-flex items-center gap-1.5"
            >
              Try With Your Own Resume
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
