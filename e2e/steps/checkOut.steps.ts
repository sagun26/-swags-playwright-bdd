import{expect} from'@playwright/test';
import{createBdd} from'playwright-bdd';

import{CheckoutPage} from'../pages/checkoutpage';

const{When,Then}=createBdd();

When('user completes checkout with first name {string} last name {string} and postal code {string}',async({page},firstName,lastName,postalCode)=>{
const checkoutPage= new CheckoutPage(page);
await checkoutPage.checkout(firstName,lastName,postalCode);


});

Then('user should see the order success message', async ({page}) => {
  const checkoutPage = new CheckoutPage(page);
  await expect(checkoutPage.completeMsg).toBeVisible();
  await expect(checkoutPage.completeMsg).toHaveText('Thank you for your order!');
});