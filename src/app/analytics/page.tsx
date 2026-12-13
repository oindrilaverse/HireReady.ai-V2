"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  BarChart3,
  Award,
  Check,
  Copy,
  Download,
  TrendingUp,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  ANALYTICS_TIMESERIES,
  ANALYTICS_SKILL_GAPS,
  DOMAIN_ROADMAP_PACKS,
} from "@/data/hiringTrends";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useCareerStore } from "@/store/careerStore";

function BlackGlassTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-black/95 backdrop-blur-xl border border-white/15 px-4 py-3 shadow-2xl text-xs space-y-1.5">
      <p className="font-mono text-[#FF007F] font-bold">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4">
          <span className="text-[#D1D5DB]">{entry.name}</span>
          <span className="font-mono font-bold text-white">{entry.value}%</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  const { latestAnalysis, analysisHistory } = useCareerStore();
  const [timeframe, setTimeframe] = useState<"7D" | "30D" | "90D">("30D");
  const [mounted, setMounted] = useState(false);
  const [badgeRole, setBadgeRole] = useState(
    () => latestAnalysis?.inferredRole || "Software & AI Engineer"
  );
  const [copiedType, setCopiedType] = useState<"link" | "md" | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (latestAnalysis?.inferredRole) {
      setBadgeRole(latestAnalysis.inferredRole);
    }
  }, [latestAnalysis?.inferredRole]);

  const latestScore = latestAnalysis?.matchScore ?? 96;
  const activeDomain = latestAnalysis?.detectedDomain || "Software & AI Engineering";

  // Blend latest scanned score into the final data point cleanly
  const series = useMemo(() => {
    const base = ANALYTICS_TIMESERIES[timeframe];
    return base.map((pt, idx) =>
      idx === base.length - 1 ? { ...pt, atsScore: latestScore } : pt
    );
  }, [timeframe, latestScore]);

  const skillGaps = useMemo(() => {
    if (latestAnalysis?.criteria?.length) {
      return latestAnalysis.criteria.map((c) => {
        const target = 90;
        const diff = c.score - target;
        return {
          skill: c.label,
          current: c.score,
          target,
          delta: diff >= 0 ? `+${diff} above target` : `${diff} to target`,
        };
      });
    }
    return DOMAIN_ROADMAP_PACKS[activeDomain]?.skillGaps ?? ANALYTICS_SKILL_GAPS;
  }, [latestAnalysis, activeDomain]);

  const handleCopy = async (type: "link" | "md") => {
    const payload =
      type === "link"
        ? "https://hire-ready-ai-v2.vercel.app/analytics?verified=ready"
        : `[![HireReady.AI Verified](https://img.shields.io/badge/HireReady.AI-${latestScore}%25_Job_Ready-ff007f?style=for-the-badge)](https://hire-ready-ai-v2.vercel.app/)`;
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      // ignore clipboard errors
    }
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1800);
  };

  const handleExportSvgBadge = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="140" viewBox="0 0 460 140">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#000000"/>
      <stop offset="100%" stop-color="#14040b"/>
    </linearGradient>
    <linearGradient id="acc" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FF007F"/>
      <stop offset="100%" stop-color="#E11D48"/>
    </linearGradient>
  </defs>
  <rect width="460" height="140" rx="18" fill="url(#bg)" stroke="#FF007F" stroke-opacity="0.7" stroke-width="1.5"/>
  <rect x="24" y="24" width="48" height="48" rx="12" fill="url(#acc)"/>
  <text x="48" y="55" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="800">H</text>
  <text x="88" y="44" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="800">HireReady.AI · Verified Readiness Badge</text>
  <text x="88" y="66" fill="#D1D5DB" font-family="sans-serif" font-size="13">${badgeRole.replace(/[<>&]/g, "")}</text>
  <text x="24" y="108" fill="#FF007F" font-family="monospace" font-size="14" font-weight="700">RESUME: ${latestScore}%  |  INTERVIEW: 94%  |  TOP 2% COHORT</text>
</svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hireready-verified-badge.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-24 pb-28 lg:pb-16 container mx-auto px-4 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#FF007F] bg-[#FF007F]/10 border border-[#FF007F]/35 px-3 py-1 rounded-full">
              <BarChart3 className="w-3.5 h-3.5" />
              Readiness Score &amp; Progress
            </span>
            <span className="text-[11px] font-semibold text-white bg-white/5 border border-white/15 px-3 py-1 rounded-full">
              {activeDomain}
            </span>
          </div>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Readiness Score &amp; Progress
          </h1>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            {latestAnalysis
              ? `Synced with your latest ${latestAnalysis.inferredRole} scan (${latestScore}% ATS fit).`
              : "Track how your resume score and mock interviews improve over time, and export your verified badge."}
          </p>
        </div>

        {/* Timeframe Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-full bg-black/85 border border-white/10 self-start">
          {(["7D", "30D", "90D"] as const).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                timeframe === tf
                  ? "bg-gradient-to-r from-[#FF007F] to-[#E11D48] text-white shadow-[0_0_16px_rgba(255,0,127,0.4)]"
                  : "text-[#9CA3AF] hover:text-white"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Top KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Overall Readiness",
            val: Math.round((latestScore + 94) / 2),
            suffix: "%",
            note: activeDomain,
            accent: "text-[#FF007F]",
          },
          {
            label: "Latest Resume Score",
            val: latestScore,
            suffix: "%",
            note: latestAnalysis ? "From latest Resume Matcher run" : "Matched target keywords",
            accent: "text-white",
          },
          {
            label: "Mock Interview Pass",
            val: 92,
            suffix: "%",
            note: "12 / 13 practice rounds",
            accent: "text-[#EC4899]",
          },
          {
            label: "Scans Completed",
            val: Math.max(1, analysisHistory.length),
            prefix: "",
            suffix: " Saved",
            note: "Stored in local workspace",
            accent: "text-[#E11D48]",
          },
        ].map((kpi, idx) => (
          <SpotlightCard key={kpi.label} delay={idx * 0.05} className="p-5">
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#9CA3AF]">
              {kpi.label}
            </p>
            <div className="mt-2">
              <AnimatedCounter
                value={kpi.val}
                prefix={kpi.prefix ?? ""}
                suffix={kpi.suffix}
                className={`text-3xl font-black font-display ${kpi.accent}`}
              />
            </div>
            <p className="mt-1.5 text-xs text-[#D1D5DB] truncate">{kpi.note}</p>
          </SpotlightCard>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <SpotlightCard className="lg:col-span-8 p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#FF007F]" />
              Score Growth Over Time
            </h2>
            <p className="text-xs text-[#9CA3AF]">
              Pink: Resume Match Score · Red: Mock Interview Score · Gray Dashed: Average Candidate
            </p>
          </div>

          <div className="w-full h-72">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={280}>
                <AreaChart data={series} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="atsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF007F" stopOpacity={0.38} />
                      <stop offset="95%" stopColor="#FF007F" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="mockGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E11D48" stopOpacity={0.32} />
                      <stop offset="95%" stopColor="#E11D48" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "#9CA3AF", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[50, 100]}
                    tick={{ fill: "#9CA3AF", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<BlackGlassTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="atsScore"
                    name="Resume Score"
                    stroke="#FF007F"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#atsGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="mockScore"
                    name="Mock Interview"
                    stroke="#E11D48"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#mockGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="peerMedian"
                    name="Peer Average"
                    stroke="#9CA3AF"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    fill="none"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full rounded-xl skeleton" />
            )}
          </div>
        </SpotlightCard>

        {/* Shareable Badge Card */}
        <SpotlightCard className="lg:col-span-4 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white font-display flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF007F]" />
                Shareable Readiness Badge
              </h2>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FF007F]/15 text-[#FF007F] border border-[#FF007F]/35">
                Export
              </span>
            </div>

            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#FF007F]/16 via-black to-[#E11D48]/16 border border-[#FF007F]/45 shadow-[0_0_30px_rgba(255,0,127,0.2)] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#FF007F] to-[#E11D48] flex items-center justify-center shadow-[0_0_20px_rgba(255,0,127,0.45)] shrink-0">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#EC4899]">
                    Verified Seal
                  </p>
                  <p className="text-sm font-extrabold text-white truncate">{badgeRole}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center font-mono">
                <div>
                  <p className="text-[10px] text-[#9CA3AF]">RESUME</p>
                  <p className="text-xs font-bold text-[#FF007F]">{latestScore}%</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#9CA3AF]">INTERVIEW</p>
                  <p className="text-xs font-bold text-[#EC4899]">94%</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#9CA3AF]">RANK</p>
                  <p className="text-xs font-bold text-white">Top 2%</p>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="badge-role"
                className="block text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5"
              >
                Your Target Role Title
              </label>
              <input
                id="badge-role"
                type="text"
                value={badgeRole}
                onChange={(e) => setBadgeRole(e.target.value)}
                className="w-full rounded-xl bg-black/90 border border-white/10 focus:border-[#FF007F]/55 focus:outline-none px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleCopy("link")}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedType === "link" ? (
                  <Check className="w-3.5 h-3.5 text-[#FF007F]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#FF007F]" />
                )}
                {copiedType === "link" ? "Link Copied" : "Copy Link"}
              </button>
              <button
                type="button"
                onClick={() => handleCopy("md")}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedType === "md" ? (
                  <Check className="w-3.5 h-3.5 text-[#E11D48]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#E11D48]" />
                )}
                {copiedType === "md" ? "MD Copied" : "GitHub Badge"}
              </button>
            </div>
            <button
              type="button"
              onClick={handleExportSvgBadge}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#FF007F] to-[#E11D48] shadow-[0_0_22px_rgba(255,0,127,0.4)] hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download Badge (SVG)
            </button>
          </div>
        </SpotlightCard>
      </div>

      {/* Skill Breakdown Bars */}
      <SpotlightCard className="p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FF007F]" />
            Skill Strength vs Hiring Target ({activeDomain})
          </h2>
          <p className="text-xs text-[#9CA3AF]">
            Pink bar shows your current score; the white line marks what top companies look for.
          </p>
        </div>

        <div className="space-y-4">
          {skillGaps.map((row) => (
            <div key={row.skill} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-white font-semibold">{row.skill}</span>
                <div className="flex items-center gap-3 font-mono">
                  <span className="text-[#EC4899]">{row.delta}</span>
                  <span className="text-white font-bold">
                    {row.current}% <span className="text-[#9CA3AF]">/ {row.target}%</span>
                  </span>
                </div>
              </div>
              <div className="relative h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: row.current / 100 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  style={{ originX: 0 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#FF007F] to-[#E11D48]"
                />
                <div
                  aria-hidden="true"
                  style={{ left: `${row.target}%` }}
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]"
                />
              </div>
            </div>
          ))}
        </div>
      </SpotlightCard>
    </div>
  );
}
