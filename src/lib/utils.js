import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Joins class names. When two Tailwind classes clash, the later one wins. */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
