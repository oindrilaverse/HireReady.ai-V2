"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Interactive 2027 AI Studio backdrop mounted at the root layout.
 * - Pure black base (#000000) with subtle hot-pink (#FF007F) and crimson (#E11D48) aura
 * - Lightweight GPU-composited CSS perspective grid with radial fade mask
 * - Smooth, rAF-throttled cursor-following ambient spotlight (disabled on touch & reduced motion)
 * - Zero background video, zero React re-renders during pointer movement
 */
export function PersistentVideoBackground() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReducedMotion = useReducedMotion();
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;

    // Disable cursor spotlight tracking on touch / coarse-pointer devices
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const el = spotlightRef.current;
    if (!el) return;

    let rafId = 0;
    let isActive = false;
    const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35 };
    const current = { x: target.x, y: target.y };

    const tick = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      current.x += dx * 0.085;
      current.y += dy * 0.085;

      el.style.transform = `translate3d(${current.x - 360}px, ${current.y - 360}px, 0)`;

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!isActive) {
        isActive = true;
        el.style.opacity = "1";
      }
      scheduleTick();
    };

    const handlePointerLeave = () => {
      isActive = false;
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 h-[100dvh] w-screen overflow-hidden select-none bg-[#000000]"
      style={{ transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {/* Pure black base with faint hot-pink zenith horizon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 58% at 50% 0%, #100208 0%, #050204 45%, #000000 100%)",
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
        className="absolute -top-36 left-[10%] w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] rounded-full blur-[130px] will-change-transform"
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
        className="absolute -bottom-40 right-[6%] w-[480px] h-[480px] sm:w-[660px] sm:h-[660px] rounded-full blur-[130px] will-change-transform"
        style={{ background: "rgba(225, 29, 72, 0.11)" }}
      />

      {/* Cursor-following ambient studio spotlight (transform + opacity only) */}
      <div
        ref={spotlightRef}
        className="hidden md:block absolute top-0 left-0 w-[720px] h-[720px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 0, 127, 0.18) 0%, rgba(225, 29, 72, 0.09) 34%, transparent 68%)",
          filter: "blur(48px)",
          transform: "translate3d(calc(50vw - 360px), calc(30vh - 360px), 0)",
        }}
      />

      {/* Faint upper architectural grid for depth above the horizon */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 0, 127, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 72% 48% at 50% 18%, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0) 88%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 48% at 50% 18%, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0) 88%)",
        }}
      />

      {/* Lightweight CSS 3D perspective studio grid floor */}
      <div
        className="absolute inset-0 studio-perspective-grid-mask overflow-hidden"
        style={{ perspective: "620px" }}
      >
        <div className="studio-perspective-grid-plane" />
      </div>

      {/* Subtle horizon laser seam on Home (/) */}
      {isHome && (
        <div
          className="absolute inset-x-0 top-[22%] h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 8%, rgba(255,0,127,0.18) 38%, rgba(225,29,72,0.22) 50%, rgba(255,0,127,0.18) 62%, transparent 92%)",
          }}
        />
      )}

      {/* Subtle vignette / deeper scrim on inner pages for maximum legibility */}
      <div
        className={
          isHome
            ? "absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/72 transition-opacity duration-500"
            : "absolute inset-0 bg-[#020204]/70 transition-opacity duration-500"
        }
      />
    </div>
  );
}
