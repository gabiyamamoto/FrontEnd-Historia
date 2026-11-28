import { setupClerkTestingToken } from "@clerk/testing/cypress";

// Fluxo obrigatório do Projeto Integrador: sem mocks, com Clerk e PostgreSQL reais.
describe("Fluxo administrativo de notícias", () => {
  const titulo = `Notícia de teste E2E ${Date.now()}`;
  const noticia = {
    titulo,
    linhaFina: "Linha fina da notícia criada pelo Cypress",
    categoria: "Teste",
    data: "2026-05-01",
    autor: "Robô de Teste",
    imagem: "https://placehold.co/800x450/1D4E6B/FFFFFF?text=Teste",
    corpoTexto: "Primeiro parágrafo do teste.\n\nSegundo parágrafo do teste.",
  };

  after(() => {
    cy.task("removerNoticiasDeTeste", titulo);
  });

  it("cadastra uma notícia pelo painel e a encontra no portal público", () => {
    // 1 e 2. Login administrativo pela interface, com conta de teste do Clerk
    setupClerkTestingToken();
    cy.visit("/login");
    cy.get('input[name="identifier"]').type(Cypress.env("ADMIN_EMAIL"));
    cy.contains("button", /continue|continuar/i).click();
    cy.get('input[name="password"]').type(Cypress.env("ADMIN_PASSWORD"), {
      log: false,
    });
    cy.contains("button", /continue|continuar/i).click();

    // 3. Painel
    cy.location("pathname", { timeout: 20000 }).should("eq", "/admin");
    cy.contains("h1", "Notícias").should("be.visible");

    // 4. Cadastro
    cy.contains("a", "Nova notícia").first().click();
    cy.get("#titulo").type(noticia.titulo);
    cy.get("#linhaFina").type(noticia.linhaFina);
    cy.get("#categoria").type(noticia.categoria);
    cy.get("#data").type(noticia.data);
    cy.get("#autor").type(noticia.autor);
    cy.get("#imagem").type(noticia.imagem);
    cy.get("#corpoTexto").type(noticia.corpoTexto);
    cy.contains("button", "Salvar notícia").click();
    cy.location("pathname").should("eq", "/admin");
    cy.contains('[data-cy="linha-noticia"]', titulo).should("be.visible");

    // 5. Persistência real no PostgreSQL
    cy.task("buscarNoticiaNoBanco", titulo).then((registro) => {
      expect(registro, "registro no banco").to.not.equal(null);
      expect(registro.autor).to.eq(noticia.autor);
      expect(registro.categoria).to.eq(noticia.categoria);
      expect(registro.linhaFina).to.eq(noticia.linhaFina);

      // 6. Listagem pública
      cy.visit("/noticias");
      cy.contains("a", titulo).should("be.visible").click();

      // 7. Página individual
      cy.location("pathname").should("eq", `/noticias/${registro.id}`);
      cy.get('[data-cy="noticia-titulo"]').should("have.text", noticia.titulo);
      cy.get('[data-cy="noticia-linha-fina"]').should(
        "have.text",
        noticia.linhaFina,
      );
      cy.get('[data-cy="noticia-autor"]').should("have.text", noticia.autor);
      cy.get('[data-cy="noticia-corpo"]').should(
        "contain",
        "Segundo parágrafo do teste.",
      );
    });
  });
});
