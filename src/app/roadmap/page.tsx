"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  CheckCircle2,
  Circle,
  ShieldCheck,
  Award,
  Sparkles,
  Layers,
} from "lucide-react";
import {
  RADAR_AXES,
  COMPANY_BENCHMARKS,
  ROADMAP_MILESTONES,
  DOMAIN_ROADMAP_PACKS,
} from "@/data/hiringTrends";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useCareerStore } from "@/store/careerStore";

const BASE_USER_SCORES = [76, 78, 75, 72, 81, 80];

export default function RoadmapPage() {
  const { latestAnalysis } = useCareerStore();
  const activeDomain = latestAnalysis?.detectedDomain || "Software & AI Engineering";
  const domainPack = DOMAIN_ROADMAP_PACKS[activeDomain] ?? null;

  const axes = domainPack ? domainPack.axes : [...RADAR_AXES];
  const benchmarks = domainPack ? domainPack.benchmarks : COMPANY_BENCHMARKS;
  const baseScores = domainPack ? domainPack.baseScores : BASE_USER_SCORES;
  const milestones = useMemo(
    () =>
      domainPack
        ? domainPack.milestones
        : ROADMAP_MILESTONES.map((m) => ({
            id: m.id,
            track: m.track,
            title: m.title,
            deliverable: m.deliverable,
            impactBoost: m.impactBoost,
            axisIndex: m.axisIndex,
            defaultCompleted: m.defaultCompleted,
            tags: m.tags,
          })),
    [domainPack]
  );

  const [selectedBenchId, setSelectedBenchId] = useState<string>(benchmarks[0].id);
  const [activeTrack, setActiveTrack] = useState<string>("All");
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    milestones.filter((m) => m.defaultCompleted).map((m) => m.id)
  );
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);

  useEffect(() => {
    setSelectedBenchId(benchmarks[0].id);
    setActiveTrack("All");
    setCompletedIds(milestones.filter((m) => m.defaultCompleted).map((m) => m.id));
  }, [activeDomain, benchmarks, milestones]);

  const selectedBenchmark =
    benchmarks.find((b) => b.id === selectedBenchId) ?? benchmarks[0];

  const trackOptions = useMemo(
    () => ["All", ...Array.from(new Set(milestones.map((m) => m.track)))],
    [milestones]
  );

  const userScores = useMemo(() => {
    const scores = [...baseScores];
    // Blend latest workspace score subtly into baseline
    if (latestAnalysis?.matchScore) {
      const boost = Math.round((latestAnalysis.matchScore - 80) * 0.25);
      for (let i = 0; i < scores.length; i++) {
        scores[i] = Math.min(96, Math.max(60, scores[i] + boost));
      }
    }
    milestones.forEach((m) => {
      if (completedIds.includes(m.id) && m.axisIndex < scores.length) {
        scores[m.axisIndex] = Math.min(98, scores[m.axisIndex] + m.impactBoost * 1.4);
      }
    });
    return scores.map((s) => Math.round(s));
  }, [baseScores, milestones, completedIds, latestAnalysis?.matchScore]);

  const toggleMilestone = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredMilestones =
    activeTrack === "All"
      ? milestones
      : milestones.filter((m) => m.track === activeTrack);

  const size = 340;
  const center = size / 2;
  const maxRadius = 114;
  const levels = [0.25, 0.5, 0.75, 1];

  const getPoint = (axisIdx: number, pct: number) => {
    const angle = (Math.PI * 2 * axisIdx) / axes.length - Math.PI / 2;
    const r = (pct / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const toPolygonPoints = (scores: number[]) =>
    scores
      .map((score, i) => {
        const pt = getPoint(i, score);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(" ");

  const avgUser = Math.round(userScores.reduce((a, b) => a + b, 0) / userScores.length);
  const avgBench = Math.round(
    selectedBenchmark.scores.reduce((a, b) => a + b, 0) / selectedBenchmark.scores.length
  );
  const readinessPct = Math.min(99, Math.round((avgUser / avgBench) * 96));

  return (
    <div className="min-h-screen pt-24 pb-28 lg:pb-16 container mx-auto px-4 sm:px-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#FF007F] bg-[#FF007F]/10 border border-[#FF007F]/35 px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              Career Skill Roadmap
            </span>
            <span className="text-[11px] font-semibold text-white bg-white/5 border border-white/15 px-3 py-1 rounded-full">
              {activeDomain}
            </span>
          </div>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Skill Roadmap &amp; Target Benchmarks
          </h1>
          <p className="mt-1 text-sm text-[#9CA3AF] max-w-2xl">
            {latestAnalysis
              ? `Tailored to your latest ${latestAnalysis.inferredRole} scan (${latestAnalysis.matchScore}% match).`
              : "See how your skills compare against top hiring standards and check off key action steps."}
          </p>
        </div>

        {/* Target Benchmark Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {benchmarks.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onClick={() => setSelectedBenchId(comp.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                selectedBenchId === comp.id
                  ? "bg-gradient-to-r from-[#FF007F] to-[#E11D48] border-white/20 text-white shadow-[0_0_22px_rgba(255,0,127,0.4)]"
                  : "bg-black/85 border-white/10 text-[#9CA3AF] hover:text-white"
              }`}
            >
              {comp.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── LEFT COLUMN: Radar Chart + Certificate (5 cols) ────────────── */}
        <div className="lg:col-span-5 space-y-6">
          <SpotlightCard className="p-6">
            <div className="mb-3">
              <h2 className="text-lg font-bold text-white font-display">
                Your Skills vs {selectedBenchmark.name}
              </h2>
              <p className="text-xs text-[#9CA3AF] mt-0.5">{selectedBenchmark.barNote}</p>
            </div>

            <div className="flex items-center gap-5 text-xs mb-2">
              <span className="inline-flex items-center gap-2 text-white font-semibold">
                <span className="w-3 h-3 rounded-sm bg-[#FF007F]/70 border border-[#FF007F]" />
                Your Skills
              </span>
              <span className="inline-flex items-center gap-2 text-[#D1D5DB] font-semibold">
                <span className="w-3 h-3 rounded-sm bg-[#E11D48]/35 border border-[#E11D48]" />
                {selectedBenchmark.name} Target
              </span>
            </div>

            <div className="w-full flex justify-center">
              <svg
                viewBox={`0 0 ${size} ${size}`}
                className="w-full max-w-[350px] overflow-visible"
                role="img"
                aria-label="Career Skill Radar Chart"
              >
                {levels.map((lvl) => (
                  <polygon
                    key={lvl}
                    points={toPolygonPoints(axes.map(() => lvl * 100))}
                    fill="none"
                    stroke="rgba(255,255,255,0.09)"
                    strokeWidth="1"
                  />
                ))}

                {axes.map((axis, i) => {
                  const outer = getPoint(i, 100);
                  const labelPt = getPoint(i, 122);
                  return (
                    <g key={axis}>
                      <line
                        x1={center}
                        y1={center}
                        x2={outer.x}
                        y2={outer.y}
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1"
                      />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-[#D1D5DB] text-[10px] font-semibold font-sans"
                      >
                        {axis.split(" & ")[0]}
                      </text>
                    </g>
                  );
                })}

                <motion.polygon
                  initial={{ points: toPolygonPoints(selectedBenchmark.scores) }}
                  animate={{ points: toPolygonPoints(selectedBenchmark.scores) }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  fill="rgba(225, 29, 72, 0.18)"
                  stroke="#E11D48"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />

                <motion.polygon
                  initial={{ points: toPolygonPoints(userScores) }}
                  animate={{ points: toPolygonPoints(userScores) }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  fill="rgba(255, 0, 127, 0.30)"
                  stroke="#FF007F"
                  strokeWidth="2.5"
                />

                {userScores.map((score, i) => {
                  const pt = getPoint(i, score);
                  return (
                    <circle
                      key={axes[i] ?? i}
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredAxis === i ? 6 : 4}
                      fill="#FF007F"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setHoveredAxis(i)}
                      onMouseLeave={() => setHoveredAxis(null)}
                    />
                  );
                })}
              </svg>
            </div>

            <div className="mt-2 p-3 rounded-xl bg-black/90 border border-white/10 text-xs flex items-center justify-between">
              {hoveredAxis !== null ? (
                <>
                  <span className="text-white font-semibold">{axes[hoveredAxis]}</span>
                  <span className="font-mono">
                    <span className="text-[#FF007F] font-bold">{userScores[hoveredAxis]}</span>
                    <span className="text-[#9CA3AF]"> vs </span>
                    <span className="text-[#E11D48] font-bold">
                      {selectedBenchmark.scores[hoveredAxis]}
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[#9CA3AF]">Hover any pink dot to compare scores</span>
                  <span className="font-mono text-[#FF007F] font-bold">
                    {avgUser} vs {avgBench} avg
                  </span>
                </>
              )}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#EC4899]">
                Your Readiness Certificate
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FF007F]/15 text-[#FF007F] border border-[#FF007F]/35">
                <ShieldCheck className="w-3 h-3" />
                Verified
              </span>
            </div>

            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#FF007F]/15 via-black to-[#E11D48]/15 border border-[#FF007F]/40 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FF007F] to-[#E11D48] flex items-center justify-center shadow-[0_0_24px_rgba(255,0,127,0.45)]">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white font-display">
                      Job-Ready Certificate
                    </h3>
                    <p className="text-xs text-[#D1D5DB]">
                      {latestAnalysis?.inferredRole || `${selectedBenchmark.name} Track`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <AnimatedCounter
                    value={readinessPct}
                    suffix="%"
                    className="text-2xl font-black font-display text-[#FF007F]"
                  />
                  <p className="text-[10px] font-mono text-[#9CA3AF]">MATCH</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs pt-2 border-t border-white/10">
                <div>
                  <span className="text-[#9CA3AF] text-[10px] uppercase">Steps Completed</span>
                  <p className="font-mono font-bold text-white">
                    {completedIds.length} / {milestones.length} Done
                  </p>
                </div>
                <div>
                  <span className="text-[#9CA3AF] text-[10px] uppercase">Status</span>
                  <p className="font-mono font-bold text-[#FF007F]">
                    {readinessPct >= 92 ? "Interview Ready" : "On Track"}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* ── RIGHT COLUMN: Checkable Milestones (7 cols) ────────────────── */}
        <SpotlightCard className="lg:col-span-7 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#FF007F]" />
                Recommended Action Checklist
              </h2>
              <p className="text-xs text-[#9CA3AF] mt-0.5">
                Check off completed steps to watch your skill radar and certificate update live.
              </p>
            </div>
            <span className="text-xs font-mono text-[#FF007F] font-bold">
              {completedIds.length}/{milestones.length} Completed
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {trackOptions.map((track) => (
              <button
                key={track}
                type="button"
                onClick={() => setActiveTrack(track)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  activeTrack === track
                    ? "bg-[#FF007F]/20 border-[#FF007F]/55 text-white"
                    : "bg-white/[0.03] border-white/10 text-[#9CA3AF] hover:text-white"
                }`}
              >
                {track === "All" ? "All Steps" : track}
              </button>
            ))}
          </div>

          <div className="space-y-3.5 relative">
            {filteredMilestones.map((ms) => {
              const done = completedIds.includes(ms.id);
              return (
                <button
                  key={ms.id}
                  type="button"
                  onClick={() => toggleMilestone(ms.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                    done
                      ? "bg-gradient-to-r from-[#FF007F]/14 via-black to-[#E11D48]/12 border-[#FF007F]/50 shadow-[0_0_24px_rgba(255,0,127,0.14)]"
                      : "bg-white/[0.02] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#FF007F]" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#9CA3AF]" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#EC4899]">
                        {ms.track}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-[#FF007F]">
                        +{ms.impactBoost} {axes[ms.axisIndex] ?? "Skill"}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white font-display">
                      {ms.title}
                    </h3>
                    <p className="text-xs text-[#D1D5DB] mt-1 leading-relaxed">{ms.deliverable}</p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {ms.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[#9CA3AF]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#9CA3AF]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FF007F]" />
              Synced with your Resume Matcher domain ({activeDomain})
            </span>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
