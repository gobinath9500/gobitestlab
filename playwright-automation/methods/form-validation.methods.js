import { expect } from 'playwright/test';

export class FormValidationMethods {
  constructor(page, baseURL) {
    this.page = page;
    this.baseURL = baseURL;
    this.submitButton = page.getByTestId('submit-button');
    this.fullName = page.getByTestId('field-fullName');
    this.numericInput = page.getByTestId('field-numericInput');
    this.alphaInput = page.getByTestId('field-alphaInput');
    this.specialInput = page.getByTestId('field-specialInput');
    this.email = page.getByTestId('field-email');
    this.phone = page.getByTestId('field-phone');
    this.password = page.getByTestId('field-password');
    this.confirmPassword = page.getByTestId('field-confirmPassword');
    this.formSuccess = page.getByTestId('form-success');
    this.formErrorSummary = page.getByTestId('form-error-summary');
  }

  async open() {
    await this.page.goto(new URL('/#/form-validation-lab', this.baseURL).href);
  }

  async clickSubmit() {
    await this.submit();
  }

  async enterValidFormDetails() {
    await this.fillValidForm({
      fullName: 'Avery Automation',
      numeric: '12345',
      alpha: 'QAEngineer',
      special: 'qa@test',
      email: 'avery@example.test',
      phone: '9876543210',
      password: 'Test@123',
      confirmPassword: 'Test@123',
      country: 'India',
      departments: ['Quality Assurance', 'Development'],
      address: '123 Automation Street, Test City',
    });
  }

  async enterNameLength(length) {
    await this.fullName.fill('A'.repeat(length));
    await this.fullName.blur();
  }

  async enterPhoneLength(length) {
    await this.phone.fill('1'.repeat(length));
    await this.phone.blur();
  }

  async enterInvalidEmail() {
    await this.email.fill('invalid-email');
    await this.email.blur();
  }

  async fillValidForm(data) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    await this.fullName.fill(data.fullName);
    await this.numericInput.fill(data.numeric);
    await this.alphaInput.fill(data.alpha);
    await this.specialInput.fill(data.special);
    await this.email.fill(data.email);
    await this.phone.fill(data.phone);
    await this.password.fill(data.password);
    await this.confirmPassword.fill(data.confirmPassword);
    await this.page.getByTestId('gender-other').check();
    await this.page.getByTestId('skill-playwright').check();
    await this.page.getByTestId('skill-api-testing').check();
    await this.page.getByTestId('field-country').selectOption(data.country);
    await this.page.getByTestId('field-department').selectOption(data.departments);
    await this.page.getByTestId('field-dob').fill(this.dateValue(yesterday));
    await this.page.getByTestId('field-appointmentDate').fill(this.dateValue(tomorrow));
    await this.page.getByTestId('field-address').fill(data.address);
    await this.page.getByTestId('field-terms').check();
  }

  dateValue(date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  async submit() {
    await this.submitButton.click();
  }

  async verifySuccess() {
    await expect(this.formSuccess).toContainText(/Form submitted successfully/);
  }

  async verifySuccessMessage() {
    await this.verifySuccess();
  }

  async verifyNameValidity(expectedState) {
    await expect(this.fullName).toHaveAttribute(
      'aria-invalid',
      String(expectedState === 'rejected'),
    );
  }

  async verifyPhoneValidity(expectedState) {
    await expect(this.phone).toHaveAttribute(
      'aria-invalid',
      String(expectedState === 'rejected'),
    );
  }

  async verifyInvalidEmailError() {
    await this.verifyInvalidEmail();
  }

  async verifyValidationSummary() {
    await expect(this.formErrorSummary).toBeVisible();
  }

  async verifyInvalidEmail() {
    await expect(this.page.getByTestId('error-email')).toContainText(/valid email address/i);
  }
}
