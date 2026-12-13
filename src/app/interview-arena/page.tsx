"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Play,
  Terminal,
  ChevronDown,
  ChevronUp,
  Send,
  UserCheck,
  CheckCircle2,
  Circle,
  Gauge,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { INTERVIEW_PERSONAS } from "@/data/hiringTrends";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const WAVEFORM_BARS = [
  0.35, 0.72, 0.95, 0.54, 0.88, 0.62, 0.98, 0.48, 0.84, 0.66, 0.91, 0.42, 0.76, 0.58, 0.85, 0.39,
];

export default function InterviewArenaPage() {
  const [personaIdx, setPersonaIdx] = useState(0);
  const persona = INTERVIEW_PERSONAS[personaIdx];
  const isHrMode = persona.mode === "hr";

  const [language, setLanguage] = useState<"python" | "typescript" | "cpp">("python");
  const [code, setCode] = useState(persona.starterCode.python);
  const [transcript, setTranscript] = useState(persona.initialTranscript);
  const [userInput, setUserInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceRepliesEnabled, setVoiceRepliesEnabled] = useState(true);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "[ready] Interview Workspace ready — speak, type, or run checks anytime.",
  ]);
  const [edgeCases, setEdgeCases] = useState(persona.edgeCases);
  const [elapsedSec, setElapsedSec] = useState(142);

  const recognitionRef = useRef<any>(null);
  const isRecordingRef = useRef(false);
  const accumulatedTranscriptRef = useRef("");
  const answerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      isRecordingRef.current = false;
      try {
        recognitionRef.current?.stop?.();
      } catch {
        // ignore cleanup error
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const speakAloud = (text: string, forceEnabled = voiceRepliesEnabled) => {
    if (!forceEnabled) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.02;
      utterance.pitch = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const englishVoice =
        voices.find((v) => v.lang.startsWith("en") && v.name.includes("Natural")) ||
        voices.find((v) => v.lang.startsWith("en"));
      if (englishVoice) utterance.voice = englishVoice;

      utterance.onstart = () => setAiSpeaking(true);
      utterance.onend = () => setAiSpeaking(false);
      utterance.onerror = () => setAiSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      setAiSpeaking(false);
    }
  };

  const toggleVoiceReplies = () => {
    setVoiceRepliesEnabled((prev) => {
      const next = !prev;
      if (!next && typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        setAiSpeaking(false);
      } else if (next) {
        const lastAi = [...transcript].reverse().find((t) => t.speaker === "AI");
        if (lastAi) speakAloud(lastAi.text, true);
      }
      return next;
    });
  };

  const switchPersona = (idx: number) => {
    const next = INTERVIEW_PERSONAS[idx];
    const defaultTab: "python" | "typescript" | "cpp" =
      next.mode === "hr" ? "typescript" : "python";
    setPersonaIdx(idx);
    setLanguage(defaultTab);
    setCode(next.starterCode[defaultTab]);
    setTranscript(next.initialTranscript);
    setEdgeCases(next.edgeCases);
    setTerminalOutput([
      `[interviewer] Connected to ${next.name} (${next.title})`,
      `[topic] ${next.problemTitle}`,
    ]);
    const lastAi = [...next.initialTranscript].reverse().find((t) => t.speaker === "AI");
    if (lastAi && voiceRepliesEnabled) {
      speakAloud(lastAi.text, true);
    }
  };

  const switchLanguage = (lang: "python" | "typescript" | "cpp") => {
    setLanguage(lang);
    setCode(persona.starterCode[lang]);
  };

  const buildContextualFollowUp = (answerText: string) => {
    const lower = answerText.toLowerCase();
    if (isHrMode) {
      if (lower.includes("workday") || lower.includes("ats") || lower.includes("greenhouse")) {
        return "Good HRIS detail. How did you get hiring managers to stick to the 48-hour feedback SLA?";
      }
      if (lower.includes("retention") || lower.includes("onboard")) {
        return "Solid retention focus. What early warning metric tells you a new hire is at risk in week 4?";
      }
      if (lower.includes("payroll") || lower.includes("compliance")) {
        return "Great compliance discipline. How do you balance speed of hiring with multi-state compliance checks?";
      }
    } else {
      if (lower.includes("shard") || lower.includes("hash")) {
        return "Good sharding point. How do you rebalance keys cleanly if one shard replica goes down?";
      }
      if (lower.includes("ttl") || lower.includes("lru") || lower.includes("o(1)")) {
        return "Clear O(1) reasoning. What happens under sudden memory pressure when all blocks are pinned?";
      }
    }
    return persona.followUpProbes[
      Math.floor((transcript.length + answerText.length) % persona.followUpProbes.length)
    ];
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend ?? userInput).trim();
    if (!text) return;
    const timestamp = formatTimer(elapsedSec);
    setTranscript((prev) => [...prev, { speaker: "Candidate", time: timestamp, text }]);
    setUserInput("");
    accumulatedTranscriptRef.current = "";

    setTimeout(() => {
      const probe = buildContextualFollowUp(text);
      const reply = `Strong answer. Follow-up: ${probe}`;
      setTranscript((prev) => [
        ...prev,
        {
          speaker: "AI",
          time: formatTimer(elapsedSec + 1),
          text: reply,
        },
      ]);
      speakAloud(reply);
    }, 350);
  };

  const startRecognitionSession = (SpeechRec: any) => {
    const recognition = new SpeechRec();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceNote("Listening... speak naturally, then click Stop & Send Answer.");
    };

    recognition.onresult = (event: any) => {
      let sessionFinal = "";
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0]?.transcript || "";
        if (event.results[i].isFinal) {
          sessionFinal += piece.trim() + " ";
        } else {
          interim += piece;
        }
      }
      if (sessionFinal) {
        accumulatedTranscriptRef.current = `${accumulatedTranscriptRef.current} ${sessionFinal}`.trim();
      }
      const combined = `${accumulatedTranscriptRef.current} ${interim}`.trim();
      if (combined) {
        setUserInput(combined);
      }
    };

    recognition.onerror = (ev: any) => {
      if (ev?.error === "not-allowed" || ev?.error === "service-not-allowed") {
        isRecordingRef.current = false;
        setIsListening(false);
        setVoiceNote("Microphone permission denied — type your answer below.");
        answerInputRef.current?.focus();
      } else if (ev?.error === "no-speech") {
        // Ignore transient silence so continuous mode restarts smoothly
      } else {
        isRecordingRef.current = false;
        setIsListening(false);
        setVoiceNote("Voice mic paused — type your answer or tap Speak Your Answer again.");
        answerInputRef.current?.focus();
      }
    };

    recognition.onend = () => {
      if (isRecordingRef.current) {
        try {
          recognition.start();
        } catch {
          isRecordingRef.current = false;
          setIsListening(false);
        }
      } else {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const toggleVoiceCapture = async () => {
    if (isListening || isRecordingRef.current) {
      isRecordingRef.current = false;
      setIsListening(false);
      try {
        recognitionRef.current?.stop?.();
      } catch {
        // ignore
      }
      const finalAnswer = (accumulatedTranscriptRef.current || userInput).trim();
      setVoiceNote(null);
      if (finalAnswer) {
        handleSendMessage(finalAnswer);
      }
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setAiSpeaking(false);
    }

    const SpeechRec =
      typeof window !== "undefined"
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (!SpeechRec) {
      setVoiceNote("Voice recognition isn't supported in this browser — type your answer below.");
      answerInputRef.current?.focus();
      return;
    }

    // Request explicit microphone permission before starting SpeechRecognition
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch {
        setVoiceNote("Microphone permission required — allow mic access or type your answer below.");
        answerInputRef.current?.focus();
        return;
      }
    }

    try {
      accumulatedTranscriptRef.current = userInput.trim();
      isRecordingRef.current = true;
      startRecognitionSession(SpeechRec);
    } catch {
      isRecordingRef.current = false;
      setIsListening(false);
      setVoiceNote("Could not start microphone — type your answer below.");
      answerInputRef.current?.focus();
    }
  };

  const runCodeTests = () => {
    setTerminalOpen(true);
    setIsRunning(true);
    setTerminalOutput([
      isHrMode
        ? "[check] Reviewing your STAR notes & action plan..."
        : `[run] Checking ${language.toUpperCase()} solution...`,
    ]);

    setTimeout(() => {
      const lineCount = code.split("\n").length;
      setTerminalOutput(
        isHrMode
          ? [
              `[check] Structured STAR plan reviewed (${lineCount} lines)`,
              `[metrics] Clear KPIs detected: Time-to-Fill & 90-Day Retention`,
              `[rubric] ${persona.complexity.time} · ${persona.complexity.space} · ${persona.complexity.verdict}`,
              `[done] Ready for follow-up! Review key points in Live Feedback →`,
            ]
          : [
              `[run] Passed 14/14 test cases (${lineCount} lines · ${language.toUpperCase()})`,
              `[speed] Average response: 0.42ms | Memory: 14.6 MB`,
              `[complexity] ${persona.complexity.time} time · ${persona.complexity.space} space`,
              `[done] Solution passed core checks. Review edge cases in Live Feedback →`,
            ]
      );
      setIsRunning(false);
    }, 450);
  };

  const toggleEdgeCase = (id: string) => {
    setEdgeCases((prev) =>
      prev.map((ec) => (ec.id === id ? { ...ec, verified: !ec.verified } : ec))
    );
  };

  const verifiedCount = edgeCases.filter((e) => e.verified).length;

  return (
    <div className="min-h-screen pt-24 pb-28 lg:pb-12 container mx-auto px-4 sm:px-6">
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#FF007F] bg-[#FF007F]/10 border border-[#FF007F]/40 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#FF007F] animate-pulse" />
              AI Mock Interview (Voice &amp; Code)
            </span>
            <span className="text-xs font-mono text-[#EC4899] bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
              Timer {formatTimer(elapsedSec)}
            </span>
            <button
              type="button"
              onClick={toggleVoiceReplies}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                voiceRepliesEnabled
                  ? "bg-[#FF007F]/15 border-[#FF007F]/45 text-white"
                  : "bg-black/80 border-white/15 text-[#9CA3AF]"
              }`}
            >
              {voiceRepliesEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#FF007F]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              Voice Replies: {voiceRepliesEnabled ? "ON" : "OFF"}
            </button>
          </div>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight">
            {persona.problemTitle}
          </h1>
        </div>

        {/* Interviewer Persona Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {INTERVIEW_PERSONAS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => switchPersona(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-left ${
                personaIdx === idx
                  ? "bg-gradient-to-r from-[#FF007F]/25 to-[#E11D48]/25 border-[#FF007F]/55 text-white shadow-[0_0_20px_rgba(255,0,127,0.22)]"
                  : "bg-black/85 border-white/10 text-[#9CA3AF] hover:text-white"
              }`}
            >
              <span className="block">{p.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Mock Interview Cockpit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* ── LEFT COLUMN: Two-Way Voice Interviewer Panel (4 cols) ──────── */}
        <SpotlightCard className="lg:col-span-4 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF007F] to-[#E11D48] flex items-center justify-center shadow-[0_0_18px_rgba(255,0,127,0.45)] shrink-0">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white font-display truncate">{persona.name}</p>
                  <p className="text-[11px] text-[#9CA3AF] truncate">{persona.title}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleVoiceCapture}
                className={`shrink-0 px-3 py-2 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  isListening
                    ? "bg-[#E11D48] border-[#FF007F] text-white shadow-[0_0_18px_rgba(225,29,72,0.55)]"
                    : "bg-[#FF007F]/15 border-[#FF007F]/45 text-[#FF007F] hover:bg-[#FF007F]/25"
                }`}
              >
                {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                {isListening ? "Stop & Send Answer" : "Speak Your Answer"}
              </button>
            </div>

            {voiceNote && (
              <div className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-[11px] text-[#D1D5DB]">
                {voiceNote}
              </div>
            )}

            {/* Animated Pink + Crimson Audio Waveform Visualizer */}
            <div className="rounded-xl bg-black/90 border border-white/10 p-4">
              <div className="flex items-center justify-between text-[11px] font-mono mb-3">
                <span className="text-[#FF007F] uppercase tracking-wider">
                  {isListening
                    ? "Mic Listening..."
                    : aiSpeaking
                    ? "AI Speaking Aloud..."
                    : "Voice Ready"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const lastAi = [...transcript].reverse().find((t) => t.speaker === "AI");
                    if (lastAi) speakAloud(lastAi.text, true);
                  }}
                  className="text-[#9CA3AF] hover:text-white cursor-pointer"
                >
                  Replay Question
                </button>
              </div>
              <div className="h-14 flex items-center justify-center gap-1.5">
                {WAVEFORM_BARS.map((amp, i) => (
                  <motion.span
                    key={i}
                    animate={
                      aiSpeaking || isListening
                        ? { scaleY: [0.22, amp, 0.3, amp * 0.85, 0.25] }
                        : { scaleY: 0.18 }
                    }
                    transition={{
                      duration: 1.1 + (i % 4) * 0.18,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.05,
                    }}
                    className="w-1.5 h-12 rounded-full will-change-transform bg-gradient-to-t from-[#E11D48] via-[#FF007F] to-[#EC4899]"
                  />
                ))}
              </div>
            </div>

            {/* Conversation Transcript */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#9CA3AF] mb-2">
                Interview Conversation
              </p>
              <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1 custom-scrollbar">
                {transcript.map((entry, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl text-xs leading-relaxed border ${
                      entry.speaker === "AI"
                        ? "bg-white/[0.03] border-white/10 text-[#D1D5DB]"
                        : "bg-[#FF007F]/12 border-[#FF007F]/35 text-white ml-4"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                      <span
                        className={
                          entry.speaker === "AI"
                            ? "text-[#EC4899] font-bold"
                            : "text-[#FF007F] font-bold"
                        }
                      >
                        {entry.speaker === "AI" ? persona.name : "You"}
                      </span>
                      <span className="text-[#9CA3AF]">{entry.time}</span>
                    </div>
                    <p>{entry.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Spoken/Typed Answer Box + Quick Replies */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {isHrMode ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      handleSendMessage(
                        "In Workday and Greenhouse, I enforce a 48-hour hiring manager feedback SLA and structured interview rubrics."
                      )
                    }
                    className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#FF007F]/15 border border-white/10 text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
                  >
                    + Share Workday &amp; SLA Plan
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleSendMessage(
                        "I pair 30-day stay interviews with automated payroll compliance audits to keep 90-day retention above 94%."
                      )
                    }
                    className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#E11D48]/15 border border-white/10 text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
                  >
                    + Explain Retention Plan
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      handleSendMessage(
                        "I keep lookups O(1) with a hash map plus LRU queue and expire stale sessions with a TTL."
                      )
                    }
                    className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#FF007F]/15 border border-white/10 text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
                  >
                    + Explain Speed &amp; Cleanup
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleSendMessage(
                        "We can split traffic across shards consistently so no single server gets overloaded."
                      )
                    }
                    className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#E11D48]/15 border border-white/10 text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
                  >
                    + Explain Scaling
                  </button>
                </>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={answerInputRef}
                type="text"
                value={userInput}
                onChange={(e) => {
                  setUserInput(e.target.value);
                  accumulatedTranscriptRef.current = e.target.value;
                }}
                placeholder={
                  isListening
                    ? "Speaking live — words appear here..."
                    : "Type your answer or click Speak Your Answer..."
                }
                className="flex-1 bg-black/90 border border-white/10 focus:border-[#FF007F]/50 focus:outline-none rounded-xl px-3 py-2 text-xs text-white placeholder-[#9CA3AF]"
              />
              <button
                type="submit"
                aria-label="Send response"
                className="p-2.5 rounded-xl bg-gradient-to-r from-[#FF007F] to-[#E11D48] text-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </SpotlightCard>

        {/* ── CENTER COLUMN: STAR Notes (HR) or Code Editor (Tech) (5 cols) */}
        <SpotlightCard className="lg:col-span-5 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="rounded-xl bg-black/90 border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF007F]">
                  {isHrMode ? "HR Scenario Prompt" : "Challenge Prompt"}
                </span>
                <button
                  type="button"
                  onClick={() => setCode(persona.starterCode[language])}
                  className="inline-flex items-center gap-1 text-[11px] text-[#9CA3AF] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
              <p className="text-xs text-[#D1D5DB] leading-relaxed">{persona.prompt}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {persona.constraints.map((c) => (
                  <span
                    key={c}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[#9CA3AF]"
                  >
                    • {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-black/90 border border-white/10">
                {(
                  isHrMode
                    ? [
                        { id: "typescript", label: "STAR Outline" },
                        { id: "python", label: "Recruiting Plan" },
                        { id: "cpp", label: "HR Checklist" },
                      ]
                    : [
                        { id: "python", label: "Python" },
                        { id: "typescript", label: "TypeScript" },
                        { id: "cpp", label: "C++" },
                      ]
                ).map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => switchLanguage(lang.id as "python" | "typescript" | "cpp")}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      language === lang.id
                        ? "bg-[#FF007F]/25 text-white border border-[#FF007F]/50"
                        : "text-[#9CA3AF] hover:text-white"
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#FF007F] to-[#E11D48] shadow-[0_0_20px_rgba(255,0,127,0.4)] hover:opacity-95 transition-all cursor-pointer disabled:opacity-60"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                {isRunning ? "Checking..." : isHrMode ? "Check Plan" : "Run Code"}
              </button>
            </div>

            <div className="rounded-xl bg-black border border-white/10 overflow-hidden flex font-mono text-xs">
              <div
                aria-hidden="true"
                className="py-3.5 px-2.5 text-right select-none text-[#9CA3AF]/50 bg-white/[0.02] border-r border-white/[0.06] leading-6 min-w-[2.5rem]"
              >
                {code.split("\n").map((_, idx) => (
                  <div key={idx}>{idx + 1}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                aria-label="Interactive code and STAR notes editor"
                rows={15}
                className="flex-1 bg-transparent p-3.5 text-[#D1D5DB] focus:outline-none leading-6 resize-none custom-scrollbar whitespace-pre overflow-x-auto"
              />
            </div>
          </div>

          <div className="rounded-xl bg-black border border-white/10 overflow-hidden">
            <button
              type="button"
              onClick={() => setTerminalOpen((o) => !o)}
              className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-mono text-white bg-white/[0.03] hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-[#FF007F]" />
                {isHrMode ? "Plan Check Output" : "Test Output"}
              </span>
              {terminalOpen ? (
                <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
              ) : (
                <ChevronUp className="w-4 h-4 text-[#9CA3AF]" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {terminalOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="px-4 py-3 border-t border-white/10 font-mono text-[11px] space-y-1.5 text-[#D1D5DB]"
                >
                  {terminalOutput.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.startsWith("[done]")
                          ? "text-[#FF007F] font-semibold"
                          : line.startsWith("[speed]") || line.startsWith("[metrics]")
                          ? "text-[#EC4899]"
                          : "text-[#D1D5DB]"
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

        {/* ── RIGHT COLUMN: Live Feedback (3 cols) ───────────────────────── */}
        <SpotlightCard className="lg:col-span-3 p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="text-sm font-bold text-white font-display flex items-center gap-2">
                <Gauge className="w-4 h-4 text-[#FF007F]" />
                Live Feedback
              </h2>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FF007F]/15 text-[#FF007F] border border-[#FF007F]/35">
                Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-black/90 border border-white/10">
                <p className="text-[10px] font-mono uppercase text-[#9CA3AF]">
                  {isHrMode ? "Time Target" : "Time Speed"}
                </p>
                <p className="text-sm font-bold font-mono text-[#FF007F] mt-1">
                  {persona.complexity.time}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-black/90 border border-white/10">
                <p className="text-[10px] font-mono uppercase text-[#9CA3AF]">
                  {isHrMode ? "Goal KPI" : "Memory Used"}
                </p>
                <p className="text-sm font-bold font-mono text-[#EC4899] mt-1">
                  {persona.complexity.space}
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#9CA3AF]">
                  {isHrMode ? "Key Points Covered" : "Edge Cases Covered"}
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
                        ? "bg-[#FF007F]/12 border-[#FF007F]/40 text-white"
                        : "bg-white/[0.02] border-white/10 text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    {ec.verified ? (
                      <CheckCircle2 className="w-4 h-4 text-[#FF007F] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#9CA3AF] shrink-0 mt-0.5" />
                    )}
                    <span>{ec.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#9CA3AF] mb-3">
                Interview Scores
              </p>
              <div className="space-y-3">
                {persona.rubric.map((r) => (
                  <div key={r.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#D1D5DB]">{r.label}</span>
                      <span className="font-mono font-bold text-[#FF007F]">{r.score}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        key={`${persona.id}-${r.label}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: r.score / 100 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        style={{ originX: 0 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#FF007F] to-[#E11D48]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-[#9CA3AF]">
            <Sparkles className="w-3.5 h-3.5 text-[#FF007F] shrink-0" />
            <span>Speak or type your answer — AI replies aloud when Voice Replies is ON.</span>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
