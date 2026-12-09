import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { areas, dashboards } from "@/data/dashboards";
import type { DashboardArea } from "@/lib/types";
import { PageHeader } from "@/components/PageHeader";
import { DashboardCard } from "@/components/DashboardCard";
import { Reveal } from "@/components/Reveal";
import { CtaBlock } from "@/components/CtaBlock";
import { cn } from "@/lib/utils";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Dashboards() {
  useDocumentTitle("Dashboards");
  const [params, setParams] = useSearchParams();
  const active = (params.get("area") as DashboardArea | null) ?? null;
  const filtered = useMemo(() => (active ? dashboards.filter((d) => d.area === active) : dashboards), [active]);

  return (
    <>
      <PageHeader
        label="Portfólio"
        title="Dashboards em Power BI"
        intro="Cada painel resolve uma pergunta do negócio. Veja o que cada um mostra, para que serve e abra a versão interativa."
      />

      <section className="container py-12 md:py-16">
        <div role="group" aria-label="Filtrar por área" className="flex flex-wrap gap-2">
          {[null, ...areas].map((a) => {
            const isActive = active === a;
            return (
              <button
                key={a ?? "todas"}
                type="button"
                aria-pressed={isActive}
                onClick={() => setParams(a ? { area: a } : {}, { replace: true })}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs transition-colors duration-300",
                  isActive ? "border-brand bg-brand text-bg" : "border-line text-muted hover:border-brand/60 hover:text-fg",
                )}
              >
                {a ?? "Todas"}
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">{filtered.length} dashboards exibidos</p>

        <div key={active ?? "todas"} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 3) * 100}>
              <DashboardCard dashboard={d} />
            </Reveal>
          ))}
        </div>

        {dashboards.some((d) => d.isTemplate) && (
          <p className="mt-10 text-center font-mono text-xs text-muted">
            Os painéis marcados como "Modelo" usam dados fictícios para demonstração.
          </p>
        )}
      </section>

      <CtaBlock />
    </>
  );
}
