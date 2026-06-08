import { Page } from "@playwright/test";
import { LoginPage }  from "./LoginPage";
import { DashboardPage } from './DashboardPage';

/**
 * Factory for managing page objects
 */
export class PageObjectsManager {

    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
    }

    getTestPage() {
        return "this is a test page..";
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }
}
