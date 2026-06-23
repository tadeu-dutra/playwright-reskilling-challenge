import 'dotenv/config';
import { chromium, Browser } from 'playwright';
import { BeforeAll, Before, BeforeStep, AfterAll, After, AfterStep, Status }  from '@cucumber/cucumber';
import { PageObjectsManager } from '../../pages/PageObjectsManager';

const IS_STEP_LOGGING = process.env.IS_STEP_LOGGING === 'true';
const IS_SCENARIO_LOGGING = process.env.IS_SCENARIO_LOGGING === 'true';

let browser: Browser;

BeforeAll(async function () {
    browser = await chromium.launch({
        headless: process.env.IS_HEADLESS !== 'false'
    });
});

AfterAll(async function () {
    await browser?.close();
});

Before(async function () {

    this.scenarioStart = Date.now();

    this.context = await browser.newContext({ baseURL: process.env.BASE_URL });
    this.page = await this.context.newPage();

    this.pageObjectsManager = new PageObjectsManager(this.page);
    this.loginPage = this.pageObjectsManager.getLoginPage();
    this.dashboardPage = this.pageObjectsManager.getDashboardPage();
    this.shopPage = this.pageObjectsManager.getShopPage();
    this.productDetailsPage = this.pageObjectsManager.getProductDetailsPage();
    this.cartPage = this.pageObjectsManager.getCartPage();
});

After(async function ({ pickle, result }) {

    await this.page?.close();
    await this.context?.close();
    
    if (IS_SCENARIO_LOGGING) {

        const duration = Date.now() - this.scenarioStart;
        console.log(`[SCENARIO] ${pickle.name} | ${result?.status} | ${duration}ms`);
    }
});

BeforeStep(async function () {

    if (IS_STEP_LOGGING) {
        this.stepStartTime = Date.now();
    }
});

AfterStep(async function ({ pickleStep, result }) {

    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: `screenshots/screenshot-${Date.now()}.png` });
    }

    if (!IS_STEP_LOGGING) {
        return;
    }

    const duration = Date.now() - this.stepStartTime;
    console.log(`[STEP] ${pickleStep.text} - ${result?.status} - ${duration}ms`);
});