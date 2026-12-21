Feature:  Cart

Scenario: add product to the cart
Given user is logged in 
When user adds "Sauce Labs Backpack" to the cart 
Then  cart should show 1 item

Scenario: remove product from the cart
Given user is logged in
And user has added the "Sauce Labs Backpack" to the cart
When user removes the "Sauce Labs Backpack" from the cart
Then cart should show 0 item
