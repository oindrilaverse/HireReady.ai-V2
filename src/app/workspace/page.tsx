"use client";

import { useState, useRef, useMemo, type DragEvent } from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  ScanLine,
  Check,
  Copy,
  Sparkles,
  Plus,
  FileCode2,
  Cpu,
  SlidersHorizontal,
  ArrowUpRight,
  Zap,
  FileEdit,
} from "lucide-react";
import { RESUME_PRESETS, type ResumePreset } from "@/data/hiringTrends";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useCareerStore } from "@/store/careerStore";
import {
  DOMAIN_OPTIONS,
  computeContentHash,
  runHeuristicAnalysis,
  type UniversalAnalysisResult,
} from "@/lib/universalAnalyzer";

// In-memory SHA-256 analysis cache for instant 0ms tab switches and repeat runs
const memoryAnalysisCache = new Map<string, UniversalAnalysisResult>();

function presetToResumeText(preset: ResumePreset): string {
  return [
    preset.candidateName,
    preset.headline,
    ...preset.resumeLines.map((l) => `${l.section}: ${l.text}`),
  ].join("\n\n");
}

function presetToResult(preset: ResumePreset): UniversalAnalysisResult {
  const domain =
    preset.id === "pm-saas"
      ? "Product Management"
      : preset.id === "finance-strategy"
      ? "Finance & Consulting"
      : "Software & AI Engineering";

  return {
    detectedDomain: domain,
    matchScore: preset.matchScore,
    summary: `Aligned ${preset.candidateName} profile against ${preset.jdTitle}.`,
    matchedKeywords: preset.skills.map((s) => ({
      keyword: s.name,
      confidence: s.confidence,
    })),
    missingKeywords: preset.missingKeywords.map((m) => ({
      keyword: m.keyword,
      impactDelta: m.impactDelta,
      rewriteBullet: m.latexInjection
        .replace(/\\resumeItem\{|\}$/g, "")
        .replace(/\\textbf\{([^}]*)\}/g, "$1")
        .replace(/\\%/g, "%")
        .replace(/\\\$/g, "$")
        .replace(/\\&/g, "&"),
      latexBullet: m.latexInjection,
    })),
    criteria: preset.criteria,
    rewrites: preset.latexRewrites.map((r) => ({
      before: r.before,
      improved: r.latex
        .replace(/\\resumeItem\{|\}$/g, "")
        .replace(/\\textbf\{([^}]*)\}/g, "$1")
        .replace(/\\%/g, "%")
        .replace(/\\\$/g, "$")
        .replace(/\\&/g, "&"),
      latex: r.latex,
      gain: r.gain,
    })),
    source: "heuristic-fast",
    latencyMs: 0,
  };
}

function highlightLine(text: string, targets: string[]) {
  if (!targets.length) return <span>{text}</span>;
  const escaped = targets
    .filter((s) => s.length > 1)
    .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!escaped.length) return <span>{text}</span>;

  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) => {
    const isHit = targets.some((t) => t.toLowerCase() === part.toLowerCase());
    if (!isHit) return <span key={i}>{part}</span>;
    return (
      <span
        key={i}
        className="px-1.5 py-0.5 mx-0.5 rounded bg-[#ff007f]/20 border border-[#ff007f]/45 text-white font-semibold shadow-[0_0_12px_rgba(255,0,127,0.25)]"
      >
        {part}
      </span>
    );
  });
}

export default function WorkspacePage() {
  const { setResumeText: storeSetResumeText } = useCareerStore();
  const [presetIndex, setPresetIndex] = useState(0);
  const currentPreset = RESUME_PRESETS[presetIndex];

  const [resumeDraft, setResumeDraft] = useState(() => presetToResumeText(RESUME_PRESETS[0]));
  const [customJd, setCustomJd] = useState(() => RESUME_PRESETS[0].jdSummary);
  const [domainOverride, setDomainOverride] = useState<string>("Auto-Detect");
  const [analysis, setAnalysis] = useState<UniversalAnalysisResult>(() =>
    presetToResult(RESUME_PRESETS[0])
  );
  const [editResumeMode, setEditResumeMode] = useState(false);
  const [bulletFormat, setBulletFormat] = useState<"executive" | "latex">("executive");

  const [injectedKeywords, setInjectedKeywords] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanCycle, setScanCycle] = useState(1);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [cacheStatus, setCacheStatus] = useState<string>("Preset Loaded");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const runUniversalMatch = async (
    textToAnalyze = resumeDraft,
    jdToAnalyze = customJd,
    override = domainOverride,
    uploadedFile?: File
  ) => {
    setIsScanning(true);
    setScanCycle((c) => c + 1);

    const hashKey = await computeContentHash(
      `${textToAnalyze.trim()}::${jdToAnalyze.trim()}::${override}`
    );

    // 1. Check 0ms in-memory + sessionStorage cache (unless uploading raw binary PDF/DOCX)
    if (!uploadedFile) {
      const memHit = memoryAnalysisCache.get(hashKey);
      if (memHit) {
        setAnalysis(memHit);
        setCacheStatus(`0ms Cache Hit · ${memHit.detectedDomain}`);
        setIsScanning(false);
        return;
      }

      try {
        const stored = sessionStorage.getItem(`hr-match-${hashKey}`);
        if (stored) {
          const parsed = JSON.parse(stored) as UniversalAnalysisResult;
          memoryAnalysisCache.set(hashKey, parsed);
          setAnalysis(parsed);
          setCacheStatus(`0ms Session Hit · ${parsed.detectedDomain}`);
          setIsScanning(false);
          return;
        }
      } catch {
        // ignore storage errors
      }
    }

    // 2. Progressive reveal: instant preliminary heuristic scan at 0ms
    const prelim = runHeuristicAnalysis(textToAnalyze, jdToAnalyze, override);
    setAnalysis(prelim);
    setCacheStatus(`Preliminary Scan (${prelim.latencyMs}ms) · Refining...`);

    // 3. Call fast Next.js /api/analyze endpoint with 16s timeout guard
    const controller = new AbortController();
    const abortTimer = setTimeout(() => controller.abort(), 16000);

    try {
      let res: Response;
      if (uploadedFile) {
        const formData = new FormData();
        formData.append("file", uploadedFile);
        formData.append("jdText", jdToAnalyze);
        formData.append("domainOverride", override);
        res = await fetch("/api/analyze", {
          method: "POST",
          body: formData,
          signal: controller.signal,
        });
      } else {
        res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            resumeText: textToAnalyze,
            jdText: jdToAnalyze,
            domainOverride: override,
          }),
        });
      }

      if (res.ok) {
        const envelope = await res.json();
        if (envelope?.rawText && uploadedFile) {
          setResumeDraft(envelope.rawText);
          storeSetResumeText(envelope.rawText);
        }
        if (envelope?.data) {
          const finalResult = envelope.data as UniversalAnalysisResult;
          setAnalysis(finalResult);
          const finalHash = envelope?.rawText
            ? await computeContentHash(`${envelope.rawText.trim()}::${jdToAnalyze.trim()}::${override}`)
            : hashKey;
          memoryAnalysisCache.set(finalHash, finalResult);
          try {
            sessionStorage.setItem(`hr-match-${finalHash}`, JSON.stringify(finalResult));
          } catch {
            // ignore quota errors
          }
          setCacheStatus(
            `${finalResult.source === "gemini-2.5-flash" ? "Gemini Flash" : "Fast Heuristic"} · ${finalResult.latencyMs}ms`
          );
        }
      }
    } catch {
      setCacheStatus(`Fast Heuristic Fallback · ${prelim.latencyMs}ms`);
    } finally {
      clearTimeout(abortTimer);
      setIsScanning(false);
    }
  };

  const handleSelectPreset = (idx: number) => {
    const next = RESUME_PRESETS[idx];
    setPresetIndex(idx);
    const nextText = presetToResumeText(next);
    setResumeDraft(nextText);
    setCustomJd(next.jdSummary);
    setDomainOverride("Auto-Detect");
    setInjectedKeywords([]);
    setUploadedFileName(null);
    setEditResumeMode(false);
    setAnalysis(presetToResult(next));
    setCacheStatus("Preset Loaded (0ms)");
    setScanCycle((c) => c + 1);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard permissions in headless mode
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const toggleInjectKeyword = (keyword: string) => {
    setInjectedKeywords((prev) =>
      prev.includes(keyword) ? prev.filter((k) => k !== keyword) : [...prev, keyword]
    );
  };

  const processFile = async (file: File) => {
    setUploadedFileName(file.name);
    setInjectedKeywords([]);
    let localText = resumeDraft;
    if (file.name.toLowerCase().endsWith(".txt") || file.type === "text/plain") {
      localText = await file.text();
      setResumeDraft(localText);
      storeSetResumeText(localText);
    }
    await runUniversalMatch(localText, customJd, domainOverride, file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const bonusPoints = analysis.missingKeywords
    .filter((m) => injectedKeywords.includes(m.keyword))
    .reduce((acc, m) => acc + m.impactDelta, 0);
  const computedMatchScore = Math.min(99, Math.max(45, analysis.matchScore + bonusPoints));

  const highlightTargets = useMemo(
    () => [
      ...analysis.matchedKeywords.map((k) => k.keyword),
      ...injectedKeywords,
    ],
    [analysis.matchedKeywords, injectedKeywords]
  );

  const resumeParagraphs = useMemo(
    () =>
      resumeDraft
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .slice(0, 8),
    [resumeDraft]
  );

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - computedMatchScore / 100);

  return (
    <div className="min-h-screen pt-24 pb-28 lg:pb-16 container mx-auto px-4 sm:px-6">
      {/* Studio Header */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#ff007f] bg-[#ff007f]/10 border border-[#ff007f]/30 px-3 py-1 rounded-full">
              <Cpu className="w-3.5 h-3.5" />
              Universal AI Workspace
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/30 px-3 py-1 rounded-full">
              <Zap className="w-3 h-3" />
              Domain: {analysis.detectedDomain}
            </span>
            <span className="text-[11px] font-mono text-[#94A3B8]">{cacheStatus}</span>
          </div>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Universal Resume Parser &amp; JD Alignment
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Auto-adapts to Software/AI, Product, Data, Finance, Marketing, and Operations roles with instant SHA-256 caching.
          </p>
        </div>

        {/* Quick-Start Multi-Domain Profile Presets */}
        <div className="flex flex-wrap items-center gap-2">
          {RESUME_PRESETS.map((preset, idx) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(idx)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                presetIndex === idx && !uploadedFileName
                  ? "bg-gradient-to-r from-[#ff007f]/25 to-[#a855f7]/25 border-[#ff007f]/50 text-white shadow-[0_0_20px_rgba(255,0,127,0.25)]"
                  : "bg-[#090A0F]/75 border-white/10 text-[#94A3B8] hover:text-white hover:border-white/25"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split-Pane Dark Glass Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── LEFT PANE: Semantic Resume Parser ──────────────────────────── */}
        <SpotlightCard className="lg:col-span-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <ScanLine className="w-4 h-4 text-[#ff007f]" />
                Semantic Resume Parser
              </h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                {uploadedFileName
                  ? `Parsed artifact: ${uploadedFileName}`
                  : `${currentPreset.candidateName} · ${analysis.detectedDomain}`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditResumeMode((m) => !m)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/15 text-[#CBD5E1] hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileEdit className="w-3.5 h-3.5 text-[#a855f7]" />
                {editResumeMode ? "Preview Scan" : "Paste Resume"}
              </button>
              <button
                type="button"
                onClick={() => runUniversalMatch()}
                disabled={isScanning}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#ff007f] to-[#a855f7] text-white shadow-[0_0_16px_rgba(255,0,127,0.35)] hover:opacity-95 transition-all cursor-pointer disabled:opacity-60"
              >
                {isScanning ? "Scanning..." : "Run Match"}
              </button>
            </div>
          </div>

          {/* Drag & Drop Upload Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`mb-5 rounded-xl border border-dashed p-4 text-center cursor-pointer transition-all ${
              isDragging
                ? "border-[#ff007f] bg-[#ff007f]/10"
                : "border-white/15 bg-white/[0.02] hover:border-[#ff007f]/45 hover:bg-white/[0.04]"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) processFile(file);
              }}
            />
            <div className="flex items-center justify-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#ff007f]/20 to-[#a855f7]/20 border border-[#ff007f]/30 flex items-center justify-center">
                <UploadCloud className="w-4 h-4 text-[#ff007f]" />
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-white">
                  Drop PDF / DOCX / TXT resume or click to inspect
                </p>
                <p className="text-[11px] text-[#94A3B8]">
                  Sub-3s multi-domain extraction with SHA-256 instant repeat caching
                </p>
              </div>
            </div>
          </div>

          {/* Resume Document Canvas OR Custom Text Editor */}
          {editResumeMode ? (
            <div className="space-y-3">
              <textarea
                value={resumeDraft}
                onChange={(e) => setResumeDraft(e.target.value)}
                rows={13}
                aria-label="Paste custom resume text"
                placeholder="Paste any resume text (SDE, Product Manager, Data Science, Finance, Marketing, Operations)..."
                className="w-full rounded-xl bg-[#050508]/90 border border-white/15 focus:border-[#ff007f]/60 focus:outline-none p-4 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed custom-scrollbar"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setEditResumeMode(false);
                    runUniversalMatch(resumeDraft, customJd, domainOverride);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#ff007f] to-[#a855f7] text-white cursor-pointer"
                >
                  Save &amp; Run Universal Scan
                </button>
              </div>
            </div>
          ) : (
            <div className="relative rounded-xl bg-[#050508]/90 border border-white/10 p-5 overflow-hidden">
              <motion.div
                key={scanCycle}
                aria-hidden="true"
                initial={{ y: "-10%" }}
                animate={{ y: ["0%", "95%", "0%"] }}
                transition={{
                  duration: isScanning ? 1.0 : 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-16 z-20 will-change-transform"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 0%, rgba(255,0,127,0.12) 48%, rgba(255,0,127,0.85) 50%, rgba(168,85,247,0.18) 54%, transparent 100%)",
                }}
              />

              <div className="relative z-10 space-y-3">
                <div className="pb-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white font-display">
                    Extracted Document AST
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#a855f7]/15 border border-[#a855f7]/35 text-[#a855f7]">
                    {analysis.detectedDomain}
                  </span>
                </div>

                {resumeParagraphs.map((para, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-white/[0.025] border border-white/[0.06]"
                  >
                    <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      {highlightLine(para, highlightTargets)}
                    </p>
                  </div>
                ))}

                {injectedKeywords.length > 0 && (
                  <div className="p-3 rounded-lg bg-[#ff007f]/10 border border-[#ff007f]/35 space-y-1.5">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#ff007f]">
                      + Staged Skill Injections
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {injectedKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#ff007f]/20 text-white border border-[#ff007f]/40"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Extracted Signal Matrix */}
          <div className="mt-5">
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8] mb-3">
              Matched Domain Signals ({analysis.matchedKeywords.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.matchedKeywords.map((skill) => (
                <div
                  key={skill.keyword}
                  className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 flex items-center gap-2 text-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff007f]" />
                  <span className="text-white font-medium">{skill.keyword}</span>
                  <span className="font-mono text-[11px] text-[#a855f7]">{skill.confidence}%</span>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* ── RIGHT PANE: Universal Job Description Alignment ────────────── */}
        <div className="lg:col-span-6 space-y-6">
          <SpotlightCard className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Spring-Animated Circular Match Gauge */}
              <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                  <defs>
                    <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff007f" />
                      <stop offset="55%" stopColor="#EC4899" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="10"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="url(#gaugeGrad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: strokeOffset }}
                    transition={{ type: "spring", stiffness: 75, damping: 16 }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <AnimatedCounter
                    value={computedMatchScore}
                    suffix="%"
                    className="text-3xl font-black font-display text-white"
                  />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#ff007f]">
                    Match Score
                  </span>
                </div>
              </div>

              {/* Target JD & Domain Track Selector */}
              <div className="flex-1 w-full space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
                    Target Job Description
                  </span>
                  <select
                    aria-label="Target Domain Track"
                    value={domainOverride}
                    onChange={(e) => {
                      const nextDomain = e.target.value;
                      setDomainOverride(nextDomain);
                      runUniversalMatch(resumeDraft, customJd, nextDomain);
                    }}
                    className="bg-[#050508]/90 border border-white/15 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white focus:border-[#ff007f] focus:outline-none cursor-pointer"
                  >
                    {DOMAIN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  value={customJd}
                  onChange={(e) => setCustomJd(e.target.value)}
                  rows={3}
                  aria-label="Target Job Description"
                  placeholder="Paste any Job Description (Engineering, PM, Finance, Data, Marketing, Operations)..."
                  className="w-full rounded-xl bg-[#050508]/85 border border-white/10 focus:border-[#ff007f]/50 focus:outline-none p-3 text-xs text-[#CBD5E1] leading-relaxed resize-none custom-scrollbar"
                />

                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-[#94A3B8] truncate">{analysis.summary}</p>
                  <button
                    type="button"
                    onClick={() => runUniversalMatch(resumeDraft, customJd, domainOverride)}
                    className="shrink-0 px-3 py-1 rounded-lg bg-[#ff007f]/15 hover:bg-[#ff007f]/25 border border-[#ff007f]/40 text-[11px] font-bold text-[#ff007f] cursor-pointer"
                  >
                    Analyze JD
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Keyword Gap Pills */}
            <div className="mt-5 pt-5 border-t border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#ff007f]" />
                  Interactive Skill-Gap Pills ({analysis.detectedDomain})
                </span>
                <span className="text-[11px] text-[#94A3B8]">
                  Click to stage bullet &amp; simulate score lift
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {analysis.missingKeywords.map((gap) => {
                  const active = injectedKeywords.includes(gap.keyword);
                  return (
                    <button
                      key={gap.keyword}
                      type="button"
                      onClick={() => toggleInjectKeyword(gap.keyword)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#ff007f]/25 border-[#ff007f] text-white shadow-[0_0_16px_rgba(255,0,127,0.3)]"
                          : "bg-white/[0.03] border-white/12 text-[#CBD5E1] hover:border-[#F59E0B]/50 hover:text-white"
                      }`}
                    >
                      {active ? (
                        <Check className="w-3.5 h-3.5 text-[#ff007f]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-[#F59E0B]" />
                      )}
                      <span>{gap.keyword}</span>
                      <span className="font-mono text-[10px] text-[#F59E0B]">
                        +{gap.impactDelta}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>

          {/* Tailored Bullet Rewrites (Plain-Text Executive OR LaTeX) */}
          <SpotlightCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                <FileCode2 className="w-4 h-4 text-[#a855f7]" />
                Tailored Bullet Rewrites
              </h3>
              <div className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10">
                {(["executive", "latex"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setBulletFormat(fmt)}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize cursor-pointer ${
                      bulletFormat === fmt
                        ? "bg-gradient-to-r from-[#ff007f] to-[#a855f7] text-white"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {fmt === "executive" ? "Executive Text" : "LaTeX"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {analysis.rewrites.map((rw, idx) => {
                const id = `rw-${idx}`;
                const copied = copiedId === id;
                const displayBullet = bulletFormat === "latex" ? rw.latex : rw.improved;
                return (
                  <div
                    key={id}
                    className="rounded-xl bg-[#050508]/85 border border-white/10 p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#94A3B8] line-through truncate">
                        {rw.before}
                      </span>
                      <span className="shrink-0 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#ff007f]/15 text-[#ff007f] border border-[#ff007f]/35">
                        {rw.gain}
                      </span>
                    </div>

                    <pre className="text-[11px] sm:text-xs font-mono text-[#CBD5E1] whitespace-pre-wrap break-words leading-relaxed bg-white/[0.03] rounded-lg p-3 border border-white/[0.06]">
                      {displayBullet}
                    </pre>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleCopy(id, displayBullet)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 hover:bg-[#ff007f]/20 border border-white/10 hover:border-[#ff007f]/40 text-white transition-all cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#ff007f]" />
                            Copied Bullet
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#a855f7]" />
                            Copy {bulletFormat === "latex" ? "LaTeX" : "Bullet"}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}

              {analysis.missingKeywords
                .filter((m) => injectedKeywords.includes(m.keyword))
                .map((m) => {
                  const id = `gap-${m.keyword}`;
                  const copied = copiedId === id;
                  const snippet = bulletFormat === "latex" ? m.latexBullet : m.rewriteBullet;
                  return (
                    <div
                      key={id}
                      className="rounded-xl bg-[#ff007f]/[0.07] border border-[#ff007f]/35 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#ff007f]" />
                          Generated Bullet: {m.keyword}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(id, snippet)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#ff007f] hover:text-white cursor-pointer"
                        >
                          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          {copied ? "Copied" : "Copy"}
                        </button>
                      </div>
                      <pre className="text-[11px] font-mono text-[#CBD5E1] whitespace-pre-wrap break-words">
                        {snippet}
                      </pre>
                    </div>
                  );
                })}
            </div>
          </SpotlightCard>

          {/* Dynamic Domain Criteria Scorecards */}
          <SpotlightCard className="p-6">
            <h3 className="text-base font-bold text-white font-display flex items-center gap-2 mb-4">
              <SlidersHorizontal className="w-4 h-4 text-[#F59E0B]" />
              {analysis.detectedDomain} Rubric Scorecards
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {analysis.criteria.map((c) => (
                <div
                  key={c.label}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{c.label}</span>
                    <span className="text-xs font-mono font-bold text-[#ff007f]">{c.score}/100</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      key={`${analysis.detectedDomain}-${c.label}-${c.score}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: c.score / 100 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      style={{ originX: 0 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#ff007f] to-[#a855f7]"
                    />
                  </div>
                  <p className="text-[11px] text-[#94A3B8]">{c.note}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
}
