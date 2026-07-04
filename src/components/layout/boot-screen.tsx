"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAudio } from "@/hooks/use-audio";

const BOOT_LINES = [
  "Initializing Workspace...",
  "Loading Assets...",
  "Loading Projects...",
  "Loading Certificates...",
  "Loading Experience...",
  "Loading Complete.",
  "System Ready.",
];

export function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const { play, bootPlayed, markBootPlayed } = useAudio();

  useEffect(() => {
    if (!bootPlayed) {
      play("boot");
      markBootPlayed();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineIndex((i) => Math.min(i + 1, BOOT_LINES.length));
    }, 260);

    const progressTimer = setInterval(() => {
      setProgress((p) => Math.min(p + 4, 100));
    }, 60);

    const exitTimer = setTimeout(() => setExiting(true), 2200);
    const completeTimer = setTimeout(onComplete, 2700);

    return () => {
      clearInterval(lineTimer);
      clearInterval(progressTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skip = () => {
    setExiting(true);
    setTimeout(onComplete, 400);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boot"
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-bg-primary px-6"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
        >
          <button
            onClick={skip}
            className="absolute bottom-8 right-8 font-mono text-xs text-text-muted transition-colors hover:text-accent-primary"
          >
            Skip →
          </button>

          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 font-mono text-2xl font-semibold tracking-[0.2em] text-white"
          >
            REVALDI<span className="text-accent-primary">.OS</span>
          </motion.h1>

          <div className="h-32 w-full max-w-md font-mono text-[13px] text-text-secondary">
            {BOOT_LINES.slice(0, lineIndex).map((line, i) => (
              <div key={line} className="flex items-center gap-2">
                <span className="text-accent-primary">
                  {i === BOOT_LINES.length - 1 ? "✔" : "$"}
                </span>
                <span>{line}</span>
              </div>
            ))}
            <span className="inline-block h-3.5 w-2 animate-[blink_1s_step-end_infinite] bg-accent-primary/70 align-middle" />
          </div>

          <div className="mt-6 h-1 w-full max-w-md overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
