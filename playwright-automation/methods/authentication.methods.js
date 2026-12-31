import { expect } from 'playwright/test';

const DEMO_USER = Object.freeze({
  email: 'demo@test.com',
  password: 'Test@123',
});

const VALID_REGISTRATION = Object.freeze({
  name: 'Taylor Tester',
  email: 'taylor@example.test',
  password: 'Aa12345!',
  confirmPassword: 'Aa12345!',
});

export class AuthenticationMethods {
  constructor(page, baseURL) {
    this.page = page;
    this.baseURL = baseURL;
  }

  async openLogin() {
    await this.page.goto(new URL('/#/authentication-lab/login', this.baseURL).href);
  }

  async openRegistration() {
    await this.page.goto(new URL('/#/authentication-lab/register', this.baseURL).href);
  }

  async submitLogin(email, password) {
    if (email !== null) await this.page.getByTestId('login-email').fill(email);
    if (password !== null) await this.page.getByTestId('login-password').fill(password);
    await this.page.getByTestId('login-button').click();
  }

  async submitDemoLogin() {
    await this.submitLogin(DEMO_USER.email, DEMO_USER.password);
  }

  async submitInvalidLogin() {
    await this.submitLogin(DEMO_USER.email, 'WrongPassword1!');
  }

  async submitEmptyLogin() {
    await this.submitLogin(null, null);
  }

  async registerWithMinimumPassword() {
    await this.submitRegistration(VALID_REGISTRATION);
  }

  async registerWithShortPassword() {
    await this.submitRegistration({
      ...VALID_REGISTRATION,
      password: 'Aa1234!',
      confirmPassword: 'Aa1234!',
    });
  }

  async registerWithMismatchedPasswords() {
    await this.submitRegistration({
      ...VALID_REGISTRATION,
      confirmPassword: 'Bb12345!',
    });
  }

  async logOut() {
    await this.page.getByTestId('logout-button').click();
  }

  async submitRegistration(registration, password = registration.password, confirmPassword = registration.confirmPassword) {
    await this.page.getByTestId('register-name').fill(registration.name);
    await this.page.getByTestId('register-email').fill(registration.email);
    await this.page.getByTestId('register-password').fill(password);
    await this.page.getByTestId('register-confirm-password').fill(confirmPassword);
    await this.page.getByTestId('register-terms').check();
    await this.page.getByTestId('register-button').click();
  }

  async verifyDemoUserWelcome() {
    await expect(this.page.getByTestId('welcome-page')).toContainText('Demo User');
  }

  async verifyLoginPageVisible() {
    await expect(this.page.getByTestId('login-page')).toBeVisible();
  }

  async verifyLoginRequiredErrors() {
    await expect(this.page.getByTestId('login-email-error')).toBeVisible();
    await expect(this.page.getByTestId('login-password-error')).toBeVisible();
  }

  async verifyLoginRejected() {
    await expect(this.page.getByTestId('login-error')).toContainText(/Invalid credentials/i);
  }

  async verifyRegistrationConfirmed() {
    await expect(this.page.getByTestId('register-success')).toContainText(/Demo account created/i);
  }

  async verifyPasswordRejected() {
    await expect(this.page.getByTestId('register-password-error')).toContainText(/at least 8 characters/i);
  }

  async verifyConfirmationRejected() {
    await expect(this.page.getByTestId('register-confirm-error')).toContainText(/Passwords do not match/i);
  }

  async verifyLoginCredentialsRejected() {
    await this.verifyLoginRejected();
  }

  async verifyLoginRequiredFieldErrors() {
    await this.verifyLoginRequiredErrors();
  }

  async verifyRegistrationPasswordRejected() {
    await this.verifyPasswordRejected();
  }

  async verifyRegistrationConfirmationRejected() {
    await this.verifyConfirmationRejected();
  }
}
