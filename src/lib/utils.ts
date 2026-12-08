import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formata data ISO (AAAA-MM-DD) em português, ex: 12 de março de 2026 */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

/** Formata índice como número de dois dígitos, ex: 1 vira "01" */
export const pad = (n: number) => String(n).padStart(2, "0");
