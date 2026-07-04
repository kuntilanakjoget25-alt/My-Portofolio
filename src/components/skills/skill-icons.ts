import { Code2, Network, Cpu, Wrench, type LucideIcon } from "lucide-react";
import type { SkillIconKey } from "@/types";

export const CATEGORY_ICONS: Record<SkillIconKey, LucideIcon> = {
  frontend: Code2,
  networking: Network,
  arduino: Cpu,
  tools: Wrench,
};
