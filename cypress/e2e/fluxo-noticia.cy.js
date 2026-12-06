import { setupClerkTestingToken } from "@clerk/testing/cypress";

describe("Fluxo administrativo de notícias", () => {
  const titulo = `Notícia de teste E2E ${Date.now()}`;
  const noticia = {
    titulo,
    linhaFina: "Linha fina da notícia criada pelo Cypress",
    categoria: "Tecnologia",
    data: "2026-05-01",
    autor: "Robô de Teste",
    imagem: "https://placehold.co/800x450/1D4E6B/FFFFFF?text=Teste",
    corpoTexto: "Primeiro parágrafo do teste.\n\nSegundo parágrafo do teste.",
  };

  after(() => {
    cy.task("removerNoticiasDeTeste", titulo);
  });

  it("cadastra uma notícia pelo painel e a encontra no portal público", () => {
    //login administrativo por interface, com conta de teste do clerk
    setupClerkTestingToken();
    cy.visit("/login");
    cy.get('input[name="identifier"]').type(Cypress.env("ADMIN_EMAIL"));
    cy.contains("button", /continue|continuar/i).click();
    cy.get('input[name="password"]').type(Cypress.env("ADMIN_PASSWORD"), {
      log: false,
    });
    cy.contains("button", /continue|continuar/i).click();

    // Client Trust: e-mails +clerk_test aceitam o código fixo 424242
    cy.location("pathname", { timeout: 20000 }).should((p) => {
      expect(p).to.match(/^\/(admin|login\/client-trust)/);
    });
    cy.location("pathname").then((p) => {
      if (p.startsWith("/login/client-trust")) {
        cy.get("input").first().type("424242");
      }
    });

    // painel
    cy.location("pathname", { timeout: 20000 }).should("eq", "/admin");
    cy.contains("h1", "Notícias").should("be.visible");

    // cadastro
    cy.contains("a", "Nova notícia").first().click();
    cy.location("pathname", { timeout: 30000 }).should("eq", "/admin/nova");
    cy.get("#titulo", { timeout: 30000 }).type(noticia.titulo);
    cy.get("#linhaFina").type(noticia.linhaFina);
    cy.get("#categoria").select(noticia.categoria);
    cy.get("#data").type(noticia.data);
    cy.get("#autor").type(noticia.autor);
    cy.get("#imagem").type(noticia.imagem);
    cy.get("#corpoTexto").type(noticia.corpoTexto);
    cy.contains("button", "Salvar notícia").click();
    cy.location("pathname", { timeout: 20000 }).should("eq", "/admin");
    cy.contains('[data-cy="linha-noticia"]', titulo, { timeout: 20000 }).should(
      "be.visible",
    );

    // persiste no banco
    cy.task("buscarNoticiaNoBanco", titulo).then((registro) => {
      expect(registro, "registro no banco").to.not.equal(null);
      expect(registro.autor).to.eq(noticia.autor);
      expect(registro.categoria).to.eq(noticia.categoria);
      expect(registro.linhaFina).to.eq(noticia.linhaFina);

      // listagem pública
      cy.visit("/noticias");
      cy.contains("a", titulo, { timeout: 20000 }).should("be.visible").click();

      // página individual
      cy.location("pathname", { timeout: 20000 }).should(
        "eq",
        `/noticias/${registro.id}`,
      );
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
