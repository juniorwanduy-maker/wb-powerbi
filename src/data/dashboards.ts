import type { Dashboard, DashboardArea } from "@/lib/types";

/**
 * DASHBOARDS DO PORTFÓLIO
 *
 * Os 6 itens abaixo são MODELOS. Para trocar por um dashboard real:
 *  1. link:      cole o link de "Publicar na Web" do Power BI (ou do app.powerbi.com).
 *  2. embedUrl:  (opcional) cole o mesmo link de "Publicar na Web" para mostrar o
 *                dashboard interativo dentro da página de detalhe.
 *  3. image:     (opcional) salve um print em /public/dashboards/ e informe o caminho,
 *                ex: "/dashboards/vendas.png". Sem print, aparece a prévia ilustrativa.
 *  4. isTemplate: mude para false para remover o selo "Modelo".
 *  5. Ajuste título, textos, KPIs e fontes de dados.
 */
export const areas: DashboardArea[] = ["Vendas", "Financeiro", "RH", "Marketing", "Operações", "Estoque"];

export const dashboards: Dashboard[] = [
  {
    slug: "vendas-comercial",
    title: "Painel Comercial de Vendas",
    area: "Vendas",
    summary: "Faturamento, metas e desempenho por vendedor, região e produto.",
    whatItShows:
      "Mostra o faturamento do período comparado à meta e ao ano anterior, o ranking de vendedores, a evolução mensal das vendas e a participação de cada produto e região no resultado.",
    purpose: [
      "Acompanhar diariamente se a meta do mês será atingida",
      "Identificar vendedores e regiões que precisam de apoio",
      "Descobrir quais produtos puxam ou derrubam o faturamento",
      "Preparar reuniões comerciais com números atualizados em segundos",
    ],
    kpis: ["Faturamento", "% da meta", "Ticket médio", "Nº de pedidos", "Crescimento vs ano anterior"],
    audience: "Diretoria comercial, gerentes e equipe de vendas",
    sources: ["ERP", "CRM", "Planilhas de metas"],
    link: "",
    isTemplate: true,
    accent: "brand",
  },
  {
    slug: "financeiro-dre",
    title: "Financeiro e DRE Gerencial",
    area: "Financeiro",
    summary: "Receitas, despesas, margem e fluxo de caixa em uma única visão.",
    whatItShows:
      "Apresenta a DRE gerencial mês a mês, o fluxo de caixa realizado e projetado, as principais despesas por centro de custo e a evolução das margens bruta e líquida.",
    purpose: [
      "Saber exatamente onde o dinheiro entra e para onde vai",
      "Antecipar meses de caixa apertado",
      "Controlar despesas por centro de custo",
      "Apoiar decisões de preço, investimento e corte de custos",
    ],
    kpis: ["Receita líquida", "EBITDA", "Margem líquida", "Saldo de caixa", "Despesas por centro de custo"],
    audience: "Sócios, diretoria e controladoria",
    sources: ["ERP financeiro", "Extratos bancários", "Excel"],
    link: "",
    isTemplate: true,
    accent: "cyan",
  },
  {
    slug: "rh-pessoas",
    title: "Gestão de Pessoas (RH)",
    area: "RH",
    summary: "Headcount, turnover, absenteísmo e custo da folha por área.",
    whatItShows:
      "Reúne quadro de funcionários, admissões e desligamentos, turnover por área, absenteísmo, horas extras e custo total da folha, com filtros por unidade, cargo e período.",
    purpose: [
      "Entender por que e onde as pessoas estão saindo",
      "Controlar horas extras e custo da folha",
      "Planejar contratações com base em dados",
      "Acompanhar indicadores de diversidade e tempo de casa",
    ],
    kpis: ["Headcount", "Turnover", "Absenteísmo", "Custo da folha", "Horas extras"],
    audience: "RH, gestores de área e diretoria",
    sources: ["Sistema de folha", "Ponto eletrônico", "Planilhas de RH"],
    link: "",
    isTemplate: true,
    accent: "violet",
  },
  {
    slug: "marketing-performance",
    title: "Performance de Marketing",
    area: "Marketing",
    summary: "Investimento, leads, custo por lead e retorno de cada campanha.",
    whatItShows:
      "Consolida investimento e resultados de Google Ads, Meta Ads e redes sociais: alcance, cliques, leads gerados, custo por lead, conversão em vendas e retorno sobre o investimento por campanha.",
    purpose: [
      "Saber quais canais e campanhas realmente trazem clientes",
      "Realocar verba para o que dá mais retorno",
      "Acompanhar o funil do clique até a venda",
      "Mostrar resultados de marketing com clareza para a diretoria",
    ],
    kpis: ["Investimento", "Leads", "Custo por lead (CPL)", "Taxa de conversão", "ROI / ROAS"],
    audience: "Marketing, comercial e diretoria",
    sources: ["Google Ads", "Meta Ads", "Google Analytics", "CRM"],
    link: "",
    isTemplate: true,
    accent: "brand",
  },
  {
    slug: "operacoes-producao",
    title: "Operações e Produção",
    area: "Operações",
    summary: "Produtividade, prazos de entrega e eficiência da operação.",
    whatItShows:
      "Acompanha volume produzido, eficiência por linha ou equipe, entregas no prazo, retrabalho e paradas, com visão diária, semanal e mensal.",
    purpose: [
      "Encontrar gargalos que atrasam a operação",
      "Reduzir retrabalho e desperdício",
      "Cumprir prazos de entrega com previsibilidade",
      "Comparar desempenho entre turnos, equipes e unidades",
    ],
    kpis: ["Produção realizada", "OEE / eficiência", "Entregas no prazo (OTD)", "% de retrabalho", "Tempo parado"],
    audience: "Gerência de operações, supervisores e planejamento",
    sources: ["ERP", "Apontamentos de produção", "Excel"],
    link: "",
    isTemplate: true,
    accent: "cyan",
  },
  {
    slug: "estoque-compras",
    title: "Estoque e Compras",
    area: "Estoque",
    summary: "Giro, cobertura, rupturas e curva ABC dos produtos.",
    whatItShows:
      "Exibe saldo e valor em estoque, giro e dias de cobertura por produto, itens em ruptura ou parados, curva ABC e o histórico de compras por fornecedor.",
    purpose: [
      "Evitar falta de produtos e vendas perdidas",
      "Reduzir dinheiro parado em estoque",
      "Definir o que, quanto e quando comprar",
      "Avaliar fornecedores por prazo e preço",
    ],
    kpis: ["Valor em estoque", "Giro", "Dias de cobertura", "Itens em ruptura", "Curva ABC"],
    audience: "Compras, logística e financeiro",
    sources: ["ERP", "WMS", "Planilhas de compras"],
    link: "",
    isTemplate: true,
    accent: "violet",
  },
];

export const getDashboard = (slug: string) => dashboards.find((d) => d.slug === slug);

export const getNextDashboard = (slug: string) => {
  const i = dashboards.findIndex((d) => d.slug === slug);
  return dashboards[(i + 1) % dashboards.length];
};
