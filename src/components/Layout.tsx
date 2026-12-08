import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Toaster } from "./ui/sonner";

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

export function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main id="conteudo" tabIndex={-1} className="min-h-screen overflow-x-clip outline-none">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
