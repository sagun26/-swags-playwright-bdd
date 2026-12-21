import { Page, Locator } from '@playwright/test';

export class CartPage {
readonly page: Page;
readonly cartBadge: Locator;

constructor(page: Page) {
  this.page = page;
  this.cartBadge = page.locator('.shopping_cart_badge');
}

async addProductToCart(productName: string) {
  const productCard = this.page.locator('.inventory_item').filter({ hasText: productName });
  await productCard.getByRole('button', { name: 'Add to cart' }).click();
}
}