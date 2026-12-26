# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) desenvolvido para o [curso.dev](https://curso.dev), implementado com a ajuda de agentes de IA.

Repositório: https://github.com/petersonvdf/clone-tabnews-ia

## Stack

- Next.js com App Router (diretório `app/`)
- React
- JavaScript (sem TypeScript)
- Node.js 26, fixado no `engines` do `package.json` (usado pelo CI) e no `.nvmrc` (usado pelo nvm)
- PostgreSQL 19.0 rodando no Docker (`infra/compose.yaml`), acessado com o `pg` (`infra/database.js`)

As versões exatas das dependências estão no `package.json`.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — servidor de produção (requer build)
- `npm run services:up` — sobe o banco local no Docker e espera ele ficar pronto
- `npm run services:stop` — para o banco sem remover o container
- `npm run services:down` — remove o container do banco (apaga os dados)
- `npm test` — sobe o banco, faz o build e roda os testes com Vitest

## Convenções

- Textos da interface e mensagens de commit em português.
- As credenciais do banco local ficam no `.env.development`.

## Fluxo de trabalho

Siga o [GitHub Flow](https://docs.github.com/pt/get-started/using-github/github-flow):

1. Atualize a `main` antes de começar (`git switch main && git pull`) e crie a branch a partir dela. Nunca faça commit direto na `main`.
2. Faça os commits na branch, envie para o GitHub e abra um PR para a `main`.
3. Faça o merge só depois que o CI passar.
4. Depois do merge, apague a branch local e a remota e atualize a `main` local.

## Testes

- Toda rota (páginas e endpoints da API) precisa de um teste E2E, que faz requisições ao servidor de verdade (`next start`, iniciado em `tests/global-setup.mjs`), que por sua vez acessa o banco de dados de verdade. Não use mocks do servidor nem do banco.
- Os testes ficam em `tests/integration/`, espelhando o caminho da rota (ex.: `GET /api/v1/status` → `tests/integration/api/v1/status/get.test.js`).
