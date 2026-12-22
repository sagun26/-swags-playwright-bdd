import {Page, Locator} from '@playwright/test';

export class ProductPage{
readonly page:Page;
private readonly filterBtn:Locator;
public readonly productNames:Locator;

constructor(page:Page){
    this.page=page;
    this.filterBtn=page.locator('[data-test="product-sort-container"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');


}

async filter(){
    await this.filterBtn.selectOption('lohi');

}


}