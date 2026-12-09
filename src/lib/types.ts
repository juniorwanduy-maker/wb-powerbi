export type DashboardArea = "Vendas" | "Varejo" | "Financeiro" | "Logística" | "Agronegócio" | "Setor Público";

export interface Dashboard {
  slug: string;
  title: string;
  area: DashboardArea;
  /** Frase curta exibida nos cartões */
  summary: string;
  /** O que o dashboard mostra */
  whatItShows: string;
  /** Para que serve: decisões que ele apoia */
  purpose: string[];
  /** Indicadores principais (KPIs) */
  kpis: string[];
  /** Quem usa no dia a dia */
  audience: string;
  /** Fontes de dados conectadas */
  sources: string[];
  /**
   * Link para abrir o dashboard (Power BI "Publicar na Web" ou app.powerbi.com).
   * Deixe vazio enquanto o link real não existir: o botão aparece como "em breve".
   */
  link: string;
  /**
   * Link de incorporação (iframe) do "Publicar na Web", opcional.
   * Se preenchido, o dashboard aparece interativo na página de detalhe.
   */
  embedUrl?: string;
  /** Print do dashboard (ex: "/dashboards/vendas.png" em /public). Vazio usa a prévia ilustrativa. */
  image?: string;
  /** true enquanto for um modelo de demonstração */
  isTemplate: boolean;
  /** Cor de destaque da prévia ilustrativa */
  accent: "brand" | "cyan" | "violet";
}

export interface Service {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}
