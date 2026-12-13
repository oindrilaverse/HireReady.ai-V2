"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Play,
  Terminal,
  ChevronDown,
  ChevronUp,
  Send,
  Cpu,
  CheckCircle2,
  Circle,
  Gauge,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { INTERVIEW_PERSONAS } from "@/data/hiringTrends";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const WAVEFORM_BARS = [0.35, 0.72, 0.95, 0.54, 0.88, 0.62, 0.98, 0.48, 0.84, 0.66, 0.91, 0.42, 0.76, 0.58, 0.85, 0.39];

export default function InterviewArenaPage() {
  const [personaIdx, setPersonaIdx] = useState(0);
  const persona = INTERVIEW_PERSONAS[personaIdx];

  const [language, setLanguage] = useState<"python" | "typescript" | "cpp">("python");
  const [code, setCode] = useState(persona.starterCode.python);
  const [transcript, setTranscript] = useState(persona.initialTranscript);
  const [userInput, setUserInput] = useState("");
  const [micActive, setMicActive] = useState(true);
  const [aiSpeaking, setAiSpeaking] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "[ready] Arena Sandbox v2.6 initialized · 2026–2030 Rubric Active",
    "[hint] Edit solution or click 'Run Tests' to benchmark latency & edge cases.",
  ]);
  const [edgeCases, setEdgeCases] = useState(persona.edgeCases);
  const [elapsedSec, setElapsedSec] = useState(142);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const switchPersona = (idx: number) => {
    const next = INTERVIEW_PERSONAS[idx];
    setPersonaIdx(idx);
    setCode(next.starterCode[language]);
    setTranscript(next.initialTranscript);
    setEdgeCases(next.edgeCases);
    setAiSpeaking(true);
    setTerminalOutput([
      `[persona] Connected to ${next.name} (${next.title})`,
      `[problem] Loaded: ${next.problemTitle}`,
    ]);
  };

  const switchLanguage = (lang: "python" | "typescript" | "cpp") => {
    setLanguage(lang);
    setCode(persona.starterCode[lang]);
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend ?? userInput).trim();
    if (!text) return;
    const timestamp = formatTimer(elapsedSec);
    setTranscript((prev) => [
      ...prev,
      { speaker: "Candidate", time: timestamp, text },
    ]);
    if (!textToSend) setUserInput("");
    setAiSpeaking(true);

    setTimeout(() => {
      const probe =
        persona.followUpProbes[
          Math.floor((transcript.length + text.length) % persona.followUpProbes.length)
        ];
      setTranscript((prev) => [
        ...prev,
        {
          speaker: "AI",
          time: formatTimer(elapsedSec + 2),
          text: `Strong reasoning. Follow-up probe: ${probe}`,
        },
      ]);
    }, 550);
  };

  const runCodeTests = () => {
    setTerminalOpen(true);
    setIsRunning(true);
    setTerminalOutput([
      `[exec] Compiling ${language.toUpperCase()} harness inside isolated microVM...`,
    ]);

    setTimeout(() => {
      const lineCount = code.split("\n").length;
      setTerminalOutput([
        `[exec] Ran 14/14 deterministic benchmarks (${lineCount} LOC · ${language.toUpperCase()})`,
        `[perf] P50: 0.42ms | P99: 1.18ms | Peak RSS: 14.6 MB`,
        `[rubric] ${persona.complexity.time} time · ${persona.complexity.space} space · ${persona.complexity.verdict}`,
        `[pass] Core path verified. Review unverified edge-case checks in Telemetry Drawer →`,
      ]);
      setIsRunning(false);
    }, 700);
  };

  const toggleEdgeCase = (id: string) => {
    setEdgeCases((prev) =>
      prev.map((ec) => (ec.id === id ? { ...ec, verified: !ec.verified } : ec))
    );
  };

  const verifiedCount = edgeCases.filter((e) => e.verified).length;

  return (
    <div className="min-h-screen pt-24 pb-28 lg:pb-12 container mx-auto px-4 sm:px-6">
      {/* Cockpit Top Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#ff007f] bg-[#ff007f]/10 border border-[#ff007f]/35 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#ff007f] animate-pulse" />
              Live Interview Arena
            </span>
            <span className="text-xs font-mono text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/30 px-2.5 py-1 rounded-full">
              Session {formatTimer(elapsedSec)}
            </span>
            <span className="text-xs font-mono text-[#a855f7] bg-[#a855f7]/10 border border-[#a855f7]/30 px-2.5 py-1 rounded-full">
              {persona.difficulty}
            </span>
          </div>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight">
            {persona.problemTitle}
          </h1>
        </div>

        {/* Persona Selector Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {INTERVIEW_PERSONAS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => switchPersona(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-left ${
                personaIdx === idx
                  ? "bg-gradient-to-r from-[#ff007f]/25 to-[#a855f7]/25 border-[#ff007f]/55 text-white shadow-[0_0_20px_rgba(255,0,127,0.22)]"
                  : "bg-[#090A0F]/80 border-white/10 text-[#94A3B8] hover:text-white"
              }`}
            >
              <span className="block">{p.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Technical Cockpit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* ── LEFT COLUMN: AI Voice Interviewer Panel (4 cols) ───────────── */}
        <SpotlightCard className="lg:col-span-4 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Interviewer Identity */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff007f] to-[#a855f7] flex items-center justify-center shadow-[0_0_18px_rgba(255,0,127,0.4)] shrink-0">
                  <Cpu className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white font-display">{persona.name}</p>
                  <p className="text-[11px] text-[#94A3B8]">{persona.companyTag}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMicActive((m) => !m)}
                aria-label={micActive ? "Mute microphone" : "Enable microphone"}
                className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                  micActive
                    ? "bg-[#ff007f]/20 border-[#ff007f]/50 text-[#ff007f]"
                    : "bg-white/5 border-white/10 text-[#94A3B8]"
                }`}
              >
                {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>
            </div>

            {/* Animated Magenta-Violet Audio Waveform Visualizer */}
            <div className="rounded-xl bg-[#050508]/90 border border-white/10 p-4">
              <div className="flex items-center justify-between text-[11px] font-mono mb-3">
                <span className="text-[#ff007f] uppercase tracking-wider">
                  {aiSpeaking ? "AI Voice Signal Active" : "Listening to Candidate"}
                </span>
                <button
                  type="button"
                  onClick={() => setAiSpeaking((s) => !s)}
                  className="text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  {aiSpeaking ? "Pause Voice" : "Resume Voice"}
                </button>
              </div>
              <div className="h-14 flex items-center justify-center gap-1.5">
                {WAVEFORM_BARS.map((amp, i) => (
                  <motion.span
                    key={i}
                    animate={
                      aiSpeaking || micActive
                        ? {
                            scaleY: [0.22, amp, 0.3, amp * 0.85, 0.25],
                          }
                        : { scaleY: 0.18 }
                    }
                    transition={{
                      duration: 1.15 + (i % 4) * 0.18,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.05,
                    }}
                    className="w-1.5 h-12 rounded-full will-change-transform bg-gradient-to-t from-[#ff007f] via-[#EC4899] to-[#a855f7]"
                  />
                ))}
              </div>
            </div>

            {/* Live Speech-to-Text Transcript Feed */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8] mb-2">
                Live Speech-to-Text Transcript
              </p>
              <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1 custom-scrollbar">
                {transcript.map((entry, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl text-xs leading-relaxed border ${
                      entry.speaker === "AI"
                        ? "bg-[#a855f7]/10 border-[#a855f7]/25 text-[#CBD5E1]"
                        : "bg-[#ff007f]/10 border-[#ff007f]/25 text-white ml-4"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                      <span
                        className={
                          entry.speaker === "AI" ? "text-[#a855f7] font-bold" : "text-[#ff007f] font-bold"
                        }
                      >
                        {entry.speaker === "AI" ? persona.name : "You (Candidate)"}
                      </span>
                      <span className="text-[#94A3B8]">{entry.time}</span>
                    </div>
                    <p>{entry.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Candidate Response Input + Quick Talking-Point Probes */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() =>
                  handleSendMessage(
                    "I enforce O(1) lookup via hash-indexed intrusive LRU and add TTL lease expiry for orphaned streams."
                  )
                }
                className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#ff007f]/15 border border-white/10 text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
              >
                + Defend Complexity &amp; TTL
              </button>
              <button
                type="button"
                onClick={() =>
                  handleSendMessage(
                    "To eliminate hot-shard locks, we shard by consistent prefix hash with bounded load."
                  )
                }
                className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#a855f7]/15 border border-white/10 text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
              >
                + Explain Sharding
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Speak or type architectural defense..."
                className="flex-1 bg-[#050508]/90 border border-white/10 focus:border-[#ff007f]/50 focus:outline-none rounded-xl px-3 py-2 text-xs text-white placeholder-[#94A3B8]"
              />
              <button
                type="submit"
                aria-label="Send response"
                className="p-2.5 rounded-xl bg-gradient-to-r from-[#ff007f] to-[#a855f7] text-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </SpotlightCard>

        {/* ── CENTER COLUMN: Interactive Dark Code Editor (5 cols) ──────── */}
        <SpotlightCard className="lg:col-span-5 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            {/* Problem Prompt Header */}
            <div className="rounded-xl bg-[#050508]/85 border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
                  Problem Prompt · {persona.focus}
                </span>
                <button
                  type="button"
                  onClick={() => setCode(persona.starterCode[language])}
                  className="inline-flex items-center gap-1 text-[11px] text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">{persona.prompt}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {persona.constraints.map((c) => (
                  <span
                    key={c}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[#94A3B8]"
                  >
                    • {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Editor Toolbar */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#050508]/90 border border-white/10">
                {(
                  [
                    { id: "python", label: "Python 3.12" },
                    { id: "typescript", label: "TypeScript" },
                    { id: "cpp", label: "C++20" },
                  ] as const
                ).map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => switchLanguage(lang.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      language === lang.id
                        ? "bg-[#ff007f]/20 text-white border border-[#ff007f]/45"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={runCodeTests}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#ff007f] to-[#a855f7] shadow-[0_0_20px_rgba(255,0,127,0.35)] hover:opacity-95 transition-all cursor-pointer disabled:opacity-60"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                {isRunning ? "Running..." : "Run Tests"}
              </button>
            </div>

            {/* Dark Code Editor with Line Numbers */}
            <div className="rounded-xl bg-[#050508]/95 border border-white/10 overflow-hidden flex font-mono text-xs">
              <div
                aria-hidden="true"
                className="py-3.5 px-2.5 text-right select-none text-[#94A3B8]/50 bg-white/[0.02] border-r border-white/[0.06] leading-6 min-w-[2.5rem]"
              >
                {code.split("\n").map((_, idx) => (
                  <div key={idx}>{idx + 1}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                aria-label="Interactive code editor"
                rows={15}
                className="flex-1 bg-transparent p-3.5 text-[#CBD5E1] focus:outline-none leading-6 resize-none custom-scrollbar whitespace-pre overflow-x-auto"
              />
            </div>
          </div>

          {/* Collapsible Execution Terminal */}
          <div className="rounded-xl bg-[#050508]/95 border border-white/10 overflow-hidden">
            <button
              type="button"
              onClick={() => setTerminalOpen((o) => !o)}
              className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-mono text-white bg-white/[0.03] hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-[#ff007f]" />
                Execution Terminal
              </span>
              {terminalOpen ? (
                <ChevronDown className="w-4 h-4 text-[#94A3B8]" />
              ) : (
                <ChevronUp className="w-4 h-4 text-[#94A3B8]" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {terminalOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="px-4 py-3 border-t border-white/10 font-mono text-[11px] space-y-1.5 text-[#CBD5E1]"
                >
                  {terminalOutput.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.startsWith("[pass]")
                          ? "text-[#ff007f] font-semibold"
                          : line.startsWith("[perf]")
                          ? "text-[#F59E0B]"
                          : "text-[#CBD5E1]"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </SpotlightCard>

        {/* ── RIGHT COLUMN: Live Telemetry & Scoring Feedback Drawer (3 cols) */}
        <SpotlightCard className="lg:col-span-3 p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="text-sm font-bold text-white font-display flex items-center gap-2">
                <Gauge className="w-4 h-4 text-[#ff007f]" />
                Live Telemetry
              </h2>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#ff007f]/15 text-[#ff007f] border border-[#ff007f]/30">
                Real-Time
              </span>
            </div>

            {/* Big-O Complexity Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-[#050508]/85 border border-white/10">
                <p className="text-[10px] font-mono uppercase text-[#94A3B8]">Time Big-O</p>
                <p className="text-sm font-bold font-mono text-[#ff007f] mt-1">
                  {persona.complexity.time}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#050508]/85 border border-white/10">
                <p className="text-[10px] font-mono uppercase text-[#94A3B8]">Space Big-O</p>
                <p className="text-sm font-bold font-mono text-[#a855f7] mt-1">
                  {persona.complexity.space}
                </p>
              </div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[11px] font-mono text-[#F59E0B] text-center">
              {persona.complexity.verdict}
            </div>

            {/* Edge-Case Coverage Checklist */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8]">
                  Edge-Case Coverage
                </p>
                <span className="text-xs font-mono font-bold text-white">
                  {verifiedCount}/{edgeCases.length}
                </span>
              </div>
              <div className="space-y-2">
                {edgeCases.map((ec) => (
                  <button
                    key={ec.id}
                    type="button"
                    onClick={() => toggleEdgeCase(ec.id)}
                    className={`w-full text-left p-2.5 rounded-xl border flex items-start gap-2.5 text-xs transition-all cursor-pointer ${
                      ec.verified
                        ? "bg-[#ff007f]/10 border-[#ff007f]/35 text-white"
                        : "bg-white/[0.02] border-white/10 text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {ec.verified ? (
                      <CheckCircle2 className="w-4 h-4 text-[#ff007f] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                    )}
                    <span>{ec.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2026–2030 Hiring Rubric Checks */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8] mb-3">
                2026–2030 Hiring Rubric
              </p>
              <div className="space-y-3">
                {persona.rubric.map((r) => (
                  <div key={r.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#CBD5E1]">{r.label}</span>
                      <span className="font-mono font-bold text-[#a855f7]">{r.score}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        key={`${persona.id}-${r.label}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: r.score / 100 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        style={{ originX: 0 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#ff007f] to-[#a855f7]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-[#94A3B8]">
            <Sparkles className="w-3.5 h-3.5 text-[#ff007f] shrink-0" />
            <span>Rubric dynamically calibrated to {persona.companyTag} bar.</span>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
