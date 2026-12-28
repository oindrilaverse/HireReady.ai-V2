"use client";

import { useState, useRef, type DragEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Mic,
  Sparkles,
  ShieldCheck,
  UploadCloud,
  FileSearch,
  Layers,
  Zap,
  Award,
  CheckCircle2,
  Compass,
  BarChart3,
  Wand2,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ResumeDiffPreview } from "@/components/ui/ResumeDiffPreview";
import { useCareerStore } from "@/store/careerStore";

const SAMPLE_RESUME_TEXT = `Alex Rivera — Senior Software & AI Systems Engineer
Summary: Full-stack and ML infrastructure engineer with 5+ years building low-latency AI services and distributed backends.
Experience:
- Worked on improving backend model serving speed and fixed memory issues for the internal AI chat tool.
- Built real-time React/Next.js dashboards and Node.js APIs serving 120K monthly active users.
- Deployed containerized services on Kubernetes with CI/CD pipelines and observability tooling.
Skills: TypeScript, Python, PyTorch, CUDA, Next.js, Node.js, PostgreSQL, Docker, Kubernetes.`;

const fadeStagger = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const MATCH_PROFILES = {
  tech: {
    label: "Software & AI",
    score: 98,
    badge: "Strong Match",
    signals: [
      { name: "System Architecture", pct: 97 },
      { name: "Python & TypeScript", pct: 95 },
      { name: "AI & Cloud Scale", pct: 93 },
      { name: "Quantified Impact", pct: 94 },
    ],
  },
  business: {
    label: "Product & Business",
    score: 96,
    badge: "Interview Ready",
    signals: [
      { name: "Product Strategy", pct: 96 },
      { name: "Growth & A/B Metrics", pct: 94 },
      { name: "Stakeholder Leadership", pct: 92 },
      { name: "Revenue Impact", pct: 95 },
    ],
  },
} as const;

const WORKFLOW_STAGES = [
  {
    id: "upload",
    title: "1. Upload Your Resume",
    tag: "Step 01",
    metric: "PDF, DOCX, or Text",
    detail: "Drop your resume or paste your experience in seconds — zero reformatting required.",
    icon: Layers,
  },
  {
    id: "ai",
    title: "2. AI Checks Job Fit",
    tag: "Step 02",
    metric: "Any Role or Industry",
    detail: "Compares your experience against any job description and spots missing keywords instantly.",
    icon: FileSearch,
  },
  {
    id: "land",
    title: "3. Land More Interviews",
    tag: "Step 03",
    metric: "Ready in Under 60s",
    detail: "Get ready-to-copy resume bullet improvements, a skill roadmap, and live mock interview practice.",
    icon: Zap,
  },
] as const;

const PRACTICE_TOPICS = [
  "System Design & Scaling",
  "Live Coding Challenges",
  "Voice Behavioral Prep",
  "Product & Strategy Cases",
];

export default function HomePage() {
  const router = useRouter();
  const { setResumeText } = useCareerStore();
  const prefersReducedMotion = useReducedMotion();
  const [profileMode, setProfileMode] = useState<"tech" | "business">("tech");
  const [activeStage, setActiveStage] = useState<number>(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isDropzoneHovered, setIsDropzoneHovered] = useState(false);
  const [sampleLoaded, setSampleLoaded] = useState(false);
  const [samplePulseKey, setSamplePulseKey] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentProfile = MATCH_PROFILES[profileMode];
  const dropzoneActive = isDragging || isDropzoneHovered;

  const getStagger = (delay = 0) =>
    prefersReducedMotion
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : fadeStagger(delay);

  const handleTrySampleResume = () => {
    setResumeText(SAMPLE_RESUME_TEXT);
    try {
      sessionStorage.setItem("hr-quick-filename", "alex-rivera-sample-resume.txt");
      sessionStorage.setItem("hr-quick-text", SAMPLE_RESUME_TEXT);
    } catch {
      // ignore storage errors
    }
    setSampleLoaded(true);
    setSamplePulseKey((k) => k + 1);
    const diffEl = document.getElementById("ats-diff-preview");
    if (diffEl) {
      diffEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  const handleQuickFile = async (file: File) => {
    try {
      sessionStorage.setItem("hr-quick-filename", file.name);
      if (file.name.toLowerCase().endsWith(".txt") || file.type === "text/plain") {
        const txt = await file.text();
        setResumeText(txt);
        sessionStorage.setItem("hr-quick-text", txt);
      } else {
        // Store base64 data URL briefly for seamless handoff to /workspace
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            sessionStorage.setItem("hr-quick-file-data", reader.result);
            sessionStorage.setItem("hr-quick-file-type", file.type || "application/pdf");
          }
          router.push("/workspace");
        };
        reader.readAsDataURL(file);
        return;
      }
    } catch {
      // Fallback straight to workspace
    }
    router.push("/workspace");
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleQuickFile(file);
  };

  return (
    <div className="min-h-screen flex flex-col pt-24 pb-28 lg:pb-16 overflow-x-clip">
      {/* ── Hero Section ─────────────────────────────────────────────────── */}
      <section className="container mx-auto px-6 pt-8 pb-16 relative text-center overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[500px] rounded-full blur-3xl opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(255,0,127,0.16) 0%, rgba(225,29,72,0.10) 45%, transparent 72%)",
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Kinetic Live Status Pill */}
          <motion.div
            {...getStagger(0)}
            className="relative inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/85 backdrop-blur-xl border border-[#FF007F]/45 text-[#FF007F] text-[11px] font-bold tracking-widest uppercase mb-7 shadow-[0_0_28px_rgba(255,0,127,0.28)] overflow-hidden"
          >
            <span aria-hidden="true" className="status-pill-shimmer pointer-events-none" />
            <span className="relative flex h-2 w-2 z-10">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF007F] opacity-85" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E11D48] shadow-[0_0_8px_#FF007F]" />
            </span>
            <span className="relative z-10">AI Career Engine · Live</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...getStagger(0.07)}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight leading-[1.04] font-display mb-6"
          >
            <span className="block bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-[#D1D5DB]">
              MAKE IT POSSIBLE WITH
            </span>
            <span className="block mt-1 bg-clip-text text-transparent bg-gradient-to-r from-[#FF007F] via-[#EC4899] to-[#E11D48] drop-shadow-[0_0_32px_rgba(255,0,127,0.38)]">
              HireReady.AI
            </span>
          </motion.h1>

          {/* Clear Human-Friendly Subtitle */}
          <motion.p
            {...getStagger(0.14)}
            className="text-base sm:text-lg md:text-xl text-[#D1D5DB] max-w-2xl mx-auto leading-relaxed mb-9"
          >
            Upload your resume, see how well it matches any job description in seconds, and practice
            real voice &amp; coding interviews with instant AI coaching.
          </motion.p>

          {/* Centerpiece Primary CTA + Prominent Try Sample Resume CTA */}
          <motion.div
            {...getStagger(0.22)}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-8"
          >
            <Link
              href="/workspace"
              className="w-full sm:w-auto px-9 py-4.5 rounded-full bg-gradient-to-r from-[#FF007F] to-[#E11D48] text-white font-extrabold text-base sm:text-lg tracking-wide flex items-center justify-center gap-2.5 shadow-[0_0_44px_rgba(255,0,127,0.55)] btn-hover"
            >
              <Sparkles className="w-5 h-5" />
              Analyze My Resume
              <ArrowRight className="w-5 h-5" />
            </Link>

            <button
              type="button"
              onClick={handleTrySampleResume}
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-black/85 backdrop-blur-xl border border-[#FF007F]/45 hover:border-[#FF007F] hover:bg-[#FF007F]/12 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[0_0_26px_rgba(255,0,127,0.22),inset_0_1px_0_rgba(255,255,255,0.1)] btn-tactile cursor-pointer"
            >
              <Wand2 className="w-4 h-4 text-[#FF007F]" />
              Try Sample Resume
            </button>

            <Link
              href="/interview-arena"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-black/75 backdrop-blur-xl border border-white/15 hover:border-white/35 text-[#D1D5DB] hover:text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] btn-tactile"
            >
              <Mic className="w-4 h-4 text-[#E11D48]" />
              Practice Interview
            </Link>
          </motion.div>

          {/* Instant Quick-Drop Resume Zone with Animated Border-Beam & Laser Sweep */}
          <motion.div {...getStagger(0.29)} className="max-w-xl mx-auto">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onMouseEnter={() => setIsDropzoneHovered(true)}
              onMouseLeave={() => setIsDropzoneHovered(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`group relative rounded-2xl p-[1.5px] overflow-hidden cursor-pointer transition-shadow duration-300 ${
                dropzoneActive
                  ? "shadow-[0_0_38px_rgba(255,0,127,0.38),0_0_70px_-14px_rgba(225,29,72,0.45)]"
                  : "shadow-[0_0_24px_rgba(255,0,127,0.14)]"
              }`}
            >
              {/* Rotating conic border beam */}
              <div
                aria-hidden="true"
                className={`border-beam-rotor pointer-events-none ${
                  dropzoneActive ? "border-beam-rotor-intense" : ""
                }`}
              />

              {/* Inner glass surface */}
              <div
                className={`relative z-10 rounded-[14.5px] px-5 py-4 backdrop-blur-2xl overflow-hidden flex items-center justify-center gap-3.5 transition-colors duration-300 ${
                  isDragging
                    ? "bg-[#14030b]/92"
                    : dropzoneActive
                      ? "bg-[#090307]/92"
                      : "bg-[#040406]/92"
                }`}
              >
                {/* Laser scanner sweep beam */}
                <div
                  aria-hidden="true"
                  className={`laser-sweep-beam pointer-events-none ${
                    dropzoneActive ? "laser-sweep-beam-intense" : ""
                  }`}
                />

                {/* Dashed inner perimeter cue */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-1.5 rounded-xl border border-dashed transition-colors duration-300 ${
                    dropzoneActive ? "border-[#FF007F]/45" : "border-white/10"
                  }`}
                />

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleQuickFile(file);
                  }}
                />
                <div
                  className={`relative z-10 w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF007F]/25 to-[#E11D48]/25 border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    dropzoneActive
                      ? "border-[#FF007F]/70 scale-105 shadow-[0_0_20px_rgba(255,0,127,0.45)]"
                      : "border-[#FF007F]/40"
                  }`}
                >
                  <UploadCloud className="w-5 h-5 text-[#FF007F]" />
                </div>
                <div className="relative z-10 text-left">
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {isDragging
                      ? "Release to launch instant ATS scan"
                      : "Quick Drop: Drag your PDF, DOCX, or TXT resume here"}
                  </p>
                  <p className="text-[11px] text-[#9CA3AF]">
                    Opens Resume &amp; Job Matcher automatically · Works for every role &amp; industry
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Before / After Resume Diff View (Zero-Upload Preview) */}
          <motion.div {...getStagger(0.35)}>
            <ResumeDiffPreview sampleLoaded={sampleLoaded} samplePulseKey={samplePulseKey} />
          </motion.div>
        </div>
      </section>

      {/* ── Clean Bento Overview ─────────────────────────────────────────── */}
      <section className="container mx-auto px-6 py-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#FF007F] bg-[#FF007F]/10 border border-[#FF007F]/35 px-3 py-1 rounded-full">
              Everything Included
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight font-display">
              Built to Get You Shortlisted Faster
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-md">
            Clear resume scores, tailored rewrite suggestions, voice &amp; coding mock interviews, and
            a step-by-step career roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: ATS Match Score (5 cols) */}
          <SpotlightCard delay={0.05} hoverLift tilt maxTilt={3} className="md:col-span-5 p-6">
            <div className="flex flex-col h-full justify-between gap-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#9CA3AF]">
                    Resume Fit Check
                  </span>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <AnimatedCounter
                      value={currentProfile.score}
                      suffix="%"
                      className="text-5xl font-black font-display bg-clip-text text-transparent bg-gradient-to-r from-white via-[#EC4899] to-[#FF007F]"
                    />
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FF007F]/15 text-[#FF007F] border border-[#FF007F]/35">
                      {currentProfile.badge}
                    </span>
                  </div>
                </div>

                {/* Role Preview Switcher */}
                <div className="flex p-1 rounded-full bg-white/5 border border-white/10">
                  {(["tech", "business"] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setProfileMode(key)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        profileMode === key
                          ? "bg-gradient-to-r from-[#FF007F] to-[#E11D48] text-white shadow-[0_0_12px_rgba(255,0,127,0.4)]"
                          : "text-[#9CA3AF] hover:text-white"
                      }`}
                    >
                      {MATCH_PROFILES[key].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {currentProfile.signals.map((sig) => (
                  <div key={sig.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#D1D5DB] font-medium">{sig.name}</span>
                      <span className="font-mono text-[#FF007F] font-bold">{sig.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        key={`${profileMode}-${sig.name}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: sig.pct / 100 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        style={{ originX: 0 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#FF007F] to-[#E11D48]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#9CA3AF]">Instant keyword &amp; score report</span>
                <Link
                  href="/workspace"
                  className="text-[#FF007F] hover:text-[#EC4899] font-semibold inline-flex items-center gap-1"
                >
                  Try Matcher <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Job-Ready Badge (4 cols) */}
          <SpotlightCard delay={0.12} hoverLift tilt maxTilt={3.5} className="md:col-span-4 p-6">
            <div className="flex flex-col h-full justify-between gap-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#9CA3AF]">
                  Shareable Proof
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E11D48]/15 text-[#FF007F] border border-[#FF007F]/35">
                  <ShieldCheck className="w-3 h-3" />
                  Verified
                </span>
              </div>

              <div className="rounded-xl p-5 bg-gradient-to-br from-[#FF007F]/14 via-black to-[#E11D48]/14 border border-[#FF007F]/35 relative overflow-hidden">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FF007F] to-[#E11D48] flex items-center justify-center shadow-[0_0_24px_rgba(255,0,127,0.45)] shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[#EC4899] uppercase tracking-wider">
                      Readiness Certificate
                    </p>
                    <h3 className="text-lg font-extrabold text-white font-display">
                      Ready for Top Roles
                    </h3>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg bg-black/70 border border-white/10 p-2.5">
                    <p className="text-[#9CA3AF] text-[10px] uppercase">Candidate Rank</p>
                    <p className="text-white font-bold font-mono mt-0.5">Top 2%</p>
                  </div>
                  <div className="rounded-lg bg-black/70 border border-white/10 p-2.5">
                    <p className="text-[#9CA3AF] text-[10px] uppercase">Interview Rating</p>
                    <p className="text-[#FF007F] font-bold font-mono mt-0.5">Strong Hire</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#9CA3AF]">Export for LinkedIn &amp; GitHub</span>
                <Link
                  href="/analytics"
                  className="text-[#FF007F] hover:text-white font-semibold inline-flex items-center gap-1"
                >
                  View Progress <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: 1,200+ Practice Questions (3 cols) */}
          <SpotlightCard delay={0.18} hoverLift tilt maxTilt={4} className="md:col-span-3 p-6">
            <div className="flex flex-col h-full justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#9CA3AF]">
                  Interview Prep
                </span>
                <div className="mt-2">
                  <AnimatedCounter
                    value={1240}
                    suffix="+"
                    className="text-4xl font-black font-display text-white"
                  />
                  <p className="text-xs font-semibold text-[#FF007F] mt-1">
                    Real Interview Scenarios
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {PRACTICE_TOPICS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs text-[#D1D5DB] px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF007F] shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/interview-arena"
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#FF007F]/15 border border-white/10 hover:border-[#FF007F]/45 text-xs font-bold text-white text-center transition-all"
              >
                Start Mock Interview →
              </Link>
            </div>
          </SpotlightCard>

          {/* Card 4: Simple 3-Step Pipeline */}
          <SpotlightCard delay={0.22} className="md:col-span-12 p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#E11D48]">
                  How It Works
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display mt-1">
                  Resume → AI Check → Job Match
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-lg">
                Three simple steps to fix resume gaps and walk into your next interview prepared.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-11 left-[16%] right-[16%] h-[2px] bg-white/10 overflow-hidden rounded-full"
              >
                <motion.div
                  animate={{ x: ["-40%", "140%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                  className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#FF007F] to-[#E11D48]"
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
                        ? "bg-gradient-to-br from-[#FF007F]/15 via-black to-[#E11D48]/15 border-[#FF007F]/50 shadow-[0_0_30px_rgba(255,0,127,0.18)]"
                        : "bg-white/[0.02] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                          selected
                            ? "bg-gradient-to-tr from-[#FF007F] to-[#E11D48] border-white/20 text-white"
                            : "bg-white/5 border-white/10 text-[#D1D5DB]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-[#EC4899]">{stage.tag}</span>
                    </div>
                    <h4 className="text-base font-bold text-white font-display">{stage.title}</h4>
                    <p className="text-xs font-mono text-[#FF007F] mt-0.5">{stage.metric}</p>
                    <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">{stage.detail}</p>
                  </button>
                );
              })}
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* ── Quick Module Navigation ──────────────────────────────────────── */}
      <section className="container mx-auto px-6 py-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              href: "/workspace",
              title: "Resume & Job Matcher",
              desc: "Upload any resume, compare against any job description, and copy improved bullets.",
              icon: FileSearch,
            },
            {
              href: "/interview-arena",
              title: "AI Mock Interview",
              desc: "Speak into your mic or write code with live AI follow-up questions and feedback.",
              icon: Mic,
            },
            {
              href: "/roadmap",
              title: "Career Skill Roadmap",
              desc: "Compare your skills against top companies and check off key milestones.",
              icon: Compass,
            },
            {
              href: "/analytics",
              title: "Readiness Score & Progress",
              desc: "Track your resume & interview score growth and export your readiness badge.",
              icon: BarChart3,
            },
          ].map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <SpotlightCard key={mod.href} delay={idx * 0.06} hoverLift tilt maxTilt={5.5} className="p-5">
                <Link href={mod.href} className="flex flex-col h-full justify-between gap-4 group">
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-[#FF007F]/15 border border-[#FF007F]/35 flex items-center justify-center text-[#FF007F] mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-white font-display group-hover:text-[#FF007F] transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-1.5 leading-relaxed">{mod.desc}</p>
                  </div>
                  <span className="text-xs font-semibold text-white inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Open Tool <ArrowRight className="w-3.5 h-3.5 text-[#FF007F]" />
                  </span>
                </Link>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* ── Minimalist Footer ────────────────────────────────────────────── */}
      <footer className="mt-auto border-t border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold font-display">
              HireReady<span className="text-[#FF007F]">.AI</span>
            </span>
            <span>— Resume Matcher &amp; AI Interview Coach</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/workspace" className="hover:text-white transition-colors">
              Resume Matcher
            </Link>
            <Link href="/interview-arena" className="hover:text-white transition-colors">
              Mock Interview
            </Link>
            <Link href="/roadmap" className="hover:text-white transition-colors">
              Skill Roadmap
            </Link>
            <Link href="/analytics" className="hover:text-white transition-colors">
              Progress
            </Link>
            <Link href="/pricing" className="hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="/login" className="hover:text-white transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
