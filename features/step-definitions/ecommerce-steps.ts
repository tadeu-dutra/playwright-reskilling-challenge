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

Given('I open the product details page', async function () {

    await this.shopPage.openProductDetails();
    await this.productDetailsPage.verifyProductSummaryIsVisible();
});

When('I click "Add to cart" on PDP', async function () {
    
    await this.shopPage.addProductToCart();
});

Then('I should see a confirmation message', async function () {
    
    await this.productDetailsPage.verifyConfirmationMessage();
});

Given('I have added {int} products to my cart', async function (numberOfProducts) {
    
    await this.shopPage.addMultipleProductsToCart(numberOfProducts);
});

When('I navigate to the cart page', async function () {
    
    await this.shopPage.navigateToCartPage();
});

Then('I should see {int} added items with details', async function (numberOfProducts) {
    
    await this.cartPage.verifyTableRowsCount(numberOfProducts);
});

Then('I should see {int} product images', async function (numberOfProducts) {
    
    await this.cartPage.verifyProductImagesCount(numberOfProducts);
});

Then('I should see {int} product names and prices', async function (numberOfProducts) {

    await this.cartPage.verifyProductNamesAndPrice(numberOfProducts);
});

Then('I should see {int} quantity selectors', async function (numberOfProducts) {
    
    await this.cartPage.verifyQuantitySelector(numberOfProducts);
});

Then('I should see {int} remove item buttons', async function (numberOfProducts) {

    await this.cartPage.verifyRemoveProductItem(numberOfProducts);
});

Given('I have added the following products to my cart', async function (dataTable) {

    const products = dataTable.hashes();
    this.products = products;
    await this.shopPage.addMultipleProductsToCartUsingDataTable(products);
});

Then('I should see the correct prices for each product', async function () {

    await this.cartPage.verifyProductPricesAreCorrect(this.products);
});

Given('I add the product {string} to the cart', async function (productName) {

    await this.shopPage.addProductToCart(productName);
});

Then('I should see the details of the product {string} in the cart', async function (productName) {

    await this.cartPage.verifyProductDetails(productName);
});

Then('the item price should be {string}', async function (price) {

    await this.cartPage.verifyPriceInCart(price);
});
