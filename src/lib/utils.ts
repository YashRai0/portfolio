import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Trim whitespace, strip accidental surrounding quotes, and ignore template placeholders. */
export function normalizeEnvValue(raw: string | undefined): string | undefined {
  if (!raw) return undefined
  const cleaned = raw.trim().replace(/^["']|["']$/g, "")
  if (!cleaned || cleaned === "placeholder" || cleaned.startsWith("your_")) {
    return undefined
  }
  return cleaned
}
