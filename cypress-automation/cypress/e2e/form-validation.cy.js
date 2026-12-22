describe('Form Validation Lab', () => {
  beforeEach(() => {
    cy.visitLab('form-validation-lab');
  });

  it('submits the form with valid values', () => {
    cy.fillValidForm();
    cy.getByTestId('submit-button').click();
    cy.getByTestId('form-success')
      .should('be.visible')
      .and('contain.text', 'Form submitted successfully');
  });

  it('shows required errors when submitting an empty form', () => {
    cy.getByTestId('submit-button').click();
    cy.getByTestId('form-error-summary').should('be.visible');
    [
      'error-fullName',
      'error-email',
      'error-phone',
      'error-password',
      'error-terms',
    ].forEach((testId) => cy.getByTestId(testId).should('be.visible'));
  });

  it('rejects an incorrectly formatted email address', () => {
    cy.getByTestId('field-email').clear().type('invalid-email').blur();
    cy.getByTestId('error-email')
      .should('be.visible')
      .and('contain.text', 'valid email address');
  });

  [
    [2, 'true'],
    [3, 'false'],
    [50, 'false'],
    [51, 'true'],
  ].forEach(([length, ariaInvalid]) => {
    it(`enforces the full-name boundary at ${length} characters`, () => {
      cy.getByTestId('field-fullName')
        .clear()
        .type('A'.repeat(length))
        .blur();
      cy.getByTestId('field-fullName').should('have.attr', 'aria-invalid', ariaInvalid);
    });
  });

  [
    [9, 'true'],
    [10, 'false'],
    [15, 'false'],
    [16, 'true'],
  ].forEach(([digits, ariaInvalid]) => {
    it(`enforces the phone-number boundary at ${digits} digits`, () => {
      cy.getByTestId('field-phone')
        .clear()
        .type('1'.repeat(digits))
        .blur();
      cy.getByTestId('field-phone').should('have.attr', 'aria-invalid', ariaInvalid);
    });
  });
});
