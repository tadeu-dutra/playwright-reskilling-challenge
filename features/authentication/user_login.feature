Feature: User Login
  User Story: AUTH-002 - User Login
  As a returning customer
  I want to log into my account securely
  So that I can access my saved information and purchase history

  Background:
    Given I navigate to "My Account" page
    And I am on the login tab

  @authentication @login @positive @smoke
  Scenario: Successful login with username
    When I log in with valid credentials using username in the "Username or email address" field
    Then I should be redirected to account dashboard
    And I should see welcome message
    And I should be logged in successfully

  @authentication @login @positive
  Scenario: Successful login with email
    When I log in with valid credentials using email address in the "Username or email address" field
    Then I should be redirected to account dashboard
    And I should see welcome message
    And login should be successful with email

  @authentication @login @negative
  Scenario: Login with invalid username
    When I log in with a non-existent user in the username field
    Then I should see "Invalid username" error message
    And I should remain on login page

  @authentication @login @negative
  Scenario: Login with invalid password
    When I log in with an invalid password
    Then I should see "Invalid password" error message
    And I should remain on login page
