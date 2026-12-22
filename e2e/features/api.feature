Feature: API Tests
Scenario: get a single user
  When user sends a GET request to "/users/1"
  Then the response status should be 200
  And response should contain name "Leanne Graham"

Scenario: creating a new post 
When user sends a POST request to create a post with a title "my new post"
Then the response status should be 201
And response should contain title "my new post"