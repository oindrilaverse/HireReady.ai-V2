"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Persistent full-viewport background video mounted at the root layout.
 * Plays car-transforms.mp4 continuously across all route transitions without reloading.
 * Respects document.hidden and prefers-reduced-motion for zero runtime stutter.
 */
export function PersistentVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = () => {
      if (document.hidden || motionQuery.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    syncPlayback();

    document.addEventListener("visibilitychange", syncPlayback);
    motionQuery.addEventListener("change", syncPlayback);

    return () => {
      document.removeEventListener("visibilitychange", syncPlayback);
      motionQuery.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none bg-[#050508]"
      style={{ transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/cinematic-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover will-change-transform scale-[1.02]"
        style={{ transform: "translateZ(0)" }}
      >
        <source src="/car-transforms.mp4" type="video/mp4" />
      </video>

      {/* Route-aware contrast & obsidian glass treatment */}
      {isHome ? (
        <>
          <div className="absolute inset-0 bg-[#050508]/75 transition-opacity duration-500" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 55% at 50% 28%, rgba(255, 0, 127, 0.08) 0%, rgba(168, 85, 247, 0.05) 40%, rgba(5, 5, 8, 0.92) 85%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/85 via-transparent to-[#050508]/95" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-[#07080D]/88 backdrop-blur-2xl transition-all duration-500" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 18% 12%, rgba(255, 0, 127, 0.07), transparent 45%), radial-gradient(circle at 82% 85%, rgba(139, 92, 246, 0.07), transparent 45%)",
            }}
          />
        </>
      )}

      {/* Subtle atmospheric grid sheen */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
    </div>
  );
}
