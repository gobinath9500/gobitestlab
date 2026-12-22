Feature: Popup and Modal Lab
  Practice native browser dialogs, custom modals, login validation, and toast notifications.

  @smoke @regression
  Scenario: Handle and confirm a native alert
    Given I open the Popup and Modal Lab
    When I show and accept the alert popup
    Then the alert should be handled

  @regression
  Scenario: Accept a native confirmation
    Given I open the Popup and Modal Lab
    When I accept the confirmation popup
    Then the confirmation result should be "OK"

  @regression
  Scenario: Cancel a native confirmation
    Given I open the Popup and Modal Lab
    When I cancel the confirmation popup
    Then the confirmation result should be "Cancel"

  @regression
  Scenario Outline: Handle native prompt responses
    Given I open the Popup and Modal Lab
    When I submit "<response>" to the prompt popup
    Then the prompt result should be "<result>"

    Examples:
      | response | result   |
      | Cypress  | Cypress  |
      |          | empty    |

  @regression
  Scenario: Cancel a native prompt
    Given I open the Popup and Modal Lab
    When I cancel the prompt popup
    Then the prompt result should be "cancelled"

  @regression
  Scenario: Close the custom modal using the close button
    Given I open the Popup and Modal Lab
    When I open the custom modal
    And I close the custom modal using the close button
    Then the custom modal should be closed

  @regression
  Scenario: Close the custom modal using Escape
    Given I open the Popup and Modal Lab
    When I open the custom modal
    And I press Escape
    Then the custom modal should be closed

  @regression
  Scenario: Close the custom modal using the backdrop
    Given I open the Popup and Modal Lab
    When I open the custom modal
    And I click outside the custom modal
    Then the custom modal should be closed

  @regression
  Scenario: Cancel item deletion
    Given I open the Popup and Modal Lab
    When I open the delete confirmation and cancel
    Then the item list should remain unchanged

  @regression
  Scenario: Confirm item deletion and reset items
    Given I open the Popup and Modal Lab
    When I confirm item deletion
    Then the delete success should be shown
    When I reset the deleted item
    Then the item list should be restored

  @regression
  Scenario: Show login modal required-field errors
    Given I open the Popup and Modal Lab
    When I open the login modal
    And I submit the login form with empty values
    Then the login email error should be "Email is required."
    And the login password error should be "Password is required."

  @regression
  Scenario: Reject invalid login credentials
    Given I open the Popup and Modal Lab
    When I open the login modal
    And I submit "wrong@example.test" and "Wrong@123"
    Then the login modal should reject the credentials

  @regression
  Scenario: Accept demo login credentials
    Given I open the Popup and Modal Lab
    When I open the login modal
    And I submit "demo@test.com" and "Test@123"
    Then the login modal should show a successful login

  @regression
  Scenario: Toggle login modal password visibility
    Given I open the Popup and Modal Lab
    When I open the login modal
    And I enter "demo@test.com" and "Test@123" in the login modal
    And I toggle the login password visibility
    Then the login password field should use the "text" type

  @regression
  Scenario: Show and dismiss toast notifications
    Given I open the Popup and Modal Lab
    When I show each toast notification
    Then each toast should be shown and dismissed
