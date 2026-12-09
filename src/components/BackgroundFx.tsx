import { useEffect, useRef } from "react";

/**
 * Fundo do site inteiro, fixo atrás de todo o conteúdo e bem discreto:
 *  - pontinhos finos em grade, que somem nas bordas
 *  - duas manchas de luz (verde-limão e menta) que se movem muito devagar
 *  - uma luz suave que acompanha o mouse com atraso (só em computador)
 *  - textura de grão quase invisível, para tirar o aspecto "chapado" do preto
 */
export function BackgroundFx() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let tx = x;
    let ty = y;
    let frame = 0;

    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.setProperty("--px", `${x}px`);
      el.style.setProperty("--py", `${y}px`);
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.setProperty("--pa", "1");
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const onLeave = () => el.style.setProperty("--pa", "0");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="site-bg" aria-hidden>
      <div className="site-bg__dots" />
      <div className="site-bg__blob site-bg__blob--a" />
      <div className="site-bg__blob site-bg__blob--b" />
      <div className="site-bg__cursor" />
      <div className="site-bg__grain" />
    </div>
  );
}
