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
