Feature: Form Validation Lab
  Validate the form's required fields, successful submission, and input boundaries.

  @smoke @regression
  Scenario: Submit the form with valid values
    Given I open the Playwright Form Validation Lab
    When I complete the Playwright form with valid data and submit it
    Then the Playwright form should submit successfully

  @regression
  Scenario: Show required errors when submitting an empty form
    Given I open the Playwright Form Validation Lab
    When I submit the Playwright form without entering any values
    Then the Playwright form should show its validation summary

  @regression
  Scenario: Reject an incorrectly formatted email address
    Given I open the Playwright Form Validation Lab
    When I enter an invalid Playwright email address
    Then the Playwright email field should show an invalid-format error

  @boundary @regression
  Scenario Outline: Enforce full-name length boundaries
    Given I open the Playwright Form Validation Lab
    When I enter a Playwright full name of <length> characters
    Then the Playwright full name should be "<result>"

    Examples:
      | length | result   |
      | 2      | rejected |
      | 3      | accepted |
      | 50     | accepted |
      | 51     | rejected |

  @boundary @regression
  Scenario Outline: Enforce phone-number digit boundaries
    Given I open the Playwright Form Validation Lab
    When I enter a Playwright phone number of <digits> digits
    Then the Playwright phone number should be "<result>"

    Examples:
      | digits | result   |
      | 9      | rejected |
      | 10     | accepted |
      | 15     | accepted |
      | 16     | rejected |
