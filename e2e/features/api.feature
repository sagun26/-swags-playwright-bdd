Feature: API Tests
Scenario: get a single user
  When user sends a GET request to "/users/1"
  Then the response status should be 200
  And response should contain name "Leanne Graham"