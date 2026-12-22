Feature: products 
Scenario: filter products
Given user is logged in 
When user sorts products by price low to high 
Then first product should be "Sauce Labs Onesie" 
