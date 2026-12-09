import type { Dashboard } from "@/lib/types";
import { cn } from "@/lib/utils";

const accentVar = { brand: "--brand", cyan: "--cyan", violet: "--violet" } as const;

/** Gera números estáveis a partir do slug, para cada prévia ter um desenho diferente. */
function seeded(seed: string, count: number, min = 25, max = 100) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: count }, () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return min + (h % (max - min));
  });
}

interface Props {
  dashboard: Dashboard;
  className?: string;
  /** Anima barras e linha ao montar */
  animated?: boolean;
}

/**
 * Prévia ilustrativa de um dashboard (usada enquanto não houver print real).
 * Se dashboard.image estiver preenchido, exibe a imagem no lugar.
 */
export function DashboardPreview({ dashboard, className, animated = false }: Props) {
  if (dashboard.image) {
    return (
      <div className={cn("aspect-[16/9] overflow-hidden rounded-md border border-line bg-bg", className)}>
        <img src={dashboard.image} alt={`Print do dashboard ${dashboard.title}`} className="img-zoom object-top" loading="lazy" />
      </div>
    );
  }

  const color = `hsl(var(${accentVar[dashboard.accent]}))`;
  const bars = seeded(dashboard.slug, 12);
  const line = seeded(dashboard.slug + "l", 10, 20, 90);
  const kpiVals = seeded(dashboard.slug + "k", 3, 12, 98);
  const donut = 40 + (kpiVals[0] % 45);
  const points = line.map((v, i) => `${(i / (line.length - 1)) * 100},${100 - v}`).join(" ");

  return (
    <div
      role="img"
      aria-label={`Prévia ilustrativa do dashboard ${dashboard.title}`}
      className={cn("relative overflow-hidden rounded-md border border-line bg-bg p-3 sm:p-4", className)}
    >
      {/* Barra superior */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
          <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted">{dashboard.area}</span>
        </div>
        <div className="flex gap-1">
          {["Mês", "Ano"].map((t, i) => (
            <span key={t} className={cn("rounded px-1.5 py-0.5 font-mono text-[0.55rem]", i === 0 ? "bg-line text-fg" : "text-muted")}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-2">
        {dashboard.kpis.slice(0, 3).map((k, i) => (
          <div key={k} className="rounded border border-line/70 bg-surface p-2">
            <p className="truncate font-mono text-[0.5rem] uppercase tracking-wider text-muted">{k}</p>
            <p className="mt-1 font-display text-sm font-semibold sm:text-base">
              {i === 1 ? `${kpiVals[i]}%` : `${kpiVals[i]},${(kpiVals[i] * 7) % 10}k`}
            </p>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full" style={{ width: `${kpiVals[i]}%`, background: color, opacity: 1 - i * 0.25 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Gráficos */}
      <div className="mt-2 grid grid-cols-5 gap-2">
        <div className="col-span-3 rounded border border-line/70 bg-surface p-2">
          <div className="flex h-20 items-end gap-[3px] sm:h-24">
            {bars.map((v, i) => (
              <div
                key={i}
                className={cn("flex-1 origin-bottom rounded-t-sm", animated && "animate-grow-y")}
                style={{ height: `${v}%`, background: color, opacity: 0.35 + (i / bars.length) * 0.65, animationDelay: `${i * 50}ms` }}
              />
            ))}
          </div>
        </div>
        <div className="col-span-2 flex items-center justify-center rounded border border-line/70 bg-surface p-2">
          <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90 sm:h-20 sm:w-20" aria-hidden>
            <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(var(--line))" strokeWidth="5" />
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke={color}
              strokeWidth="5"
              strokeDasharray={`${(donut / 100) * 88} 88`}
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="col-span-5 rounded border border-line/70 bg-surface p-2">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-12 w-full sm:h-14" aria-hidden>
            <polyline
              points={points}
              fill="none"
              stroke="hsl(var(--cyan))"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeDasharray="600"
              className={animated ? "animate-draw" : undefined}
            />
            <polyline points={`0,100 ${points} 100,100`} fill="hsl(var(--cyan) / 0.08)" stroke="none" />
          </svg>
        </div>
      </div>
    </div>
  );
}
