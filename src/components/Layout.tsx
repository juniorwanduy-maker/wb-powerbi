import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Toaster } from "./ui/sonner";
import { BackgroundFx } from "./BackgroundFx";

/** Restaura o topo da página a cada mudança de rota (ou rola até a âncora). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

/** Faz a luz dos cartões seguir o mouse (variáveis --mx e --my usadas no CSS). */
function CardSpotlight() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.(".card, .card-brand") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

export function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <BackgroundFx />
      <ScrollManager />
      <CardSpotlight />
      <Header />
      <main id="conteudo" tabIndex={-1} className="min-h-screen overflow-x-clip outline-none">
        {/* Transição suave a cada troca de página */}
        <div key={pathname} className="animate-page-in">
          <Outlet />
        </div>
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
