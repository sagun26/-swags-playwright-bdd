import { Page, Locator } from '@playwright/test';

export class CheckoutPage{
readonly page:Page;
public readonly firstNameInput:Locator;
public readonly lastNameInput:Locator;
public readonly postalCode:Locator;
public readonly continueBtn:Locator;
public readonly finishBtn:Locator;
public readonly completeMsg:Locator;
public readonly cartLink: Locator;
public readonly checkoutBtn: Locator;


constructor(page:Page){
    this.page=page;
    this.firstNameInput=page.locator('[data-test="firstName"]');
    this.lastNameInput=page.locator('[data-test="lastName"]');
    this.postalCode=page.locator('[data-test="postalCode"]');
    this.continueBtn=page.locator('[data-test="continue"]');
    this.finishBtn=page.locator('[data-test="finish"]');
    this.completeMsg=page.locator('[data-test="complete-header"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.checkoutBtn = page.locator('[data-test="checkout"]');
}

async checkout(FirstName:string,lastName:string,postalCode:string){
     await this.cartLink.click();
    await this.checkoutBtn.click();
    await this.firstNameInput.fill(FirstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueBtn.click();
    await this.finishBtn.click();


}

}