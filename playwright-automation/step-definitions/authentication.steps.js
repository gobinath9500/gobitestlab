import { Given, When, Then } from '@cucumber/cucumber';

/** @typedef {import('../support/world.js').AutomationWorld} AutomationWorld */

Given(
  'I open the Authentication login page',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.openLogin();
  },
);

Given(
  'I open the Authentication registration page',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.openRegistration();
  },
);

When(
  'I submit sign in with the demo credentials',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.submitDemoLogin();
  },
);

When(
  'I submit sign in with invalid credentials',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.submitInvalidLogin();
  },
);

When(
  'I submit sign in with empty credentials',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.submitEmptyLogin();
  },
);

When(
  'I register with the valid 8-character password',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.registerWithMinimumPassword();
  },
);

When(
  'I register with a 7-character password',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.registerWithShortPassword();
  },
);

When(
  'I register with mismatched passwords',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.registerWithMismatchedPasswords();
  },
);

Then(
  'the sign-in page should show the required-field errors',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.verifyLoginRequiredFieldErrors();
  },
);

Then(
  'the sign-in page should reject the credentials',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.verifyLoginCredentialsRejected();
  },
);

Then(
  'the welcome page should identify the demo user',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.verifyDemoUserWelcome();
  },
);

When(
  'I log out',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.logOut();
  },
);

Then(
  'the sign-in page should be shown',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.verifyLoginPageVisible();
  },
);

Then(
  'the registration should be confirmed',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.verifyRegistrationConfirmed();
  },
);

Then(
  'the registration password should be rejected',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.verifyRegistrationPasswordRejected();
  },
);

Then(
  'the registration confirmation should be rejected',
  /** @this {AutomationWorld} */
  async function () {
    await this.authenticationPage.verifyRegistrationConfirmationRejected();
  },
);
