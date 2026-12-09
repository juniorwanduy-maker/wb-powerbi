import type { Dashboard } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Print de um dashboard numa moldura arredondada com brilho verde-limão por trás. */
export function PrintFrame({ dashboard, className }: { dashboard: Dashboard; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute -inset-4 rounded-[2rem] bg-brand/10 blur-3xl" aria-hidden />
      <div className="card card-hover relative p-3">
        <img src={dashboard.image} alt={`Print do dashboard ${dashboard.title}`} className="w-full rounded-md" loading="lazy" />
      </div>
    </div>
  );
}
