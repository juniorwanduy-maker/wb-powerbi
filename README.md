# WB Business Intelligence

Site da WB, especializada em dashboards em Power BI.
React, Vite, TypeScript, Tailwind CSS, shadcn/ui, React Router, react-hook-form e zod.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de produção em /dist
```

## Atalho: SITE.bat

Dê dois cliques em `SITE.bat` para abrir um menu que roda o site, testa o build e publica as alterações no GitHub (a Vercel atualiza sozinha). Ele pode ser copiado para a Área de Trabalho.

## Como colocar os seus dashboards reais

Tudo fica em `src/data/dashboards.ts`. Para cada um dos 6 dashboards:

| Campo | O que colocar |
| --- | --- |
| `title`, `summary`, `whatItShows`, `purpose`, `kpis`, `audience`, `sources` | Textos do seu dashboard |
| `link` | Link para abrir o dashboard (Power BI: Arquivo > Inserir relatório > **Publicar na Web**). Vazio mostra "Link em breve". |
| `embedUrl` | (Opcional) o mesmo link do "Publicar na Web" para mostrar o painel interativo dentro da página de detalhe |
| `image` | (Opcional) print do dashboard salvo em `public/dashboards/`, ex: `"/dashboards/vendas.png"`. Vazio mostra a prévia ilustrativa |
| `isTemplate` | Mude para `false` para remover o selo "Modelo" |

Para adicionar mais dashboards, copie um bloco e mude o `slug` (vira o endereço `/dashboards/slug`).

> Atenção: "Publicar na Web" deixa o relatório público para qualquer pessoa com o link. Use apenas dados fictícios ou que possam ser divulgados.

## Outros conteúdos

| O quê | Arquivo |
| --- | --- |
| Contato, WhatsApp, redes, números da home, serviços, textos sobre Power BI, imagens | `src/data/site.ts` |
| Cores (CSS variables) | `src/index.css` |
| Tokens do Tailwind (cores, fontes) | `tailwind.config.ts` |
| Envio do formulário (hoje simulado) | função `sendContact` em `src/pages/Contact.tsx` |

## Deploy

Pronto para a Vercel (`vercel.json` já configura build, pasta `dist` e rotas).
