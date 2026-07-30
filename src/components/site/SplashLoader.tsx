"use client";

import { useEffect, useState } from "react";

const SPLASH_KEY = "sophria-splash-shown";
/** How long the intro plays before fading (ms). */
const HOLD_MS = 2400;
const REDUCED_HOLD_MS = 900;
const FADE_MS = 700;

/**
 * Branded text-only intro over night black. Plays once per browser session.
 */
export function SplashLoader() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SPLASH_KEY)) return;
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      return; // no storage → skip rather than replay on every navigation
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showTimer = setTimeout(() => setVisible(true), 0);
    const hold = reduced ? REDUCED_HOLD_MS : HOLD_MS;
    const exitTimer = setTimeout(() => setExiting(true), hold);
    const doneTimer = setTimeout(() => setVisible(false), hold + FADE_MS);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night px-6 transition-opacity duration-700 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Faint gold ambience, same motif as the page heroes. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_38%,rgba(201,167,106,0.10),transparent_65%)]" />

      <div className="relative text-center">
        <div className="splash-wordmark font-display text-5xl font-semibold leading-none text-white md:text-7xl">
          Soph<span className="splash-wordmark-accent">Ria</span>
        </div>
        <div className="splash-tagline mt-5 text-[0.65rem] uppercase tracking-[0.45em] text-white/60 md:text-xs">
          Limousine Services
        </div>
      </div>
    </div>
  );
}
