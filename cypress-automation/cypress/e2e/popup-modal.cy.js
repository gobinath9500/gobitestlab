describe('Popup and Modal Lab', () => {
  beforeEach(() => {
    cy.visitLab('popup-modal-lab');
  });

  it('handles and confirms a native alert', () => {
    cy.on('window:alert', (message) => {
      expect(message).to.contain('demo alert dialog');
      return true;
    });
    cy.getByTestId('alert-button').click();
  });

  it('handles an accepted native confirmation', () => {
    cy.on('window:confirm', () => true);
    cy.getByTestId('confirm-button').click();
    cy.getByTestId('confirm-result').should('contain.text', 'You selected: OK');
  });

  it('handles a cancelled native confirmation', () => {
    cy.on('window:confirm', () => false);
    cy.getByTestId('confirm-button').click();
    cy.getByTestId('confirm-result').should('contain.text', 'You selected: Cancel');
  });

  it('accepts text in a native prompt', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Cypress');
    });
    cy.getByTestId('prompt-button').click();
    cy.getByTestId('prompt-result').should('contain.text', 'You entered: Cypress');
  });

  it('handles a cancelled native prompt', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(null);
    });
    cy.getByTestId('prompt-button').click();
    cy.getByTestId('prompt-result').should('contain.text', 'cancelled the prompt');
  });

  it('handles an empty native prompt', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('');
    });
    cy.getByTestId('prompt-button').click();
    cy.getByTestId('prompt-result').should('contain.text', 'empty response');
  });

  it('closes the custom modal with the close button', () => {
    cy.getByTestId('modal-open-button').click();
    cy.getByTestId('modal-container').should('be.visible');
    cy.getByTestId('modal-close-button').first().click();
    cy.getByTestId('modal-container').should('not.exist');
  });

  it('closes the custom modal with Escape', () => {
    cy.getByTestId('modal-open-button').click();
    cy.getByTestId('modal-container').should('be.visible');
    cy.get('body').type('{esc}');
    cy.getByTestId('modal-container').should('not.exist');
  });

  it('closes the custom modal by clicking the backdrop', () => {
    cy.getByTestId('modal-open-button').click();
    cy.getByTestId('modal-container-overlay')
      .click(10, 10);
    cy.getByTestId('modal-container').should('not.exist');
  });

  it('cancels item deletion', () => {
    cy.getByTestId('delete-button').click();
    cy.getByTestId('delete-modal').should('be.visible');
    cy.getByTestId('delete-cancel-button').click();
    cy.getByTestId('delete-item-list').should('contain.text', 'Design review notes');
  });

  it('confirms item deletion and can reset items', () => {
    cy.getByTestId('delete-button').click();
    cy.getByTestId('delete-confirm-button').click();
    cy.getByTestId('delete-success').should('contain.text', 'Item deleted successfully');
    cy.getByTestId('delete-item-list').should('not.contain.text', 'Sprint backlog export');
    cy.getByTestId('delete-reset-button').click();
    cy.getByTestId('delete-item-list').should('contain.text', 'Sprint backlog export');
  });

  it('shows login modal required-field errors', () => {
    cy.getByTestId('login-modal-button').click();
    cy.getByTestId('login-modal-submit').click();
    cy.getByTestId('login-modal-email-error').should('contain.text', 'Email is required');
    cy.getByTestId('login-modal-password-error').should('contain.text', 'Password is required');
  });

  it('rejects invalid login credentials', () => {
    cy.getByTestId('login-modal-button').click();
    cy.getByTestId('login-modal-email').type('wrong@example.test');
    cy.getByTestId('login-modal-password').type('Wrong@123');
    cy.getByTestId('login-modal-submit').click();
    cy.getByTestId('login-modal-error')
      .should('contain.text', 'Invalid credentials')
      .and('contain.text', 'demo@test.com');
  });

  it('accepts demo login credentials and toggles password visibility', () => {
    cy.getByTestId('login-modal-button').click();
    cy.getByTestId('login-modal-email').type('demo@test.com');
    cy.getByTestId('login-modal-password').type('Test@123');
    cy.getByTestId('login-modal-toggle-password').click();
    cy.getByTestId('login-modal-password').should('have.attr', 'type', 'text');
    cy.getByTestId('login-modal-toggle-password').click();
    cy.getByTestId('login-modal-password').should('have.attr', 'type', 'password');
    cy.getByTestId('login-modal-submit').click();
    cy.getByTestId('login-modal-success')
      .should('contain.text', 'Login successful')
      .and('contain.text', 'demo user');
  });

  it('shows and dismisses each toast type', () => {
    const toastCases = [
      ['toast-success-button', 'toast-success', 'Success:'],
      ['toast-error-button', 'toast-error', 'Error:'],
      ['toast-warning-button', 'toast-warning', 'Warning:'],
      ['toast-info-button', 'toast-info', 'Info:'],
    ];

    toastCases.forEach(([buttonId, toastId, message]) => {
      cy.getByTestId(buttonId).click();
      cy.getByTestId(toastId).should('be.visible').and('contain.text', message);
      cy.getByTestId(`${toastId}-close`).click();
      cy.getByTestId(toastId).should('not.exist');
    });
  });
});
