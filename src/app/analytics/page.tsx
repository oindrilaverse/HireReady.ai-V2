"use client";

import { useState, useEffect } from "react";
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
} from "@/data/hiringTrends";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

function ObsidianChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-[#090A0F]/95 backdrop-blur-xl border border-white/15 px-4 py-3 shadow-2xl text-xs space-y-1.5">
      <p className="font-mono text-[#F59E0B] font-bold">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4">
          <span className="text-[#CBD5E1]">{entry.name}</span>
          <span className="font-mono font-bold text-white">{entry.value}%</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  const [timeframe, setTimeframe] = useState<"7D" | "30D" | "90D">("30D");
  const [mounted, setMounted] = useState(false);
  const [badgeRole, setBadgeRole] = useState("AI Infrastructure & Distributed SDE");
  const [copiedType, setCopiedType] = useState<"link" | "md" | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const series = ANALYTICS_TIMESERIES[timeframe];

  const handleCopy = async (type: "link" | "md") => {
    const payload =
      type === "link"
        ? "https://hire-ready-ai-v2.vercel.app/analytics?verified=tier1-sde-2026"
        : `[![HireReady.AI Verified](https://img.shields.io/badge/HireReady.AI-96%25_Tier--1_SDE_Ready-ff007f?style=for-the-badge)](https://hire-ready-ai-v2.vercel.app/)`;
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      // ignore clipboard errors in headless environments
    }
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1800);
  };

  const handleExportSvgBadge = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="140" viewBox="0 0 460 140">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#050508"/>
      <stop offset="100%" stop-color="#14091a"/>
    </linearGradient>
    <linearGradient id="acc" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ff007f"/>
      <stop offset="100%" stop-color="#a855f7"/>
    </linearGradient>
  </defs>
  <rect width="460" height="140" rx="18" fill="url(#bg)" stroke="#ff007f" stroke-opacity="0.6" stroke-width="1.5"/>
  <rect x="24" y="24" width="48" height="48" rx="12" fill="url(#acc)"/>
  <text x="48" y="55" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="800">H</text>
  <text x="88" y="44" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="800">HireReady.AI · Verified SDE Credential</text>
  <text x="88" y="66" fill="#CBD5E1" font-family="sans-serif" font-size="13">${badgeRole.replace(/[<>&]/g, "")}</text>
  <text x="24" y="108" fill="#ff007f" font-family="monospace" font-size="14" font-weight="700">ATS: 98%  |  BAR-RAISER: 94%  |  TOP 1.8% COHORT</text>
</svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hireready-verified-sde-badge.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-24 pb-28 lg:pb-16 container mx-auto px-4 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#ff007f] bg-[#ff007f]/10 border border-[#ff007f]/30 px-3 py-1 rounded-full">
            <BarChart3 className="w-3.5 h-3.5" />
            Readiness &amp; Benchmarks
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Executive Readiness Telemetry
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Track mock-interview velocity, ATS score progression, skill gaps, and export your verified credential.
          </p>
        </div>

        {/* Timeframe Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-full bg-[#090A0F]/85 border border-white/10 self-start">
          {(["7D", "30D", "90D"] as const).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                timeframe === tf
                  ? "bg-gradient-to-r from-[#ff007f] to-[#a855f7] text-white shadow-[0_0_16px_rgba(255,0,127,0.35)]"
                  : "text-[#94A3B8] hover:text-white"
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
          { label: "Readiness Index", val: 94, suffix: "%", note: "+11% vs last month", accent: "text-[#ff007f]" },
          { label: "Peak ATS Match", val: 98, suffix: "%", note: "AI Infra & Systems AST", accent: "text-white" },
          { label: "Bar-Raiser Pass Rate", val: 92, suffix: "%", note: "12 / 13 mock rounds", accent: "text-[#a855f7]" },
          { label: "Fresher Cohort Rank", val: 1.8, decimals: 1, prefix: "Top ", suffix: "%", note: "2026–2030 Benchmark", accent: "text-[#F59E0B]" },
        ].map((kpi, idx) => (
          <SpotlightCard key={kpi.label} delay={idx * 0.05} className="p-5">
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8]">
              {kpi.label}
            </p>
            <div className="mt-2">
              <AnimatedCounter
                value={kpi.val}
                prefix={kpi.prefix ?? ""}
                suffix={kpi.suffix}
                decimals={kpi.decimals ?? 0}
                className={`text-3xl font-black font-display ${kpi.accent}`}
              />
            </div>
            <p className="mt-1.5 text-xs text-[#CBD5E1]">{kpi.note}</p>
          </SpotlightCard>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Historical Mock-Interview & ATS Progression Area Chart (8 cols) */}
        <SpotlightCard className="lg:col-span-8 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#ff007f]" />
                Mock-Interview &amp; ATS Progression
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Magenta: ATS Resume Score · Violet: Mock Interview Score · Slate: Peer Median
              </p>
            </div>
          </div>

          <div className="w-full h-72">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={280}>
                <AreaChart data={series} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="atsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff007f" stopOpacity={0.38} />
                      <stop offset="95%" stopColor="#ff007f" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="mockGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[50, 100]}
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<ObsidianChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="atsScore"
                    name="ATS Score"
                    stroke="#ff007f"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#atsGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="mockScore"
                    name="Mock Arena"
                    stroke="#a855f7"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#mockGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="peerMedian"
                    name="Cohort Median"
                    stroke="#94A3B8"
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

        {/* Exportable / Shareable Verified SDE Readiness Badge (4 cols) */}
        <SpotlightCard className="lg:col-span-4 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white font-display flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#ff007f]" />
                Shareable Readiness Badge
              </h2>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
                Exportable
              </span>
            </div>

            {/* Badge Card Preview */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#ff007f]/16 via-[#050508] to-[#a855f7]/16 border border-[#ff007f]/45 shadow-[0_0_30px_rgba(255,0,127,0.18)] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#ff007f] to-[#a855f7] flex items-center justify-center shadow-[0_0_20px_rgba(255,0,127,0.45)] shrink-0">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
                    2026–2030 Verified Seal
                  </p>
                  <p className="text-sm font-extrabold text-white truncate">{badgeRole}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center font-mono">
                <div>
                  <p className="text-[10px] text-[#94A3B8]">ATS</p>
                  <p className="text-xs font-bold text-[#ff007f]">98%</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#94A3B8]">ARENA</p>
                  <p className="text-xs font-bold text-[#a855f7]">94%</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#94A3B8]">COHORT</p>
                  <p className="text-xs font-bold text-white">Top 1.8%</p>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="badge-role"
                className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
              >
                Customize Credential Title
              </label>
              <input
                id="badge-role"
                type="text"
                value={badgeRole}
                onChange={(e) => setBadgeRole(e.target.value)}
                className="w-full rounded-xl bg-[#050508]/90 border border-white/10 focus:border-[#ff007f]/50 focus:outline-none px-3 py-2 text-xs text-white"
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
                  <Check className="w-3.5 h-3.5 text-[#ff007f]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#ff007f]" />
                )}
                {copiedType === "link" ? "Link Copied" : "Copy Link"}
              </button>
              <button
                type="button"
                onClick={() => handleCopy("md")}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedType === "md" ? (
                  <Check className="w-3.5 h-3.5 text-[#a855f7]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#a855f7]" />
                )}
                {copiedType === "md" ? "MD Copied" : "GitHub MD"}
              </button>
            </div>
            <button
              type="button"
              onClick={handleExportSvgBadge}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#ff007f] to-[#a855f7] shadow-[0_0_22px_rgba(255,0,127,0.35)] hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export SVG Credential
            </button>
          </div>
        </SpotlightCard>
      </div>

      {/* Skill-Gap Breakdown Bars */}
      <SpotlightCard className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#a855f7]" />
              2026–2030 Skill-Gap Breakdown vs Tier-1 Bar
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Solid bar shows your current verified telemetry; vertical marker indicates Tier-1 target bar.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {ANALYTICS_SKILL_GAPS.map((row) => (
            <div key={row.skill} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-white font-semibold">{row.skill}</span>
                <div className="flex items-center gap-3 font-mono">
                  <span className="text-[#F59E0B]">{row.delta}</span>
                  <span className="text-white font-bold">
                    {row.current}% <span className="text-[#94A3B8]">/ {row.target}%</span>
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
                  className="h-full rounded-full bg-gradient-to-r from-[#ff007f] via-[#EC4899] to-[#a855f7]"
                />
                {/* Target Bar Threshold Marker */}
                <div
                  aria-hidden="true"
                  style={{ left: `${row.target}%` }}
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                />
              </div>
            </div>
          ))}
        </div>
      </SpotlightCard>
    </div>
  );
}
