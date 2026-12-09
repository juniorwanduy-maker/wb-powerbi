import { cn } from "@/lib/utils";

/** Marca WB: ícone de barras + nome. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 transition-transform duration-700 ease-soft group-hover:-rotate-6 group-hover:scale-110" aria-hidden>
        <rect width="32" height="32" rx="8" fill="hsl(var(--surface))" stroke="hsl(var(--line))" />
        <rect x="8" y="17" width="4" height="8" rx="1" fill="hsl(var(--brand))" opacity=".5" />
        <rect x="14" y="12" width="4" height="13" rx="1" fill="hsl(var(--brand))" opacity=".75" />
        <rect x="20" y="7" width="4" height="18" rx="1" fill="hsl(var(--brand))" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight">
        WB<span className="ml-1.5 hidden font-mono text-[0.65rem] font-normal uppercase tracking-[0.18em] text-muted sm:inline">Business Intelligence</span>
      </span>
    </span>
  );
}
