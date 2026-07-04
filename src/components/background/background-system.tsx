"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ParticlesLayer } from "./particles-layer";

const CODE_SNIPPETS = [
  'const developer = "Revaldi Dava Saputra"',
  'const role = "Frontend Developer"',
  "git commit -m \"Building the future\"",
  "export default Revaldi",
  "npm run dev",
  "interface Portfolio {}",
  "useEffect(() => {})",
  "display: flex;",
];

/**
 * Mouse-reactive radial spotlight. Desktop only — updates CSS custom
 * properties directly to avoid re-render cost.
 */
function useSpotlight(ref: React.RefObject<HTMLDivElement | null>, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        ref.current?.style.setProperty("--spot-x", `${e.clientX}px`);
        ref.current?.style.setProperty("--spot-y", `${e.clientY}px`);
        raf = 0;
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [ref, enabled]);
}

export function BackgroundSystem() {
  const reducedMotion = useReducedMotion();
  const spotlightRef = useRef<HTMLDivElement>(null);
  useSpotlight(spotlightRef, !reducedMotion);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg-primary">
      {/* Layer 01 — Base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#0b0b0b,#050505_70%)]" />

      {/* Layer 02 — Aurora */}
      <div className="absolute inset-0 opacity-20" aria-hidden>
        <div className="absolute -left-1/4 -top-1/4 h-[60vh] w-[60vw] rounded-full bg-accent-primary/30 blur-[120px] animate-[float_18s_ease-in-out_infinite]" />
        <div className="absolute -right-1/4 top-1/3 h-[50vh] w-[50vw] rounded-full bg-accent-secondary/20 blur-[140px] animate-[float_22s_ease-in-out_infinite_reverse]" />
        <div className="absolute bottom-0 left-1/3 h-[45vh] w-[45vw] rounded-full bg-accent-primary/10 blur-[130px] animate-[float_26s_ease-in-out_infinite]" />
      </div>

      {/* Layer 03 — AI grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Layer 04 — Floating code */}
      <div className="absolute inset-0 hidden font-mono text-[11px] text-white/[0.06] md:block" aria-hidden>
        {CODE_SNIPPETS.map((line, i) => (
          <span
            key={line}
            className="absolute animate-[float_20s_ease-in-out_infinite] whitespace-nowrap"
            style={{
              top: `${(i * 12.5 + 6) % 92}%`,
              left: `${(i * 23 + 4) % 88}%`,
              animationDelay: `${i * 1.4}s`,
              transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (i * 1.5)}deg)`,
            }}
          >
            {line}
          </span>
        ))}
      </div>

      {/* Layer 05 — Particles */}
      <ParticlesLayer reducedMotion={reducedMotion} />

      {/* Layer 07 — Noise overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.025]" aria-hidden>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {/* Layer 08 — Mouse spotlight (desktop only) */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 hidden opacity-[0.06] md:block"
        style={{
          background:
            "radial-gradient(600px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(0,229,255,0.5), transparent 70%)",
        }}
      />
    </div>
  );
}
