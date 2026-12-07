import { Given, When, Then } from '@cucumber/cucumber';

/** @typedef {import('../support/world.js').AutomationWorld} AutomationWorld */

Given(
  'I open the Form Validation Lab',
  /** @this {AutomationWorld} */
  async function () {
    await this.formPage.open();
  },
);

When(
  'I submit the form without entering any values',
  /** @this {AutomationWorld} */
  async function () {
    await this.formPage.clickSubmit();
  },
);

When(
  'I complete the form with valid data and submit it',
  /** @this {AutomationWorld} */
  async function () {
    await this.formPage.enterValidFormDetails();
    await this.formPage.clickSubmit();
  },
);

When(
  'I enter a full name of {int} characters',
  /** @this {AutomationWorld} */
  async function (length) {
    await this.formPage.enterNameLength(length);
  },
);

When(
  'I enter a phone number of {int} digits',
  /** @this {AutomationWorld} */
  async function (length) {
    await this.formPage.enterPhoneLength(length);
  },
);

When(
  'I enter an invalid email address',
  /** @this {AutomationWorld} */
  async function () {
    await this.formPage.enterInvalidEmail();
  },
);

Then(
  'the form should show its validation summary',
  /** @this {AutomationWorld} */
  async function () {
    await this.formPage.verifyValidationSummary();
  },
);

Then(
  'the form should submit successfully',
  /** @this {AutomationWorld} */
  async function () {
    await this.formPage.verifySuccessMessage();
  },
);

Then(
  'the full name should be {string}',
  /** @this {AutomationWorld} */
  async function (expectedState) {
    await this.formPage.verifyNameValidity(expectedState);
  },
);

Then(
  'the phone number should be {string}',
  /** @this {AutomationWorld} */
  async function (expectedState) {
    await this.formPage.verifyPhoneValidity(expectedState);
  },
);

Then(
  'the email field should show an invalid-format error',
  /** @this {AutomationWorld} */
  async function () {
    await this.formPage.verifyInvalidEmailError();
  },
);

