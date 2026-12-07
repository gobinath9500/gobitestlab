Feature: Authentication Lab
  Exercise demo sign-in, logout, and registration validation.

  @smoke @regression
  Scenario: Sign in with the published demo credentials and log out
    Given I open the Authentication login page
    When I submit sign in with the demo credentials
    Then the welcome page should identify the demo user
    When I log out
    Then the sign-in page should be shown

  @regression
  Scenario: Reject incorrect sign-in credentials
    Given I open the Authentication login page
    When I submit sign in with invalid credentials
    Then the sign-in page should reject the credentials

  @regression
  Scenario: Require email and password on sign in
    Given I open the Authentication login page
    When I submit sign in with empty credentials
    Then the sign-in page should show the required-field errors

  @boundary @regression
  Scenario: Accept a registration password at the eight-character minimum
    Given I open the Authentication registration page
    When I register with the valid 8-character password
    Then the registration should be confirmed

  @regression
  Scenario: Reject a registration password below the minimum length
    Given I open the Authentication registration page
    When I register with a 7-character password
    Then the registration password should be rejected

  @regression
  Scenario: Reject a registration with a mismatched password confirmation
    Given I open the Authentication registration page
    When I register with mismatched passwords
    Then the registration confirmation should be rejected
