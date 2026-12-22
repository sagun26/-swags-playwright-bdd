import {Page, Locator} from '@playwright/test';

export class ProductPage{
readonly page:Page;
private readonly filterBtn:Locator;
public readonly productNames:Locator;
private readonly menuBtn: Locator;
private readonly logoutLink: Locator;

constructor(page:Page){
    this.page=page;
    this.filterBtn=page.locator('[data-test="product-sort-container"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.menuBtn = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');

}

async filter(){
    await this.filterBtn.selectOption('lohi');

}
async logout() {
  await this.menuBtn.click();
await this.logoutLink.waitFor({ state: 'visible' });
await this.logoutLink.click();
}

}