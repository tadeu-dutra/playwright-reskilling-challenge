import { expect, Locator, Page } from '@playwright/test';

/**
 * Page Object for Dashboard page
 */
export class DashboardPage {

    page: Page;
    dashboardMenuItem: Locator;
    logoutMenuItem: Locator;
    shopLink: Locator;
    productTile: Locator;
    addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardMenuItem = page.locator('[class*="dashboard is-active"]');
        this.logoutMenuItem = page.getByLabel('Account pages').getByRole('link', { name: 'Log out' });
        this.shopLink = page.getByRole('link', { name: 'Shop' });
        this.productTile = page.locator('.product');
        this.addToCartButton = page.locator('.add_to_cart_button');
    }

    async verifyDashboardPage() {
        await this.page.pause();
        await expect(this.dashboardMenuItem).toBeVisible();
    }

    async verifyWelcomeMessage(text: string) {
        await expect(this.page.getByText(text)).toBeVisible();
    }

    async verifyLoginSucceeded() {
        await expect(this.logoutMenuItem).toBeVisible();
    }

    async navigateToShopPage() {
        await this.page.goto("/shop/")
    }
}
