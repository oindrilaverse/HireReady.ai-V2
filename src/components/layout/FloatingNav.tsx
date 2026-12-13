"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  FileSearch,
  Mic,
  Compass,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ROUTES = [
  { label: "Home", href: "/", icon: Home },
  { label: "Resume Matcher", href: "/workspace", icon: FileSearch },
  { label: "Mock Interview", href: "/interview-arena", icon: Mic },
  { label: "Skill Roadmap", href: "/roadmap", icon: Compass },
  { label: "Progress", href: "/analytics", icon: BarChart3 },
] as const;

const HIDDEN_PREFIXES = [
  "/dashboard",
  "/analyzer",
  "/builder",
  "/cover-letter",
  "/interview",
  "/job-match",
  "/login",
  "/signup",
];

export function FloatingNav() {
  const pathname = usePathname();

  const shouldHide = HIDDEN_PREFIXES.some(
    (prefix) =>
      pathname === prefix ||
      (prefix !== "/interview" && pathname.startsWith(prefix + "/")) ||
      (prefix === "/interview" && pathname === "/interview")
  );

  if (shouldHide) return null;

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Brand Pill */}
          <Link
            href="/"
            className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/85 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(0,0,0,0.75)] hover:border-[#FF007F]/45 transition-colors shrink-0"
          >
            <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#FF007F] to-[#E11D48] flex items-center justify-center shadow-[0_0_16px_rgba(255,0,127,0.5)]">
              <span className="text-white text-xs font-black font-display">H</span>
            </div>
            <span className="text-sm font-bold tracking-tight text-white font-display">
              HireReady<span className="text-[#FF007F]">.AI</span>
            </span>
          </Link>

          {/* Center Floating Black Glass Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full bg-black/85 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_40px_rgba(0,0,0,0.8)]"
          >
            {NAV_ROUTES.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(item.href + "/");
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-colors duration-200 whitespace-nowrap",
                    isActive ? "text-white" : "text-[#9CA3AF] hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF007F]/25 to-[#E11D48]/25 border border-[#FF007F]/55 shadow-[0_0_24px_rgba(255,0,127,0.3)]"
                    />
                  )}
                  <Icon
                    className={cn(
                      "w-3.5 h-3.5 relative z-10 transition-colors",
                      isActive ? "text-[#FF007F]" : "text-[#9CA3AF]"
                    )}
                  />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster — High-Contrast Analyze Resume CTA Always Visible */}
          <div className="pointer-events-auto flex items-center gap-2 shrink-0">
            <Link
              href="/login"
              className="hidden lg:inline-flex items-center px-3.5 py-2 rounded-full text-xs font-semibold text-[#D1D5DB] hover:text-white bg-black/80 backdrop-blur-xl border border-white/10 hover:border-white/25 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/workspace"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-xs font-extrabold text-white bg-gradient-to-r from-[#FF007F] to-[#E11D48] shadow-[0_0_26px_rgba(255,0,127,0.5)] hover:opacity-95 btn-hover whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Analyze Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-3 inset-x-3 z-50 pointer-events-auto"
      >
        <div className="max-w-md mx-auto flex items-center justify-around p-1.5 rounded-full bg-black/92 backdrop-blur-2xl border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_40px_rgba(0,0,0,0.9)]">
          {NAV_ROUTES.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex flex-col items-center justify-center px-2.5 py-1.5 rounded-full text-[10px] font-semibold transition-colors",
                  isActive ? "text-white" : "text-[#9CA3AF]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavMobile"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF007F]/25 to-[#E11D48]/25 border border-[#FF007F]/45"
                  />
                )}
                <Icon
                  className={cn(
                    "w-4 h-4 relative z-10 mb-0.5",
                    isActive ? "text-[#FF007F]" : "text-[#9CA3AF]"
                  )}
                />
                <span className="relative z-10">{item.label.split(" ")[0]}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
