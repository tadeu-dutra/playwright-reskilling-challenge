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
