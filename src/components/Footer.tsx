import { Link } from "react-router-dom";
import { company, contact, navLinks } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line/50">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" aria-label="WB, página inicial"><Logo /></Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {company.tagline} Dashboards em Power BI para empresas que querem decidir com clareza.
            </p>
          </div>
          <nav aria-label="Rodapé" className="md:col-span-2">
            <p className="label mb-5">Navegação</p>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-fg/80 transition-[color,padding] duration-500 ease-soft hover:pl-1 hover:text-brand">Início</Link></li>
              {navLinks.map((l) => (
                <li key={l.to}><Link to={l.to} className="text-fg/80 transition-[color,padding] duration-500 ease-soft hover:pl-1 hover:text-brand">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label mb-5">Contato</p>
            <ul className="space-y-3 text-sm text-fg/80">
              <li><a href={`mailto:${contact.email}`} className="transition-[color,padding] duration-500 ease-soft hover:pl-1 hover:text-brand">{contact.email}</a></li>
              <li><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="transition-[color,padding] duration-500 ease-soft hover:pl-1 hover:text-brand">{contact.phone}</a></li>
              <li className="text-muted">{contact.city}</li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="label mb-5">Redes</p>
            <ul className="space-y-3 text-sm">
              {contact.socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-fg/80 transition-[color,padding] duration-500 ease-soft hover:pl-1 hover:text-brand">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-line/50 pt-8 font-mono text-xs text-muted md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {company.fullName}. Todos os direitos reservados.</p>
          <p>Power BI é uma marca registrada da Microsoft Corporation.</p>
        </div>
      </div>
    </footer>
  );
}
