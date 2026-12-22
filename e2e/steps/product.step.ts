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

When('user logs out', async ({ page }) => {
  const productPage = new ProductPage(page);
  await productPage.logout();
});
Then('user should see the login page', async ({ page }) => {
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
