import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names safely, resolving conflicting utility classes.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number with a "+" suffix once it reaches the given ceiling.
 */
export function formatCounter(value: number, ceiling?: number): string {
  if (ceiling && value >= ceiling) return `${ceiling}+`;
  return `${value}`;
}

/**
 * Copy text to the clipboard, returning whether it succeeded.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
