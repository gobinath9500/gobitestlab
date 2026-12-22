const LOCATORS = {
  submitButton: () => cy.getByTestId('submit-button'),
  fullName: () => cy.getByTestId('field-fullName'),
  numericInput: () => cy.getByTestId('field-numericInput'),
  alphaInput: () => cy.getByTestId('field-alphaInput'),
  specialInput: () => cy.getByTestId('field-specialInput'),
  email: () => cy.getByTestId('field-email'),
  phone: () => cy.getByTestId('field-phone'),
  password: () => cy.getByTestId('field-password'),
  confirmPassword: () => cy.getByTestId('field-confirmPassword'),
  genderOther: () => cy.getByTestId('gender-other'),
  skillPlaywright: () => cy.getByTestId('skill-playwright'),
  skillApiTesting: () => cy.getByTestId('skill-api-testing'),
  country: () => cy.getByTestId('field-country'),
  department: () => cy.getByTestId('field-department'),
  dob: () => cy.getByTestId('field-dob'),
  appointmentDate: () => cy.getByTestId('field-appointmentDate'),
  address: () => cy.getByTestId('field-address'),
  terms: () => cy.getByTestId('field-terms'),
  formSuccess: () => cy.getByTestId('form-success'),
  formErrorSummary: () => cy.getByTestId('form-error-summary'),
  errors: [
    () => cy.getByTestId('error-fullName'),
    () => cy.getByTestId('error-email'),
    () => cy.getByTestId('error-phone'),
    () => cy.getByTestId('error-password'),
    () => cy.getByTestId('error-terms'),
  ],
};

class FormValidationPage {
  visit() {
    cy.visitLab('form-validation-lab');
  }

  dateValue(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
      date.getDate(),
    ).padStart(2, '0')}`;
  }

  fillValidForm() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    LOCATORS.fullName().clear().type('Avery Automation');
    LOCATORS.numericInput().clear().type('12345');
    LOCATORS.alphaInput().clear().type('QAEngineer');
    LOCATORS.specialInput().clear().type('qa@test');
    LOCATORS.email().clear().type('avery@example.test');
    LOCATORS.phone().clear().type('9876543210');
    LOCATORS.password().clear().type('Test@123');
    LOCATORS.confirmPassword().clear().type('Test@123');
    LOCATORS.genderOther().check();
    LOCATORS.skillPlaywright().check();
    LOCATORS.skillApiTesting().check();
    LOCATORS.country().select('India');
    LOCATORS.department().select(['Quality Assurance', 'Development']);
    LOCATORS.dob().clear().type(this.dateValue(yesterday));
    LOCATORS.appointmentDate().clear().type(this.dateValue(tomorrow));
    LOCATORS.address().clear().type('123 Automation Street, Test City');
    LOCATORS.terms().check();
  }

  submitValidForm() {
    this.fillValidForm();
    LOCATORS.submitButton().click();
  }

  submitEmptyForm() {
    LOCATORS.submitButton().click();
  }

  enterInvalidEmail() {
    LOCATORS.email().clear().type('invalid-email').blur();
  }

  enterFullNameLength(length) {
    LOCATORS.fullName().clear().type('A'.repeat(length)).blur();
  }

  enterPhoneLength(digits) {
    LOCATORS.phone().clear().type('1'.repeat(digits)).blur();
  }

  verifySuccessfulSubmission() {
    LOCATORS.formSuccess()
      .should('be.visible')
      .and('contain.text', 'Form submitted successfully');
  }

  verifyValidationSummary() {
    LOCATORS.formErrorSummary().should('be.visible');
    LOCATORS.errors.forEach((errorLocator) => errorLocator().should('be.visible'));
  }

  verifyInvalidEmailError() {
    LOCATORS.errors[1]()
      .should('be.visible')
      .and('contain.text', 'valid email address');
  }

  verifyFullNameState(expectedState) {
    LOCATORS.fullName().should(
      'have.attr',
      'aria-invalid',
      String(expectedState === 'rejected'),
    );
  }

  verifyPhoneState(expectedState) {
    LOCATORS.phone().should(
      'have.attr',
      'aria-invalid',
      String(expectedState === 'rejected'),
    );
  }
}

module.exports = new FormValidationPage();
