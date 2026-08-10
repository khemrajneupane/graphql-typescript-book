describe("Book Library", () => {
  beforeEach(() => {
    cy.task("prepareDatabase");
  });
  it("loads the application", () => {
    cy.visit("/");

    cy.contains("Book Collection").should("be.visible");
  });
  it("adds a new book", () => {
    cy.visit("/");

    cy.get("#title").type("The Pragmatic Programmer");

    cy.get("#author").type("David Thomas");

    cy.get("#year").type("1999");

    cy.contains("Add Book").click();

    cy.contains("The Pragmatic Programmer").should("be.visible");
  });
});
