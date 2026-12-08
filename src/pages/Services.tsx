import { BarChart3, Database, RefreshCw, Workflow, GraduationCap } from "lucide-react";
import { images, services } from "@/data/site";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Img } from "@/components/Img";
import { SectionLabel } from "@/components/SectionLabel";
import { CtaBlock } from "@/components/CtaBlock";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const icons = [BarChart3, Database, RefreshCw, Workflow, GraduationCap];

export default function Services() {
  useDocumentTitle("Serviços");
  return (
    <>
      <PageHeader
        label="O que fazemos"
        title="Serviços de Business Intelligence"
        intro="Da organização dos dados ao treinamento da equipe, cuidamos de todas as etapas para o BI funcionar de verdade no dia a dia."
      />

      <section className="container py-section" aria-label="Lista de serviços">
        <ol className="space-y-4">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal as="li" key={s.number} delay={i * 60} className="card group grid gap-6 p-7 transition-colors duration-300 hover:border-brand/50 md:grid-cols-12 md:gap-8 md:p-10">
                <div className="flex items-center gap-4 md:col-span-1 md:flex-col md:items-start">
                  <span className="font-mono text-sm text-brand">{s.number}</span>
                  <Icon className="h-6 w-6 text-muted transition-colors group-hover:text-brand" aria-hidden />
                </div>
                <h2 className="text-2xl md:col-span-4 md:text-3xl">{s.title}</h2>
                <p className="leading-relaxed text-muted md:col-span-4">{s.description}</p>
                <ul className="flex flex-wrap content-start gap-2 md:col-span-3">
                  {s.deliverables.map((d) => (
                    <li key={d} className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-fg/80">{d}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <section className="border-t border-line py-section" aria-labelledby="para-quem">
        <div className="container grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionLabel>Para quem</SectionLabel>
            <h2 id="para-quem" className="mt-6 text-display-sm">Para empresas que querem parar de decidir no escuro</h2>
            <p className="mt-6 leading-relaxed text-muted">
              Atendemos de pequenas empresas que ainda vivem de planilhas a operações com vários sistemas e unidades. O ponto de
              partida é sempre o mesmo: entender quais perguntas o negócio precisa responder.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <Img src={images.teamMeeting} alt="Equipe reunida analisando resultados num notebook" frameClassName="aspect-[4/3] rounded-lg border border-line" />
          </Reveal>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
