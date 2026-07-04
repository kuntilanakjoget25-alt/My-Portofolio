"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Mail, MessageCircle, Code2, AtSign, Send } from "lucide-react";
import { contactChannels, siteConfig } from "@/data/contact";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/utils";
import { useAudio } from "@/hooks/use-audio";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  whatsapp: MessageCircle,
  email: Mail,
  instagram: AtSign,
  github: Code2,
};

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const { play } = useAudio();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (id: string, text: string) => {
    if (!text) return;
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      play("success");
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email.";
    if (form.message.trim().length < 10) next.message = "Message must be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      play("error");
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    play("success");
    setToast("Opening your email client...");
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 pb-24 pt-32 md:pt-40">
      <header className="mb-10 text-center md:text-left">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-primary">Workspace / Contact</p>
        <h2 className="mt-2 font-mono text-3xl font-bold text-white sm:text-4xl">Let&apos;s Build Something</h2>
        <p className="mt-2 max-w-xl text-sm text-text-secondary md:mx-0 mx-auto">
          Open to freelance work, collaborations, and interesting problems.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {contactChannels.map((channel) => {
            const Icon = ICONS[channel.id] ?? Mail;
            return (
              <GlassPanel key={channel.id} className="flex flex-col gap-3 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-primary/10 text-accent-primary">
                    <Icon size={17} />
                  </div>
                  <div>
                    <p className="font-mono text-sm font-semibold text-white">{channel.label}</p>
                    <p className="font-mono text-[11px] text-text-muted">{channel.description}</p>
                  </div>
                </div>
                <p className="truncate font-mono text-[13px] text-text-secondary">{channel.value}</p>
                <div className="mt-auto flex gap-2 pt-1">
                  {channel.available ? (
                    <>
                      <a
                        href={channel.href ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play("click")}
                        className="cursor-interactive flex-1 rounded-full border border-accent-primary/40 px-3 py-2 text-center font-mono text-xs text-accent-primary transition-colors hover:bg-accent-primary/10"
                      >
                        {channel.actionLabel}
                      </a>
                      <button
                        onClick={() => handleCopy(channel.id, channel.copyValue)}
                        aria-label={`Copy ${channel.label}`}
                        className="cursor-interactive flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-text-secondary transition-colors hover:border-white/30 hover:text-white"
                      >
                        {copiedId === channel.id ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                      </button>
                    </>
                  ) : (
                    <span className="w-full rounded-full border border-white/10 px-3 py-2 text-center font-mono text-xs text-text-muted">
                      {channel.actionLabel}
                    </span>
                  )}
                </div>
              </GlassPanel>
            );
          })}
        </div>

        <GlassPanel className="p-6 sm:p-8">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
                <Check size={24} />
              </div>
              <p className="font-mono text-sm text-white">Your email client should be opening now.</p>
              <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
                Send Another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="mb-1.5 block font-mono text-xs text-text-secondary">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={cn(
                    "w-full rounded-xl border bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder:text-text-muted focus:outline-none",
                    errors.name ? "border-danger/60" : "border-white/10 focus:border-accent-primary/50",
                  )}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 font-mono text-[11px] text-danger">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs text-text-secondary">Email</label>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={cn(
                    "w-full rounded-xl border bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder:text-text-muted focus:outline-none",
                    errors.email ? "border-danger/60" : "border-white/10 focus:border-accent-primary/50",
                  )}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 font-mono text-[11px] text-danger">{errors.email}</p>}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs text-text-secondary">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className={cn(
                    "w-full resize-none rounded-xl border bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder:text-text-muted focus:outline-none",
                    errors.message ? "border-danger/60" : "border-white/10 focus:border-accent-primary/50",
                  )}
                  placeholder="Tell me about your project..."
                />
                {errors.message && <p className="mt-1 font-mono text-[11px] text-danger">{errors.message}</p>}
              </div>

              <Button type="submit" variant="primary" className="justify-center">
                <Send size={14} /> Send Message
              </Button>
            </form>
          )}
        </GlassPanel>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-3 font-mono text-xs text-white"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
