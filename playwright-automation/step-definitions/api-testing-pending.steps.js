import { Given } from '@cucumber/cucumber';

/** @typedef {import('../support/world.js').AutomationWorld} AutomationWorld */

Given(
  'the API lab only simulates requests in browser state and has no HTTP endpoint',
  /** @this {AutomationWorld} */
  function () {
    return this.apiTesting.waitForHttpEndpoint();
  },
);
