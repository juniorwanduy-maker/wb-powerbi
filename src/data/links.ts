/**
 * LINKS DOS DASHBOARDS
 *
 * Cole o link de cada dashboard entre as aspas, por exemplo:
 *   logistica: "https://app.powerbi.com/view?r=abc123...",
 *
 * Como pegar o link no Power BI: abra o relatório no app.powerbi.com,
 * clique em Arquivo > Inserir relatório > Publicar na Web e copie o link.
 *
 * O que acontece no site:
 *  - Com link: o botão "Abrir dashboard" passa a funcionar.
 *  - Se o link for do "Publicar na Web" (começa com https://app.powerbi.com/view),
 *    o dashboard também aparece interativo dentro da página dele.
 *  - Sem link (aspas vazias): o botão mostra "Link em breve".
 *
 * Atenção: "Publicar na Web" deixa o relatório aberto para qualquer pessoa com o link.
 */
export const links = {
  logistica: "",
  vendas: "",
  agrofruits: "",
  dataToys: "",
  financeiro: "",
  convenios: "",
};
