import { expect, Locator, Page } from '@playwright/test';

/**
 * Page Object for Login page
 */
export class LoginPage {

    page: Page;
    myAccountLink: Locator;
    loginForm: Locator;
    usernameInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    usernameErrorMessage: Locator;
    passwordErrorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.myAccountLink = page.getByRole('link', { name: 'My account' });
        this.loginForm = page.locator('form[class*="login"]');
        this.usernameInput = page.getByLabel('Username or email address');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.getByRole('button', { name: 'Log in'});
        this.usernameErrorMessage = page.getByText('Error: The username nonexistentuser is not registered on this site');
        this.passwordErrorMessage = page.getByText('Error: The password you entered for the username tadeu.dutra is incorrect.');
    }

    async goto() {
        await this.page.goto("/");
    }

    async isOnLoginPage() {
        await expect(this.loginForm).toBeVisible();
    }

    async navigateToMyAccountPage(pageTitle: string) {
        await this.page.goto("/my-account");
        await expect(this.page.getByRole('heading', { name: new RegExp(pageTitle, 'i')})).toBeVisible();
    }

    async login(usernameOrEmail: string, password: string) {
        await this.usernameInput.fill(usernameOrEmail);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyInvalidUsernameErrorMessage(nonexistentuser: string) {
        const errorMessage = `Error: The username ${nonexistentuser} is not registered on this site`;
        await expect(this.page.getByText(errorMessage)).toBeVisible();
    }

    async verifyInvalidPasswordErrorMessage(username: string) {
        const errorMessage = `Error: The password you entered for the username ${username} is incorrect.`;
        await expect(this.page.getByText(errorMessage)).toBeVisible();
    }
}
