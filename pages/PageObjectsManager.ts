import { Page } from "@playwright/test";
import { LoginPage }  from "./LoginPage";
import { DashboardPage } from './DashboardPage';
import { ShopPage } from "./ShopPage";
import { ProductDetailsPage } from "./ProductDetailsPage";

/**
 * Factory for managing page objects
 */
export class PageObjectsManager {

    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    shopPage: ShopPage;
    productDetailsPage: ProductDetailsPage;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.shopPage = new ShopPage(page);
        this.productDetailsPage = new ProductDetailsPage(page);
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

    getProductDetailsPage() {
        return this.productDetailsPage;
    }
}
