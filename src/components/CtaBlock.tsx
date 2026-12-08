import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { Button } from "./ui/button";
import { contact } from "@/data/site";

/** Chamada final para contato. */
export function CtaBlock() {
  return (
    <section className="py-section" aria-labelledby="cta-titulo">
      <Reveal className="container">
        <div className="card relative overflow-hidden px-6 py-16 text-center md:px-16 md:py-24">
          <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden />
          <div className="glow absolute inset-0" aria-hidden />
          <div className="relative">
            <p className="label">Vamos conversar</p>
            <h2 id="cta-titulo" className="mx-auto mt-5 max-w-3xl text-display-sm">
              Sua empresa já tem os dados. <span className="text-gradient">Falta enxergá-los.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-muted">
              Conte o que você precisa acompanhar e mostramos como isso fica num dashboard em Power BI.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/contato">
                  Solicitar diagnóstico gratuito <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
