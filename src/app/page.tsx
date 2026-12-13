"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Terminal,
  Sparkles,
  ShieldCheck,
  Activity,
  Cpu,
  Layers,
  Zap,
  Award,
  CheckCircle2,
  Compass,
  BarChart3,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const fadeStagger = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const TELEMETRY_PROFILES = {
  infra: {
    label: "AI Infra SDE",
    score: 98,
    latency: "14ms TTFT",
    signals: [
      { name: "PyTorch 2.x", pct: 97 },
      { name: "CUDA / Triton", pct: 92 },
      { name: "vLLM PagedAttn", pct: 95 },
      { name: "Distributed gRPC", pct: 94 },
    ],
  },
  agentic: {
    label: "Agentic AI Eng",
    score: 96,
    latency: "88.4% pass@1",
    signals: [
      { name: "Agentic DAGs", pct: 98 },
      { name: "MCP Sandboxes", pct: 94 },
      { name: "RLVR Verifiers", pct: 91 },
      { name: "Eval Harnesses", pct: 96 },
    ],
  },
} as const;

const WORKFLOW_STAGES = [
  {
    id: "resume",
    title: "Resume AST",
    tag: "01 · Ingest",
    metric: "LaTeX / PDF Parsed",
    detail: "Extracts systems architecture, latency deltas, CUDA/PyTorch depth, and agentic eval proof.",
    icon: Layers,
  },
  {
    id: "gemini",
    title: "Gemini AI Engine",
    tag: "02 · Reason",
    metric: "2026–2030 Rubric",
    detail: "Cross-scores bullet impact against live OpenAI, Anthropic, Google, and Meta fresher hiring bars.",
    icon: Cpu,
  },
  {
    id: "match",
    title: "Hiring Match",
    tag: "03 · Verify",
    metric: "98% Bar Alignment",
    detail: "Outputs quantified LaTeX rewrites, gap remediation milestones, and live Arena readiness.",
    icon: Zap,
  },
] as const;

const LIVE_SCENARIOS = [
  "Multi-Tenant KV-Cache Eviction",
  "Tool-Calling Eval Harness",
  "Idempotent Ledger Saga",
  "Speculative Decoding Router",
];

export default function CommandCenterPage() {
  const [telemetryMode, setTelemetryMode] = useState<"infra" | "agentic">("infra");
  const [activeStage, setActiveStage] = useState<number>(1);
  const currentTelemetry = TELEMETRY_PROFILES[telemetryMode];

  return (
    <div className="min-h-screen flex flex-col pt-24 pb-28 lg:pb-16">
      {/* ── Hero Section ─────────────────────────────────────────────────── */}
      <section className="container mx-auto px-6 pt-10 pb-20 relative text-center">
        {/* Subtle hero radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full blur-3xl opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(255,0,127,0.14) 0%, rgba(168,85,247,0.10) 45%, transparent 72%)",
          }}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Live Status Pill */}
          <motion.div
            {...fadeStagger(0)}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#090A0F]/85 backdrop-blur-xl border border-[#ff007f]/35 text-[#ff007f] text-[11px] font-bold tracking-widest uppercase mb-8 shadow-[0_0_24px_rgba(255,0,127,0.2)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff007f] opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff007f]" />
            </span>
            2026–2030 SDE &amp; AI Engineer Hiring Engine — Live
          </motion.div>

          {/* Kinetic Staggered Headline */}
          <motion.h1
            {...fadeStagger(0.08)}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight leading-[1.04] font-display mb-6"
          >
            <span className="block bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-[#CBD5E1]">
              MAKE IT POSSIBLE WITH
            </span>
            <span className="block mt-1 bg-clip-text text-transparent bg-gradient-to-r from-[#ff007f] via-[#EC4899] to-[#a855f7] drop-shadow-[0_0_32px_rgba(255,0,127,0.3)]">
              HireReady.AI
            </span>
          </motion.h1>

          {/* Executive Subhead */}
          <motion.p
            {...fadeStagger(0.16)}
            className="text-base sm:text-lg md:text-xl text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Executive-grade resume telemetry, automated LaTeX impact rewrites, and live
            AI-Lab interview simulations calibrated for{" "}
            <span className="text-white font-semibold">2026–2030 fresher SDE &amp; AI Engineer</span>{" "}
            hiring bars.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            {...fadeStagger(0.24)}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/workspace"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#ff007f] via-[#EC4899] to-[#a855f7] text-white font-bold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2.5 shadow-[0_0_36px_rgba(255,0,127,0.45)] btn-hover"
            >
              <Sparkles className="w-4 h-4" />
              Analyze Resume Free
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/interview-arena"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#090A0F]/80 backdrop-blur-xl border border-white/15 hover:border-[#a855f7]/50 hover:bg-[#090A0F]/95 text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all"
            >
              <Terminal className="w-4 h-4 text-[#a855f7]" />
              Enter Arena
            </Link>
          </motion.div>

          {/* Company Bar Strip */}
          <motion.div
            {...fadeStagger(0.32)}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#94A3B8] font-mono"
          >
            <span className="uppercase tracking-widest text-[10px] text-[#F59E0B] font-bold">
              Calibrated Benchmarks
            </span>
            <span>OpenAI</span>
            <span className="text-white/20">/</span>
            <span>Anthropic</span>
            <span className="text-white/20">/</span>
            <span>Google DeepMind</span>
            <span className="text-white/20">/</span>
            <span>Meta Infra</span>
            <span className="text-white/20">/</span>
            <span>NVIDIA</span>
          </motion.div>
        </div>
      </section>

      {/* ── 2026–2030 SDE & AI Engineer Bento Grid ───────────────────────── */}
      <section className="container mx-auto px-6 py-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#ff007f] bg-[#ff007f]/10 border border-[#ff007f]/30 px-3 py-1 rounded-full">
              <Activity className="w-3.5 h-3.5" />
              Live Telemetry Preview
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
              2026–2030 Hiring Intelligence Bento
            </h2>
          </div>
          <p className="text-sm text-[#94A3B8] max-w-md">
            Interactive executive telemetry modules built for next-generation distributed systems,
            AI infrastructure, and agentic engineering roles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: 98% ATS Match Telemetry (5 cols) */}
          <SpotlightCard delay={0.05} hoverLift className="md:col-span-5 p-6">
            <div className="flex flex-col h-full justify-between gap-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8]">
                    ATS Signal Telemetry
                  </span>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <AnimatedCounter
                      value={currentTelemetry.score}
                      suffix="%"
                      className="text-5xl font-black font-display bg-clip-text text-transparent bg-gradient-to-r from-white via-[#EC4899] to-[#ff007f]"
                    />
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
                      {currentTelemetry.latency}
                    </span>
                  </div>
                </div>

                {/* Interactive Track Switcher */}
                <div className="flex p-1 rounded-full bg-white/5 border border-white/10">
                  {(["infra", "agentic"] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => setTelemetryMode(key)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        telemetryMode === key
                          ? "bg-gradient-to-r from-[#ff007f] to-[#a855f7] text-white shadow-[0_0_12px_rgba(255,0,127,0.4)]"
                          : "text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      {TELEMETRY_PROFILES[key].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {currentTelemetry.signals.map((sig) => (
                  <div key={sig.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#CBD5E1] font-medium">{sig.name}</span>
                      <span className="font-mono text-[#ff007f] font-bold">{sig.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        key={`${telemetryMode}-${sig.name}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: sig.pct / 100 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        style={{ originX: 0 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#ff007f] to-[#a855f7]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">Semantic AST verified</span>
                <Link
                  href="/workspace"
                  className="text-[#ff007f] hover:text-[#EC4899] font-semibold inline-flex items-center gap-1"
                >
                  Open Workspace <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Tier-1 SDE Ready Badge (4 cols) */}
          <SpotlightCard delay={0.12} hoverLift className="md:col-span-4 p-6">
            <div className="flex flex-col h-full justify-between gap-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8]">
                  Readiness Seal
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#a855f7]/15 text-[#a855f7] border border-[#a855f7]/35">
                  <ShieldCheck className="w-3 h-3" />
                  Verified
                </span>
              </div>

              <div className="rounded-xl p-5 bg-gradient-to-br from-[#ff007f]/12 via-[#090A0F] to-[#a855f7]/14 border border-[#ff007f]/30 relative overflow-hidden">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#ff007f] to-[#a855f7] flex items-center justify-center shadow-[0_0_24px_rgba(255,0,127,0.45)] shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[#F59E0B] uppercase tracking-wider">
                      2026–2030 Cohort Seal
                    </p>
                    <h3 className="text-lg font-extrabold text-white font-display">
                      Tier-1 SDE Ready
                    </h3>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg bg-black/40 border border-white/10 p-2.5">
                    <p className="text-[#94A3B8] text-[10px] uppercase">Percentile</p>
                    <p className="text-white font-bold font-mono mt-0.5">Top 1.8%</p>
                  </div>
                  <div className="rounded-lg bg-black/40 border border-white/10 p-2.5">
                    <p className="text-[#94A3B8] text-[10px] uppercase">Bar-Raiser</p>
                    <p className="text-[#ff007f] font-bold font-mono mt-0.5">Strong Hire</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">Shareable cryptographic card</span>
                <Link
                  href="/analytics"
                  className="text-[#a855f7] hover:text-white font-semibold inline-flex items-center gap-1"
                >
                  View Badge <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: 1,200+ Live Scenarios Counter (3 cols) */}
          <SpotlightCard delay={0.18} hoverLift className="md:col-span-3 p-6">
            <div className="flex flex-col h-full justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8]">
                  Arena Drills
                </span>
                <div className="mt-2">
                  <AnimatedCounter
                    value={1240}
                    suffix="+"
                    className="text-4xl font-black font-display text-white"
                  />
                  <p className="text-xs font-semibold text-[#ff007f] mt-1">
                    Live 2026–2030 Scenarios
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {LIVE_SCENARIOS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs text-[#CBD5E1] px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#a855f7] shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/interview-arena"
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#ff007f]/15 border border-white/10 hover:border-[#ff007f]/40 text-xs font-bold text-white text-center transition-all"
              >
                Launch Live Cockpit →
              </Link>
            </div>
          </SpotlightCard>

          {/* Card 4: Interactive Workflow Beam (Full Width 12 cols) */}
          <SpotlightCard delay={0.22} className="md:col-span-12 p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B]">
                  Autonomous Pipeline
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display mt-1">
                  Resume → Gemini AI → Hiring Match
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#94A3B8] max-w-lg">
                Select any node in the signal beam to inspect how raw resume artifacts transform into
                tier-1 hiring verdicts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
              {/* Animated Signal Beam Connector (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-11 left-[16%] right-[16%] h-[2px] bg-white/10 overflow-hidden rounded-full"
              >
                <motion.div
                  animate={{ x: ["-40%", "140%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                  className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#ff007f] to-[#a855f7]"
                />
              </div>

              {WORKFLOW_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const selected = activeStage === idx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`relative text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      selected
                        ? "bg-gradient-to-br from-[#ff007f]/14 via-[#090A0F]/95 to-[#a855f7]/14 border-[#ff007f]/45 shadow-[0_0_30px_rgba(255,0,127,0.16)]"
                        : "bg-white/[0.03] border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                          selected
                            ? "bg-gradient-to-tr from-[#ff007f] to-[#a855f7] border-white/20 text-white"
                            : "bg-white/5 border-white/10 text-[#CBD5E1]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-[#F59E0B]">{stage.tag}</span>
                    </div>
                    <h4 className="text-base font-bold text-white font-display">{stage.title}</h4>
                    <p className="text-xs font-mono text-[#ff007f] mt-0.5">{stage.metric}</p>
                    <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">{stage.detail}</p>
                  </button>
                );
              })}
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* ── Platform Modules Quick Matrix ────────────────────────────────── */}
      <section className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              href: "/workspace",
              title: "AI Workspace",
              desc: "Laser semantic resume parser, JD match gauge & 1-click LaTeX rewrites.",
              icon: Cpu,
              tag: "Resume + JD",
            },
            {
              href: "/interview-arena",
              title: "Interview Arena",
              desc: "3-column AI voice cockpit, live waveform, code editor & Big-O rubric.",
              icon: Terminal,
              tag: "Live Mock",
            },
            {
              href: "/roadmap",
              title: "2026–2030 Roadmap",
              desc: "Radar telemetry vs OpenAI, Google, Anthropic & Meta hiring benchmarks.",
              icon: Compass,
              tag: "Trajectory",
            },
            {
              href: "/analytics",
              title: "Readiness Analytics",
              desc: "Interview score curves, ATS progression & shareable verified credential.",
              icon: BarChart3,
              tag: "Benchmarks",
            },
          ].map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <SpotlightCard key={mod.href} delay={idx * 0.06} hoverLift className="p-5">
                <Link href={mod.href} className="flex flex-col h-full justify-between gap-4 group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-[#ff007f]/15 border border-[#ff007f]/30 flex items-center justify-center text-[#ff007f]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#94A3B8]">
                        {mod.tag}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white font-display group-hover:text-[#ff007f] transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">{mod.desc}</p>
                  </div>
                  <span className="text-xs font-semibold text-white inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Open Module <ArrowRight className="w-3.5 h-3.5 text-[#ff007f]" />
                  </span>
                </Link>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* ── Executive Footer ─────────────────────────────────────────────── */}
      <footer className="mt-auto border-t border-white/10 bg-[#050508]/70 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold font-display">
              HireReady<span className="text-[#ff007f]">.AI</span>
            </span>
            <span>— 2026–2030 SDE &amp; AI Engineer Readiness Platform</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/workspace" className="hover:text-white transition-colors">
              Workspace
            </Link>
            <Link href="/interview-arena" className="hover:text-white transition-colors">
              Arena
            </Link>
            <Link href="/roadmap" className="hover:text-white transition-colors">
              Roadmap
            </Link>
            <Link href="/analytics" className="hover:text-white transition-colors">
              Analytics
            </Link>
            <Link href="/pricing" className="hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="/login" className="hover:text-white transition-colors">
              Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
