import { Given, When, Then } from '@cucumber/cucumber';
import { AuthenticationMethods } from '../methods/authentication.methods.js';

/** @typedef {import('../support/world.js').AutomationWorld} AutomationWorld */

Given('I open the Playwright Authentication login page',
  /** @this {import('../support/world.js').AutomationWorld} */
  async function () {
  await this.authenticationPage.openLogin();
});

Given('I open the Playwright Authentication registration page',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.openRegistration();
});

When('I submit the Playwright sign in with the demo credentials',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.submitDemoLogin();
});

When('I submit the Playwright sign in with invalid credentials',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.submitInvalidLogin();
});

When('I submit the Playwright sign in with empty credentials',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.submitEmptyLogin();
});

When('I register in Playwright with the valid 8-character password',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.registerWithMinimumPassword();
});

When('I register in Playwright with a 7-character password',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.registerWithShortPassword();
});

When('I register in Playwright with mismatched passwords',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.registerWithMismatchedPasswords();
});

Then('the Playwright welcome page should identify the demo user',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.verifyDemoUserWelcome();
});

When('I log out of Playwright',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.logOut();
});

Then('the Playwright sign-in page should be shown',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.verifyLoginPageVisible();
});

Then('the Playwright sign-in page should reject the credentials',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.verifyLoginCredentialsRejected();
});

Then('the Playwright sign-in page should show the required-field errors',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.verifyLoginRequiredFieldErrors();
});

Then('the Playwright registration should be confirmed',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.verifyRegistrationConfirmed();
});

Then('the Playwright registration password should be rejected',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.verifyRegistrationPasswordRejected();
});

Then('the Playwright registration confirmation should be rejected',
  /** @this {AutomationWorld} */
  async function () {
  await this.authenticationPage.verifyRegistrationConfirmationRejected();
});
