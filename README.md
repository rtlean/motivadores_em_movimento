# Motivadores em Movimento

App web para aplicar o **Moving Motivators** (Management 3.0) e o **Radar da Felicidade** nos times Seal Team e Fênix Team.

Stack: React + Vite (front em `src/`), funções serverless da Netlify em `netlify/functions/` (back) e Neon Postgres (banco, schema em `db/schema.sql`).

## Estrutura
- `src/`: front-end (`App.jsx`, `main.jsx`, `api.js`, `logic.js`, `styles.css`) e testes (`logic.test.js`)
- `public/img/`: imagens
- `netlify/functions/`: endpoints `participantes` e `resultados`, expostos em `/api/*` pelo redirect do `netlify.toml`
- `netlify/lib/db.js`: conexão com o banco e helpers de resposta

## Telas
Como jogar · Participantes (cadastro com editar/excluir) · 1. Ordenar · 2. Mudança · 3. Resultado · 4. Painel dos times (Seal, Fênix, compilado) · 5. Radar da Felicidade (por pessoa, por time, compilado e notas individuais).

## Configuração
1. Crie um projeto no Neon e rode `db/schema.sql` no SQL Editor.
2. Copie `.env.example` para `.env` e preencha `DATABASE_URL` (string de conexão do Neon).
3. `npm install`
4. Rodar local com API: `npx netlify dev` (porta 8888; o front proxia `/api` para ela).
5. Testes da lógica: `npm test`

## Deploy (Netlify)
1. Conecte o repositório no painel da Netlify. O `netlify.toml` define o comando (`npm run build`), a pasta de publicação (`dist`) e as funções.
2. Cadastre a variável `DATABASE_URL` em *Site configuration → Environment variables*.

## Segurança
A API não tem login: quem tiver o link pode ver e alterar cadastros e notas. Proteja o deploy (ex.: Netlify Password Protection) ou adicione autenticação antes de usar com dados reais.
