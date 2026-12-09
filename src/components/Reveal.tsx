import type { ElementType, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em milissegundos, útil para escalonar elementos */
  delay?: number;
  as?: ElementType;
}

/** Envolve conteúdo com um fade + translateY sutil ao entrar na viewport. */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={cn("reveal", inView && "is-visible", className)}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Seção com respiro vertical padrão e reveal animado. */
export function Section({
  children,
  className,
  id,
  ...rest
}: { children: ReactNode; className?: string; id?: string; "aria-labelledby"?: string }) {
  return (
    <section id={id} className={cn("py-section", className)} {...rest}>
      <Reveal className="container">{children}</Reveal>
    </section>
  );
}
