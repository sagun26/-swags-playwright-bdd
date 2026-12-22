import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { ProductPage } from '../pages/productpage';

const { When, Then } = createBdd();

When('user sorts products by price low to high', async ({ page }) => {
  const productpage = new ProductPage(page);
  await productpage.filter();
});

Then('first product should be {string}', async ({ page }, productName) => {
  const productpage = new ProductPage(page);
  await expect(productpage.productNames.first()).toHaveText(productName);
});