"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BootScreen } from "@/components/layout/boot-screen";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CustomCursor } from "@/components/shared/custom-cursor";
import { BackgroundSystem } from "@/components/background/background-system";
import { HeroSection } from "@/components/hero/hero-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { CertificatesSection } from "@/components/certificates/certificates-section";
import { SkillsDashboard } from "@/components/skills/skills-dashboard";
import { ContactSection } from "@/components/contact/contact-section";
import { useWorkspace } from "@/hooks/use-workspace";

const SECTION_MAP = {
  home: HeroSection,
  projects: ProjectsSection,
  certificates: CertificatesSection,
  skills: SkillsDashboard,
  contact: ContactSection,
};

function WorkspaceStage() {
  const { current, direction } = useWorkspace();
  const Section = SECTION_MAP[current];

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.main
        key={current}
        custom={direction}
        initial={{ opacity: 0, x: direction * 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction * -24 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <Section />
      </motion.main>
    </AnimatePresence>
  );
}

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      {!booted && <BootScreen onComplete={() => setBooted(true)} />}
      {booted && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <CustomCursor />
          <BackgroundSystem />
          <Navbar />
          <WorkspaceStage />
          <Footer />
        </motion.div>
      )}
    </>
  );
}
