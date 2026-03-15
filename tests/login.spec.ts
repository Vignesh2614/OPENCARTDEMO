import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { TestConfig } from '../test.config'
import { LoginPage } from '../pages/LoginPage';
import { LogOutPage } from '../pages/LogOutPage';

let config: TestConfig;
let homePage: HomePage;
let loginPage: LoginPage;
let logOutPage: LogOutPage;

//This hooks run before each test
test.beforeEach(async ({ page }) => {
    config = new TestConfig(); //Load config(URL,Credentials)
    await page.goto(config.appUrl)
    await page.waitForTimeout(5000);

    //Initialzing page objects
    homePage = new HomePage(page)
    loginPage = new LoginPage(page)
    logOutPage = new LogOutPage(page)
})

test.afterEach(async ({ page }) => {
   await page.waitForTimeout(5000);
    await page.close();
})

test('User Login', async ({page}) => {
    //Navigate to login page via homepage
    homePage.clickLogin();
    await page.waitForTimeout(15000);
    //Enter Valid credentials and login
    loginPage.performLogin(config.email, config.password);
    //Validate are you in logout page
    const text = logOutPage.verifyAlertText();
    expect(text).toContain(" Account has not been verified yet!");
})

