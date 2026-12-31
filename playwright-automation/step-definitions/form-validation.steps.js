import { Given, When, Then } from '@cucumber/cucumber';
import { FormValidationMethods } from '../methods/form-validation.methods.js';

/** @typedef {import('../support/world.js').AutomationWorld} AutomationWorld */

Given('I open the Playwright Form Validation Lab',
  /** @this {AutomationWorld} */
  async function () {
  await this.formPage.open();
});

When('I submit the Playwright form without entering any values',
  /** @this {AutomationWorld} */
  async function () {
  await this.formPage.clickSubmit();
});

When('I complete the Playwright form with valid data and submit it',
  /** @this {AutomationWorld} */
  async function () {
  await this.formPage.enterValidFormDetails();
  await this.formPage.clickSubmit();
});

When('I enter a Playwright full name of {int} characters',
  /** @this {AutomationWorld} */
  async function (length) {
  await this.formPage.enterNameLength(length);
});

When('I enter a Playwright phone number of {int} digits',
  /** @this {AutomationWorld} */
  async function (length) {
  await this.formPage.enterPhoneLength(length);
});

When('I enter an invalid Playwright email address',
  /** @this {AutomationWorld} */
  async function () {
  await this.formPage.enterInvalidEmail();
});

Then('the Playwright form should show its validation summary',
  /** @this {AutomationWorld} */
  async function () {
  await this.formPage.verifyValidationSummary();
});

Then('the Playwright form should submit successfully',
  /** @this {AutomationWorld} */
  async function () {
  await this.formPage.verifySuccessMessage();
});

Then('the Playwright full name should be {string}',
  /** @this {AutomationWorld} */
  async function (expectedState) {
  await this.formPage.verifyNameValidity(expectedState);
});

Then('the Playwright phone number should be {string}',
  /** @this {AutomationWorld} */
  async function (expectedState) {
  await this.formPage.verifyPhoneValidity(expectedState);
});

Then('the Playwright email field should show an invalid-format error',
  /** @this {AutomationWorld} */
  async function () {
  await this.formPage.verifyInvalidEmailError();
});
