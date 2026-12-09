import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { Button } from "./ui/button";

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[border-color,padding] duration-500 ease-soft",
        scrolled || open ? "border-line/60 py-3" : "border-transparent py-5",
      )}
    >
      {/*
        Fundo desfocado numa camada separada. Se o desfoque ficasse no próprio <header>,
        o menu do celular (position: fixed) ficaria preso dentro dele e perderia o fundo.
      */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 backdrop-blur-md transition-[opacity,background-color] duration-500 ease-soft",
          open ? "bg-bg opacity-100" : scrolled ? "bg-bg/80 opacity-100" : "bg-bg/0 opacity-0",
        )}
      />
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-bg">
        Pular para o conteúdo
      </a>
      <div className="container flex items-center justify-between">
        <Link to="/" aria-label="WB Business Intelligence, página inicial" className="group">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    cn("nav-link text-sm transition-colors duration-500 hover:text-brand", isActive ? "text-brand" : "text-fg/80")
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button asChild size="sm">
            <Link to="/contato">Solicitar diagnóstico</Link>
          </Button>
        </div>

        <button
          type="button"
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-line lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-2.5 w-4">
            <span className={cn("absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300", open && "translate-y-[5px] rotate-45")} />
            <span className={cn("absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300", open && "-translate-y-[4px] -rotate-45")} />
          </span>
        </button>
      </div>

      <div
        id="menu-mobile"
        className={cn(
          "fixed inset-x-0 bottom-0 top-[65px] overflow-y-auto bg-bg transition-[opacity,visibility] duration-500 ease-soft lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Menu móvel" className="container flex h-full flex-col gap-10 pb-10 pt-10">
          <ul className="space-y-2">
            <li className={cn("transition-[opacity,transform] duration-700 ease-soft", open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}>
              <NavLink to="/" end className="block border-b border-line py-4 font-display text-3xl font-semibold transition-colors hover:text-brand">Início</NavLink>
            </li>
            {navLinks.map((l, i) => (
              <li
                key={l.to}
                className={cn("transition-[opacity,transform] duration-700 ease-soft", open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}
                style={{ transitionDelay: open ? `${(i + 1) * 70}ms` : "0ms" }}
              >
                <NavLink to={l.to} className={({ isActive }) => cn("block border-b border-line py-4 font-display text-3xl font-semibold transition-colors hover:text-brand", isActive && "text-brand")}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button asChild size="lg">
            <Link to="/contato">Solicitar diagnóstico</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
