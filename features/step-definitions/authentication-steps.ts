import { Given, When, Then } from '@cucumber/cucumber';
import users from '../../fixtures/users.json';

type UserProfile = {
    username: string,
    password: string,
    email: string
}

type UserType = 
  | 'valid_user1'
  | 'valid_user2'
  | 'invalid_username'
  | 'invalid_email'
  | 'invalid_password_by_username'
  | 'invalid_password_by_email';

Given('I navigate to {string} page', async function (pageTitle: string) {

    await this.loginPage.navigateToMyAccountPage(pageTitle);
});

Given('I am on the login tab', async function () {

    await this.loginPage.isOnLoginPage();
});

When('I log in as {string} and authenticate by {string}', async function (user: string, authenticateBy: string) {

    const foundUser = users.userData.find(u => user in u);
    const userProfile = foundUser?.[user as UserType];

    this.currentUser = userProfile;
    this.authenticateBy = authenticateBy;
    
    await this.loginPage.login(
        'email' ===  authenticateBy ? userProfile?.email : userProfile?.username, 
        userProfile?.password);
});

Then('I should see error message', async function () {

    await this.loginPage.verifyLoginErrorMessage(this.currentUser.errorMessage);
});

Then('I should be redirected to account dashboard', async function () {

    await this.dashboardPage.verifyDashboardPage();
});

Then('I should see welcome message', async function () {

    await this.dashboardPage.verifyWelcomeMessage(`Hello ${this.currentUser.username}`);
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

Then('I should remain on login page', async function () {

    await this.loginPage.isOnLoginPage();
});

When('I log in with an invalid password', async function () {

    await this.loginPage.login(process.env.TEST_USERNAME, process.env.TEST_INVALID_PASSWORD);
});
