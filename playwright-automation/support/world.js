import { World, setWorldConstructor } from '@cucumber/cucumber';

export class AutomationWorld extends World {
  browser;
  context;
  page;
  apiRequest;

  /** @type {import('../pages/form-validation.methods.js').FormValidationMethods} */
  formPage;

  /** @type {import('../pages/authentication.methods.js').AuthenticationMethods} */
  authenticationPage;

  /** @type {import('../pages/api-testing-pending.methods.js').ApiTestingMethods} */
  apiTesting;
}

setWorldConstructor(AutomationWorld);
