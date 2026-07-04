"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Replaces the native cursor with a `</>` glyph that glows and grows
 * magnetically over interactive elements. Disabled entirely on touch
 * devices (fine-pointer + hover media query).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    if (mq.matches) document.documentElement.classList.add("custom-cursor-active");

    const pos = { x: 0, y: 0 };
    let raf = 0;

    const move = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, .cursor-interactive",
      );
      setActive(Boolean(interactive));
      if (!raf) {
        raf = requestAnimationFrame(() => {
          if (dotRef.current) {
            dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
          }
          raf = 0;
        });
      }
    };

    const hide = () => setVisible(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", hide);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", hide);
      document.documentElement.classList.remove("custom-cursor-active");
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className={`flex items-center justify-center rounded-full border font-mono transition-all duration-200 ease-out ${
          active
            ? "h-11 w-11 border-accent-primary/70 bg-accent-primary/10 text-[13px] text-accent-primary shadow-[0_0_20px_rgba(0,229,255,0.55)]"
            : "h-7 w-7 border-accent-primary/40 bg-white/5 text-[10px] text-accent-primary/80 shadow-[0_0_10px_rgba(0,229,255,0.3)]"
        }`}
      >
        {"</>"}
      </div>
    </div>
  );
}
