// Operações administrativas da API devem recusar requisições sem autenticação.
describe("Segurança da API de notícias", () => {
  it("retorna 401 em POST, PUT e DELETE sem login", () => {
    const opcoes = { failOnStatusCode: false, body: {} };
    cy.request({ method: "POST", url: "/api/noticias", ...opcoes })
      .its("status")
      .should("eq", 401);
    cy.request({ method: "PUT", url: "/api/noticias/1", ...opcoes })
      .its("status")
      .should("eq", 401);
    cy.request({
      method: "DELETE",
      url: "/api/noticias/1",
      failOnStatusCode: false,
    })
      .its("status")
      .should("eq", 401);
  });

  it("não expõe o gabarito em GET /api/questoes", () => {
    cy.request("/api/questoes").then(({ body }) => {
      expect(JSON.stringify(body)).not.to.match(/correta|explicacao/);
    });
  });
});
