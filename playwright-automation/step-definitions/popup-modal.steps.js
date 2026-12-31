import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { PopupModalMethods } from '../methods/popup-modal.methods.js';

/** @typedef {import('../support/world.js').AutomationWorld} AutomationWorld */

Given('I open the Playwright Popup and Modal Lab',
  /** @this {AutomationWorld} */
  async function () {
  await this.popupModalPage.open();
});

When('I show and accept the Playwright alert popup',
  /** @this {AutomationWorld} */
  async function () {
  await this.popupModalPage.handleAlert();
});

Then('the Playwright alert should be handled',
  /** @this {AutomationWorld} */
  async function () {
  await this.page.getByTestId('alert-button').waitFor();
});

When('I accept the Playwright confirmation popup',
  /** @this {AutomationWorld} */
  async function () {
  await this.popupModalPage.handleConfirmation(true);
});

Then('the Playwright confirmation result should be {string}',
  /** @this {AutomationWorld} */
  async function (result) {
  await this.page.getByTestId('confirm-result').waitFor();
  await expect(this.page.getByTestId('confirm-result')).toContainText(`You selected: ${result}`);
});
