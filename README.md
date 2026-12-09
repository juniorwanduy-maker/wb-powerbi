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

## Links dos dashboards

Cole o link de cada dashboard em `src/data/links.ts` (um espaço para cada um). Com link, o botão "Abrir dashboard" funciona; se for um link do Power BI "Publicar na Web" (`https://app.powerbi.com/view...`), o painel também aparece interativo na página do dashboard. Vazio mostra "Link em breve".

## Prints e textos dos dashboards

- Prints: `public/dashboards/` (logistica.png, vendas.png, agrofruits.png, data-toys.png, financeiro.png, convenios.png). Para trocar por um print mais nítido, salve com o mesmo nome.
- Textos (título, resumo, o que mostra, para que serve, KPIs, fontes): `src/data/dashboards.ts`.

> Atenção: "Publicar na Web" deixa o relatório público para qualquer pessoa com o link. Use apenas dados fictícios ou que possam ser divulgados.

## Outros conteúdos

| O quê | Arquivo |
| --- | --- |
| Contato, WhatsApp, redes, números da home, serviços, textos sobre Power BI | `src/data/site.ts` |
| Cores (CSS variables) | `src/index.css` |
| Tokens do Tailwind (cores, fontes) | `tailwind.config.ts` |
| Envio do formulário (hoje simulado) | função `sendContact` em `src/pages/Contact.tsx` |

## Deploy

Pronto para a Vercel (`vercel.json` já configura build, pasta `dist` e rotas).
