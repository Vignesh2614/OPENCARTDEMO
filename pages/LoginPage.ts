import{Page, Locator} from '@playwright/test'

export class LoginPage{
    private readonly page:Page;
    //Locators
    private readonly userName:Locator;
    private readonly passWord:Locator;
    private readonly clickLogin:Locator;

    //Constructor
    constructor(page:Page){
        this.page=page;
        this.userName=this.page.locator("[id='input-email']")
        this.passWord=this.page.locator("[id='input-password']")
        this.clickLogin=this.page.locator("button:has-text('Login')")
    }

    //action methods
    async userNameInput(username:string){
        await this.userName.clear();
        await this.userName.fill(username);
    }
    async passWordInput(password:string){
        await this.passWord.clear();
        await this.passWord.fill(password);
    }
    async performLogin(username:string, password:string){
        await this.userNameInput(username);
        await this.passWordInput(password);
        await this.clickLogin.click();
    }

}