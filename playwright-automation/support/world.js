import { World, setWorldConstructor } from '@cucumber/cucumber';

export class AutomationWorld extends World {
  browser;
  context;
  page;
  apiRequest;

  /** @type {import('../methods/form-validation.methods.js').FormValidationMethods} */
  formPage;

  /** @type {import('../methods/authentication.methods.js').AuthenticationMethods} */
  authenticationPage;

  /** @type {import('../methods/api-testing-pending.methods.js').ApiTestingMethods} */
  apiTesting;

  /** @type {import('../methods/popup-modal.methods.js').PopupModalMethods} */
  popupModalPage;
}

setWorldConstructor(AutomationWorld);
