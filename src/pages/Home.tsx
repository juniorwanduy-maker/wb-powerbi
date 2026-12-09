import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Database, RefreshCw, GraduationCap, Workflow, Check, LayoutDashboard } from "lucide-react";
import { dashboards } from "@/data/dashboards";
import { powerBi, services, stats } from "@/data/site";
import { DashboardCard } from "@/components/DashboardCard";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { CtaBlock } from "@/components/CtaBlock";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/CountUp";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const serviceIcons = [BarChart3, Database, RefreshCw, Workflow, GraduationCap];

export default function Home() {
  useDocumentTitle();
  const [front, back1, back2] = dashboards;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black,transparent)]" aria-hidden />
        <div className="glow absolute inset-0" aria-hidden />
        <div className="container relative grid items-center gap-14 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-xs text-muted animate-fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse-dot" /> Especialistas em Power BI
            </p>
            <h1 className="mt-6 text-display animate-fade-up [animation-delay:120ms]">
              Dados que viram <span className="text-gradient">decisões.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted animate-fade-up [animation-delay:240ms]">
              A WB cria dashboards em Power BI que reúnem os números da sua empresa num só lugar, se atualizam sozinhos e
              mostram, em segundos, o que precisa de atenção.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 animate-fade-up [animation-delay:360ms]">
              <Button asChild size="lg">
                <Link to="/dashboards">
                  Ver dashboards <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/power-bi">O que é Power BI?</Link>
              </Button>
            </div>
          </div>
          <div className="relative lg:col-span-6 animate-fade-up [animation-delay:300ms]">
            <div className="absolute inset-8 animate-glow-pulse rounded-full bg-brand/20 blur-[90px]" aria-hidden />
            <div className="relative aspect-[6/5]">
              <figure className="absolute left-0 top-[4%] w-[64%] -rotate-6 animate-float-l overflow-hidden rounded-md border border-line opacity-70 shadow-2xl">
                <img src={back1.image} alt={`Print do dashboard ${back1.title}`} className="w-full" />
              </figure>
              <figure className="absolute right-0 top-0 w-[64%] rotate-6 animate-float-r overflow-hidden rounded-md border border-line opacity-70 shadow-2xl">
                <img src={back2.image} alt={`Print do dashboard ${back2.title}`} className="w-full" />
              </figure>
              <Link
                to={`/dashboards/${front.slug}`}
                className="group absolute bottom-[6%] left-[7%] w-[86%] overflow-hidden rounded-lg border border-brand/40 bg-surface p-2 shadow-[0_30px_80px_-20px_hsl(var(--brand)/0.45)] transition-[transform,box-shadow,border-color] duration-700 ease-soft hover:-translate-y-2 hover:border-brand hover:shadow-[0_40px_100px_-20px_hsl(var(--brand)/0.6)]"
              >
                <img src={front.image} alt={`Print do dashboard ${front.title}`} className="w-full rounded-md transition-transform duration-700 ease-soft group-hover:scale-[1.02]" />
              </Link>
              <div className="card-brand absolute -bottom-2 left-0 flex animate-float items-center gap-3 px-4 py-3 shadow-xl sm:left-[-4%]">
                <LayoutDashboard className="h-5 w-5" aria-hidden />
                <p className="text-sm font-semibold leading-tight">
                  {dashboards.length} dashboards
                  <span className="block text-xs font-medium opacity-70">no portfólio</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Números */}
        <div className="container relative pb-16">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {stats.map((s, i) => (
              <div key={s.label} className={i === 0 ? "card-brand card-hover px-6 py-7 [&_dt]:text-bg/70" : "card card-hover px-6 py-7"}>
                <dt className="label">{s.label}</dt>
                <dd className="mt-2 font-display text-3xl font-semibold md:text-4xl"><CountUp value={s.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* O que é Power BI (resumo) */}
      <section className="py-section" aria-labelledby="pbi-titulo">
        <div className="container grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-brand/10 blur-3xl" aria-hidden />
              <div className="card card-hover relative p-3">
                <img src={dashboards[3].image} alt={`Print do dashboard ${dashboards[3].title}`} className="w-full rounded-md" loading="lazy" />
              </div>
              <div className="card card-hover relative -mt-10 ml-auto w-[70%] animate-float p-3 shadow-2xl">
                <img src={dashboards[5].image} alt={`Print do dashboard ${dashboards[5].title}`} className="w-full rounded-md" loading="lazy" />
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <SectionLabel index="01">O que é Power BI</SectionLabel>
            <h2 id="pbi-titulo" className="mt-6 text-display-sm">
              A ferramenta da Microsoft que transforma planilhas em <span className="text-brand">painéis vivos.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-muted">{powerBi.simple}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {powerBi.uses.slice(0, 4).map((u) => (
                <li key={u.title} className="flex gap-3 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  <span>{u.title}</span>
                </li>
              ))}
            </ul>
            <Link to="/power-bi" className="link-arrow mt-10">
              Entenda como funciona <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Dashboards */}
      <section className="border-t border-line py-section" aria-labelledby="dash-titulo">
        <div className="container">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel index="02">Portfólio</SectionLabel>
              <h2 id="dash-titulo" className="mt-6 text-display-sm">Dashboards que criamos</h2>
            </div>
            <p className="max-w-sm text-muted">
              Clique em um painel para entender o que ele mostra e para que serve, ou abra a versão interativa.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {dashboards.slice(3, 6).map((d, i) => (
              <Reveal key={d.slug} delay={i * 100}>
                <DashboardCard dashboard={d} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/dashboards">
                Ver todos os {dashboards.length} dashboards <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Serviços */}
      <section className="border-t border-line py-section" aria-labelledby="serv-titulo">
        <div className="container">
          <Reveal className="mb-14 max-w-2xl">
            <SectionLabel index="03">Serviços</SectionLabel>
            <h2 id="serv-titulo" className="mt-6 text-display-sm">Do dado bruto ao painel na tela da diretoria</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = serviceIcons[i % serviceIcons.length];
              return (
                <Reveal key={s.title} delay={i * 80} className="card card-hover group p-8">
                  <Icon className="h-6 w-6 text-brand transition-transform duration-700 ease-soft group-hover:-translate-y-1 group-hover:scale-110" aria-hidden />
                  <h3 className="mt-6 text-xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
                </Reveal>
              );
            })}
            <Reveal className="card-brand card-hover flex flex-col justify-between p-8">
              <p className="font-display text-2xl font-semibold">Não sabe por onde começar?</p>
              <Link to="/servicos" className="mt-6 inline-flex items-center gap-2 font-semibold transition-[gap] duration-300 hover:gap-3">
                Ver todos os serviços <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="border-t border-line py-section" aria-labelledby="processo-titulo">
        <div className="container grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionLabel index="04">Como funciona</SectionLabel>
            <h2 id="processo-titulo" className="mt-6 text-display-sm">Em poucas semanas, seu primeiro painel no ar.</h2>
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {[
              { t: "Diagnóstico", d: "Entendemos o negócio, as perguntas que a diretoria quer responder e onde os dados estão." },
              { t: "Modelagem", d: "Conectamos e tratamos as fontes, criando uma base única e confiável." },
              { t: "Dashboard", d: "Desenhamos e validamos o painel com você, até cada número fazer sentido." },
              { t: "Entrega e suporte", d: "Publicamos com atualização automática, treinamos a equipe e acompanhamos o uso." },
            ].map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 80} className="card card-hover p-7">
                <span className="font-mono text-sm text-brand">0{i + 1}</span>
                <h3 className="mt-4 text-lg">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
