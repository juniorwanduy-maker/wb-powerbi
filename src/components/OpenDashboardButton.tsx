import { ExternalLink, Clock } from "lucide-react";
import type { Dashboard } from "@/lib/types";
import { Button, type ButtonProps } from "./ui/button";

/** Abre o dashboard em nova aba. Sem link cadastrado, mostra "Link em breve" desativado. */
export function OpenDashboardButton({ dashboard, size = "default" }: { dashboard: Dashboard; size?: ButtonProps["size"] }) {
  if (!dashboard.link) {
    return (
      <Button variant="outline" size={size} disabled title="O link deste dashboard será publicado em breve">
        <Clock className="h-4 w-4" aria-hidden /> Link em breve
      </Button>
    );
  }
  return (
    <Button asChild variant="primary" size={size}>
      <a href={dashboard.link} target="_blank" rel="noopener noreferrer">
        Abrir dashboard <ExternalLink className="h-4 w-4" aria-hidden />
        <span className="sr-only">(abre em nova aba)</span>
      </a>
    </Button>
  );
}
