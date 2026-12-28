"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Zero-lag abstract dark AI SaaS backdrop mounted at the root layout.
 * Pure obsidian base (#050507) with slow-drifting hot-pink (#FF007F) and
 * crimson-red (#E11D48) radial ambient mesh glows + 48px architectural grid.
 */
export function PersistentVideoBackground() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 h-[100dvh] w-screen overflow-hidden select-none bg-[#050507]"
      style={{ transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {/* Pure obsidian base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 60% at 50% 0%, #090307 0%, #050507 52%, #000000 100%)",
        }}
      />

      {/* Slow-drifting Hot Pink ambient mesh glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: ["-4%", "5%", "-2%", "-4%"],
                y: ["-3%", "4%", "-5%", "-3%"],
                scale: [1, 1.07, 0.96, 1],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 left-[12%] w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full blur-[120px] will-change-transform"
        style={{ background: "rgba(255, 0, 127, 0.14)" }}
      />

      {/* Slow-drifting Crimson Red ambient mesh glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: ["4%", "-5%", "3%", "4%"],
                y: ["3%", "-4%", "5%", "3%"],
                scale: [1, 0.95, 1.08, 1],
              }
        }
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-36 right-[8%] w-[480px] h-[480px] sm:w-[640px] sm:h-[640px] rounded-full blur-[120px] will-change-transform"
        style={{ background: "rgba(225, 29, 72, 0.10)" }}
      />

      {/* Subtle top-center ambient glow on Home (/) */}
      {isHome && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 50% 24%, rgba(255, 0, 127, 0.08) 0%, rgba(225, 29, 72, 0.04) 45%, transparent 78%)",
          }}
        />
      )}

      {/* Faint 48px architectural grid overlay with soft radial fade mask */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 78% 68% at 50% 35%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 68% at 50% 35%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Slightly deeper obsidian scrim on inner pages for maximum legibility */}
      <div
        className={
          isHome
            ? "absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/65 transition-opacity duration-500"
            : "absolute inset-0 bg-[#020204]/65 transition-opacity duration-500"
        }
      />
    </div>
  );
}
