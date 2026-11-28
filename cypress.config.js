import { clerkSetup } from "@clerk/testing/cypress";
import pkg from "@prisma/client";
import { defineConfig } from "cypress";
import dotenv from "dotenv";

// O teste usa o banco definido em .env.test (diferente do banco de produção/desenvolvimento).
dotenv.config({ path: ".env.test" });

const { PrismaClient } = pkg;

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
        // Consulta direta ao PostgreSQL para comprovar a persistência real.
        async buscarNoticiaNoBanco(titulo) {
          const n = await prisma.noticia.findFirst({ where: { titulo } });
          return n ? { ...n, data: n.data.toISOString() } : null;
        },
        async removerNoticiasDeTeste(titulo) {
          const { count } = await prisma.noticia.deleteMany({
            where: { titulo },
          });
          return count;
        },
      });

      return clerkSetup({ config });
    },
  },
});
