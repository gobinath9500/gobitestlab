Feature: Popup and Modal Lab
  Practice native browser dialogs, custom modals, login validation, and toast notifications.

  @smoke @regression
  Scenario: Handle and confirm a native alert
    Given I open the Playwright Popup and Modal Lab
    When I show and accept the Playwright alert popup
    Then the Playwright alert should be handled

  @regression
  Scenario: Accept a native confirmation
    Given I open the Playwright Popup and Modal Lab
    When I accept the Playwright confirmation popup
    Then the Playwright confirmation result should be "OK"
