"use client";

import { useState, useMemo } from "react";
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
} from "@/data/hiringTrends";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const TRACK_FILTERS = [
  "All Tracks",
  "AI Infrastructure",
  "Large-Scale Distributed Systems",
  "Agentic AI Systems",
  "LLM Post-Training & Evals",
] as const;

const BASE_USER_SCORES = [76, 78, 75, 72, 81, 80];

export default function RoadmapPage() {
  const [selectedCompanyId, setSelectedCompanyId] = useState<
    "openai" | "google" | "anthropic" | "meta"
  >("openai");
  const [activeTrack, setActiveTrack] = useState<string>("All Tracks");
  const [completedIds, setCompletedIds] = useState<string[]>(
    ROADMAP_MILESTONES.filter((m) => m.defaultCompleted).map((m) => m.id)
  );
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);

  const selectedBenchmark =
    COMPANY_BENCHMARKS.find((b) => b.id === selectedCompanyId) ?? COMPANY_BENCHMARKS[0];

  // Compute live user radar scores from base + completed milestones
  const userScores = useMemo(() => {
    const scores = [...BASE_USER_SCORES];
    ROADMAP_MILESTONES.forEach((m) => {
      if (completedIds.includes(m.id)) {
        scores[m.axisIndex] = Math.min(98, scores[m.axisIndex] + m.impactBoost * 1.4);
      }
    });
    return scores.map((s) => Math.round(s));
  }, [completedIds]);

  const toggleMilestone = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredMilestones =
    activeTrack === "All Tracks"
      ? ROADMAP_MILESTONES
      : ROADMAP_MILESTONES.filter((m) => m.track === activeTrack);

  // SVG Radar Geometry
  const size = 340;
  const center = size / 2;
  const maxRadius = 114;
  const levels = [0.25, 0.5, 0.75, 1];

  const getPoint = (axisIdx: number, pct: number) => {
    const angle = (Math.PI * 2 * axisIdx) / RADAR_AXES.length - Math.PI / 2;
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
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#ff007f] bg-[#ff007f]/10 border border-[#ff007f]/30 px-3 py-1 rounded-full">
            <Compass className="w-3.5 h-3.5" />
            2026–2030 Career Trajectory Engine
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Skill Telemetry &amp; Frontier Roadmap
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            Benchmark your fresher SDE / AI Engineer readiness against top 2026–2030 hiring bars
            and complete high-leverage systems milestones.
          </p>
        </div>

        {/* Company Benchmark Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {COMPANY_BENCHMARKS.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onClick={() => setSelectedCompanyId(comp.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                selectedCompanyId === comp.id
                  ? "bg-gradient-to-r from-[#ff007f] to-[#a855f7] border-white/20 text-white shadow-[0_0_22px_rgba(255,0,127,0.35)]"
                  : "bg-[#090A0F]/80 border-white/10 text-[#94A3B8] hover:text-white"
              }`}
            >
              {comp.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Radar + Credential vs Milestone Progression */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── LEFT COLUMN (5 cols): Interactive Radar Chart + Credential ── */}
        <div className="lg:col-span-5 space-y-6">
          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-lg font-bold text-white font-display">
                  Readiness vs {selectedBenchmark.name}
                </h2>
                <p className="text-xs text-[#94A3B8] mt-0.5">{selectedBenchmark.barNote}</p>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-5 text-xs mb-2">
              <span className="inline-flex items-center gap-2 text-white font-semibold">
                <span className="w-3 h-3 rounded-sm bg-[#ff007f]/65 border border-[#ff007f]" />
                Your Trajectory
              </span>
              <span className="inline-flex items-center gap-2 text-[#CBD5E1] font-semibold">
                <span className="w-3 h-3 rounded-sm bg-[#a855f7]/35 border border-[#a855f7]" />
                {selectedBenchmark.name} Bar
              </span>
            </div>

            {/* Custom Responsive SVG Radar Chart */}
            <div className="w-full flex justify-center">
              <svg
                viewBox={`0 0 ${size} ${size}`}
                className="w-full max-w-[350px] overflow-visible"
                role="img"
                aria-label="2026-2030 SDE Skill Telemetry Radar Chart"
              >
                {/* Concentric hexagonal grid rings */}
                {levels.map((lvl) => (
                  <polygon
                    key={lvl}
                    points={toPolygonPoints(RADAR_AXES.map(() => lvl * 100))}
                    fill="none"
                    stroke="rgba(255,255,255,0.09)"
                    strokeWidth="1"
                  />
                ))}

                {/* Radial spokes */}
                {RADAR_AXES.map((axis, i) => {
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
                        className="fill-[#CBD5E1] text-[10px] font-semibold font-sans"
                      >
                        {axis.split(" & ")[0]}
                      </text>
                    </g>
                  );
                })}

                {/* Benchmark Polygon (Violet) */}
                <motion.polygon
                  initial={{ points: toPolygonPoints(selectedBenchmark.scores) }}
                  animate={{ points: toPolygonPoints(selectedBenchmark.scores) }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  fill="rgba(168, 85, 247, 0.22)"
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />

                {/* User Polygon (Hot Magenta) */}
                <motion.polygon
                  initial={{ points: toPolygonPoints(userScores) }}
                  animate={{ points: toPolygonPoints(userScores) }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  fill="rgba(255, 0, 127, 0.28)"
                  stroke="#ff007f"
                  strokeWidth="2.5"
                />

                {/* Interactive Vertex Nodes */}
                {userScores.map((score, i) => {
                  const pt = getPoint(i, score);
                  return (
                    <circle
                      key={RADAR_AXES[i]}
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredAxis === i ? 6 : 4}
                      fill="#ff007f"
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

            {/* Axis Delta Inspector */}
            <div className="mt-2 p-3 rounded-xl bg-[#050508]/85 border border-white/10 text-xs flex items-center justify-between">
              {hoveredAxis !== null ? (
                <>
                  <span className="text-white font-semibold">{RADAR_AXES[hoveredAxis]}</span>
                  <span className="font-mono">
                    <span className="text-[#ff007f] font-bold">{userScores[hoveredAxis]}</span>
                    <span className="text-[#94A3B8]"> vs </span>
                    <span className="text-[#a855f7] font-bold">
                      {selectedBenchmark.scores[hoveredAxis]}
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[#94A3B8]">Hover any magenta node to inspect axis delta</span>
                  <span className="font-mono text-[#F59E0B] font-bold">
                    {avgUser} vs {avgBench} avg
                  </span>
                </>
              )}
            </div>
          </SpotlightCard>

          {/* Verified Readiness Credential Card */}
          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B]">
                Live Credential Preview
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#ff007f]/15 text-[#ff007f] border border-[#ff007f]/35">
                <ShieldCheck className="w-3 h-3" />
                2026–2030 Seal
              </span>
            </div>

            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#ff007f]/15 via-[#090A0F] to-[#a855f7]/15 border border-[#ff007f]/35 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#ff007f] to-[#a855f7] flex items-center justify-center shadow-[0_0_24px_rgba(255,0,127,0.45)]">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white font-display">
                      Verified Readiness Credential
                    </h3>
                    <p className="text-xs text-[#CBD5E1]">
                      Target Bar: {selectedBenchmark.name} Early Career
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <AnimatedCounter
                    value={readinessPct}
                    suffix="%"
                    className="text-2xl font-black font-display text-[#ff007f]"
                  />
                  <p className="text-[10px] font-mono text-[#94A3B8]">ALIGNMENT</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs pt-2 border-t border-white/10">
                <div>
                  <span className="text-[#94A3B8] text-[10px] uppercase">Milestones Cleared</span>
                  <p className="font-mono font-bold text-white">
                    {completedIds.length} / {ROADMAP_MILESTONES.length} Phases
                  </p>
                </div>
                <div>
                  <span className="text-[#94A3B8] text-[10px] uppercase">Credential Tier</span>
                  <p className="font-mono font-bold text-[#a855f7]">
                    {readinessPct >= 92 ? "Tier-1 Ready" : "Frontier Rising"}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* ── RIGHT COLUMN (7 cols): Interactive Milestone Progression Track */}
        <SpotlightCard className="lg:col-span-7 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#a855f7]" />
                Interactive 2026–2030 Milestone Track
              </h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Toggle completed deliverables to simulate live Radar &amp; Credential gains.
              </p>
            </div>
            <span className="text-xs font-mono text-[#ff007f] font-bold">
              {completedIds.length}/{ROADMAP_MILESTONES.length} Completed
            </span>
          </div>

          {/* Track Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            {TRACK_FILTERS.map((track) => (
              <button
                key={track}
                type="button"
                onClick={() => setActiveTrack(track)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  activeTrack === track
                    ? "bg-[#ff007f]/20 border-[#ff007f]/50 text-white"
                    : "bg-white/[0.03] border-white/10 text-[#94A3B8] hover:text-white"
                }`}
              >
                {track}
              </button>
            ))}
          </div>

          {/* Timeline List */}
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
                      ? "bg-gradient-to-r from-[#ff007f]/12 via-[#090A0F]/90 to-[#a855f7]/10 border-[#ff007f]/45 shadow-[0_0_24px_rgba(255,0,127,0.12)]"
                      : "bg-white/[0.025] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#ff007f]" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#94A3B8]" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
                        {ms.quarter} · {ms.track}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-[#a855f7]">
                        +{ms.impactBoost} {RADAR_AXES[ms.axisIndex]}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white font-display">
                      {ms.title}
                    </h3>
                    <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">{ms.deliverable}</p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {ms.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[#94A3B8]"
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

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#94A3B8]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#ff007f]" />
              Trajectory calibrated for 2026–2030 SWE &amp; AI Engineer cohorts
            </span>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
