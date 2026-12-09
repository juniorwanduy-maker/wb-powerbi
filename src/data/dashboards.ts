import type { Dashboard, DashboardArea } from "@/lib/types";
import { links } from "./links";

/**
 * DASHBOARDS DO PORTFÓLIO
 *
 *  - Os LINKS de cada dashboard ficam no arquivo src/data/links.ts (é só colar lá).
 *  - Os PRINTS ficam em public/dashboards/. Para trocar por um print maior ou mais nítido,
 *    salve a nova imagem com o MESMO nome do arquivo (ex: logistica.png).
 *  - Aqui ficam os textos: título, resumo, o que mostra, para que serve, KPIs e fontes.
 *  - Para adicionar um dashboard, copie um bloco, mude o slug (vira o endereço
 *    /dashboards/slug) e crie o link correspondente em links.ts.
 */
export const areas: DashboardArea[] = ["Vendas", "Varejo", "Financeiro", "Logística", "Agronegócio", "Setor Público"];

/** Se o link for do "Publicar na Web" do Power BI, ele também serve para mostrar o painel interativo. */
const embedFrom = (link: string) => (link.startsWith("https://app.powerbi.com/view") ? link : undefined);

export const dashboards: Dashboard[] = [
  {
    slug: "analise-de-vendas",
    title: "Dashboard de Análise de Vendas",
    area: "Vendas",
    summary: "Faturamento, quantidade vendida, marcas e continentes em uma visão única.",
    whatItShows:
      "Mostra o faturamento total e a quantidade vendida, o produto mais vendido, a evolução de faturamento e quantidade mês a mês, as vendas por marca e o faturamento por continente num mapa, com filtro por cliente.",
    purpose: [
      "Acompanhar o faturamento e o volume vendido ao longo do ano",
      "Descobrir quais marcas e produtos puxam o resultado",
      "Enxergar em quais continentes e mercados a empresa vende mais",
      "Comparar meses e identificar sazonalidade nas vendas",
    ],
    kpis: ["Faturamento", "Quantidade vendida", "Produto mais vendido", "Vendas por marca", "Faturamento por continente"],
    audience: "Diretoria comercial, gerentes de produto e equipe de vendas",
    sources: ["ERP", "Base de vendas", "Excel"],
    link: links.vendas,
    embedUrl: embedFrom(links.vendas),
    image: "/dashboards/vendas.png",
    isTemplate: false,
    accent: "brand",
  },
  {
    slug: "data-toys-comercial",
    title: "Data Toys: Análise Comercial",
    area: "Varejo",
    summary: "Receita, pedidos, metas e ranking de produtos de uma rede de brinquedos.",
    whatItShows:
      "Apresenta a receita, o número de pedidos e de itens vendidos, as vendas ao longo do tempo comparadas à meta, o ranking dos produtos mais vendidos, a participação de cada categoria, o atingimento da meta e um mapa de vendas por estado e região, com filtros por tipo de venda (online ou presencial), produto e loja.",
    purpose: [
      "Saber, a qualquer momento, quanto da meta já foi atingido",
      "Comparar o desempenho das lojas e dos canais online e presencial",
      "Identificar os produtos campeões e os que vendem pouco",
      "Ver em quais estados e regiões a marca é mais forte",
    ],
    kpis: ["Receita", "Pedidos", "Itens vendidos", "Atingimento de meta", "Vendas por categoria", "Ranking de produtos"],
    audience: "Diretoria, gerentes de loja e equipe comercial",
    sources: ["Sistema de vendas (PDV)", "E-commerce", "Planilha de metas"],
    link: links.dataToys,
    embedUrl: embedFrom(links.dataToys),
    image: "/dashboards/data-toys.png",
    isTemplate: false,
    accent: "violet",
  },
  {
    slug: "financeiro",
    title: "Dashboard Financeiro",
    area: "Financeiro",
    summary: "Receitas, despesas, saldo e extrato detalhado em uma única tela.",
    whatItShows:
      "Mostra a evolução mensal de receitas e despesas, os totais de receita, despesa e saldo do período, o extrato detalhado de lançamentos (data, unidade, tipo, categoria, forma de pagamento e valor), a análise das despesas por categoria e a composição da receita.",
    purpose: [
      "Saber exatamente onde o dinheiro entra e para onde vai",
      "Controlar as despesas por categoria e encontrar excessos",
      "Acompanhar o saldo do período sem montar planilhas",
      "Consultar qualquer lançamento com poucos cliques",
    ],
    kpis: ["Receita", "Despesa", "Saldo", "Despesas por categoria", "Composição da receita"],
    audience: "Sócios, diretoria e equipe financeira",
    sources: ["ERP financeiro", "Extratos bancários", "Excel"],
    link: links.financeiro,
    embedUrl: embedFrom(links.financeiro),
    image: "/dashboards/financeiro.png",
    isTemplate: false,
    accent: "cyan",
  },
  {
    slug: "logistica",
    title: "Dashboard de Logística",
    area: "Logística",
    summary: "Frete, prazos de entrega, viagens e desempenho por região.",
    whatItShows:
      "Apresenta o mapa das entregas, a evolução do valor do frete, o indicador de entregas no prazo (On Time Delivery), as viagens por tipo de veículo, a performance por região (no prazo e em atraso) e os totais de custo de transporte, viagens, cubagem e peso, com filtros por período, transportadora, cidade de destino e tipo de entrega.",
    purpose: [
      "Acompanhar quantas entregas chegam no prazo",
      "Comparar transportadoras e regiões com mais atrasos",
      "Controlar o custo do frete ao longo do tempo",
      "Planejar a frota de acordo com volume, peso e cubagem",
    ],
    kpis: ["On Time Delivery (OTD)", "Custo total de transporte", "Total de viagens", "Cubagem", "Peso transportado"],
    audience: "Gestores de logística, transporte e operações",
    sources: ["TMS (sistema de transporte)", "ERP", "Planilhas das transportadoras"],
    link: links.logistica,
    embedUrl: embedFrom(links.logistica),
    image: "/dashboards/logistica.png",
    isTemplate: false,
    accent: "brand",
  },
  {
    slug: "agrofruits",
    title: "Agrofruits: Receita e Sazonalidade",
    area: "Agronegócio",
    summary: "Receita, volume, safras, fazendas e exportação de frutas.",
    whatItShows:
      "Mostra a receita e o volume do período, a receita por sazonalidade ao longo dos meses, um calendário de sazonalidade de cada cultivo, a receita por fazenda, os países importadores num mapa e a participação de cada tipo de transporte, com filtros por país e período.",
    purpose: [
      "Planejar a produção de acordo com a época de cada fruta",
      "Comparar a rentabilidade das fazendas",
      "Enxergar os principais países compradores",
      "Escolher o transporte mais vantajoso para cada destino",
    ],
    kpis: ["Receita", "Volume", "Receita por fazenda", "Receita por país importador", "Tipo de transporte"],
    audience: "Produtores, diretoria e área de exportação",
    sources: ["ERP", "Controle de produção", "Planilhas de exportação"],
    link: links.agrofruits,
    embedUrl: embedFrom(links.agrofruits),
    image: "/dashboards/agrofruits.png",
    isTemplate: false,
    accent: "cyan",
  },
  {
    slug: "painel-de-convenios",
    title: "Painel de Indicadores de Convênios",
    area: "Setor Público",
    summary: "Situação e prazos dos convênios em execução, por gestor e por ano.",
    whatItShows:
      "Painel da Secretaria de Planejamento, Orçamento e Gestão da Paraíba. Mostra os convênios em execução separados em prazo adequado, em alerta e crítico, a quantidade por gestor e por status (verde, amarelo e vermelho), a distribuição por status e os convênios por ano de vigência, com filtros por data, processo, convenente, objeto, valor e status.",
    purpose: [
      "Saber quais convênios estão perto de vencer",
      "Agir antes que um prazo se torne crítico",
      "Acompanhar a carteira de cada gestor",
      "Dar transparência à situação dos convênios",
    ],
    kpis: ["Convênios com prazo adequado", "Em alerta de prazo", "Prazo crítico", "Status por gestor", "Convênios por ano de vigência"],
    audience: "Gestores públicos e equipes de acompanhamento de convênios",
    sources: ["Sistema de processos", "Base de convênios", "Excel"],
    link: links.convenios,
    embedUrl: embedFrom(links.convenios),
    image: "/dashboards/convenios.png",
    isTemplate: false,
    accent: "violet",
  },
];

export const getDashboard = (slug: string) => dashboards.find((d) => d.slug === slug);

export const getNextDashboard = (slug: string) => {
  const i = dashboards.findIndex((d) => d.slug === slug);
  return dashboards[(i + 1) % dashboards.length];
};
