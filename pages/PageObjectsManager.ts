import { Page } from "@playwright/test";
import { LoginPage }  from "./LoginPage";
import { DashboardPage } from './DashboardPage';
import { ShopPage } from "./ShopPage";

/**
 * Factory for managing page objects
 */
export class PageObjectsManager {

    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    shopPage: ShopPage;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.shopPage = new ShopPage(page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getShopPage() {
        return this.shopPage;
    }
}
