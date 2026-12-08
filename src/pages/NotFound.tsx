import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Página não encontrada");
  return (
    <section className="container flex min-h-[80vh] flex-col items-start justify-center pt-32">
      <p className="label">Erro 404</p>
      <h1 className="mt-4 text-display-sm">Esse dado não está no modelo.</h1>
      <p className="mt-4 text-muted">A página que você procura não existe ou mudou de endereço.</p>
      <Button asChild className="mt-10"><Link to="/">Voltar ao início</Link></Button>
    </section>
  );
}
