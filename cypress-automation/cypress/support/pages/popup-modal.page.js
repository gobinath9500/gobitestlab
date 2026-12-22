const LOCATORS = {
  alertButton: () => cy.getByTestId('alert-button'),
  confirmButton: () => cy.getByTestId('confirm-button'),
  confirmResult: () => cy.getByTestId('confirm-result'),
  promptButton: () => cy.getByTestId('prompt-button'),
  promptResult: () => cy.getByTestId('prompt-result'),
  modalOpenButton: () => cy.getByTestId('modal-open-button'),
  modalContainer: () => cy.getByTestId('modal-container'),
  modalCloseButton: () => cy.getByTestId('modal-close-button'),
  modalOverlay: () => cy.getByTestId('modal-container-overlay'),
  deleteButton: () => cy.getByTestId('delete-button'),
  deleteModal: () => cy.getByTestId('delete-modal'),
  deleteCancelButton: () => cy.getByTestId('delete-cancel-button'),
  deleteItemList: () => cy.getByTestId('delete-item-list'),
  deleteConfirmButton: () => cy.getByTestId('delete-confirm-button'),
  deleteSuccess: () => cy.getByTestId('delete-success'),
  deleteResetButton: () => cy.getByTestId('delete-reset-button'),
  loginModalButton: () => cy.getByTestId('login-modal-button'),
  loginModal: () => cy.getByTestId('login-modal'),
  loginModalSubmit: () => cy.getByTestId('login-modal-submit'),
  loginModalEmailError: () => cy.getByTestId('login-modal-email-error'),
  loginModalPasswordError: () => cy.getByTestId('login-modal-password-error'),
  loginModalEmail: () => cy.getByTestId('login-modal-email'),
  loginModalPassword: () => cy.getByTestId('login-modal-password'),
  loginModalError: () => cy.getByTestId('login-modal-error'),
  loginModalSuccess: () => cy.getByTestId('login-modal-success'),
  loginModalTogglePassword: () => cy.getByTestId('login-modal-toggle-password'),
  toastSuccessButton: () => cy.getByTestId('toast-success-button'),
  toastSuccess: () => cy.getByTestId('toast-success'),
  toastSuccessClose: () => cy.getByTestId('toast-success-close'),
  toastErrorButton: () => cy.getByTestId('toast-error-button'),
  toastError: () => cy.getByTestId('toast-error'),
  toastErrorClose: () => cy.getByTestId('toast-error-close'),
  toastWarningButton: () => cy.getByTestId('toast-warning-button'),
  toastWarning: () => cy.getByTestId('toast-warning'),
  toastWarningClose: () => cy.getByTestId('toast-warning-close'),
  toastInfoButton: () => cy.getByTestId('toast-info-button'),
  toastInfo: () => cy.getByTestId('toast-info'),
  toastInfoClose: () => cy.getByTestId('toast-info-close'),
  body: () => cy.get('body'),
};

class PopupModalPage {
  visit() {
    cy.visitLab('popup-modal-lab');
  }

  showAndAcceptAlert() {
    cy.on('window:alert', (message) => {
      expect(message).to.contain('demo alert dialog');
    });
    LOCATORS.alertButton().click();
  }

  verifyAlertHandled() {
    LOCATORS.alertButton().should('be.visible');
  }

  acceptConfirmation() {
    cy.on('window:confirm', () => true);
    LOCATORS.confirmButton().click();
  }

  cancelConfirmation() {
    cy.on('window:confirm', () => false);
    LOCATORS.confirmButton().click();
  }

  verifyConfirmationResult(result) {
    LOCATORS.confirmResult().should('contain.text', `You selected: ${result}`);
  }

  submitPrompt(response) {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(response);
    });
    LOCATORS.promptButton().click();
  }

  verifyPromptResult(result) {
    const expectedText = {
      Cypress: 'You entered: Cypress',
      empty: 'empty response',
      cancelled: 'cancelled the prompt',
    };
    LOCATORS.promptResult().should('contain.text', expectedText[result]);
  }

  cancelPrompt() {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(null);
    });
    LOCATORS.promptButton().click();
  }

  openCustomModal() {
    LOCATORS.modalOpenButton().click();
    LOCATORS.modalContainer().should('be.visible');
  }

  closeCustomModalWithButton() {
    LOCATORS.modalCloseButton().first().click();
  }

  pressEscape() {
    LOCATORS.body().type('{esc}');
  }

  clickOutsideCustomModal() {
    LOCATORS.modalOverlay().click(10, 10);
  }

  verifyCustomModalClosed() {
    LOCATORS.modalContainer().should('not.exist');
  }

  cancelDelete() {
    LOCATORS.deleteButton().click();
    LOCATORS.deleteModal().should('be.visible');
    LOCATORS.deleteCancelButton().click();
  }

  verifyItemListUnchanged() {
    LOCATORS.deleteItemList().should('contain.text', 'Design review notes');
  }

  confirmDelete() {
    LOCATORS.deleteButton().click();
    LOCATORS.deleteConfirmButton().click();
  }

  verifyDeleteSuccess() {
    LOCATORS.deleteSuccess().should('contain.text', 'Item deleted successfully');
  }

  resetDeletedItem() {
    LOCATORS.deleteResetButton().click();
  }

  verifyItemListRestored() {
    LOCATORS.deleteItemList().should('contain.text', 'Sprint backlog export');
  }

  openLoginModal() {
    LOCATORS.loginModalButton().click();
    LOCATORS.loginModal().should('be.visible');
  }

  submitEmptyLogin() {
    LOCATORS.loginModalSubmit().click();
  }

  verifyLoginEmailError(message) {
    LOCATORS.loginModalEmailError().should('contain.text', message);
  }

  verifyLoginPasswordError(message) {
    LOCATORS.loginModalPasswordError().should('contain.text', message);
  }

  submitLogin(email, password) {
    this.enterLoginCredentials(email, password);
    LOCATORS.loginModalSubmit().click();
  }

  enterLoginCredentials(email, password) {
    LOCATORS.loginModalEmail().clear().type(email);
    LOCATORS.loginModalPassword().clear().type(password);
  }

  verifyRejectedCredentials() {
    LOCATORS.loginModalError()
      .should('contain.text', 'Invalid credentials')
      .and('contain.text', 'demo@test.com');
  }

  verifySuccessfulLogin() {
    LOCATORS.loginModalSuccess()
      .should('contain.text', 'Login successful')
      .and('contain.text', 'demo user');
  }

  toggleLoginPasswordVisibility() {
    LOCATORS.loginModalTogglePassword().click();
  }

  verifyLoginPasswordType(type) {
    LOCATORS.loginModalPassword().should('have.attr', 'type', type);
  }

  showAndDismissToasts() {
    cy.wrap([
      [LOCATORS.toastSuccessButton, LOCATORS.toastSuccess, LOCATORS.toastSuccessClose, 'Success:'],
      [LOCATORS.toastErrorButton, LOCATORS.toastError, LOCATORS.toastErrorClose, 'Error:'],
      [LOCATORS.toastWarningButton, LOCATORS.toastWarning, LOCATORS.toastWarningClose, 'Warning:'],
      [LOCATORS.toastInfoButton, LOCATORS.toastInfo, LOCATORS.toastInfoClose, 'Info:'],
    ]).each(([buttonLocator, toastLocator, closeLocator, message]) => {
      buttonLocator().click();
      toastLocator().should('be.visible').and('contain.text', message);
      closeLocator().click();
      toastLocator().should('not.exist');
    });
  }

  verifyToastsDismissed() {
    LOCATORS.body().should('exist');
  }
}

module.exports = new PopupModalPage();
