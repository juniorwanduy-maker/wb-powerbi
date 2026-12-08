import { cn } from "@/lib/utils";

/** Rótulo técnico: // 01 TEXTO */
export function SectionLabel({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("label flex items-center gap-3", className)}>
      <span className="text-brand">//</span>
      {index && <span className="text-fg">{index}</span>}
      <span>{children}</span>
    </p>
  );
}
