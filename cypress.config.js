import { clerkSetup } from "@clerk/testing/cypress";
import pkg from "@prisma/client";
import { defineConfig } from "cypress";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

const { PrismaClient } = pkg;

//carregas as váriaveis do .env.test
const envPath = fileURLToPath(
  new URL("./.env.test", import.meta.url)
);

const envResult = dotenv.config({
  path: envPath,
  override: true,
});

if (envResult.error) {
  throw envResult.error;
}

// qual banco ta sendo utilizado sem expor as credenciais
const databaseUrl = new URL(process.env.DATABASE_URL);

console.log(
  "Banco utilizado pelo Cypress:",
  databaseUrl.hostname,
  databaseUrl.port,
  databaseUrl.pathname
);

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3100",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",

    async setupNodeEvents(on, config) {
      const prisma = new PrismaClient();

      config.env.ADMIN_EMAIL = process.env.CYPRESS_ADMIN_EMAIL;
      config.env.ADMIN_PASSWORD = process.env.CYPRESS_ADMIN_PASSWORD;

      on("task", {
        async buscarNoticiaNoBanco(titulo) {
          const n = await prisma.noticia.findFirst({
            where: { titulo },
          });

          return n
            ? { ...n, data: n.data.toISOString() }
            : null;
        },

        async removerNoticiasDeTeste(titulo) {
          const { count } = await prisma.noticia.deleteMany({
            where: { titulo },
          });

          return count;
        },
      });

      on("after:run", async () => {
        await prisma.$disconnect();
      });

      return clerkSetup({ config });
    },
  },
});