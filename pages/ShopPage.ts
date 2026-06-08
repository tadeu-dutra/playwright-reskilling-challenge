import { expect, Locator, Page } from '@playwright/test';

/**
 * Page Object for Login page
 */
export class ShopPage {

    page: Page;
    productTile: Locator;
    addToCartButton: Locator;
    cartCounter: Locator;
    productLink: Locator;
    viewCart: Locator;
    cartPageLink: Locator;
    productHasBeenAdded: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productTile = page.locator('.product');
        this.addToCartButton = page.locator('.add_to_cart_button');
        this.cartCounter = page.locator('.count:visible');
        this.productLink = page.locator('.product a');
        this.viewCart = page.getByRole('link', { name: 'View cart' });
        this.cartPageLink = page.locator('.cart-page-link').first();
        this.productHasBeenAdded = page.locator('.product .added');
    }

    async verifyProductToPurchaseIsVisible(productName: string) {
        if (!productName) {
            await expect(this.productTile.first()).toBeVisible();
        } else {
            expect(this.page.locator('.product h2', { hasText: `${productName}` }));
            this.page.locator('.product h2', { hasText: `${productName}` }).click();
        }
    }

    async addProductToCart(productName: string) {
        if (!productName) {
            await this.addToCartButton.first().click();
        } else {
            expect(this.page.locator('.add_to_cart_button', { hasText: `${productName}` }));
        }
    }

    async getCartCounter() {
        return Number(await this.cartCounter.innerText());
    }

    async verifyCartCounterUpdate(updatedCartCounter: any) {
        await expect(this.cartCounter).toHaveText(String(updatedCartCounter));
    }

    async openProductDetails() {
        await this.productLink.first().click();
    }

    async addMultipleProductsToCart(numberOfProducts = 0) {
        await this.page.goto('/shop');
        const total = Number(numberOfProducts) || 0;
        for (let i = 0; i < total; i++) {
            await this.addToCartButton.nth(i).click();
            await expect(this.productHasBeenAdded.nth(i)).toBeVisible();
        }
    }

    async addMultipleProductsToCartUsingDataTable(products: { product: string }[]) {
        await this.page.goto('/shop');
        for (const product of products) {
            await this.page.locator(`.products [data-success_message*="${product.product}"]`).click();
            console.log(`Product added to cart: ${product.product}`);
            console.log(`.products [data-success_message*="${product.product}"] + .added_to_cart`);
            await expect(this.page.locator(`.products [data-success_message*="${product.product}"] + .added_to_cart`)).toBeVisible();
        }
    }

    async navigateToCartPage() {
        await this.cartPageLink.waitFor();
        await this.cartPageLink.click();
        await expect(this.page.getByRole('heading', { name: 'Cart', exact: true })).toBeVisible();
    }
}
