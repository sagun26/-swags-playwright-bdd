Feature: Login

Scenario: login with valid credentials 
Given user is on the login page 
When user logs in with username "standard_user" and password "secret_sauce" 
Then user should see the products page

Scenario: login with invalid credentials

Given user is on the login page 
When user logs in with username "standard_user" and password "invalid_password" 
Then user should see an error message

Scenario: logout

Given user is logged in 
When user logs out
Then user should see the login page