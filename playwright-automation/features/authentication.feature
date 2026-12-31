Feature: Authentication Lab
  Exercise demo sign-in, logout, and registration validation.

  @smoke @regression
  Scenario: Sign in with the published demo credentials and log out
    Given I open the Playwright Authentication login page
    When I submit the Playwright sign in with the demo credentials
    Then the Playwright welcome page should identify the demo user
    When I log out of Playwright
    Then the Playwright sign-in page should be shown

  @regression
  Scenario: Reject incorrect sign-in credentials
    Given I open the Playwright Authentication login page
    When I submit the Playwright sign in with invalid credentials
    Then the Playwright sign-in page should reject the credentials

  @regression
  Scenario: Require email and password on sign in
    Given I open the Playwright Authentication login page
    When I submit the Playwright sign in with empty credentials
    Then the Playwright sign-in page should show the required-field errors

  @boundary @regression
  Scenario: Accept a registration password at the eight-character minimum
    Given I open the Playwright Authentication registration page
    When I register in Playwright with the valid 8-character password
    Then the Playwright registration should be confirmed

  @regression
  Scenario: Reject a registration password below the minimum length
    Given I open the Playwright Authentication registration page
    When I register in Playwright with a 7-character password
    Then the Playwright registration password should be rejected

  @regression
  Scenario: Reject a registration with a mismatched password confirmation
    Given I open the Playwright Authentication registration page
    When I register in Playwright with mismatched passwords
    Then the Playwright registration confirmation should be rejected
