"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  Cpu,
  Terminal,
  Compass,
  BarChart3,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ROUTES = [
  { label: "Command", href: "/", icon: Home },
  { label: "Workspace", href: "/workspace", icon: Cpu },
  { label: "Arena", href: "/interview-arena", icon: Terminal },
  { label: "Roadmap", href: "/roadmap", icon: Compass },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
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

  // Keep existing (app) sidebar shell and auth pages uncluttered
  const shouldHide = HIDDEN_PREFIXES.some(
    (prefix) => pathname === prefix || (prefix !== "/interview" && pathname.startsWith(prefix + "/")) || (prefix === "/interview" && pathname === "/interview")
  );

  if (shouldHide) return null;

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand Pill */}
          <Link
            href="/"
            className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#090A0F]/80 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_12px_32px_rgba(0,0,0,0.6)] hover:border-[#ff007f]/40 transition-colors"
          >
            <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#ff007f] to-[#a855f7] flex items-center justify-center shadow-[0_0_16px_rgba(255,0,127,0.5)]">
              <span className="text-white text-xs font-black font-display">H</span>
            </div>
            <span className="text-sm font-bold tracking-tight text-white font-display">
              HireReady<span className="text-[#ff007f]">.AI</span>
            </span>
          </Link>

          {/* Center Floating Glass Pill Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#090A0F]/80 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_16px_40px_rgba(0,0,0,0.65)]"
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
                    "relative px-4 py-2 rounded-full text-xs font-semibold tracking-wide flex items-center gap-2 transition-colors duration-200",
                    isActive ? "text-white" : "text-[#94A3B8] hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff007f]/25 via-[#ec4899]/20 to-[#a855f7]/25 border border-[#ff007f]/45 shadow-[0_0_24px_rgba(255,0,127,0.28)]"
                    />
                  )}
                  <Icon
                    className={cn(
                      "w-3.5 h-3.5 relative z-10 transition-colors",
                      isActive ? "text-[#ff007f]" : "text-[#94A3B8]"
                    )}
                  />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full text-xs font-semibold text-[#CBD5E1] hover:text-white bg-[#090A0F]/70 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/workspace"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#ff007f] to-[#a855f7] shadow-[0_0_22px_rgba(255,0,127,0.4)] hover:opacity-95 btn-hover"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Launch Studio</span>
              <span className="sm:hidden">Studio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-3 inset-x-3 z-50 pointer-events-auto"
      >
        <div className="max-w-md mx-auto flex items-center justify-around p-1.5 rounded-full bg-[#090A0F]/90 backdrop-blur-2xl border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_16px_40px_rgba(0,0,0,0.8)]">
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
                  "relative flex flex-col items-center justify-center px-3 py-1.5 rounded-full text-[10px] font-semibold transition-colors",
                  isActive ? "text-white" : "text-[#94A3B8]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavMobile"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff007f]/25 to-[#a855f7]/25 border border-[#ff007f]/40"
                  />
                )}
                <Icon
                  className={cn(
                    "w-4 h-4 relative z-10 mb-0.5",
                    isActive ? "text-[#ff007f]" : "text-[#94A3B8]"
                  )}
                />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
