const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const { formValidationMethods } = require('../methods/form-validation.methods.js');

Given('I open the Form Validation Lab', () => {
  formValidationMethods.visit();
});

When('I complete the form with valid data and submit it', () => {
  formValidationMethods.submitValidForm();
});

When('I submit the form without entering any values', () => {
  formValidationMethods.submitEmptyForm();
});

When('I enter an invalid email address', () => {
  formValidationMethods.enterInvalidEmail();
});

When('I enter a full name of {int} characters', (length) => {
  formValidationMethods.enterFullNameLength(length);
});

When('I enter a phone number of {int} digits', (digits) => {
  formValidationMethods.enterPhoneLength(digits);
});

Then('the form should submit successfully', () => {
  formValidationMethods.verifySuccessfulSubmission();
});

Then('the form should show its validation summary', () => {
  formValidationMethods.verifyValidationSummary();
});

Then('the email field should show an invalid-format error', () => {
  formValidationMethods.verifyInvalidEmailError();
});

Then('the full name should be {string}', (expectedState) => {
  formValidationMethods.verifyFullNameState(expectedState);
});

Then('the phone number should be {string}', (expectedState) => {
  formValidationMethods.verifyPhoneState(expectedState);
});
