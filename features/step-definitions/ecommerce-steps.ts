import { Given, When, Then } from '@cucumber/cucumber';

Given('I am on the Shop page', async function () {
    
    await this.dashboardPage.navigateToShopPage();
});

Given('I see a product I want to purchase', async function () {
    
    await this.shopPage.verifyProductToPurchaseIsVisible();
    this.cartCounter = await this.shopPage.getCartCounter();
});

When('I click "Add to cart" on that product', async function () {
    
    await this.shopPage.addProductToCart();
});

Then('the cart icon in header should update with item count', async function () {
    
    const updatedCartCounter = this.cartCounter + 1;
    await this.shopPage.verifyCartCounterUpdate(updatedCartCounter.toString());
});

