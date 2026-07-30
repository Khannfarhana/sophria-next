"use client";

import { useEffect, useState } from "react";

const SPLASH_KEY = "sophria-splash-shown";
/** How long the intro plays before fading (ms). */
const HOLD_MS = 2400;
const REDUCED_HOLD_MS = 900;
const FADE_MS = 700;

/**
 * Branded intro loader: a minimal side-profile SUV sits over night black while
 * only its wheel spokes rotate. The overlay plays once per browser session.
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
      {/* Faint gold ambience, same motif as the page heroes */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_38%,rgba(201,167,106,0.10),transparent_65%)]" />

      <svg
        viewBox="0 0 640 260"
        fill="none"
        className="relative w-[min(84vw,560px)]"
      >
        <defs>
          <linearGradient id="splash-silver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fafafa" />
            <stop offset="1" stopColor="#77777c" />
          </linearGradient>
          <linearGradient id="splash-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.11" />
            <stop offset="1" stopColor="#c9a76a" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Original silhouette based on the reference's simple side profile. */}
        <path
          d="M52 184 L55 151 C57 133 70 121 89 116 L166 104 L216 59
             C232 45 251 38 275 36 H414 C438 37 459 46 476 63
             L510 100 L552 109 C570 113 580 126 582 144 L586 184
             H511 C507 151 485 132 457 132 C429 132 407 151 403 184
             H232 C228 151 206 132 178 132 C150 132 128 151 124 184 Z"
          fill="url(#splash-body)"
          stroke="url(#splash-silver)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Panoramic glasshouse */}
        <path
          d="M181 103 L220 65 C234 52 253 46 275 45 H414
             C433 46 448 53 461 68 L490 103 Z"
          fill="#0d0d0e"
          stroke="url(#splash-silver)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <g
          stroke="url(#splash-silver)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.62"
        >
          <path d="M330 46 L327 103 M420 47 L431 103" />
          <path d="M64 132 H108 L88 147 H55 M552 120 H577 L580 146 H554" />
          <path d="M294 123 H315 M405 123 H426" />
        </g>

        {/* Static tyres */}
        <g fill="#0d0d0e" stroke="url(#splash-silver)" strokeWidth="3">
          <circle cx="178" cy="184" r="43" />
          <circle cx="457" cy="184" r="43" />
        </g>

        {/* Only these spoke groups move. */}
        <g
          className="splash-wheel splash-wheel-front"
          stroke="url(#splash-silver)"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <circle cx="178" cy="184" r="28" fill="#151518" />
          <path d="M178 157 V174 M178 194 V211 M151 184 H168 M188 184 H205" />
          <path d="M159 165 L171 177 M185 191 L197 203 M197 165 L185 177 M171 191 L159 203" />
          <circle cx="178" cy="184" r="7" fill="#c9a76a" stroke="none" />
        </g>
        <g
          className="splash-wheel splash-wheel-rear"
          stroke="url(#splash-silver)"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <circle cx="457" cy="184" r="28" fill="#151518" />
          <path d="M457 157 V174 M457 194 V211 M430 184 H447 M467 184 H484" />
          <path d="M438 165 L450 177 M464 191 L476 203 M476 165 L464 177 M450 191 L438 203" />
          <circle cx="457" cy="184" r="7" fill="#c9a76a" stroke="none" />
        </g>
      </svg>

      <div className="relative mt-1 text-center">
        <div className="font-display text-4xl tracking-wide text-white md:text-5xl">
          Soph<span className="text-gold-soft">Ria</span>
        </div>
        <div className="mt-4 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gold/60 md:w-16" />
          <span className="text-[0.65rem] uppercase tracking-[0.45em] text-white/75 md:text-xs">
            Limousine Services
          </span>
          <span className="h-px w-10 bg-gold/60 md:w-16" />
        </div>
      </div>
    </div>
  );
}
