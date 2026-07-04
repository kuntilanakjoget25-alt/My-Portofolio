"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SkillCategory } from "@/types";
import { CATEGORY_ICONS } from "./skill-icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function SkillCard({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  // Outer wrapper: owned entirely by GSAP (scroll-in fade-up, then idle float).
  const wrapperRef = useRef<HTMLDivElement>(null);
  // Inner card: owned entirely by CSS (hover lift + glow), never touched by GSAP,
  // so the two transform sources never fight each other.
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const Icon = CATEGORY_ICONS[category.icon];

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(wrapper, { opacity: 1, y: 0 });
      barRefs.current.forEach((bar, i) => {
        if (bar) bar.style.width = `${category.items[i].percentage}%`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        wrapper,
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: (index % 2) * 0.12,
          ease: "power3.out",
          onComplete: () => {
            // Gentle continuous float once the entrance settles.
            gsap.to(wrapper, {
              y: -8,
              duration: 3 + (index % 4) * 0.3,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          },
        },
      );

      barRefs.current.forEach((bar, i) => {
        if (!bar) return;
        tl.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${category.items[i].percentage}%`,
            duration: 1.2,
            ease: "power2.out",
          },
          0.25 + i * 0.07,
        );
      });
    }, wrapper);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={wrapperRef} className="opacity-0">
      <div className="glass group relative overflow-hidden rounded-[20px] p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-accent-primary/50 hover:shadow-[0_12px_50px_rgba(0,229,255,0.25)] sm:p-7">
        {/* corner glow accent */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-primary/10 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/10 text-accent-primary shadow-[0_0_16px_rgba(0,229,255,0.25)] transition-shadow duration-300 group-hover:shadow-[0_0_24px_rgba(0,229,255,0.45)]">
            <Icon size={20} />
          </div>
          <h3 className="font-mono text-base font-semibold tracking-wide text-white sm:text-lg">
            {category.title}
          </h3>
        </div>

        <ul className="relative flex flex-col gap-4">
          {category.items.map((item, i) => (
            <li key={item.name}>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-mono text-[12.5px] text-text-secondary">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary shadow-[0_0_6px_rgba(0,229,255,0.9)]" />
                  {item.name}
                </span>
                <span className="font-mono text-[11px] font-medium text-accent-secondary">
                  {item.percentage}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  ref={(el) => {
                    barRefs.current[i] = el;
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary shadow-[0_0_10px_rgba(0,229,255,0.6)]"
                  style={{ width: 0 }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
