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
    this.locators = {
      loginPage: page.getByTestId('login-page'),
      loginEmail: page.getByTestId('login-email'),
      loginPassword: page.getByTestId('login-password'),
      loginButton: page.getByTestId('login-button'),
      loginEmailError: page.getByTestId('login-email-error'),
      loginPasswordError: page.getByTestId('login-password-error'),
      loginError: page.getByTestId('login-error'),
      welcomePage: page.getByTestId('welcome-page'),
      logoutButton: page.getByTestId('logout-button'),
      registrationName: page.getByTestId('register-name'),
      registrationEmail: page.getByTestId('register-email'),
      registrationPassword: page.getByTestId('register-password'),
      registrationConfirmation: page.getByTestId('register-confirm-password'),
      registrationTerms: page.getByTestId('register-terms'),
      registrationButton: page.getByTestId('register-button'),
      registrationSuccess: page.getByTestId('register-success'),
      registrationPasswordError: page.getByTestId('register-password-error'),
      registrationConfirmationError: page.getByTestId('register-confirm-error'),
    };
  }

  async openLogin() {
    await this.page.goto(new URL('/#/authentication-lab/login', this.baseURL).href);
  }

  async openRegistration() {
    await this.page.goto(new URL('/#/authentication-lab/register', this.baseURL).href);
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

  async submitLogin(email, password) {
    if (email !== null) await this.locators.loginEmail.fill(email);
    if (password !== null) await this.locators.loginPassword.fill(password);
    await this.locators.loginButton.click();
  }

  async logOut() {
    await this.locators.logoutButton.click();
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

  async submitRegistration({ name, email, password, confirmPassword, terms = true }) {
    await this.locators.registrationName.fill(name);
    await this.locators.registrationEmail.fill(email);
    await this.locators.registrationPassword.fill(password);
    await this.locators.registrationConfirmation.fill(confirmPassword);
    if (terms) await this.locators.registrationTerms.check();
    await this.locators.registrationButton.click();
  }

  async verifyLoginRequiredFieldErrors() {
    await expect(this.locators.loginEmailError).toBeVisible();
    await expect(this.locators.loginPasswordError).toBeVisible();
  }

  async verifyLoginCredentialsRejected() {
    await expect(this.locators.loginError).toContainText(/Invalid credentials/i);
  }

  async verifyDemoUserWelcome() {
    await expect(this.locators.welcomePage).toBeVisible();
    await expect(this.locators.welcomePage).toContainText('Demo User');
  }

  async verifyLoginPageVisible() {
    await expect(this.locators.loginPage).toBeVisible();
  }

  async verifyRegistrationConfirmed() {
    await expect(this.locators.registrationSuccess).toContainText(/Demo account created/i);
  }

  async verifyRegistrationPasswordRejected() {
    await expect(this.locators.registrationPasswordError).toContainText(/at least 8 characters/i);
  }

  async verifyRegistrationConfirmationRejected() {
    await expect(this.locators.registrationConfirmationError).toContainText(
      /Passwords do not match/i,
    );
  }
}
