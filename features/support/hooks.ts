import 'dotenv/config';
import { chromium } from 'playwright';
import { Before, After, AfterStep, Status }  from '@cucumber/cucumber';
import { PageObjectsManager } from '../../pages/PageObjectsManager';

console.log('HOOK FILE LOADED');

Before(async function () {
    console.log('BEFORE HOOK EXECUTED');

    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext({ baseURL: process.env.BASE_URL! });
    this.page = await this.context.newPage();

    this.pageObjectsManager = new PageObjectsManager(this.page);
    this.loginPage = this.pageObjectsManager.getLoginPage();
    this.dashboardPage = this.pageObjectsManager.getDashboardPage();
    this.shopPage = this.pageObjectsManager.getShopPage();
    this.productDetailsPage = this.pageObjectsManager.getProductDetailsPage();
    this.cartPage = this.pageObjectsManager.getCartPage();
});

After(async function () {

    if (this.page)
        await this.page.close();
    if (this.context)
        await this.context.close();
    if (this.browser)
        await this.browser.close();
});

AfterStep(async function ({ result }) {

    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: `screenshots/screenshot-${Date.now()}.png` });
    }
});