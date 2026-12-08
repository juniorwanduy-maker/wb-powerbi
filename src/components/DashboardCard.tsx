import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Dashboard } from "@/lib/types";
import { DashboardPreview } from "./DashboardPreview";
import { OpenDashboardButton } from "./OpenDashboardButton";

/** Cartão de dashboard: prévia, área, título, resumo, link de detalhe e botão para abrir. */
export function DashboardCard({ dashboard }: { dashboard: Dashboard }) {
  return (
    <article className="card group flex h-full flex-col p-3 transition-[border-color,transform] duration-300 ease-soft hover:-translate-y-1 hover:border-brand/50">
      <Link to={`/dashboards/${dashboard.slug}`} aria-label={`Ver detalhes: ${dashboard.title}`}>
        <DashboardPreview dashboard={dashboard} />
      </Link>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="label">{dashboard.area}</p>
          {dashboard.isTemplate && (
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-muted">
              Modelo
            </span>
          )}
        </div>
        <h3 className="mt-3 text-xl leading-tight">
          <Link to={`/dashboards/${dashboard.slug}`} className="transition-colors hover:text-brand">
            {dashboard.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{dashboard.summary}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link to={`/dashboards/${dashboard.slug}`} className="link-arrow">
            Para que serve <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <OpenDashboardButton dashboard={dashboard} size="sm" />
        </div>
      </div>
    </article>
  );
}
