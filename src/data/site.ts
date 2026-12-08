import type { Service } from "@/lib/types";

/**
 * Dados gerais da WB. Troque aqui contato, redes e textos institucionais.
 */
const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  analyticsLaptop: unsplash("1551288049-bebda4e38f71"),
  chartsLaptop: unsplash("1460925895917-afdab827c52f"),
  teamMeeting: unsplash("1553877522-43269d4ea984"),
  teamLaptops: unsplash("1522071820081-009f0129c71c"),
  dataScreen: unsplash("1526628953301-3e589a6a8b74"),
};

export const company = {
  name: "WB",
  fullName: "WB Business Intelligence",
  tagline: "Dados que viram decisões.",
};

export const contact = {
  email: "contato@wbbi.com.br",
  phone: "+55 11 90000 0000",
  whatsapp: "https://wa.me/5511900000000",
  city: "São Paulo, SP · Atendimento em todo o Brasil",
  hours: "Segunda a sexta, das 9h às 18h",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};

export const navLinks = [
  { to: "/power-bi", label: "O que é Power BI" },
  { to: "/dashboards", label: "Dashboards" },
  { to: "/servicos", label: "Serviços" },
  { to: "/contato", label: "Contato" },
];

export const stats = [
  { value: "+120", label: "dashboards entregues" },
  { value: "+40", label: "empresas atendidas" },
  { value: "80%", label: "menos tempo em relatórios" },
  { value: "24h", label: "dados atualizados automaticamente" },
];

export const services: Service[] = [
  {
    number: "01",
    title: "Dashboards em Power BI",
    description:
      "Criamos painéis claros e interativos para cada área da empresa, com os indicadores que realmente importam e um visual pensado para leitura rápida.",
    deliverables: ["Levantamento de indicadores", "Protótipo visual", "Dashboard publicado", "Ajustes após uso"],
  },
  {
    number: "02",
    title: "Modelagem e tratamento de dados",
    description:
      "Organizamos dados espalhados em ERPs, planilhas e sistemas num modelo único, confiável e rápido, com regras de negócio documentadas.",
    deliverables: ["Power Query e ETL", "Modelo estrela", "Medidas DAX", "Documentação"],
  },
  {
    number: "03",
    title: "Automação de relatórios",
    description:
      "Acabamos com o relatório montado à mão toda segunda-feira. Os dados se atualizam sozinhos e chegam a quem precisa, no horário certo.",
    deliverables: ["Atualização agendada", "Gateway de dados", "Assinaturas por e-mail", "Alertas de indicadores"],
  },
  {
    number: "04",
    title: "Consultoria em BI",
    description:
      "Ajudamos a definir indicadores, a estruturar a cultura de dados e a escolher a arquitetura certa para crescer sem retrabalho.",
    deliverables: ["Diagnóstico de dados", "Definição de KPIs", "Governança e acessos", "Roadmap de BI"],
  },
  {
    number: "05",
    title: "Treinamento em Power BI",
    description:
      "Capacitamos sua equipe para usar, interpretar e até criar dashboards, do básico ao avançado, com exemplos dos dados da própria empresa.",
    deliverables: ["Power BI para usuários", "Power BI para analistas", "DAX na prática", "Mentoria contínua"],
  },
];

/** Conteúdo da página "O que é Power BI" */
export const powerBi = {
  definition:
    "O Power BI é a ferramenta de Business Intelligence da Microsoft. Ele conecta dados de várias fontes, como Excel, sistemas de gestão (ERP), CRM, bancos de dados e plataformas online, organiza tudo num só lugar e transforma esses números em painéis visuais e interativos, chamados dashboards.",
  simple:
    "Em vez de abrir dez planilhas e montar relatórios à mão, você abre um painel e vê, em segundos, como está a empresa, com gráficos que se atualizam sozinhos e filtros para investigar qualquer detalhe.",
  steps: [
    { title: "Conectar", text: "Liga o Power BI às fontes de dados: planilhas, ERP, CRM, bancos de dados, Google Ads e centenas de outras." },
    { title: "Tratar", text: "Limpa, padroniza e relaciona as informações com o Power Query, criando uma base única e confiável." },
    { title: "Calcular", text: "Cria indicadores (KPIs) com a linguagem DAX: margem, meta, crescimento, ticket médio e o que mais o negócio precisar." },
    { title: "Visualizar", text: "Transforma os números em gráficos, mapas e tabelas interativas, fáceis de entender por qualquer pessoa." },
    { title: "Compartilhar", text: "Publica os painéis na nuvem para acesso pelo navegador, celular ou Teams, com atualização automática e controle de acesso." },
  ],
  uses: [
    { title: "Decidir com dados", text: "Substitui o achismo por números atualizados, mostrando o que está acontecendo e por quê." },
    { title: "Economizar tempo", text: "Elimina horas gastas montando relatórios manuais em Excel todo mês." },
    { title: "Uma única verdade", text: "Todos os setores olham para os mesmos números, sem planilhas paralelas com versões diferentes." },
    { title: "Encontrar problemas cedo", text: "Alertas e comparações revelam quedas de vendas, custos fora do padrão e gargalos antes que virem prejuízo." },
    { title: "Acesso de qualquer lugar", text: "Os painéis abrem no computador, no celular e no Microsoft Teams, sempre atualizados." },
    { title: "Segurança", text: "Cada pessoa vê apenas o que pode ver, com permissões por área, unidade ou cliente." },
  ],
  faq: [
    {
      q: "Preciso ter um sistema caro para usar Power BI?",
      a: "Não. O Power BI funciona muito bem com planilhas de Excel e Google Sheets. Conforme a empresa cresce, é possível conectar ERPs, bancos de dados e outras fontes.",
    },
    {
      q: "Quanto custa o Power BI?",
      a: "O Power BI Desktop, usado para criar os dashboards, é gratuito. Para compartilhar painéis com segurança dentro da empresa usa-se a licença Pro ou Premium da Microsoft, cobrada por usuário. Ajudamos a escolher o modelo mais econômico para cada caso.",
    },
    {
      q: "Os dados se atualizam sozinhos?",
      a: "Sim. Configuramos atualizações automáticas, por exemplo várias vezes ao dia, para que ninguém precise montar relatórios manualmente.",
    },
    {
      q: "Qual a diferença entre Power BI e Excel?",
      a: "O Excel é ótimo para cálculos e análises pontuais. O Power BI é feito para reunir grandes volumes de dados de várias fontes, atualizar automaticamente e apresentar tudo em painéis interativos e compartilháveis.",
    },
    {
      q: "Quanto tempo leva para ter um dashboard pronto?",
      a: "Um primeiro dashboard costuma ficar pronto entre uma e três semanas, dependendo da organização dos dados e do número de fontes envolvidas.",
    },
  ],
};
