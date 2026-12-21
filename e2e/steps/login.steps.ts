import {expect} from '@playwright/test';
import{createBdd} from 'playwright-bdd';
const {Given, When, Then} = createBdd();
import {LoginPage} from '../pages/loginpage';

Given ('user is on the login page',async({page})=>{
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
});

When('user logs in with username {string} and password {string}',async({page},username,password)=>{
   const loginPage = new LoginPage(page);
  await loginPage.login(username, password);
});

Then('user should see the products page',async({page})=>{
      await expect(page.getByText('Products')).toBeVisible();

});
Then('user should see an error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.errorMessage).toBeVisible();
});