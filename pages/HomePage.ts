import { test, Locator, Page } from '@playwright/test'

export class HomePage {
    private readonly page: Page;
    //Locators
    private readonly loginBtn: Locator;
    private readonly registerBtn: Locator;

    //Constructor for initializing the page and locators
    constructor(page: Page) {
        this.page = page;
        this.loginBtn = this.page.locator("[class='navbar-right hidden-xs']>a").nth(0);
        this.registerBtn = this.page.locator("[class='btn btn-black navbar-btn']");
    }

    //action methods
    async clickLogin() {
        try {
            await this.loginBtn.click();
        }
        catch (error) {
            console.log(`Exception occurred while clicking 'LoginBtn': ${error}`)
            throw error
        }

    }
    async clickRegister() {
        try {
            await this.registerBtn.click();
        }
        catch (error) {
            console.log(`Exception occurred while clicking 'RegisterBtn': ${error}`)
            throw error
        }

    }

}