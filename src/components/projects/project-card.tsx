"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Globe } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";
import { useAudio } from "@/hooks/use-audio";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

const STATUS_LABEL: Record<Project["status"], string> = {
  completed: "🟢 Completed",
  "in-progress": "🟡 In Progress",
  updated: "🔵 Updated",
};

export function ProjectCard({ project }: { project: Project }) {
  const { play } = useAudio();

  return (
    <motion.a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => play("click")}
      onMouseEnter={() => play("hover")}
      variants={cardVariants}
      whileHover={{ y: -6 }}
      className="cursor-interactive glass group relative flex flex-col overflow-hidden rounded-[20px] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(0,229,255,0.15)]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-bg-primary/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex flex-col items-center gap-1 text-center">
            <Globe className="text-accent-primary" size={22} />
            <span className="font-mono text-xs font-medium text-white">View Website ↗</span>
            <span className="font-mono text-[10px] text-text-muted">Click to explore this project</span>
          </div>
        </div>
        {project.featured && (
          <span className="absolute left-3 top-3">
            <Badge variant="accent">⭐ Featured</Badge>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-mono text-[15px] font-semibold text-white">{project.name}</h3>
            <p className="mt-0.5 font-mono text-[11px] text-text-muted">
              {project.category} • {project.year}
            </p>
          </div>
          <Badge variant="success" className="shrink-0">
            {STATUS_LABEL[project.status]}
          </Badge>
        </div>

        <p className="line-clamp-2 text-[13px] leading-relaxed text-text-secondary">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
