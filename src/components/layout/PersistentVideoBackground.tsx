"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Persistent full-viewport background video mounted at the root layout.
 * Hardened for iOS Safari, Android Chrome, Low Power Mode, and Data Saver:
 * - Explicitly sets DOM defaultMuted/muted/playsInline
 * - Retries play() on loadedmetadata/canplay and unlocks on first touch/pointer/scroll
 * - Uses h-[100dvh] w-screen and poster fallback to prevent blank frames or toolbar clipping
 */
export function PersistentVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure DOM properties are explicitly set for strict mobile autoplay policies
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const tryPlay = () => {
      if (document.hidden || motionQuery.matches) {
        video.pause();
        return;
      }
      video.defaultMuted = true;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Will unlock on first user interaction listener below
        });
      }
    };

    tryPlay();

    const handleFirstInteraction = () => {
      tryPlay();
    };

    const handleVisibilityOrMotion = () => {
      if (document.hidden || motionQuery.matches) {
        video.pause();
      } else {
        tryPlay();
      }
    };

    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", handleVisibilityOrMotion);
    motionQuery.addEventListener("change", handleVisibilityOrMotion);

    // One-time gesture unlock for iOS Low Power Mode / Data Saver
    window.addEventListener("touchstart", handleFirstInteraction, { once: true, passive: true });
    window.addEventListener("pointerdown", handleFirstInteraction, { once: true, passive: true });
    window.addEventListener("scroll", handleFirstInteraction, { once: true, passive: true });

    return () => {
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", handleVisibilityOrMotion);
      motionQuery.removeEventListener("change", handleVisibilityOrMotion);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
    };
  }, []);

  const mobileWebviewAttrs = {
    "webkit-playsinline": "true",
    "x5-playsinline": "true",
  } as Record<string, string>;

  return (
    <div
      className="fixed inset-0 h-[100dvh] w-screen z-0 overflow-hidden pointer-events-none select-none bg-black"
      style={{ transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {/* Always keep poster rendered beneath video to prevent blank black flash */}
      <img
        src="/cinematic-poster.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
      />

      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        poster="/cinematic-poster.jpg"
        {...mobileWebviewAttrs}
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
