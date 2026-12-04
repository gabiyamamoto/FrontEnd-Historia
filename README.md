# História — Portal da Disciplina

Portal de História feito para os alunos do Ensino Médio e dos cursos técnicos do SENAI Valinhos, como Projeto Integrador. O site reúne notícias, dicas de estudo, vídeos, informações de carreiras, cursos e estágio, e um simulado com correção automática.

O projeto é uma única aplicação Next.js: as páginas, a API (Route Handlers) e o acesso ao banco ficam no mesmo repositório.

## O que tem no site

- **Notícias**: listagem e página de cada notícia. É a única parte com CRUD completo, feita pelo painel `/admin`.
- **Dicas**: três abas (como estudar, aprendizagem e vestibulares).
- **Simulado**: questões de múltipla escolha. O gabarito fica no servidor e a correção é feita na rota `/api/questoes/corrigir`.
- **Carreiras, cursos técnicos, estágio, vídeos e sobre nós**: conteúdo somente leitura.
- **Painel administrativo**: acesso restrito a administradores, com login pelo Clerk.

Se uma consulta de leitura falhar, as páginas usam os dados de `src/data/dadosExemplo.js` como alternativa. O painel e o simulado não usam esse recurso.

## Tecnologias

Next.js 16 (App Router), React 19, PostgreSQL com Prisma, Clerk (autenticação), Axios, CSS Modules, React Toastify, Biome e Cypress.

## Como rodar

Precisa de Node.js 20 ou superior e de um banco PostgreSQL (pode ser local ou um serviço como Neon ou Supabase).

```bash
npm install
```

Crie um arquivo `.env` na raiz com as variáveis abaixo:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/portal_historia"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=""
CLERK_SECRET_KEY=""
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/login"
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL="/admin"
```

As chaves do Clerk ficam no [painel do Clerk](https://dashboard.clerk.com). Nunca coloque o `.env` no repositório.

Depois, crie as tabelas, carregue os dados iniciais e inicie o projeto:

```bash
npm run db:push
npm run db:seed
npm run dev
```

O site abre em http://localhost:3000.

> Atenção: o `db:seed` apaga o conteúdo das tabelas antes de inserir os dados. Não rode em um banco que já tenha dados reais.

## Acesso ao painel de administração

1. No Clerk, crie o usuário administrador.
2. Abra o usuário e, em **Public metadata**, coloque:

   ```json
   { "role": "admin" }
   ```

3. Entre em `/login`. Quem não está logado vai para o login; quem está logado sem esse papel vai para `/acesso-negado`.

As rotas de escrita da API (POST, PUT e DELETE de notícias) também conferem o papel no servidor, em `src/lib/auth.js`.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | inicia em modo de desenvolvimento |
| `npm run build` | gera o Prisma Client e o build de produção |
| `npm run start` | roda o build de produção |
| `npm run lint` | verifica o código com o Biome |
| `npm run format` | formata o código com o Biome |
| `npm run db:push` | sincroniza o schema com o banco, sem migração |
| `npm run db:migrate` | cria e aplica migrações (desenvolvimento) |
| `npm run db:deploy` | aplica migrações (produção) |
| `npm run db:seed` | carrega os dados iniciais |
| `npm run db:studio` | abre o Prisma Studio |

## API

As respostas seguem o formato `{ "sucesso": true, "mensagem": "...", "dados": ... }`.

| Rota | Métodos |
| --- | --- |
| `/api/noticias` | GET, POST (admin) |
| `/api/noticias/[id]` | GET, PUT (admin), DELETE (admin) |
| `/api/carreiras`, `/api/historia-cursos`, `/api/estagio`, `/api/integrantes` | GET |
| `/api/dicas/como-estudar`, `/api/dicas/aprendizagem`, `/api/dicas/vestibulares` | GET |
| `/api/videos`, `/api/videos/[id]` | GET |
| `/api/questoes` | GET (sem o gabarito) |
| `/api/questoes/corrigir` | POST `{ "respostas": [{ "questaoId", "alternativaId" }] }` |

## Estrutura

```
prisma/            schema, migrações e seed
src/proxy.js       proteção das páginas /admin (Clerk)
src/app/(public)/  páginas públicas
src/app/admin/     painel de notícias
src/app/api/       rotas da API
src/components/    componentes reutilizáveis
src/services/      chamadas à API (Axios em api.js)
src/lib/           prisma, respostas padrão, autorização
src/data/          dados de exemplo (seed e alternativa de leitura)
cypress/           testes E2E
```

## Testes

Os testes E2E (Cypress) usam o Clerk e o banco de verdade, por isso precisam de um **banco separado** do de desenvolvimento.

1. Crie um banco de teste e um usuário no Clerk com `{ "role": "admin" }`.
2. Crie o arquivo `.env.test` a partir do `.env.test.example` e preencha.
3. Prepare o banco: `npm run db:push:test` e `npm run db:seed:test`.
4. Em um terminal: `npm run dev:test` (porta 3100).
5. Em outro: `npm run cy:run` (ou `npm run cy:open` para a interface).

## Deploy

O projeto foi pensado para a Vercel. Configure as mesmas variáveis de ambiente (com as chaves de produção do Clerk), adicione o domínio da Vercel no Clerk e aplique o schema no banco de produção com `npm run db:deploy`.

## Equipe

Projeto desenvolvido por alunos do SENAI Valinhos. Os nomes dos integrantes estão na página "Sobre nós".
