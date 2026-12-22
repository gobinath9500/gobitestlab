const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const popupModalPage = require('../../pages/popup-modal.page');

Given('I open the Popup and Modal Lab', () => {
  popupModalPage.visit();
});

When('I show and accept the alert popup', () => {
  popupModalPage.showAndAcceptAlert();
});

Then('the alert should be handled', () => {
  popupModalPage.verifyAlertHandled();
});

When('I accept the confirmation popup', () => {
  popupModalPage.acceptConfirmation();
});

When('I cancel the confirmation popup', () => {
  popupModalPage.cancelConfirmation();
});

Then('the confirmation result should be {string}', (result) => {
  popupModalPage.verifyConfirmationResult(result);
});

When('I submit {string} to the prompt popup', (response) => {
  popupModalPage.submitPrompt(response);
});

Then('the prompt result should be {string}', (result) => {
  popupModalPage.verifyPromptResult(result);
});

When('I cancel the prompt popup', () => {
  popupModalPage.cancelPrompt();
});

When('I open the custom modal', () => {
  popupModalPage.openCustomModal();
});

When('I close the custom modal using the close button', () => {
  popupModalPage.closeCustomModalWithButton();
});

When('I press Escape', () => {
  popupModalPage.pressEscape();
});

When('I click outside the custom modal', () => {
  popupModalPage.clickOutsideCustomModal();
});

Then('the custom modal should be closed', () => {
  popupModalPage.verifyCustomModalClosed();
});

When('I open the delete confirmation and cancel', () => {
  popupModalPage.cancelDelete();
});

Then('the item list should remain unchanged', () => {
  popupModalPage.verifyItemListUnchanged();
});

When('I confirm item deletion', () => {
  popupModalPage.confirmDelete();
});

Then('the delete success should be shown', () => {
  popupModalPage.verifyDeleteSuccess();
});

When('I reset the deleted item', () => {
  popupModalPage.resetDeletedItem();
});

Then('the item list should be restored', () => {
  popupModalPage.verifyItemListRestored();
});

When('I open the login modal', () => {
  popupModalPage.openLoginModal();
});

When('I submit the login form with empty values', () => {
  popupModalPage.submitEmptyLogin();
});

Then('the login email error should be {string}', (message) => {
  popupModalPage.verifyLoginEmailError(message);
});

Then('the login password error should be {string}', (message) => {
  popupModalPage.verifyLoginPasswordError(message);
});

When('I submit {string} and {string}', (email, password) => {
  popupModalPage.submitLogin(email, password);
});

When('I enter {string} and {string} in the login modal', (email, password) => {
  popupModalPage.enterLoginCredentials(email, password);
});

Then('the login modal should reject the credentials', () => {
  popupModalPage.verifyRejectedCredentials();
});

Then('the login modal should show a successful login', () => {
  popupModalPage.verifySuccessfulLogin();
});

When('I toggle the login password visibility', () => {
  popupModalPage.toggleLoginPasswordVisibility();
});

Then('the login password field should use the {string} type', (type) => {
  popupModalPage.verifyLoginPasswordType(type);
});

When('I show each toast notification', () => {
  popupModalPage.showAndDismissToasts();
});

Then('each toast should be shown and dismissed', () => {
  popupModalPage.verifyToastsDismissed();
});
