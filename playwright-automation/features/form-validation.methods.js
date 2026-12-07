import { expect } from 'playwright/test';

export class FormValidationMethods {
  constructor(page, baseURL) {
    this.page = page;
    this.baseURL = baseURL;
    this.locators = {
      submitButton: page.getByTestId('submit-button'),
      errorSummary: page.getByTestId('form-error-summary'),
      successMessage: page.getByTestId('form-success'),
      fields: {
        fullName: page.getByTestId('field-fullName'),
        numericInput: page.getByTestId('field-numericInput'),
        alphaInput: page.getByTestId('field-alphaInput'),
        specialInput: page.getByTestId('field-specialInput'),
        email: page.getByTestId('field-email'),
        phone: page.getByTestId('field-phone'),
        password: page.getByTestId('field-password'),
        confirmPassword: page.getByTestId('field-confirmPassword'),
        country: page.getByTestId('field-country'),
        department: page.getByTestId('field-department'),
        dob: page.getByTestId('field-dob'),
        appointmentDate: page.getByTestId('field-appointmentDate'),
        address: page.getByTestId('field-address'),
        terms: page.getByTestId('field-terms'),
      },
      genderOther: page.getByTestId('gender-other'),
      skillPlaywright: page.getByTestId('skill-playwright'),
      skillApiTesting: page.getByTestId('skill-api-testing'),
      validationErrors: {
        fullName: page.getByTestId('error-fullName'),
        email: page.getByTestId('error-email'),
        phone: page.getByTestId('error-phone'),
        password: page.getByTestId('error-password'),
        terms: page.getByTestId('error-terms'),
      },
    };
  }

  async open() {
    await this.page.goto(new URL('/#/form-validation-lab', this.baseURL).href);
  }

  async clickSubmit() {
    await this.locators.submitButton.click();
  }

  async enterValidFormDetails() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    await this.locators.fields.fullName.fill('Avery Automation');
    await this.locators.fields.numericInput.fill('12345');
    await this.locators.fields.alphaInput.fill('QAEngineer');
    await this.locators.fields.specialInput.fill('qa@test');
    await this.locators.fields.email.fill('avery@example.test');
    await this.locators.fields.phone.fill('9876543210');
    await this.locators.fields.password.fill('Test@123');
    await this.locators.fields.confirmPassword.fill('Test@123');
    await this.locators.genderOther.check();
    await this.locators.skillPlaywright.check();
    await this.locators.skillApiTesting.check();
    await this.locators.fields.country.selectOption('India');
    await this.locators.fields.department.selectOption(['Quality Assurance', 'Development']);
    await this.locators.fields.dob.fill(this.toDateInputValue(yesterday));
    await this.locators.fields.appointmentDate.fill(this.toDateInputValue(tomorrow));
    await this.locators.fields.address.fill('123 Automation Street, Test City');
    await this.locators.fields.terms.check();
  }

  async enterNameLength(length) {
    await this.locators.fields.fullName.fill('A'.repeat(length));
    await this.locators.fields.fullName.blur();
  }

  async enterPhoneLength(length) {
    await this.locators.fields.phone.fill('1'.repeat(length));
    await this.locators.fields.phone.blur();
  }

  async enterInvalidEmail() {
    await this.locators.fields.email.fill('invalid-email');
    await this.locators.fields.email.blur();
  }

  toDateInputValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  async verifyValidationSummary() {
    await expect(this.locators.errorSummary).toBeVisible();
    for (const error of Object.values(this.locators.validationErrors)) {
      await expect(error).toBeVisible();
    }
  }

  async verifySuccessMessage() {
    await expect(this.locators.successMessage).toContainText(/Form submitted successfully/);
  }

  async verifyNameValidity(expectedState) {
    await expect(this.locators.fields.fullName).toHaveAttribute(
      'aria-invalid',
      String(expectedState === 'rejected'),
    );
  }

  async verifyPhoneValidity(expectedState) {
    await expect(this.locators.fields.phone).toHaveAttribute(
      'aria-invalid',
      String(expectedState === 'rejected'),
    );
  }

  async verifyInvalidEmailError() {
    await expect(this.locators.validationErrors.email).toContainText(/valid email address/i);
  }
}
