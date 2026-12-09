import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

/**
 * Número que conta suavemente quando aparece na tela.
 * Aceita textos como "+120", "80%" ou "24h": anima só a parte numérica.
 */
export function CountUp({ value, duration = 1800 }: { value: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(target);
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden>
        {match[1]}
        {n}
        {match[3]}
      </span>
    </span>
  );
}
