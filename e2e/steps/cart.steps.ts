import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/loginpage';
import { CartPage } from '../pages/cartpage';

const { Given, When, Then } = createBdd();

Given('user is logged in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login('standard_user', 'secret_sauce');
});

When('user adds {string} to the cart', async ({ page }, productName) => {
  const cartPage = new CartPage(page);
  await cartPage.addProductToCart(productName);
});

Then('cart should show {int} item', async ({ page }, count) => {
  const cartPage = new CartPage(page);
  await expect(cartPage.cartBadge).toHaveText(count.toString());
});