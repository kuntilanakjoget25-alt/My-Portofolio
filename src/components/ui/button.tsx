"use client";

import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useAudio } from "@/hooks/use-audio";

const buttonVariants = cva(
  "cursor-interactive inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] px-6 font-mono text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary:
          "glass border-accent-primary/40 text-white shadow-[0_0_0_rgba(0,229,255,0)] hover:-translate-y-0.5 hover:border-accent-primary/70 hover:shadow-[0_0_28px_rgba(0,229,255,0.35)]",
        secondary:
          "border border-white/15 bg-white/[0.03] text-text-secondary hover:-translate-y-0.5 hover:border-white/30 hover:text-white",
        outline:
          "border border-accent-primary/50 bg-transparent text-accent-primary hover:-translate-y-0.5 hover:bg-accent-primary/10",
        ghost:
          "text-text-secondary hover:text-white hover:bg-white/5",
        danger:
          "border border-danger/40 bg-danger/10 text-danger hover:border-danger/70 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]",
      },
      size: {
        default: "min-h-12 px-6",
        sm: "min-h-10 px-4 text-xs",
        icon: "h-12 w-12 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  playSound?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, playSound = true, onClick, onMouseEnter, ...props }, ref) => {
    const { play } = useAudio();

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={(e) => {
          if (playSound) play("click");
          onClick?.(e);
        }}
        onMouseEnter={(e) => {
          if (playSound) play("hover");
          onMouseEnter?.(e);
        }}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
