"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Persistent full-viewport background video mounted at the root layout.
 * Plays car-transforms.mp4 continuously across all route transitions without reloading.
 * Pure black + hot pink + crimson red atmospheric overlays only.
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
      className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none bg-black"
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

      {isHome ? (
        <>
          <div className="absolute inset-0 bg-black/75 transition-opacity duration-500" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 55% at 50% 28%, rgba(255, 0, 127, 0.08) 0%, rgba(225, 29, 72, 0.05) 42%, rgba(0, 0, 0, 0.94) 85%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-transparent to-black/95" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-[#050507]/88 backdrop-blur-2xl transition-all duration-500" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 18% 12%, rgba(255, 0, 127, 0.06), transparent 45%), radial-gradient(circle at 82% 85%, rgba(225, 29, 72, 0.06), transparent 45%)",
            }}
          />
        </>
      )}
    </div>
  );
}
