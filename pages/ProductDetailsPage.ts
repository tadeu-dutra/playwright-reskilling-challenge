import { expect, Locator, Page } from '@playwright/test';

/**
 * Page Object for Product Details page
 */
export class ProductDetailsPage {

    page: Page;
    productSummary: Locator;
    addToCartButton: Locator;
    cartCounter: Locator;
    confirmationMessage: Locator;

    constructor(page: Page) {

        this.page = page;
        this.productSummary = page.locator('.summary');
        this.addToCartButton = page.locator('[name="add-to-cart"]');
        this.cartCounter = page.locator('.count:visible');
        this.confirmationMessage = page.locator('[role="alert"]');
    }

    async verifyProductSummaryIsVisible() {
        await expect(this.productSummary).toBeVisible();
    }

    async addProductToCart() {
        await this.addToCartButton.click();
    }

    async getCartCounter() {
        return Number(await this.cartCounter.innerText());
    }

    async verifyCartCounterUpdate(updatedCartCounter: string) {
        await expect(this.cartCounter).toHaveText(updatedCartCounter);
    }

    async verifyConfirmationMessage() {
        await expect(this.confirmationMessage).toContainText(/“.*” has been added to your cart/);
    }
}
