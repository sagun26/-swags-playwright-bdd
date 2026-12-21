import { Page, Locator } from '@playwright/test';

export class CartPage {
readonly page: Page;
readonly cartBadge: Locator;
readonly addProduct: Locator;
readonly removeButton: Locator;


constructor(page: Page) {
  this.page = page;
  this.cartBadge = page.locator('.shopping_cart_badge');
  this.addProduct=page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')

  this.removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
}

async addProductToCart(productName: string) {
   await this.addProduct.click();
}
async removeProductFromCart() {
  await this.removeButton.click();
}
}