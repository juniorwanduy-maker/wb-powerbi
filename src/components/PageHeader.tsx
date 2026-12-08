import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/** Cabeçalho padrão das páginas internas, com grade e brilho de fundo. */
export function PageHeader({ label, title, intro }: { label: string; title: React.ReactNode; intro?: string }) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div className="grid-bg absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="glow absolute inset-0" aria-hidden />
      <Reveal className="container relative pb-16 pt-36 md:pb-24 md:pt-44">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-6 max-w-4xl text-display-sm">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      </Reveal>
    </header>
  );
}
