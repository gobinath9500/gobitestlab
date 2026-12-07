Feature: API Testing Lab
  APIRequestContext scenarios require an HTTP service rather than the current browser-only simulator.

  @api @pending
  Scenario: API tests wait for an HTTP endpoint
    Given the API lab only simulates requests in browser state and has no HTTP endpoint
