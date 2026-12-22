const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const formValidationPage = require('../../pages/form-validation.page');

Given('I open the Form Validation Lab', () => {
  formValidationPage.visit();
});

When('I complete the form with valid data and submit it', () => {
  formValidationPage.submitValidForm();
});

When('I submit the form without entering any values', () => {
  formValidationPage.submitEmptyForm();
});

When('I enter an invalid email address', () => {
  formValidationPage.enterInvalidEmail();
});

When('I enter a full name of {int} characters', (length) => {
  formValidationPage.enterFullNameLength(length);
});

When('I enter a phone number of {int} digits', (digits) => {
  formValidationPage.enterPhoneLength(digits);
});

Then('the form should submit successfully', () => {
  formValidationPage.verifySuccessfulSubmission();
});

Then('the form should show its validation summary', () => {
  formValidationPage.verifyValidationSummary();
});

Then('the email field should show an invalid-format error', () => {
  formValidationPage.verifyInvalidEmailError();
});

Then('the full name should be {string}', (expectedState) => {
  formValidationPage.verifyFullNameState(expectedState);
});

Then('the phone number should be {string}', (expectedState) => {
  formValidationPage.verifyPhoneState(expectedState);
});
