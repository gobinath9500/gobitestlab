const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const { popupModalMethods } = require('../methods/popup-modal.methods.js');

Given('I open the Popup and Modal Lab', () => {
  popupModalMethods.visit();
});

When('I show and accept the alert popup', () => {
  popupModalMethods.showAndAcceptAlert();
});

Then('the alert should be handled', () => {
  popupModalMethods.verifyAlertHandled();
});

When('I accept the confirmation popup', () => {
  popupModalMethods.acceptConfirmation();
});

When('I cancel the confirmation popup', () => {
  popupModalMethods.cancelConfirmation();
});

Then('the confirmation result should be {string}', (result) => {
  popupModalMethods.verifyConfirmationResult(result);
});

When('I submit {string} to the prompt popup', (response) => {
  popupModalMethods.submitPrompt(response);
});

Then('the prompt result should be {string}', (result) => {
  popupModalMethods.verifyPromptResult(result);
});

When('I cancel the prompt popup', () => {
  popupModalMethods.cancelPrompt();
});

When('I open the custom modal', () => {
  popupModalMethods.openCustomModal();
});

When('I close the custom modal using the close button', () => {
  popupModalMethods.closeCustomModalWithButton();
});

When('I press Escape', () => {
  popupModalMethods.pressEscape();
});

When('I click outside the custom modal', () => {
  popupModalMethods.clickOutsideCustomModal();
});

Then('the custom modal should be closed', () => {
  popupModalMethods.verifyCustomModalClosed();
});

When('I open the delete confirmation and cancel', () => {
  popupModalMethods.cancelDelete();
});

Then('the item list should remain unchanged', () => {
  popupModalMethods.verifyItemListUnchanged();
});

When('I confirm item deletion', () => {
  popupModalMethods.confirmDelete();
});

Then('the delete success should be shown', () => {
  popupModalMethods.verifyDeleteSuccess();
});

When('I reset the deleted item', () => {
  popupModalMethods.resetDeletedItem();
});

Then('the item list should be restored', () => {
  popupModalMethods.verifyItemListRestored();
});

When('I open the login modal', () => {
  popupModalMethods.openLoginModal();
});

When('I submit the login form with empty values', () => {
  popupModalMethods.submitEmptyLogin();
});

Then('the login email error should be {string}', (message) => {
  popupModalMethods.verifyLoginEmailError(message);
});

Then('the login password error should be {string}', (message) => {
  popupModalMethods.verifyLoginPasswordError(message);
});

When('I submit {string} and {string}', (email, password) => {
  popupModalMethods.submitLogin(email, password);
});

When('I enter {string} and {string} in the login modal', (email, password) => {
  popupModalMethods.enterLoginCredentials(email, password);
});

Then('the login modal should reject the credentials', () => {
  popupModalMethods.verifyRejectedCredentials();
});

Then('the login modal should show a successful login', () => {
  popupModalMethods.verifySuccessfulLogin();
});

When('I toggle the login password visibility', () => {
  popupModalMethods.toggleLoginPasswordVisibility();
});

Then('the login password field should use the {string} type', (type) => {
  popupModalMethods.verifyLoginPasswordType(type);
});

When('I show each toast notification', () => {
  popupModalMethods.showAndDismissToasts();
});

Then('each toast should be shown and dismissed', () => {
  popupModalMethods.verifyToastsDismissed();
});
