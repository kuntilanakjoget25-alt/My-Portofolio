"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { useWorkspace, WORKSPACES, type Workspace } from "@/hooks/use-workspace";
import { useAudio } from "@/hooks/use-audio";
import { cn } from "@/lib/utils";

const LABELS: Record<Workspace, string> = {
  home: "Home",
  projects: "Projects",
  certificates: "Certificates",
  skills: "Skills",
  contact: "Contact",
};

export function Navbar() {
  const { current, navigate } = useWorkspace();
  const { muted, toggleMute, play } = useAudio();
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (w: Workspace) => {
    navigate(w);
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav className="glass flex h-[72px] w-full max-w-[1280px] items-center justify-between rounded-[24px] px-6">
        <button
          onClick={() => go("home")}
          onMouseEnter={() => play("hover")}
          className="cursor-interactive font-mono text-lg font-semibold tracking-wide text-white transition-[text-shadow] hover:[text-shadow:0_0_16px_rgba(0,229,255,0.6)]"
        >
          REVALDI<span className="text-accent-primary">.OS</span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {WORKSPACES.map((w) => (
            <li key={w} className="relative">
              <button
                onClick={() => go(w)}
                onMouseEnter={() => play("hover")}
                className={cn(
                  "cursor-interactive relative rounded-full px-4 py-2 font-mono text-[13px] transition-colors",
                  current === w
                    ? "text-white"
                    : "text-text-secondary hover:text-white",
                )}
              >
                {LABELS[w]}
                {current === w && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.06] shadow-[0_0_16px_rgba(0,229,255,0.25)] ring-1 ring-accent-primary/30"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={toggleMute}
            className="cursor-interactive flex h-10 w-10 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-white/5 hover:text-accent-primary"
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="cursor-interactive flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:bg-white/5 hover:text-accent-primary md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute left-4 right-4 top-[88px] z-40 rounded-[20px] p-3 md:hidden"
        >
          {WORKSPACES.map((w) => (
            <button
              key={w}
              onClick={() => go(w)}
              className={cn(
                "cursor-interactive block w-full rounded-xl px-4 py-3 text-left font-mono text-sm",
                current === w ? "bg-white/[0.06] text-white" : "text-text-secondary",
              )}
            >
              {LABELS[w]}
            </button>
          ))}
        </motion.div>
      )}
    </header>
  );
}
