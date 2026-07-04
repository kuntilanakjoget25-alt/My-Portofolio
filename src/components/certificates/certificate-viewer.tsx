"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import type { Certificate } from "@/types";
import { Badge } from "@/components/ui/badge";

export function CertificateViewer({
  certificate,
  onClose,
  onPrev,
  onNext,
}: {
  certificate: Certificate | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <Dialog.Root open={Boolean(certificate)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm data-[state=open]:animate-[fadeIn_0.25s_ease-out]" />
        <Dialog.Content className="fixed inset-0 z-[100] flex items-center justify-center p-4 outline-none sm:p-10">
          {certificate && (
            <div className="glass relative flex w-full max-w-3xl flex-col overflow-hidden rounded-[24px]">
              <Dialog.Title className="sr-only">{certificate.title}</Dialog.Title>
              <Dialog.Close className="cursor-interactive absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70">
                <X size={16} />
              </Dialog.Close>

              <button
                onClick={onPrev}
                className="cursor-interactive absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
                aria-label="Previous certificate"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={onNext}
                className="cursor-interactive absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
                aria-label="Next certificate"
              >
                <ChevronRight size={18} />
              </button>

              <div className="relative aspect-[4/3] w-full bg-black">
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  fill
                  sizes="768px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col gap-2 p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{certificate.category}</Badge>
                  <span className="font-mono text-[11px] text-text-muted">{certificate.date}</span>
                </div>
                <h3 className="font-mono text-lg font-semibold text-white">{certificate.title}</h3>
                <p className="font-mono text-xs text-accent-secondary">{certificate.issuer}</p>
                <p className="text-[13px] leading-relaxed text-text-secondary">{certificate.description}</p>
                <a
                  href={certificate.pdf}
                  download
                  className="cursor-interactive mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-accent-primary"
                >
                  <Download size={13} /> Download PDF
                </a>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
