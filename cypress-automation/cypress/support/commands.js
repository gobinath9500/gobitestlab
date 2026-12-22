Cypress.Commands.add('visitLab', (labHash) => {
  cy.visit(`/#/${labHash}`);
  cy.document().should('have.property', 'readyState', 'complete');
});

Cypress.Commands.add('getByTestId', (testId) => cy.get(`[data-testid="${testId}"]`));
