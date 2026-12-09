import { Link } from "react-router-dom";
import { ArrowRight, Plug, Filter, Calculator, BarChart3, Share2 } from "lucide-react";
import { powerBi } from "@/data/site";
import { dashboards } from "@/data/dashboards";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { PrintFrame } from "@/components/PrintFrame";
import { CtaBlock } from "@/components/CtaBlock";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const stepIcons = [Plug, Filter, Calculator, BarChart3, Share2];

export default function PowerBI() {
  useDocumentTitle("O que é Power BI");
  return (
    <>
      <PageHeader
        label="Guia rápido"
        title={
          <>
            O que é <span className="text-gradient">Power BI</span> e para que serve?
          </>
        }
        intro="Uma explicação direta, sem termos técnicos, para entender por que tantas empresas usam o Power BI para acompanhar resultados."
      />

      {/* Definição */}
      <section className="py-section" aria-labelledby="definicao">
        <div className="container grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionLabel index="01">Definição</SectionLabel>
            <h2 id="definicao" className="mt-6 text-3xl md:text-4xl">Business Intelligence ao alcance de qualquer empresa</h2>
            <p className="mt-6 text-lg leading-relaxed text-fg/90">{powerBi.definition}</p>
            <blockquote className="mt-8 border-l-2 border-brand pl-5 leading-relaxed text-muted">{powerBi.simple}</blockquote>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <PrintFrame dashboard={dashboards[0]} />
          </Reveal>
        </div>
      </section>

      {/* Como funciona */}
      <section className="border-t border-line/50 py-section" aria-labelledby="como-funciona">
        <div className="container">
          <Reveal className="mb-14 max-w-2xl">
            <SectionLabel index="02">Como funciona</SectionLabel>
            <h2 id="como-funciona" className="mt-6 text-display-sm">Do dado espalhado ao painel em 5 etapas</h2>
          </Reveal>
          <ol className="grid gap-4 md:grid-cols-5">
            {powerBi.steps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <Reveal as="li" key={s.title} delay={i * 80} className="card card-hover group relative p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-brand transition-transform duration-700 ease-soft group-hover:-translate-y-1 group-hover:scale-110" aria-hidden />
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Para que serve */}
      <section className="border-t border-line/50 py-section" aria-labelledby="para-que-serve">
        <div className="container">
          <Reveal className="mb-14 max-w-2xl">
            <SectionLabel index="03">Para que serve</SectionLabel>
            <h2 id="para-que-serve" className="mt-6 text-display-sm">O que muda na rotina da empresa</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {powerBi.uses.map((u, i) => (
              <Reveal key={u.title} delay={(i % 3) * 80} className={i === 1 ? "card-brand card-hover p-8" : "card card-hover p-8"}>
                <span className={i === 1 ? "font-mono text-xs" : "font-mono text-xs text-brand"}>0{i + 1}</span>
                <h3 className="mt-4 text-xl">{u.title}</h3>
                <p className={i === 1 ? "mt-3 text-sm leading-relaxed text-bg/75" : "mt-3 text-sm leading-relaxed text-muted"}>{u.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Link to="/dashboards" className="link-arrow">
              Veja exemplos reais de dashboards <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="border-t border-line/50 py-section" aria-labelledby="faq">
        <div className="container grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionLabel index="04">Dúvidas</SectionLabel>
            <h2 id="faq" className="mt-6 text-display-sm">Perguntas frequentes</h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={100}>
            <div className="divide-y divide-line border-y border-line">
              {powerBi.faq.map((f) => (
                <details key={f.q} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line font-mono text-brand transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
