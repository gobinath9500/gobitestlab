import { expect } from 'playwright/test';

export class PopupModalMethods {
  constructor(page, baseURL) {
    this.page = page;
    this.baseURL = baseURL;
  }

  async open() {
    await this.page.goto(new URL('/#/popup-modal-lab', this.baseURL).href);
  }

  async visit() {
    await this.open();
  }

  async handleAlert() {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain('demo alert dialog');
      await dialog.accept();
    });
    await this.page.getByTestId('alert-button').click();
  }

  async handleConfirmation(accept) {
    this.page.once('dialog', async (dialog) => {
      if (accept) await dialog.accept();
      else await dialog.dismiss();
    });
    await this.page.getByTestId('confirm-button').click();
  }

  async submitPrompt(response) {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept(response);
    });
    await this.page.getByTestId('prompt-button').click();
  }

  async cancelPrompt() {
    this.page.once('dialog', async (dialog) => dialog.dismiss());
    await this.page.getByTestId('prompt-button').click();
  }

  async openCustomModal() {
    await this.page.getByTestId('modal-open-button').click();
  }

  async openLoginModal() {
    await this.page.getByTestId('login-modal-button').click();
  }

  async submitEmptyLogin() {
    await this.page.getByTestId('login-modal-submit').click();
  }

  async submitLogin(email, password) {
    await this.page.getByTestId('login-modal-email').fill(email);
    await this.page.getByTestId('login-modal-password').fill(password);
    await this.page.getByTestId('login-modal-submit').click();
  }
}
