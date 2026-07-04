import { siteConfig } from "@/data/contact";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] px-6 py-8 text-center">
      <p className="font-mono text-xs text-text-muted">
        © {new Date().getFullYear()} {siteConfig.brand} — Built with Next.js, React & TypeScript
      </p>
      <p className="mt-1 font-mono text-[11px] text-text-muted/70">{siteConfig.version}</p>
    </footer>
  );
}
