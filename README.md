# História — Portal da Disciplina (SENAI Valinhos)

Portal educacional de História para estudantes do Ensino Médio e dos cursos técnicos do SENAI Valinhos (Projeto Integrador). Frontend, backend (Route Handlers) e banco de dados vivem em uma única aplicação Next.js.

**Escopo do backend:** somente **notícias** têm CRUD completo e painel administrativo. Os demais recursos são somente leitura (GET). O simulado tem correção feita pelo servidor.

## Tecnologias

Next.js 16 (App Router) · React 19 · JavaScript (`.jsx`) · PostgreSQL · Prisma ORM · Clerk · CSS Modules · Axios · React Toastify · Biome · Cypress (+ `@clerk/testing`) · Vercel.

O `package.json` mantém as demais dependências do template do grupo (Ant Design, Lucide, GSAP, Motion, React Hot Toast, Tailwind), ainda não utilizadas pelas páginas atuais.

## Estrutura

Cada página fica em uma pasta com `page.jsx` e o CSS Module com o nome da página (ex.: `carreiras/page.jsx` + `carreiras/Carreiras.module.css`). `globals.css` só tem tokens, reset e base.

```
prisma/            schema.prisma, migrations e seed.js
src/proxy.js       Clerk protege as páginas /admin
src/app/(public)/  páginas públicas
src/app/admin/     painel de notícias
src/app/api/       Route Handlers (API)
src/components/    componentes reutilizáveis (cada um com seu .module.css)
src/services/      comunicação com a API (Axios centralizado em api.js)
src/lib/           prisma, padrão de resposta, autorização (auth.js), validação
src/data/          dadosExemplo.js (conteúdo do seed e fallback de leitura)
cypress/           testes E2E
```

## Instalação e execução local

Requisitos: Node.js 20+ e um PostgreSQL.

```bash
npm install
cp .env.example .env        # preencha as variáveis
npm run db:migrate          # cria as tabelas (ou: npm run db:push)
npm run db:seed             # carrega os dados iniciais
npm run dev                 # http://localhost:3000
```

> O `seed` apaga e recria o conteúdo das tabelas. Não o execute em um banco com notícias reais.

## Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `DATABASE_URL` | URL de conexão do PostgreSQL |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Chave pública do Clerk |
| `CLERK_SECRET_KEY` | Chave secreta do Clerk (nunca commitar) |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | `/login` |
| `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL` | `/admin` |

## Autenticação e autorização (Clerk)

1. Crie uma aplicação no [Clerk](https://dashboard.clerk.com) e copie as chaves para o `.env`.
2. Crie o(s) usuário(s) administrador(es) e, em **Users → usuário → Public metadata**, informe:

   ```json
   { "role": "admin" }
   ```

3. Quem não está logado recebe 401; quem está logado sem o papel `admin` recebe 403 (API) ou é enviado para `/acesso-negado` (páginas). A verificação é feita no servidor em `src/proxy.js` (páginas) e `src/lib/auth.js` (POST, PUT e DELETE de notícias).

## Banco de dados e comandos do Prisma

| Comando | Função |
|---|---|
| `npm run db:migrate` | cria/aplica migrações em desenvolvimento |
| `npm run db:deploy` | aplica migrações em produção |
| `npm run db:push` | sincroniza o schema sem migração |
| `npm run db:seed` | executa `prisma/seed.js` |
| `npm run db:studio` | abre o Prisma Studio |

## API

Respostas no formato `{ "sucesso": true|false, "mensagem": "...", "dados": ... }`.

| Rota | Métodos |
|---|---|
| `/api/noticias` | GET, POST* |
| `/api/noticias/[id]` | GET, PUT*, DELETE* |
| `/api/carreiras`, `/api/historia-cursos`, `/api/estagio`, `/api/integrantes` | GET |
| `/api/dicas/como-estudar`, `/api/dicas/aprendizagem`, `/api/dicas/vestibulares` | GET |
| `/api/videos`, `/api/videos/[id]` | GET |
| `/api/questoes` | GET (sem gabarito) |
| `/api/questoes/corrigir` | POST `{ "respostas": [{ "questaoId", "alternativaId" }] }` |

\* exige administrador. Códigos usados: 200, 201, 204, 400, 401, 403, 404 e 500. Uma consulta sem registros retorna `200` com `dados: []`.

`dadosExemplo.js` só é usado como fallback de **leitura** quando uma consulta falha (o portal avisa o usuário). O painel administrativo e o simulado não usam fallback.

## Testes (Cypress)

O teste obrigatório usa Clerk, aplicação e PostgreSQL reais (sem mocks), contra um **banco de teste separado**, e remove os registros criados ao final.

1. Crie um banco de teste e um usuário de teste no Clerk com `{ "role": "admin" }`.
2. `cp .env.test.example .env.test` e preencha (inclui `CYPRESS_ADMIN_EMAIL` e `CYPRESS_ADMIN_PASSWORD`).
3. Prepare o banco: `npm run db:push:test` e `npm run db:seed:test`.
4. Em um terminal: `npm run dev:test` (porta 3100, usa `.env.test`).
5. Em outro: `npm run cy:run` (ou `npm run cy:open`).

Specs: `cypress/e2e/fluxo-noticia.cy.js` (login pela interface → cadastro → verificação no banco → listagem pública → página individual) e `cypress/e2e/api-seguranca.cy.js` (401 sem login e ausência do gabarito).

## Deploy na Vercel

1. Suba o código para um repositório privado no GitHub e importe-o na Vercel.
2. Crie um PostgreSQL (Vercel Postgres/Neon) e defina `DATABASE_URL` em **Settings → Environment Variables**.
3. Defina as variáveis do Clerk (use as chaves de produção) e adicione o domínio da Vercel no painel do Clerk.
4. O build executa `prisma generate && next build`. Aplique o schema uma vez: `DATABASE_URL="<url de produção>" npm run db:deploy` e, se desejar os dados iniciais, `npm run db:seed`.
5. Defina `{ "role": "admin" }` no usuário administrador do Clerk de produção.

## Conteúdo

As notícias do seed são **textos demonstrativos** sobre temas de História, identificados como tais. As imagens usam URLs externas de placeholder. Os dados da equipe (`integrantes`) em `src/data/dadosExemplo.js` são provisórios: substitua por nomes, cargos e fotos reais (com autorização) e rode o seed. Confirme com a coordenação a lista de cursos e oportunidades de estágio do SENAI Valinhos e a licença dos vídeos antes da entrega.
