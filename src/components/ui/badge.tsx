import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wide",
  {
    variants: {
      variant: {
        default: "border-white/15 bg-white/[0.04] text-text-secondary",
        accent: "border-accent-primary/40 bg-accent-primary/[0.08] text-accent-secondary",
        success: "border-success/40 bg-success/[0.08] text-success",
        warning: "border-warning/40 bg-warning/[0.08] text-warning",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
