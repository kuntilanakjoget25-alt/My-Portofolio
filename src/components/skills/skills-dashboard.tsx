"use client";

import { skillCategories } from "@/data/skills";
import { SkillCard } from "./skill-card";
import { SkillsParticles } from "./skills-particles";

export function SkillsDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[1280px] overflow-hidden px-6 pb-24 pt-32 md:pt-40">
      <SkillsParticles />

      <header className="relative mb-10 text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-primary">
          Workspace / Skills
        </p>
        <h2 className="mt-2 font-mono text-3xl font-bold text-white sm:text-4xl">
          Cyber Skills Dashboard
        </h2>
        <p className="mt-2 max-w-xl text-sm text-text-secondary md:mx-0 mx-auto">
          A real-time readout of what I build with — frontend engineering, networking,
          embedded systems, and the tools that hold it all together.
        </p>
      </header>

      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillCategories.map((category, i) => (
          <SkillCard key={category.id} category={category} index={i} />
        ))}
      </div>
    </div>
  );
}
