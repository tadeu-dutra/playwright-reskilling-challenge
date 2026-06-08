import { Given, When, Then } from '@cucumber/cucumber';

Given('I navigate to {string} page', async function (pageTitle: string) {

    await this.loginPage.navigateToMyAccountPage(pageTitle);
});

Given('I am on the login tab', async function () {

    await this.loginPage.isOnLoginPage();
});

When('I log in with valid credentials using username in the "Username or email address" field', async function () {

    await this.loginPage.login(process.env.TEST_USERNAME, process.env.TEST_PASSWORD);
});

Then('I should be redirected to account dashboard', async function () {

    await this.dashboardPage.verifyDashboardPage();
});

Then('I should see welcome message', async function () {

    await this.dashboardPage.verifyWelcomeMessage(`Hello ${process.env.TEST_USERNAME}`);
    await this.dashboardPage.verifyWelcomeMessage('edit your password and account details');
});

Then('I should be logged in successfully', async function () {

    await this.dashboardPage.verifyLoginSucceeded();
});

When('I log in with valid credentials using email address in the "Username or email address" field', async function () {

    await this.loginPage.login(process.env.TEST_EMAIL_ADDRESS, process.env.TEST_PASSWORD);
});

Then('login should be successful with email', async function () {

    await this.dashboardPage.verifyWelcomeMessage(`Hello ${process.env.TEST_EMAIL_ADDRESS!.split("@")[0]}`);
});

When('I log in with a non-existent user in the username field', async function () {

    await this.loginPage.login(process.env.TEST_NON_EXISTENT_USER, process.env.TEST_PASSWORD);
});

Then('I should see "Invalid username" error message', async function () {

    await this.loginPage.verifyInvalidUsernameErrorMessage(process.env.TEST_NON_EXISTENT_USER);
});

Then('I should remain on login page', async function () {

    await this.loginPage.isOnLoginPage();
});

When('I log in with an invalid password', async function () {

    await this.loginPage.login(process.env.TEST_USERNAME, process.env.TEST_INVALID_PASSWORD);
});

Then('I should see "Invalid password" error message', async function () {

    await this.loginPage.verifyInvalidPasswordErrorMessage(process.env.TEST_USERNAME);
});














// // 2) Scenario: Successful login with email # features\authentication\user_login.feature:19
// //    ? Given I navigate to "My Account" page
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Given('I navigate to {string} page', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I am on the login tab
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Given('I am on the login tab', function () {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? When I enter "test@example.com" in username field
// //        Undefined. Implement with the following snippet:

// When('I enter {string} in username field', function (string) {
//     // Write code here that turns the phrase above into concrete actions
//     return 'pending';
// });

// //    ? And I enter "SecurePass123!" in password field
// //        Undefined. Implement with the following snippet:

// When('I enter {string} in password field', function (string) {
//     // Write code here that turns the phrase above into concrete actions
//     return 'pending';
// });

// //    ? And I click "Log in" button
// //        Undefined. Implement with the following snippet:

// When('I click {string} button', function (string) {
//     // Write code here that turns the phrase above into concrete actions
//     return 'pending';
// });

// //    ? Then I should be redirected to account dashboard
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Then('I should be redirected to account dashboard', function () {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I should see welcome message
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Then('I should see welcome message', function () {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And login should be successful with email
// //        Undefined. Implement with the following snippet:

// // Then('login should be successful with email', function () {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });


// // 3) Scenario: Login with invalid username # features\authentication\user_login.feature:31
// //    ? Given I navigate to "My Account" page
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Given('I navigate to {string} page', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I am on the login tab
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Given('I am on the login tab', function () {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? When I enter "nonexistentuser" in username field
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // When('I enter {string} in username field', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I enter "SecurePass123!" in password field
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // When('I enter {string} in password field', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I click "Log in" button
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // When('I click {string} button', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? Then I should see "Invalid username or password" error message
// //        Undefined. Implement with the following snippet:

// // Then('I should see {string} error message', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I should remain on login page
// //        Undefined. Implement with the following snippet:

// // Then('I should remain on login page', function () {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });


// // 4) Scenario: Login with invalid password # features\authentication\user_login.feature:41
// //    ? Given I navigate to "My Account" page
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Given('I navigate to {string} page', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I am on the login tab
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Given('I am on the login tab', function () {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? When I enter "testuser" in username field
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // When('I enter {string} in username field', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I enter "WrongPassword123" in password field
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // When('I enter {string} in password field', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I click "Log in" button
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // When('I click {string} button', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? Then I should see "Invalid username or password" error message
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Then('I should see {string} error message', function (string) {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });

// //    ? And I should remain on login page
// //        Undefined. Implement with the following snippet:
// // REPEATED
// // Then('I should remain on login page', function () {
// //     // Write code here that turns the phrase above into concrete actions
// //     return 'pending';
// // });
