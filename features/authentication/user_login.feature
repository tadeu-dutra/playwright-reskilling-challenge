Feature: User Login
  User Story: AUTH-002 - User Login
  As a returning customer
  I want to log into my account securely
  So that I can access my saved information and purchase history

  Background:
    Given I navigate to "My Account" page
    And I am on the login tab

  @authentication @login @positive @smoke
  Scenario Outline: Successful login with username
    When I log in as "<user>" and authenticate by "<authenticateBy>"
    Then I should be redirected to account dashboard
    And I should see welcome message
    And I should be logged in successfully

    Examples:
      | user           | authenticateBy |
      | valid_user1    | email          |
      | valid_user1    | username       |
      | valid_user2    | email          |
      | valid_user2    | username       |

  @authentication @login @negative
  Scenario Outline: Login with invalid username
    When I log in as "<user>" and authenticate by "<authenticateBy>"
    Then I should see error message
    And I should remain on login page

    Examples:
      | user                         | authenticateBy |
      | invalid_username             | username       |
      | invalid_email                | email          |
      | invalid_password_by_username | username       | 
      | invalid_password_by_email    | email          |
