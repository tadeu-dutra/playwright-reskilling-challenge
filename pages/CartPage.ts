import { expect, Locator, Page } from '@playwright/test';

/**
 * Page Object for Cart page
 */
export class CartPage {

    page: Page;
    tableRow: Locator;
    productThumbnail: Locator;
    productName: Locator;
    productPrice: Locator;
    quantitySelector: Locator;
    removeProductItem: Locator;

    constructor(page: Page) {

        this.page = page;
        this.tableRow = page.locator('tr.cart_item');
        this.productThumbnail = page.locator('td.product-thumbnail');
        this.productName = page.locator('td.product-name');
        this.productPrice = page.locator('tr td.product-price span.amount');
        this.quantitySelector = page.locator('tr td .quantity');
        this.removeProductItem = page.locator('tr td .remove');
    }

    async verifyTableRowsCount(expectedTableRowsCount: number) {
        await expect(this.tableRow).toHaveCount(expectedTableRowsCount);
    }

    async verifyProductImagesCount(expectedTableRowsCount: number) {
        await expect(this.productThumbnail).toHaveCount(expectedTableRowsCount);
    }

    async verifyProductNamesAndPrice(expectedTableRowsCount: number) {
        await expect(this.productName).toHaveCount(expectedTableRowsCount);
        await expect(this.productPrice).toHaveCount(expectedTableRowsCount);
    }

    async verifyQuantitySelector(expectedTableRowsCount: number) {
        await expect(this.quantitySelector).toHaveCount(expectedTableRowsCount);
    }

    async verifyRemoveProductItem(expectedTableRowCount: number) {
        await expect(this.removeProductItem).toHaveCount(expectedTableRowCount);
    }

    async verifyProductDetails(products: { product: string; price: string }[]) {

        for (const product of products) {
            const row = this.page.locator('tr.cart_item').filter({
                hasText: product.product
            });

            await expect(row).toContainText(product.price);
        }
    }

    async verifyProductNameInCart(productName: string) {
        await expect(this.page.getByRole('rowheader', { name: `${productName}` })).toBeVisible();
    }

    async verifyPriceInCart(price: string) {
        await expect(this.page.getByRole('cell', { name: `${price}` }).first()).toBeVisible();
    }

    async verifyProductPricesAreCorrect(products: { product: string; price: string }[]) {

        for (const product of products) {
            const row = this.page.locator('tr.cart_item').filter({
                hasText: product.product
            });
            await expect(row).toContainText(product.price);
        }
    }
}