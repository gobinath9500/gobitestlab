import { Given } from '@cucumber/cucumber';
import { ApiTestingMethods } from '../methods/api-testing-pending.methods.js';

Given('the API lab only simulates requests in browser state and has no HTTP endpoint',
  /** @this {import('../support/world.js').AutomationWorld} */
  function () {
  return this.apiTesting.waitForHttpEndpoint();
});
