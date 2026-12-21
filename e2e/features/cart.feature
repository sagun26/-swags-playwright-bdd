Feature:  Cart

Scenario: add product to the cart
Given user is logged in 
When user adds 'Sauce Labs Backpack' to the cart 
Then  cart should show 1 item