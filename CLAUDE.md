# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev      # servidor local em localhost:5173
npm run build    # gera a pasta dist/ para produção
npm run preview  # pré-visualiza o build de produção
npm run lint     # verifica erros de código com ESLint
```

## Stack

- **React 19** + **Vite 8** — aplicação de página única (SPA) com roteador próprio mínimo
- **Tailwind CSS v4** via plugin Vite (`@tailwindcss/vite`) — sem `tailwind.config.js`
- Fontes via Google Fonts: ver `DESIGN.md` (fonte única da direção visual)

## Arquitetura

- `src/content.js`: todo o texto e as imagens (home, Sobre e os 3 cases). Editar conteúdo é aqui.
- `src/App.jsx`: cabeçalho, página da vez e rodapé. `src/router.js` + `src/components/Link.jsx`: roteador mínimo (sem biblioteca); `vercel.json` manda toda rota para o index.html.
- `src/pages/`: Home, Case (modelo único para os 3 cases, blocos p/list/quote/img/map/compare) e Sobre.
- `src/components/ui.jsx`: Header, Footer, Label, Rich (texto com **destaque**), Container.
- Imagens em `public/img/`; mapa da Sol em `src/assets/mapa-sol.svg` (inline, usa a Geist da página).

## Tokens de design

Fluxo: `DESIGN.md` (direção) → `tokens.json` (valores) → `node scripts/build-tokens.js` → `src/tokens.css` (`@theme` do Tailwind v4, gerado: não editar à mão).
`src/index.css` só importa o Tailwind e o `tokens.css`.

Classes geradas pelos tokens: `text-text`, `bg-surface`, `font-serif`, `text-body`, `rounded-card`, `max-w-page`, `max-w-column`.
Atenção: no Tailwind, `max-w-prose` é uma classe pronta (65ch); por isso o token da coluna se chama `column`.

## Estado do projeto

Leia `PROJECT.md` (contexto, briefing, log) e `ANDAMENTO.md` (passos e status). Ao fechar uma sessão: atualize o status no `ANDAMENTO.md`, registre no `## Log` do `PROJECT.md` e rode `python3 ~/Desktop/trabalho/os/ferramentas/painel.py`.

## Contexto do projeto

Portfólio pessoal de **Leandro Andrade**, Product Designer.
Usuário é iniciante em desenvolvimento — explicar conceitos de forma simples, com analogias ao universo de design quando possível.
