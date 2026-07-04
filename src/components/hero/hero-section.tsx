"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { useTyping } from "@/hooks/use-typing";
import { useWorkspace } from "@/hooks/use-workspace";
import { siteConfig } from "@/data/contact";

const TECH_TAGS = ["React", "Next.js", "TypeScript", "Tailwind", "Arduino", "Networking"];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function HeroSection() {
  const { navigate } = useWorkspace();
  const typed = useTyping(siteConfig.roles);
  const frameRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-72px)] w-full max-w-[1280px] flex-col-reverse items-center gap-12 px-6 pb-20 pt-32 md:flex-row md:items-center md:justify-between md:pt-40">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex max-w-xl flex-col items-center text-center md:items-start md:text-left"
      >
        <motion.div variants={item}>
          <GlassPanel className="inline-flex items-center gap-2 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="font-mono text-xs text-text-secondary">Available For Freelance</span>
          </GlassPanel>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 font-mono text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Revaldi Dava
          <br />
          Saputra
        </motion.h1>

        <motion.p variants={item} className="mt-4 h-7 font-mono text-lg text-accent-secondary">
          {typed}
          <span className="animate-[blink_1s_step-end_infinite]">|</span>
        </motion.p>

        <motion.p variants={item} className="mt-2 text-sm italic text-text-muted">
          {siteConfig.motto}
        </motion.p>

        <motion.p variants={item} className="mt-5 max-w-md text-[15px] leading-relaxed text-text-secondary">
          {siteConfig.description}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <Button variant="primary" onClick={() => navigate("projects")}>
            View Projects
          </Button>
          <Button variant="secondary" onClick={() => navigate("certificates")}>
            Certificates
          </Button>
          <Button variant="outline" onClick={() => navigate("contact")}>
            Contact Me
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative shrink-0"
        style={{ perspective: 1000 }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <motion.div
          ref={frameRef}
          style={{ rotateX, rotateY }}
          className="glass relative h-64 w-64 overflow-hidden rounded-[24px] shadow-[0_0_60px_rgba(0,229,255,0.15)] sm:h-80 sm:w-80"
        >
          <Image
            src="/images/profile.png"
            alt="Portrait of Revaldi Dava Saputra"
            fill
            priority
            sizes="(min-width: 640px) 320px, 256px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/40 via-transparent to-transparent" />
        </motion.div>

        {TECH_TAGS.map((tag, i) => {
          const angle = (i / TECH_TAGS.length) * Math.PI * 2;
          const radius = 155;
          return (
            <span
              key={tag}
              className="glass absolute rounded-full px-3 py-1 font-mono text-[11px] text-accent-secondary animate-[float_7s_ease-in-out_infinite]"
              style={{
                top: `calc(50% + ${Math.sin(angle) * radius}px)`,
                left: `calc(50% + ${Math.cos(angle) * radius}px)`,
                animationDelay: `${i * 0.4}s`,
              }}
            >
              {tag}
            </span>
          );
        })}
      </motion.div>

      <button
        onClick={() => navigate("projects")}
        className="cursor-interactive absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[11px] text-text-muted transition-colors hover:text-accent-primary md:flex"
      >
        Explore Workspace
        <ChevronDown className="animate-bounce" size={16} />
      </button>
    </div>
  );
}
