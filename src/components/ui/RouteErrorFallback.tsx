"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

interface RouteErrorFallbackProps {
  error: Error & { digest?: string };
  reset: () => void;
  routeLabel: string;
}

export function RouteErrorFallback({
  error,
  reset,
  routeLabel,
}: RouteErrorFallbackProps) {
  useEffect(() => {
    console.error(`[${routeLabel}] Runtime boundary caught error:`, error);
  }, [error, routeLabel]);

  return (
    <div className="min-h-[75vh] pt-28 pb-20 px-6 flex items-center justify-center">
      <div className="max-w-lg w-full rounded-3xl bg-[#090A0F]/90 backdrop-blur-2xl border border-[#ff007f]/35 p-8 text-center shadow-[0_24px_60px_rgba(0,0,0,0.85)] space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-[#ff007f]/15 border border-[#ff007f]/40 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7 text-[#ff007f]" />
        </div>
        <div className="space-y-2">
          <p className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B]">
            {routeLabel} · Safe Recovery Mode
          </p>
          <h2 className="text-2xl font-extrabold text-white font-display">
            Something hit a snag
          </h2>
          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            {error?.message || "A transient rendering error occurred. Your session and workspace data are intact."}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff007f] to-[#a855f7] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retry Module
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-white/5 border border-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-white/10"
          >
            <Home className="w-3.5 h-3.5" />
            Command Center
          </Link>
        </div>
      </div>
    </div>
  );
}
