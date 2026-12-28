"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverLift?: boolean;
  tilt?: boolean;
  maxTilt?: number;
}

/**
 * Tactile pure-black glass card with:
 * - Cursor-tracking hot-pink + crimson-red inner spotlight
 * - Specular cursor-lit border highlight
 * - Optional GPU-composited 3D perspective tilt (disabled on touch & reduced motion)
 * - Zero React re-renders during pointer movement
 */
export function SpotlightCard({
  children,
  className,
  delay = 0,
  hoverLift = false,
  tilt = false,
  maxTilt = 4.5,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const borderGlowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const canUsePointerEffects = () => {
    if (prefersReducedMotion || typeof window === "undefined") return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canUsePointerEffects()) return;
    const card = cardRef.current;
    if (!card) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(380px circle at ${x}px ${y}px, rgba(255, 0, 127, 0.16), rgba(225, 29, 72, 0.08) 42%, transparent 74%)`;
      }

      if (borderGlowRef.current) {
        borderGlowRef.current.style.background = `radial-gradient(260px circle at ${x}px ${y}px, rgba(255, 0, 127, 0.9), rgba(225, 29, 72, 0.55) 35%, transparent 70%)`;
      }

      if (tilt) {
        const px = (x / rect.width) - 0.5;
        const py = (y / rect.height) - 0.5;
        const rotateY = px * maxTilt * 2;
        const rotateX = -py * maxTilt * 2;
        const liftY = hoverLift ? -4 : 0;
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, ${liftY}px, 0)`;
      }
    });
  };

  const handleMouseEnter = () => {
    if (!canUsePointerEffects()) return;
    if (glowRef.current) glowRef.current.style.opacity = "1";
    if (borderGlowRef.current) borderGlowRef.current.style.opacity = "1";
    if (cardRef.current && tilt) {
      cardRef.current.style.transition = "transform 0.12s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease";
    }
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (glowRef.current) glowRef.current.style.opacity = "0";
    if (borderGlowRef.current) borderGlowRef.current.style.opacity = "0";
    if (cardRef.current && tilt) {
      cardRef.current.style.transition = "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease";
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hoverLift && !tilt && !prefersReducedMotion ? { y: -3 } : undefined}
      className={cn(
        "relative rounded-2xl bg-[#050507]/82 backdrop-blur-2xl border border-white/10 overflow-hidden",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_22px_54px_-16px_rgba(0,0,0,0.92)]",
        tilt && "will-change-transform",
        className
      )}
    >
      {/* Top luminous pink-to-crimson hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FF007F]/55 to-transparent"
      />

      {/* Specular cursor-tracking border glow */}
      <div
        ref={borderGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl p-px opacity-0 transition-opacity duration-300"
        style={{
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Cursor-tracking radial inner spotlight */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
