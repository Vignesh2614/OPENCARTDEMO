import {Page,Locator} from '@playwright/test'

export class LogOutPage{
    //class variables
    private readonly page:Page;
    //Locators
    private readonly alertText:Locator;

    //Constructor
    constructor(page:Page){
        this.page=page;
        this.alertText=this.page.locator('[class="alert alert-danger"]')
    }

    //action methods
    async verifyAlertText(){
        return await this.alertText.innerText();
    }
}