import { World, setWorldConstructor } from '@cucumber/cucumber';

export class AutomationWorld extends World {
  browser;
  context;
  page;
  apiRequest;

  /** @type {import('../features/form-validation.methods.js').FormValidationMethods} */
  formPage;

  /** @type {import('../features/authentication.methods.js').AuthenticationMethods} */
  authenticationPage;

  /** @type {import('../features/api-testing-pending.methods.js').ApiTestingMethods} */
  apiTesting;
}

setWorldConstructor(AutomationWorld);
