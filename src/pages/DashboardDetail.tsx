import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { getDashboard, getNextDashboard } from "@/data/dashboards";
import { DashboardPreview } from "@/components/DashboardPreview";
import { OpenDashboardButton } from "@/components/OpenDashboardButton";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { CtaBlock } from "@/components/CtaBlock";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import NotFound from "./NotFound";

export default function DashboardDetail() {
  const { slug = "" } = useParams();
  const dashboard = getDashboard(slug);
  useDocumentTitle(dashboard?.title);
  if (!dashboard) return <NotFound />;
  const next = getNextDashboard(dashboard.slug);

  const meta = [
    { label: "Área", value: dashboard.area },
    { label: "Quem usa", value: dashboard.audience },
    { label: "Fontes de dados", value: dashboard.sources.join(", ") },
    { label: "Ferramenta", value: "Microsoft Power BI" },
  ];

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line">
        <div className="grid-bg absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="glow absolute inset-0" aria-hidden />
        <Reveal className="container relative pb-12 pt-32 md:pt-40">
          <Link to="/dashboards" className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-brand">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Todos os dashboards
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SectionLabel>{dashboard.area}</SectionLabel>
            {dashboard.isTemplate && (
              <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                Modelo com dados fictícios
              </span>
            )}
          </div>
          <h1 className="mt-5 max-w-4xl text-display-sm">{dashboard.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{dashboard.summary}</p>
          <div className="mt-8">
            <OpenDashboardButton dashboard={dashboard} size="lg" />
          </div>
        </Reveal>
      </header>

      {/* Visualização: incorporado (iframe), print ou prévia */}
      <Reveal className="container py-12 md:py-16">
        <div className={dashboard.embedUrl ? "card p-3" : "card mx-auto max-w-5xl p-3"}>
          {dashboard.embedUrl ? (
            <div className="aspect-[16/10] overflow-hidden rounded-md">
              <iframe
                src={dashboard.embedUrl}
                title={`Dashboard interativo: ${dashboard.title}`}
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : (
            <DashboardPreview dashboard={dashboard} animated className={dashboard.image ? "aspect-auto [&_img]:object-contain" : "md:p-6"} />
          )}
        </div>
        {!dashboard.embedUrl && !dashboard.image && (
          <p className="mt-3 font-mono text-xs text-muted">Prévia ilustrativa. A versão interativa abre pelo botão acima.</p>
        )}
      </Reveal>

      <section className="container grid gap-14 pb-section lg:grid-cols-12">
        <Reveal as="aside" className="lg:col-span-4">
          <dl className="card divide-y divide-line lg:sticky lg:top-28">
            {meta.map((m) => (
              <div key={m.label} className="p-5">
                <dt className="label">{m.label}</dt>
                <dd className="mt-1.5 text-sm">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="space-y-14 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <SectionLabel index="01">O que mostra</SectionLabel>
            <p className="mt-5 text-lg leading-relaxed text-fg/90">{dashboard.whatItShows}</p>
          </Reveal>
          <Reveal>
            <SectionLabel index="02">Para que serve</SectionLabel>
            <ul className="mt-5 space-y-3">
              {dashboard.purpose.map((p) => (
                <li key={p} className="flex gap-3 leading-relaxed">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <SectionLabel index="03">Indicadores (KPIs)</SectionLabel>
            <ul className="mt-5 flex flex-wrap gap-2">
              {dashboard.kpis.map((k) => (
                <li key={k} className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs">{k}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Link to={`/dashboards/${next.slug}`} className="group block border-t border-line">
        <div className="container flex flex-col justify-between gap-6 py-14 md:flex-row md:items-center">
          <div>
            <p className="label">Próximo dashboard</p>
            <p className="mt-3 font-display text-3xl font-semibold transition-colors group-hover:text-brand md:text-5xl">{next.title}</p>
          </div>
          <ArrowRight className="h-10 w-10 text-brand transition-transform duration-300 group-hover:translate-x-2" aria-hidden />
        </div>
      </Link>

      <CtaBlock />
    </article>
  );
}
