"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export function ProjectsSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        query.trim() === "" ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.technologies.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 pb-24 pt-32 md:pt-40">
      <header className="mb-10 text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-primary">Workspace / Projects</p>
        <h2 className="mt-2 font-mono text-3xl font-bold text-white sm:text-4xl">Selected Work</h2>
        <p className="mt-2 max-w-xl text-sm text-text-secondary md:mx-0 mx-auto">
          A collection of websites built end-to-end — from layout to launch.
        </p>
      </header>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="glass flex h-11 w-full items-center gap-2 rounded-full px-4 sm:max-w-xs">
          <Search size={15} className="text-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech..."
            className="w-full bg-transparent font-mono text-[13px] text-white placeholder:text-text-muted focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className="cursor-interactive"
            >
              <Badge
                variant={category === c ? "accent" : "default"}
                className={cn(
                  "cursor-pointer px-4 py-1.5 transition-colors",
                  category === c ? "" : "hover:text-white",
                )}
              >
                {c}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass flex flex-col items-center gap-2 rounded-[20px] py-16 text-center">
          <p className="font-mono text-sm text-text-secondary">No projects match your search.</p>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
