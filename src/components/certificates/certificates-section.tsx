"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { certificates } from "@/data/certificates";
import { Badge } from "@/components/ui/badge";
import { CertificateViewer } from "./certificate-viewer";
import { useAudio } from "@/hooks/use-audio";

const CATEGORIES = ["All", ...Array.from(new Set(certificates.map((c) => c.category)))];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

export function CertificatesSection() {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { play } = useAudio();

  const filtered = useMemo(
    () => certificates.filter((c) => category === "All" || c.category === category),
    [category],
  );

  const active = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 pb-24 pt-32 md:pt-40">
      <header className="mb-10 text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-primary">Workspace / Certificates</p>
        <h2 className="mt-2 font-mono text-3xl font-bold text-white sm:text-4xl">Achievements</h2>
        <p className="mt-2 max-w-xl text-sm text-text-secondary md:mx-0 mx-auto">
          Formal recognitions from competency exams and an industry internship.
        </p>
      </header>

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Certificates", value: certificates.length },
          { label: "Highly Competent", value: certificates.filter((c) => c.description.includes("Sangat Kompeten")).length },
          { label: "Issuers", value: new Set(certificates.map((c) => c.issuer)).size },
          { label: "Categories", value: new Set(certificates.map((c) => c.category)).size },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-[16px] px-4 py-4 text-center">
            <div className="font-mono text-2xl font-bold text-accent-primary">{stat.value}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-wide text-text-muted">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className="cursor-interactive">
            <Badge variant={category === c ? "accent" : "default"} className="cursor-pointer px-4 py-1.5">
              {c}
            </Badge>
          </button>
        ))}
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((cert, i) => (
          <motion.button
            key={cert.id}
            variants={cardVariants}
            onClick={() => {
              play("click");
              setActiveIndex(i);
            }}
            onMouseEnter={() => play("hover")}
            className="cursor-interactive glass group flex flex-col overflow-hidden rounded-[20px] text-left transition-shadow hover:shadow-[0_20px_50px_rgba(0,229,255,0.15)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <Badge variant="accent" className="w-fit">{cert.category}</Badge>
              <h3 className="font-mono text-sm font-semibold text-white">{cert.title}</h3>
              <p className="font-mono text-[11px] text-accent-secondary">{cert.issuer}</p>
              <p className="mt-auto font-mono text-[10px] text-text-muted">{cert.date}</p>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <CertificateViewer
        certificate={active}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))
        }
        onNext={() => setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length))}
      />
    </div>
  );
}
