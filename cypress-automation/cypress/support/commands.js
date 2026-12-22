Cypress.Commands.add('visitLab', (labHash) => {
  cy.visit(`/#/${labHash}`);
  cy.document().should('have.property', 'readyState', 'complete');
});

Cypress.Commands.add('fillValidForm', () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const dateValue = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
      date.getDate(),
    ).padStart(2, '0')}`;

  cy.getByTestId('field-fullName').clear().type('Avery Automation');
  cy.getByTestId('field-numericInput').clear().type('12345');
  cy.getByTestId('field-alphaInput').clear().type('QAEngineer');
  cy.getByTestId('field-specialInput').clear().type('qa@test');
  cy.getByTestId('field-email').clear().type('avery@example.test');
  cy.getByTestId('field-phone').clear().type('9876543210');
  cy.getByTestId('field-password').clear().type('Test@123');
  cy.getByTestId('field-confirmPassword').clear().type('Test@123');
  cy.getByTestId('gender-other').check();
  cy.getByTestId('skill-playwright').check();
  cy.getByTestId('skill-api-testing').check();
  cy.getByTestId('field-country').select('India');
  cy.getByTestId('field-department').select(['Quality Assurance', 'Development']);
  cy.getByTestId('field-dob').clear().type(dateValue(yesterday));
  cy.getByTestId('field-appointmentDate').clear().type(dateValue(tomorrow));
  cy.getByTestId('field-address').clear().type('123 Automation Street, Test City');
  cy.getByTestId('field-terms').check();
});

Cypress.Commands.add('getByTestId', (testId) => cy.get(`[data-testid="${testId}"]`));
